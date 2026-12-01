import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

// Figures come from config/stats.ts and config/pricing.ts. The 3% to 8% range is the published range of competitor ABA
// billing rates found in research (2026-11-25). Card 3 states the ABA prior auth fair-use limit honestly: free up to the
// limit, then a per-authorization fee.
const STATS: StatItem[] = [
  {
    stat: COMPANY_STATS.cleanClaimRate,
    label: "Clean Claim Rate",
    desc: "ABA claims accepted on first submission, with units and modifiers checked.",
  },
  {
    stat: formatPct(BILLING_RATE_MIN),
    label: "Starting Billing Rate",
    desc: "The lowest published tier, below the 3% to 8% common in ABA\u00a0billing.",
  },
  {
    stat: `${perBcbaPerMonth}`,
    label: "Free Prior Auths per BCBA",
    desc: `Included in your rate each month, with ${formatUsd(overageEach)} apiece beyond\u00a0that.`,
  },
  {
    stat: COMPANY_STATS.ehrSystems,
    label: "Platforms Supported",
    desc: "Including CentralReach, Rethink, and Motivity, so session data stays in your\u00a0system.",
  },
];

// SECTION 2: STATS
export default function Stats() {
  return <StatsPanel items={STATS} animated />;
}
