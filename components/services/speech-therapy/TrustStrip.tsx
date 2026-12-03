import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

const STATS: StatItem[] = [
  { stat: COMPANY_STATS.cleanClaimRate, label: "Clean Claim Rate", desc: "Every SLP claim checked before submission" },
  { stat: `From ${formatPct(BILLING_RATE_MIN)}`, label: "Transparent Pricing", desc: "Of monthly collections, with no setup fee" },
  { stat: COMPANY_STATS.ehrSystems, label: "EHR Systems", desc: "Billing runs inside the EHR you already use" },
  { stat: "10", label: "New 2027 SLP Codes", desc: "Every 92507 session mapped to 92654 through 92663" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
    </section>
  );
}
