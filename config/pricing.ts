// The single source of truth for every published price. Pages, badges, FAQ answers and price
// structured data import from here, so a price change is made once. Values marked PENDING are
// waiting on a business decision and must not be shown as final.

// ── Billing (percentage of monthly collections) ───────────────
export const BILLING_TIERS = [
  { id: "starter", name: "Starter", range: "Under $40,000/mo", maxCollections: 40_000, ratePct: 2.89, monthlyMinimum: 399 }, // $399 minimum confirmed by the client, November 2026
  { id: "growth", name: "Growth", range: "$40,000 to $150,000/mo", minCollections: 40_000, maxCollections: 150_000, ratePct: 2.69 },
  { id: "scale", name: "Scale", range: "Over $150,000/mo", minCollections: 150_000, ratePct: 2.49 },
] as const;

export const BILLING_RATE_MIN = Math.min(...BILLING_TIERS.map((tier) => tier.ratePct));
export const BILLING_RATE_MAX = Math.max(...BILLING_TIERS.map((tier) => tier.ratePct));

export const BILLING_TERMS = {
  setupFee: 0,
  // 30-day cancellation term confirmed by Hamza, December 2026
  cancellationNoticeDays: 30,
  // Included with billing; ABA prior authorizations have a fair-use limit
  eligibilityChecksIncluded: true,
  priorAuthorizationsIncluded: true,
  abaPriorAuthFairUse: { perBcbaPerMonth: 10, overageEach: 4 },
  // Denial work costs nothing beyond the billing rate, including denials a practice's previous billing company left
  // open (while the payer's window is still open). Confirmed by Hamza, December 2026.
  denialManagementIncluded: true,
  priorBillerDenialsIncluded: true,
} as const;

// ── Credentialing (per application) ──────────────────────────
export const CREDENTIALING = {
  // Per payer application. CAQH upkeep, re-credentialing, and EFT/ERA setup are included (confirmed 2026-11-25).
  // Don't describe these fees as "charged after approval" on the site.
  commercial: 95,
  // Medicare and Medicaid
  government: 150,
  // Medicaid managed care (each MCO's separate application), confirmed by Hamza on 2026-11-25
  medicaidManagedCare: 95,
} as const;

// ── Standalone services (practices not on a billing plan) ─────
export const STANDALONE = {
  eligibilityCheck: 0.99,
  fullVob: 3.99,
  priorAuth: 3.99,
  priorAuthAba: 7.99,
  denialManagementPctOfRecovered: 4,
  oldArRecoveryPctOfRecovered: 4,
  oldArProjectMinimum: 150,
  monthlyMinimum: 99,
} as const;

// ── Fee for a month's collections ────────────────────────────
// Used by the worked examples and the fee calculator, so every example fee follows the tiers above.
// Under $40,000 is Starter, $40,000 to $150,000 is Growth, above $150,000 is Scale.
export function billingFee(collections: number) {
  const [starter, growth, scale] = BILLING_TIERS;
  const tier = collections < starter.maxCollections ? starter : collections <= growth.maxCollections ? growth : scale;
  const percentageFee = Math.round((collections * tier.ratePct) / 100);
  const minimum = "monthlyMinimum" in tier ? tier.monthlyMinimum : 0;
  return { tier, fee: Math.max(percentageFee, minimum), minimumApplies: percentageFee < minimum };
}

// ── Display helpers ──────────────────────────────────────────
export const formatPct = (value: number) => `${value.toFixed(2)}%`;
export const formatUsd = (value: number) =>
  Number.isInteger(value) ? `$${value.toLocaleString("en-US")}` : `$${value.toFixed(2)}`;
