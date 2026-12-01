import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "5", label: "Therapy Disciplines", desc: "Each one verified against its own benefit list" },
  { stat: "48 Hrs", label: "VOB Turnaround", desc: "Our standard target from scheduling to summary" },
  { stat: "Every Visit", label: "Coverage Re-Checked", desc: "Active coverage confirmed before each session" },
  { stat: "50+", label: "EHR Systems", desc: "We work inside the one you already use" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
        Turnaround is our standard service target. The EHR count covers the systems our team works in today.
      </p>
    </section>
  );
}
