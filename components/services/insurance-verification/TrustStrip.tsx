import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";

const STATS: StatItem[] = [
  { stat: "5", label: "Therapy Disciplines", desc: "Each one verified against its own benefit list" },
  { stat: "Call Ref", label: "On Every Summary", desc: "Each payer call logged with its reference number" },
  { stat: "Every Visit", label: "Coverage Re-Checked", desc: "Active coverage confirmed before each session" },
  { stat: COMPANY_STATS.ehrSystems, label: "EHR Systems", desc: "We work inside the one you already use" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
    </section>
  );
}
