import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import StatsBarForm from "@/components/home/StatsBarForm";
import { COMPANY_STATS } from "@/config/stats";

const STATS: StatItem[] = [
  {
    stat: COMPANY_STATS.practices,
    label: "Therapy Practices",
    desc: "Practices billed nationwide across all five therapy specialties.",
  },
  {
    stat: COMPANY_STATS.cleanClaimRate,
    label: "Clean Claim Rate",
    desc: "Claims accepted on first submission, with no correction or resubmission.",
  },
  {
    stat: COMPANY_STATS.payers,
    label: "Payers",
    desc: "Commercial, Medicare, Medicaid, and managed care plans across all 50 states.",
  },
  {
    stat: COMPANY_STATS.ehrSystems,
    label: "EHR Systems",
    desc: "Billing runs inside the software your clinicians already document in.",
  },
];

// SECTION 2: STATS BAR
export default function StatsBar() {
  return (
    <>
      <StatsPanel items={STATS} className="!bg-white" variant="soft" animated wideDescriptions />
      <StatsBarForm />
    </>
  );
}
