import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "Per Visit", label: "Units Counted", desc: "Each session checked against the approved count and end date" },
  { stat: "30 Days", label: "Reauth Lead Time", desc: "Reauths filed before the end date, earlier where payers ask" },
  { stat: "7-Day Rule", label: "Deadline Watch", desc: "Plan deadline logged for each MA and Medicaid request" },
  { stat: "Same Day", label: "Approval Logged", desc: "Dates and units entered when the letter arrives" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <h2 className="sr-only">The Clock Our Team Keeps on Each Therapy Authorization</h2>
      <StatsPanel items={STATS} animated className="font-body" />
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center text-[13px] leading-[1.5] text-[#591e60]">
        Day counts are our service targets. The 7-day rule is the federal deadline for standard Medicare Advantage and Medicaid
        decisions, not our turnaround.
      </p>
    </section>
  );
}
