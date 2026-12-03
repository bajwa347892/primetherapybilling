import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";

const STATS: StatItem[] = [
  { stat: "12 Months", label: "Medicare Filing Limit", desc: "From the date of service, after which Medicare won't pay" },
  { stat: "Daily", label: "Rejection Check", desc: "Clearinghouse 999 and 277CA reports" },
  { stat: "Weekly", label: "Aging Review", desc: "Every open claim, by payer and age" },
  { stat: COMPANY_STATS.payers, label: "Payers Worked", desc: "Each with its own filing limit and appeal window" },
];

// SECTION 2: TRUST STRIP (heading over the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
    </section>
  );
}
