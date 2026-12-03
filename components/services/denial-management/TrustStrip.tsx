import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { STANDALONE } from "@/config/pricing";
import { COMPANY_STATS } from "@/config/stats";

const STATS: StatItem[] = [
  { stat: `${STANDALONE.denialManagementPctOfRecovered}%`, label: "Of Recovered Payments", desc: "Standalone denial work, charged on what's paid" },
  // Change Healthcare 2020 Revenue Cycle Denials Index (102 million claims); no live URL since the Optum acquisition, so the source is named in text
  { stat: "86%", label: "Denials Avoidable", desc: "Potentially avoidable, per Change Healthcare's 2020 index" },
  { stat: COMPANY_STATS.cleanClaimRate, label: "Clean Claim Rate", desc: "Fewer denials to work in the first place" },
  { stat: "Monthly", label: "Denial Review Call", desc: "With your dedicated specialist" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
    </section>
  );
}
