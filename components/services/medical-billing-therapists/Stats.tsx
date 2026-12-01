import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

// Figures come from config/stats.ts and config/pricing.ts. Two of the four differ from the homepage stats bar
// (practices and EHR systems there), so the two pages don't repeat the same strip.
const STATS: StatItem[] = [
  {
    stat: COMPANY_STATS.cleanClaimRate,
    label: "Clean Claim Rate",
    desc: "Claims accepted on first submission across Prime Therapy Billing accounts.",
  },
  {
    stat: COMPANY_STATS.payers,
    label: "Payers Billed",
    desc: "Commercial plans, Medicare, Medicaid, and managed care in all 50 states.",
  },
  {
    stat: formatPct(BILLING_RATE_MIN),
    label: "Starting Billing Rate",
    desc: "Your exact rate is set by monthly collections and confirmed in writing.",
  },
  {
    stat: formatUsd(BILLING_TERMS.setupFee),
    label: "Setup Fee",
    desc: "Eligibility checks and prior authorizations come included.",
  },
];

// SECTION 2: STATS
export default function Stats() {
  return <StatsPanel items={STATS} animated />;
}
