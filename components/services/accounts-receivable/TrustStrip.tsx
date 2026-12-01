import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "Daily", label: "Rejection Check", desc: "Clearinghouse 999 and 277CA reports" },
  { stat: "Weekly", label: "Aging Review", desc: "Every open claim, by payer and age" },
  { stat: "Day 60", label: "Filing Limit Check", desc: "Claims the payer hasn't accepted yet" },
  { stat: "2", label: "Deadlines per Claim", desc: "Filing limit and appeal window" },
];

// SECTION 2: TRUST STRIP (heading over the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center text-[13px] leading-[1.5] text-[#591e60]">
        These checks run on every account we manage.
      </p>
    </section>
  );
}
