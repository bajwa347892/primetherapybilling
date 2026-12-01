import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

// Figures come from config/stats.ts and config/pricing.ts. The descriptions are written for mental health practices,
// so the strip doesn't repeat the homepage or medical billing wording. Pricing rule: "from" the lowest rate only.
const SAMPLE_SESSION = 150;
const SESSION_COST = formatUsd(Math.round(SAMPLE_SESSION * BILLING_RATE_MIN) / 100);

const STATS: StatItem[] = [
  {
    stat: COMPANY_STATS.cleanClaimRate,
    label: "Clean Claim Rate",
    desc: "Psychotherapy and evaluation claims accepted on first submission.",
  },
  {
    stat: formatPct(BILLING_RATE_MIN),
    label: "Starting Billing Rate",
    desc: `About ${SESSION_COST} on a ${formatUsd(SAMPLE_SESSION)} psychotherapy session.`, // non-breaking space keeps "session." off a line of its own
  },
  {
    stat: formatUsd(BILLING_TERMS.setupFee),
    label: "Setup Fee",
    desc: "Your first mental health claims go out with no setup charge.",
  },
  {
    // The EHRs named here are the ones the site already lists as supported (homepage and medical billing page)
    stat: COMPANY_STATS.ehrSystems,
    label: "EHR Systems Supported",
    desc: "Including SimplePractice, TherapyNotes, and Valant, so you keep the system you chart in.",
  },
];

// SECTION 2: STATS
export default function Stats() {
  return <StatsPanel items={STATS} animated />;
}
