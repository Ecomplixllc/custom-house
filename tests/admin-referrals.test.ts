import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

test("admin referral overview is authenticated visibility only", () => {
  const route = readFileSync("app/routes/app.referrals.tsx", "utf8");
  const nav = readFileSync("app/routes/app.tsx", "utf8");

  assert.match(route, /authenticate\.admin\(request\)/);
  assert.doesNotMatch(route, /authenticate\.public/);
  assert.doesNotMatch(route, /proxy\.api/);
  assert.match(nav, /localizedHref\("\/app\/referrals"\)/);
  assert.match(nav, /t\("admin\.nav\.referrals"\)/);
  assert.match(route, /admin\.generated\.referrals\.referral_overview_3cb6059/);
  assert.match(route, /admin\.generated\.referrals\.leads_f12ee6d/);
  assert.match(route, /admin\.generated\.referrals\.converted_applications_bd86e27/);
  assert.match(route, /admin\.generated\.referrals\.no_referral_earnings_have_been_recorded_d70bd46/);
  assert.match(route, /adminReferralEarningsSummary/);
  assert.match(route, /admin\.generated\.referrals\.referral_earnings_0b7f408/);
  assert.match(route, /admin\.generated\.referrals\.creator_sale_source_e3045a5/);
  assert.doesNotMatch(route, /mark.*PAID|payout|transfer/i);
});

test("admin referral overview keeps scoped filters and creator links", () => {
  const route = readFileSync("app/routes/app.referrals.tsx", "utf8");

  assert.match(route, /url\.searchParams\.get\("q"\)\?\.trim\(\) \|\| ""/);
  assert.match(route, /parseStage\(url\.searchParams\.get\("stage"\)\)/);
  assert.match(route, /parseCreatorStatus\(url\.searchParams\.get\("status"\)\)/);
  assert.match(route, /CAPTURED/);
  assert.match(route, /CONVERTED/);
  assert.match(route, /referralCodeSnapshot:\s*\{\s*contains: q/);
  assert.match(route, /displayName:\s*\{\s*contains: q/);
  assert.match(route, /shopifyCustomerId: \{ in: matchingCustomerIds \}/);
  assert.doesNotMatch(route, /normalizeReferralCode|strip|punctuation/);
  assert.match(route, /referredCreatorByCustomer/);
  assert.match(route, /StatusBadge status=\{creator\.status\}/);
  assert.match(route, /\/app\/creators\?creator=\$\{earning\.referrerCreator\.id\}/);
  assert.match(route, /\/app\/creators\?creator=\$\{earning\.referredCreator\.id\}/);
});

test("admin creator list and detail surface referral lifecycle without editing ownership", () => {
  const route = readFileSync("app/routes/app.creators.tsx", "utf8");
  const styles = readFileSync("app/styles/admin.css", "utf8");

  assert.match(route, /referredByCreator: \{/);
  assert.match(route, /referralAttributionForCustomer/);
  assert.match(route, /referralInfoForCreator/);
  assert.match(route, /creator_referral_inconsistency_detected/);
  assert.match(route, /admin\.generated\.creators\.referral_relationship_8c62ec5/);
  assert.match(route, /admin\.generated\.creators\.direct_no_referral_e62b1d9/);
  assert.match(route, /admin\.generated\.creators\.referral_code_used_5791280/);
  assert.match(route, /admin\.generated\.creators\.current_referrer_code_de8cdae/);
  assert.match(route, /admin\.generated\.creators\.referral_summary_3985097/);
  assert.match(route, /admin\.generated\.creators\.referred_creators_866cf1d/);
  assert.match(route, /data-label=\{t\("admin\.generated\.creators\.referred_by_b47f784"\)\}/);
  assert.match(route, /\/app\/creators\?creator=\$\{creator\.id\}/);
  assert.match(styles, /Phase 5 referral admin visibility/);
  assert.match(styles, /\.creator-referral-chip/);
  assert.match(styles, /\.referral-admin-stats/);
  assert.doesNotMatch(route, /Change Referrer|Edit Referrer|name="referredByCreatorId"/);
});

test("admin creator status actions do not mutate referral ownership", () => {
  const route = readFileSync("app/routes/app.creators.tsx", "utf8");
  const actionBlock = route.slice(
    route.indexOf("export async function action"),
    route.indexOf("export default function Creators"),
  );

  assert.match(actionBlock, /approveCreatorApplication/);
  assert.match(actionBlock, /rejectCreatorApplication/);
  assert.match(actionBlock, /changeCreatorStatus/);
  assert.match(actionBlock, /reactivateCreator/);
  assert.doesNotMatch(actionBlock, /referredByCreatorId|referralAttribution|ReferralAttribution/);
});

test("referrer detail summary uses canonical creator relationship counts", () => {
  const route = readFileSync("app/routes/app.creators.tsx", "utf8");
  const overview = readFileSync("app/routes/app.referrals.tsx", "utf8");

  assert.match(route, /groupBy\(\{[\s\S]*referredByCreatorId: selectedCreator\.id/);
  assert.match(route, /_count: \{[\s\S]*referredCreators: true/);
  assert.match(overview, /groupBy\(\{[\s\S]*referredByCreatorId: \{ not: null \}/);
  assert.match(overview, /creator\.referredByCreatorId !== row\.referrerCreatorId/);
});

test("Phase 7 admin referrals show read-only financial dashboard totals", () => {
  const route = readFileSync("app/routes/app.referrals.tsx", "utf8");

  assert.match(route, /admin\.generated\.referrals\.referral_transactions_e9fb7ec/);
  assert.match(route, /admin\.generated\.referrals\.base_earning_211041f/);
  assert.match(route, /admin\.generated\.referrals\.rate_3a9c736/);
  assert.match(route, /admin\.generated\.referrals\.amount_43dc853/);
  assert.match(route, /admin\.generated\.referrals\.by_referrer_5fdf42b/);
  assert.match(route, /admin\.generated\.referrals\.by_referred_creator_3c85686/);
  assert.match(route, /totalsLabel\(financial\.summary\.totals, "final"\)/);
  assert.match(route, /totalsLabel\(financial\.summary\.totals, "original"\)/);
  assert.match(route, /totalsLabel\(creator\.totals, "adjustments"\)/);
  assert.match(route, /earning\.creatorSale\?\.id/);
  assert.match(
    route,
    /adminReferralEarningsSummary\(session\.shop, \{\s*page: earningsPage,\s*pageSize: 25,?\s*\}\)/,
  );
  assert.doesNotMatch(route, /name="referralEarningsLaunchAt"|Activate Referral Earnings|activation\/edit/i);
});

test("admin referral dashboard spacing removes summary scrollbars", () => {
  const route = readFileSync("app/routes/app.referrals.tsx", "utf8");
  const styles = readFileSync("app/styles/admin.css", "utf8");

  assert.match(route, /className="creator-admin-stats referral-admin-stats"/);
  assert.match(route, /creator-table-wrap creator-referral-table-wrap/);
  assert.match(styles, /Referral dashboard final spacing and summary-table fit/);
  assert.match(styles, /\.referral-admin-page \.referral-admin-stats[\s\S]*padding: 12px 0 14px/);
  assert.match(styles, /\.referral-admin-page \.referral-stat-card[\s\S]*grid-template-columns: 56px minmax\(0, 1fr\) auto/);
  assert.match(styles, /\.referral-admin-page \.referral-stat-card[\s\S]*gap: 18px/);
  assert.match(styles, /\.referral-summary-grid \.creator-table-wrap[\s\S]*overflow-x: hidden/);
  assert.match(styles, /\.referral-summary-grid \.creator-table[\s\S]*min-width: 0/);
  assert.match(styles, /\.referral-summary-grid \.creator-table th:nth-child\(4\) \{ width: 20%/);
});

test("Phase 7 creator admin detail includes referral financial summaries", () => {
  const route = readFileSync("app/routes/app.creators.tsx", "utf8");

  assert.match(route, /referralFinancialsForCreatorAdmin/);
  assert.match(route, /referralEarningsGeneratedByCreator/);
  assert.match(route, /admin\.generated\.creators\.referrer_financial_summary_9f7ffd3/);
  assert.match(route, /admin\.generated\.creators\.referral_generated_for_referrer_81cba86/);
  assert.match(route, /admin\.generated\.creators\.recent_referral_earnings_ff47494/);
  assert.match(route, /admin\.generated\.creators\.original_2_9831b23/);
  assert.match(route, /admin\.generated\.creators\.final_entitlement_7d7767e/);
  assert.match(route, /admin\.generated\.creators\.direct_creators_do_not_generate_referrer_financials_92fc9cd/);
  assert.doesNotMatch(route, /Change Referrer|Edit Referrer|name="referredByCreatorId"/);
});

test("admin creator detail uses polished card layout and safe select spacing", () => {
  const route = readFileSync("app/routes/app.creators.tsx", "utf8");
  const styles = readFileSync("app/styles/admin.css", "utf8");

  assert.match(route, /creator-detail-redesign/);
  assert.match(route, /creator-detail-hero-card/);
  assert.match(route, /creator-detail-hero-avatar/);
  assert.match(route, /creator-detail-meta-row/);
  assert.match(route, /creator-banner-empty-state/);
  assert.match(route, /creator-referral-section-heading/);
  assert.match(styles, /Creator detail page polish matching the compact card reference/);
  assert.match(styles, /\.creator-detail-hero-card[\s\S]*grid-template-columns: 72px minmax\(0, 1fr\)/);
  assert.match(styles, /\.creator-detail-redesign \.creator-referral-detail-grid[\s\S]*minmax\(360px, 1\.05fr\)/);
  assert.match(styles, /\.creator-banner-empty-state,[\s\S]*\.creator-referral-empty-card/);
  assert.match(styles, /\.creator-admin-page select:not\(\[multiple\]\),[\s\S]*padding-right: 48px !important/);
  assert.match(styles, /appearance: none !important/);
  assert.match(styles, /background-image:[\s\S]*m6 9 6 6 6-6/);
  assert.match(styles, /background-position: right 18px center !important/);
  assert.match(styles, /color: #101633 !important/);
  assert.match(styles, /select:not\(\[multiple\]\) option[\s\S]*color: #101633 !important/);
  assert.match(styles, /select:not\(\[multiple\]\)::-ms-expand[\s\S]*display: none !important/);
});
