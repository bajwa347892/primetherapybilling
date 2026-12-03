import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

export const STATS: StatItem[] = [
  { stat: `From ${formatPct(BILLING_RATE_MIN)}`, label: "Of Monthly Collections", desc: "" },
  { stat: "4", label: "Medicare Checks per Claim", desc: "" },
  { stat: COMPANY_STATS.cleanClaimRate, label: "Clean Claim Rate", desc: "" },
  { stat: formatUsd(BILLING_TERMS.setupFee), label: "Setup Fee", desc: "" },
];

// SECTION 2: PROOF STRIP (the shared stats panel used under every service-page hero)
export default function Stats() {
  return <StatsPanel items={STATS} animated className="font-body [&_span:empty]:hidden" />;
}
