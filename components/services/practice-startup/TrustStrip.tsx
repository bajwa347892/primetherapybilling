import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "5", label: "Therapy Disciplines", desc: "PT, OT, SLP, ABA, and mental health launched by one team" },
  { stat: "9", label: "Launch Steps Covered", desc: "From entity setup to first claim, all handled for you" },
  { stat: "98.7%", label: "Clean Claim Rate", desc: "Claims accepted on first submission across Prime accounts" },
  { stat: "50+", label: "EHR Systems", desc: "Billing set up inside the system you already use" },
];

// SECTION 2: TRUST STRIP
// The shared stats panel used under every service-page hero, then its source line.
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
      {/* The date range behind the clean claim rate goes into this line once it's confirmed */}
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center text-[13px] leading-[1.5] text-[#591e60]">
        Clean claim rate from Prime Therapy Billing client claims. EHR count from systems Prime currently bills in.
      </p>
    </section>
  );
}
