import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

// Figures come from config/stats.ts and config/pricing.ts. Approval-time estimates and follow-up cadences are left
// out until operations confirms them.
export const STATS: StatItem[] = [
  {
    stat: "50",
    label: "States Covered",
    desc: "Credentialing with payers in every state where your clinicians are licensed.",
  },
  {
    stat: formatUsd(CREDENTIALING.commercial),
    label: "Starting Price per Payer",
    desc: "Commercial credentialing starts at this price, with every rate published.",
  },
  {
    stat: "1",
    label: "Dedicated Account Manager",
    desc: "One account manager follows up with each payer to expedite your enrollment.",
  },
  {
    stat: COMPANY_STATS.payers,
    label: "Payers Filed",
    desc: "Commercial, Medicare, Medicaid, and managed care nationwide.",
  },
];

// SECTION 2: STATS
export default function Stats() {
  return <StatsPanel items={STATS} animated />;
}
