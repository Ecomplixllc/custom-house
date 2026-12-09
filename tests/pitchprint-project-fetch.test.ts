import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { DomainError } from "../app/services/domain.ts";
import {
  fetchPitchPrintProjectSource,
  verifyPitchPrintProjectSource,
} from "../app/services/pitchprint-project-fetch.server.ts";

function withPitchPrintCredentials() {
  const previous = {
    apiKey: process.env.PITCHPRINT_API_KEY,
    secret: process.env.PITCHPRINT_SECRET_KEY,
  };
  process.env.PITCHPRINT_API_KEY = "domain-api-key";
  process.env.PITCHPRINT_SECRET_KEY = "server-secret";
  return () => {
    if (previous.apiKey === undefined) delete process.env.PITCHPRINT_API_KEY;
    else process.env.PITCHPRINT_API_KEY = previous.apiKey;
    if (previous.secret === undefined) delete process.env.PITCHPRINT_SECRET_KEY;
    else process.env.PITCHPRINT_SECRET_KEY = previous.secret;
  };
}

test("PitchPrint project fetch signs the documented request and returns bounded source", async () => {
  const restore = withPitchPrintCredentials();
  try {
    const source = await fetchPitchPrintProjectSource(
      "project-123",
      async (url, init) => {
        assert.equal(String(url), "https://api.pitchprint.io/runtime/fetch-project");
        assert.equal(init?.method, "POST");
        assert.ok(init?.signal instanceof AbortSignal);
        const body = JSON.parse(String(init?.body));
        assert.equal(body.apiKey, "domain-api-key");
        assert.equal(body.projectId, "project-123");
        assert.equal(
          body.signature,
          createHash("md5")
            .update(`domain-api-keyserver-secret${body.timestamp}`)
            .digest("hex"),
        );
        assert.equal(JSON.stringify(body).includes("server-secret"), false);
        return Response.json({
          data: {
            _id: "project-123",
            designId: "design-123",
            pages: [{ id: "page-1", objects: [] }],
          },
        });
      },
    );
    assert.equal(source._id, "project-123");
    assert.equal((source.pages as unknown[]).length, 1);
  } finally {
    restore();
  }
});

test("PitchPrint retries one transient failure and caps the request count", async () => {
  const restore = withPitchPrintCredentials();
  try {
    let attempts = 0;
    const source = await fetchPitchPrintProjectSource("project-123", async () => {
      attempts += 1;
      if (attempts === 1) return new Response("busy", { status: 503 });
      return Response.json({
        data: { _id: "project-123", designId: "design-123", pages: [{ id: "front" }] },
      });
    });
    assert.equal(source._id, "project-123");
    assert.equal(attempts, 2);

    attempts = 0;
    await assert.rejects(
      () =>
        fetchPitchPrintProjectSource("project-123", async () => {
          attempts += 1;
          return new Response("invalid signature", { status: 401 });
        }),
      (error) => error instanceof DomainError && error.code === "PITCHPRINT_PROJECT_FETCH_FAILED",
    );
    assert.equal(attempts, 1);
  } finally {
    restore();
  }
});

test("PitchPrint request timeout is bounded and permits one fresh retry", async () => {
  const restore = withPitchPrintCredentials();
  try {
    let attempts = 0;
    const source = await fetchPitchPrintProjectSource(
      "project-123",
      async (_url, init) => {
        attempts += 1;
        if (attempts === 1) {
          return await new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener(
              "abort",
              () => reject(new DOMException("Aborted", "AbortError")),
              { once: true },
            );
          });
        }
        return Response.json({
          data: { _id: "project-123", designId: "design-123", pages: [{ id: "front" }] },
        });
      },
      { timeoutMs: 1000 },
    );
    assert.equal(source._id, "project-123");
    assert.equal(attempts, 2);
  } finally {
    restore();
  }
});

test("PitchPrint retries rate limiting only once and does not accept an empty 200 response", async () => {
  const restore = withPitchPrintCredentials();
  try {
    let attempts = 0;
    await assert.rejects(
      () =>
        fetchPitchPrintProjectSource("project-123", async () => {
          attempts += 1;
          return new Response("rate limited", {
            status: 429,
            headers: { "retry-after": "0" },
          });
        }),
      (error) => error instanceof DomainError && error.code === "PITCHPRINT_PROJECT_FETCH_FAILED",
    );
    assert.equal(attempts, 2);

    await assert.rejects(
      () => fetchPitchPrintProjectSource("project-123", async () => Response.json({ data: {} })),
      (error) => error instanceof DomainError && error.code === "PITCHPRINT_PROJECT_FETCH_FAILED",
    );
  } finally {
    restore();
  }
});

test("PitchPrint project fetch rejects mismatched or malformed source safely", async () => {
  const restore = withPitchPrintCredentials();
  try {
    await assert.rejects(
      () =>
        fetchPitchPrintProjectSource("project-123", async () =>
          Response.json({
            data: { _id: "different-project", pages: [{ id: "page-1" }] },
          }),
        ),
      (error) =>
        error instanceof DomainError &&
        error.code === "PITCHPRINT_PROJECT_FETCH_FAILED" &&
        error.status === 502,
    );
    await assert.rejects(
      () =>
        fetchPitchPrintProjectSource("project-123", async () =>
          Response.json({ data: { _id: "project-123", pages: [] } }),
        ),
      /couldn't load your saved design/i,
    );
  } finally {
    restore();
  }
});

test("PitchPrint project fetch reports an unavailable saved project for recovery", async () => {
  const restore = withPitchPrintCredentials();
  try {
    await assert.rejects(
      () =>
        fetchPitchPrintProjectSource("project-123", async () =>
          Response.json({
            error: true,
            message: "Project does not exist",
          }),
        ),
      (error) =>
        error instanceof DomainError &&
        error.code === "PITCHPRINT_PROJECT_UNAVAILABLE" &&
        error.status === 410 &&
        error.message === "This saved design is no longer available in PitchPrint.",
    );
  } finally {
    restore();
  }
});

test("public cart source verification requires the matching saved project and design", async () => {
  const restore = withPitchPrintCredentials();
  try {
    const verified = await verifyPitchPrintProjectSource(
      "project-123",
      "design-123",
      async () => Response.json({
        data: {
          _id: "project-123",
          designId: "design-123",
          pages: [{ id: "front", items: [{ text: "RELEASE B TEST" }] }],
        },
      }),
    );
    assert.deepEqual(verified, {
      projectId: "project-123",
      designId: "design-123",
    });

    await assert.rejects(
      () => verifyPitchPrintProjectSource(
        "project-preview-only",
        "design-123",
        async () => Response.json({ error: true, message: "Project does not exist" }),
      ),
      (error) =>
        error instanceof DomainError &&
        error.code === "PITCHPRINT_PROJECT_UNAVAILABLE" &&
        error.status === 410,
    );
    await assert.rejects(
      () => verifyPitchPrintProjectSource(
        "project-123",
        "design-current",
        async () => Response.json({
          data: { _id: "project-123", designId: "design-old", pages: [{ id: "front" }] },
        }),
      ),
      (error) =>
        error instanceof DomainError &&
        error.code === "PITCHPRINT_PROJECT_DESIGN_MISMATCH" &&
        error.status === 409,
    );
  } finally {
    restore();
  }
});

test("public customized cart source verification runs before cart preparation", async () => {
  const route = await readFile(
    new URL("../app/routes/proxy.api.public-production-cart.tsx", import.meta.url),
    "utf8",
  );
  const verifyIndex = route.indexOf("verifyPitchPrintProjectSource(");
  const prepareIndex = route.indexOf("preparePublicProductionCart(");
  assert.ok(verifyIndex >= 0);
  assert.ok(prepareIndex > verifyIndex);
  assert.match(route, /input\.pitchprintProjectId[\s\S]{0,120}input\.pitchprintDesignId/);
});

test("PitchPrint project fetch requires server-only credentials", async () => {
  const previousApiKey = process.env.PITCHPRINT_API_KEY;
  const previousSecret = process.env.PITCHPRINT_SECRET_KEY;
  delete process.env.PITCHPRINT_API_KEY;
  delete process.env.PITCHPRINT_SECRET_KEY;
  try {
    await assert.rejects(
      () => fetchPitchPrintProjectSource("project-123"),
      (error) =>
        error instanceof DomainError &&
        error.code === "PITCHPRINT_NOT_CONFIGURED" &&
        error.status === 503,
    );
  } finally {
    if (previousApiKey === undefined) delete process.env.PITCHPRINT_API_KEY;
    else process.env.PITCHPRINT_API_KEY = previousApiKey;
    if (previousSecret === undefined) delete process.env.PITCHPRINT_SECRET_KEY;
    else process.env.PITCHPRINT_SECRET_KEY = previousSecret;
  }
});

test("saved-project source route authenticates the app proxy and scopes access to its customer", async () => {
  const route = await readFile(
    new URL(
      "../app/routes/proxy.api.creator-products.$id.pitchprint-project.tsx",
      import.meta.url,
    ),
    "utf8",
  );

  assert.match(route, /const context = await proxyContext\(request\)/);
  assert.match(
    route,
    /getCreatorProductForCustomer\(\s*context\.shop,\s*context\.customerId!,/,
  );
  assert.match(
    route,
    /fetchPitchPrintProjectSource\(\s*product\.pitchprintProjectId/,
  );
  assert.match(
    route,
    /assertPitchPrintProjectOwner\(\s*context\.shop,\s*product\.creatorId,\s*source/,
  );
  assert.doesNotMatch(route, /request\.(?:json|formData)\(/);
  assert.doesNotMatch(route, /PITCHPRINT_(?:SECRET_KEY|API_SECRET)/);
});
