import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

// Figures come from config/stats.ts and config/pricing.ts. The 4% to 8% range is published competitor PT billing
// pricing (research, 2026-11-25). Descriptions are written for PT so the strip doesn't repeat other pages.
const STATS: StatItem[] = [
  {
    stat: formatPct(BILLING_RATE_MIN),
    label: "Starting Billing Rate",
    desc: "Well under the 4% to 8% that physical therapy billers typically\u00a0charge.",
  },
  {
    stat: formatUsd(BILLING_TERMS.setupFee),
    label: "Setup Fee",
    desc: "Your first PT claims go out with nothing charged to\u00a0start.",
  },
  {
    stat: COMPANY_STATS.cleanClaimRate,
    label: "Clean Claim Rate",
    desc: "Unit counts and modifiers get verified, so PT claims pass the payer's first\u00a0review.",
  },
  {
    stat: COMPANY_STATS.ehrSystems,
    label: "Platforms Supported",
    desc: "Including WebPT, Prompt, and Raintree, so your PTs keep documenting where they do\u00a0now.",
  },
];

// SECTION 2: STATS
export default function Stats() {
  return <StatsPanel items={STATS} animated className="font-body" />;
}
