import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, CREDENTIALING, billingFee, formatPct, formatUsd } from "@/config/pricing";

const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };
const [STARTER] = BILLING_TIERS;

// Collections below which the Starter minimum is higher than the percentage fee, rounded to the nearest $100
const MINIMUM_BREAKPOINT = Math.round(STARTER.monthlyMinimum / (STARTER.ratePct / 100) / 100) * 100;

// Mental-health-only layout: a table of practice examples, so the price reads in terms of a real caseload.
// Example fees come from billingFee() in config/pricing.ts.
const EXAMPLES = [
  {
    id: "solo",
    practice: "Solo LCSW or LPC",
    detail: `The minimum applies below about ${formatUsd(MINIMUM_BREAKPOINT)} collected.`,
    collections: 12_000,
  },
  {
    id: "group",
    practice: "Group practice with 6 clinicians",
    detail: "Mostly 90837 and 90834 sessions across several payers.",
    collections: 60_000,
  },
  {
    id: "multi",
    practice: "Multi‑location behavioral health group",
    detail: "Collections and denials reported by location.",
    collections: 180_000,
  },
];

// Mental-health-specific inclusions, each stated elsewhere on this page (Why Prime, Payer Rules)
const INCLUDED = [
  `${formatUsd(BILLING_TERMS.setupFee)} setup`,
  "Eligibility checks before intake",
  "Prior authorizations",
  "Carve‑out payer routing",
  "A BAA signed before access",
  "Dedicated account manager",
];

// SECTION 4B: MENTAL HEALTH PRICING (after Why Prime, whose first card promises a published rate)
export default function Pricing() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              What Practices Pay
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-balance">
            <span className="text-[#d95959]">Mental Health Billing Rates</span> for Solo Clinicians and Group&nbsp;Practices
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] text-balance" style={BODY_COLOR}>
            Your rate depends on what the practice collects each month, from {formatPct(BILLING_RATE_MAX)} for smaller caseloads
            down to {formatPct(BILLING_RATE_MIN)} for large groups. Below {formatUsd(STARTER.maxCollections)} in monthly collections, the fee has a{" "}
            {formatUsd(STARTER.monthlyMinimum)} floor, which matters most to solo&nbsp;clinicians.
          </p>
        </div>

        {/* Example table. From md up it reads as four columns; on phones each row becomes a labelled card */}
        <div role="table" aria-label="Example mental health billing fees" className="mx-auto max-w-[1040px] overflow-hidden rounded-[14px] shadow-[0_14px_32px_-14px_rgba(89,30,96,0.4)]">
          <div role="row" className="hidden md:grid grid-cols-[1.7fr_1fr_0.7fr_1fr] gap-4 bg-[#591e60] px-6 py-4 text-left">
            {["Practice", "Monthly collections", "Rate", "Monthly fee"].map((label) => (
              <span key={label} role="columnheader" className="font-heading text-[15px] font-bold text-white">
                {label}
              </span>
            ))}
          </div>

          {EXAMPLES.map((row, index) => {
            const { tier, fee, minimumApplies } = billingFee(row.collections);
            return (
              <div
                key={row.id}
                role="row"
                className={`grid grid-cols-2 md:grid-cols-[1.7fr_1fr_0.7fr_1fr] gap-x-4 gap-y-3 px-5 py-5 md:px-6 md:items-center text-left bg-white ${index > 0 ? "border-t border-[#591e60]/10" : ""}`}
              >
                <div role="cell" className="col-span-2 md:col-span-1">
                  <h3 className="font-heading text-[18px] font-extrabold leading-[1.3] text-[#591e60]">{row.practice}</h3>
                  <p className="mt-1 text-[14px] leading-[1.5]" style={BODY_COLOR}>{row.detail}</p>
                </div>
                <div role="cell">
                  <span className="md:hidden block text-[12px] font-semibold uppercase tracking-wide text-[#591e60]/70">Collections</span>
                  <span className="text-[16px] font-semibold tabular-nums text-[#333333]">{formatUsd(row.collections)}</span>
                </div>
                <div role="cell">
                  <span className="md:hidden block text-[12px] font-semibold uppercase tracking-wide text-[#591e60]/70">Rate</span>
                  <span className="text-[16px] font-semibold tabular-nums text-[#333333]">{formatPct(tier.ratePct)}</span>
                </div>
                <div role="cell" className="col-span-2 md:col-span-1">
                  <span className="md:hidden block text-[12px] font-semibold uppercase tracking-wide text-[#591e60]/70">Monthly fee</span>
                  <span className="font-heading text-[26px] font-extrabold leading-none tabular-nums text-[#d95959]">{formatUsd(fee)}</span>
                  {minimumApplies && <span className="ml-2 text-[13px] font-medium" style={BODY_COLOR}>monthly minimum</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Inclusions as a chip row under the table */}
        <div className="mx-auto mt-8 max-w-[1040px] text-center">
          <h3 className="font-heading text-[20px] font-extrabold text-[#591e60]">
            Included at <span className="text-[#d95959]">Every Rate</span>
          </h3>
          <ul className="mt-4 list-none m-0 p-0 flex flex-wrap justify-center gap-3">
            {INCLUDED.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 rounded-full border border-[#591e60]/25 bg-[#fbf6fa] px-4 py-2 text-[15px] font-semibold text-[#591e60]">
                <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="#d95959" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.2 5 8.5l4.5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[16px] leading-[1.6]" style={BODY_COLOR}>
            <Link href="/insurance-credentialing-for-therapists" className="font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]">
              Credentialing
            </Link>{" "}
            for clinicians you hire starts at {formatUsd(CREDENTIALING.commercial)} per commercial&nbsp;plan.
          </p>
        </div>

        <div className="font-body mx-auto mt-8 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Find My Mental Health Billing Rate
          </Link>
        </div>
      </div>
    </section>
  );
}
