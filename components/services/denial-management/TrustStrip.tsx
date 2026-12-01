import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "5", label: "Therapy Disciplines", desc: "PT, OT, SLP, ABA, and mental health" },
  { stat: "48 Hrs", label: "Denial Triage", desc: "From remittance to coded denial" },
  { stat: "Monthly", label: "Denial Review Call", desc: "With your dedicated specialist" },
  { stat: "BAA", label: "Signed First", desc: "Before any patient data reaches us" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center text-[13px] leading-[1.5] text-[#591e60]">
        The 48-hour triage time is our standard service target.
      </p>
    </section>
  );
}
