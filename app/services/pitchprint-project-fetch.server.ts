import { createHash } from "node:crypto";
import { DomainError } from "./domain.ts";

const MAX_PROJECT_SOURCE_BYTES = 8 * 1024 * 1024;

function cleanProjectId(value: unknown) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{2,200}$/.test(trimmed) ? trimmed : "";
}

const FETCH_PROJECT_ENDPOINT = "https://api.pitchprint.io/runtime/fetch-project";

function runtimeCredentials() {
  return {
    apiKey: String(process.env.PITCHPRINT_API_KEY || "").trim(),
    secret: String(
      process.env.PITCHPRINT_SECRET_KEY ||
        process.env.PITCHPRINT_API_SECRET ||
        "",
    ).trim(),
  };
}

function fetchTimeoutMs(override?: number) {
  const configured = Number(
    override ?? process.env.PITCHPRINT_FETCH_PROJECT_TIMEOUT_MS,
  );
  if (!Number.isFinite(configured) || configured <= 0) return 8000;
  return Math.min(Math.max(Math.round(configured), 1000), override ? 8000 : 15000);
}

function projectFetchError(
  stage: string,
  details: Record<string, string | number | boolean> = {},
) {
  console.error("pitchprint_project_fetch_failed", { stage, ...details });
  return new DomainError(
    "PITCHPRINT_PROJECT_FETCH_FAILED",
    "We couldn't load your saved design. Please try again.",
    502,
  );
}

function projectUnavailableError() {
  console.warn("pitchprint_project_fetch_failed", {
    stage: "invalid_source",
    errorCategory: "project_unavailable",
  });
  return new DomainError(
    "PITCHPRINT_PROJECT_UNAVAILABLE",
    "This saved design is no longer available in PitchPrint.",
    410,
  );
}

function classifyUpstreamMessage(value: unknown) {
  const message = typeof value === "string" ? value.toLowerCase() : "";
  if (!message) return "missing";
  if (/api\s*key|signature|secret|auth|credential/.test(message))
    return "authentication";
  if (
    /project/.test(message) &&
    /not\s+found|missing|invalid|exist/.test(message)
  ) {
    return "project_unavailable";
  }
  if (/rate|limit|too many/.test(message)) return "rate_limited";
  if (/parameter|payload|request|required/.test(message))
    return "invalid_request";
  return "unknown";
}

export async function fetchPitchPrintProjectSource(
  projectIdInput: unknown,
  fetchImpl: typeof fetch = fetch,
  options: { timeoutMs?: number } = {},
) {
  const projectId = cleanProjectId(projectIdInput);
  if (!projectId) {
    throw new DomainError(
      "PITCHPRINT_PROJECT_INVALID",
      "This saved design is not ready to edit.",
      409,
    );
  }

  const { apiKey, secret } = runtimeCredentials();
  if (!apiKey || !secret) {
    throw new DomainError(
      "PITCHPRINT_NOT_CONFIGURED",
      "Saved-design editing is not configured.",
      503,
    );
  }

  let text = "";
  let lastFailure: "request_timeout" | "request_failed" | "response_read_failed" =
    "request_failed";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHash("md5")
      .update(`${apiKey}${secret}${timestamp}`)
      .digest("hex");
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      fetchTimeoutMs(options.timeoutMs),
    );
    try {
      const response = await fetchImpl(FETCH_PROJECT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey, timestamp, signature, projectId }),
        signal: controller.signal,
      });
      if (!response.ok) {
        if (attempt === 0 && (response.status === 429 || response.status >= 500)) {
          const retryAfter = Number(response.headers.get("retry-after"));
          const delayMs = Number.isFinite(retryAfter)
            ? Math.min(Math.max(retryAfter * 1000, 100), 1000)
            : 200;
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }
        throw projectFetchError("upstream_status", { status: response.status });
      }
      const declaredLength = Number(response.headers.get("content-length"));
      if (
        Number.isFinite(declaredLength) &&
        declaredLength > MAX_PROJECT_SOURCE_BYTES
      ) {
        throw projectFetchError("declared_size", { declaredLength });
      }
      try {
        text = await response.text();
      } catch {
        if (attempt === 0) {
          lastFailure = controller.signal.aborted
            ? "request_timeout"
            : "response_read_failed";
          continue;
        }
        throw projectFetchError(
          controller.signal.aborted ? "request_timeout" : "response_read_failed",
        );
      }
      break;
    } catch (error) {
      if (error instanceof DomainError) throw error;
      if (controller.signal.aborted) lastFailure = "request_timeout";
      else lastFailure = "request_failed";
      if (attempt > 0) throw projectFetchError(lastFailure);
    } finally {
      clearTimeout(timeout);
    }
  }
  if (!text) throw projectFetchError(lastFailure);
  if (!text || Buffer.byteLength(text, "utf8") > MAX_PROJECT_SOURCE_BYTES) {
    throw projectFetchError("response_size", {
      empty: !text,
      bytes: Buffer.byteLength(text || "", "utf8"),
    });
  }

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw projectFetchError("invalid_json");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw projectFetchError("invalid_body");
  }
  const source = (body as Record<string, unknown>).data;
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    const record = body as Record<string, unknown>;
    const errorValue = record.error;
    const errorCategory = classifyUpstreamMessage(record.message);
    if (errorCategory === "project_unavailable") {
      throw projectUnavailableError();
    }
    throw projectFetchError("invalid_source", {
      bodyKeys: Object.keys(record).sort().slice(0, 10).join(","),
      dataType: Array.isArray(source) ? "array" : typeof source,
      hasError: Boolean(errorValue),
      errorType: Array.isArray(errorValue) ? "array" : typeof errorValue,
      errorCategory,
    });
  }
  const project = source as Record<string, unknown>;
  const returnedProjectId = cleanProjectId(project._id || project.projectId);
  if (returnedProjectId && returnedProjectId !== projectId) {
    throw projectFetchError("project_mismatch");
  }
  if (
    !Array.isArray(project.pages) ||
    project.pages.length < 1 ||
    project.pages.length > 50
  ) {
    throw projectFetchError("invalid_pages", {
      pageCount: Array.isArray(project.pages) ? project.pages.length : -1,
    });
  }

  return project;
}

export async function verifyPitchPrintProjectSource(
  projectIdInput: unknown,
  designIdInput: unknown,
  fetchImpl: typeof fetch = fetch,
  options: { timeoutMs?: number } = {},
) {
  const projectId = cleanProjectId(projectIdInput);
  const designId = cleanProjectId(designIdInput);
  if (!projectId || !designId) {
    throw new DomainError(
      "PITCHPRINT_PROJECT_IDENTITY_INVALID",
      "Your design could not be saved. Please try again before adding the product to your cart.",
      409,
    );
  }

  const source = await fetchPitchPrintProjectSource(projectId, fetchImpl, {
    timeoutMs: options.timeoutMs ?? 6000,
  });
  const savedProjectId = cleanProjectId(source._id || source.projectId);
  const savedDesignId = cleanProjectId(source.designId);
  if (savedProjectId !== projectId) {
    throw projectFetchError("project_mismatch");
  }
  if (!savedDesignId || savedDesignId !== designId) {
    throw new DomainError(
      "PITCHPRINT_PROJECT_DESIGN_MISMATCH",
      "Your design could not be saved. Please try again before adding the product to your cart.",
      409,
    );
  }
  return { projectId: savedProjectId, designId: savedDesignId };
}
