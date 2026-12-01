// Company figures shown across the site (stats bars, trust strips, CTAs). Change a number here and
// every section that shows it updates. Figures marked PENDING still need their supporting data on file.
// 500+ practices and 900+ payers approved by the client, November 2026.

export const COMPANY_STATS = {
  practices: "500+",
  cleanClaimRate: "98.7%",
  // PENDING: the date range the clean claim rate was measured over, e.g. "January to October 2026".
  // While empty, the source line reads without a period.
  cleanClaimRatePeriod: "",
  payers: "900+",
  ehrSystems: "50+",
} as const;

// Source line shown under any section that displays the clean claim rate
export const CLEAN_CLAIM_SOURCE = COMPANY_STATS.cleanClaimRatePeriod
  ? `*Clean claim rate across Prime Therapy Billing accounts, ${COMPANY_STATS.cleanClaimRatePeriod}.`
  : "*Clean claim rate across Prime Therapy Billing accounts.";
