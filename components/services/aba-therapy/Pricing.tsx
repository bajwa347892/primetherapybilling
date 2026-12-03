import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, billingFee, formatPct, formatUsd } from "@/config/pricing";

const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };
const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
const [STARTER] = BILLING_TIERS;

// ABA-only layout: a segmented rate bar, the BCBA authorization allowance as the centrepiece, and a sample invoice.
// Pricing rule for ABA pages: state the fair use (free prior auths per BCBA a month, then a fee each).
// The example invoice is worked out from config/pricing.ts, so it follows any price change.
const EXAMPLE = { bcbas: 3, collections: 110_000, priorAuths: 32 };
const EXAMPLE_FEE = billingFee(EXAMPLE.collections);
const INCLUDED_AUTHS = EXAMPLE.bcbas * perBcbaPerMonth;
const EXTRA_AUTHS = Math.max(EXAMPLE.priorAuths - INCLUDED_AUTHS, 0);
const EXTRA_AUTH_COST = EXTRA_AUTHS * overageEach;
const EXAMPLE_TOTAL = EXAMPLE_FEE.fee + EXTRA_AUTH_COST;

const SEGMENT_STYLES = [
  "bg-white text-[#591e60]",
  "bg-[#f4edf4] text-[#591e60]",
  "bg-[#591e60] text-white",
];

const SEGMENT_NOTES: Record<string, string> = {
  starter: `${formatUsd(STARTER.monthlyMinimum)} monthly minimum`,
  growth: "For growing ABA centers",
  scale: "Lowest published rate",
};

// ABA-specific inclusions, each already stated elsewhere on this page (Practice Types, Payer Rules, FAQ)
const INCLUDED = [
  `${formatUsd(BILLING_TERMS.setupFee)} setup`,
  "Eligibility checks for new clients",
  "BCBA and RBT unit pairing checks",
  "EVV matching on home sessions",
  "Authorization renewal tracking",
  "Dedicated account manager",
];

// SECTION 5B: ABA PRICING (after Practice Types, before Payer Rules)
export default function Pricing() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex justify-center mb-5 sm:mb-6">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Authorizations Included
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold text-center tracking-tight leading-[1.15] max-w-[1000px] mx-auto text-[#591e60] text-balance">
          <span className="text-[#d95959]">ABA Therapy Billing Pricing</span> With {perBcbaPerMonth} Free Prior Authorizations
          per&nbsp;BCBA
        </h2>

        <p className="max-w-[900px] mx-auto text-center leading-relaxed font-normal px-4 text-[18px] mt-[15px] mb-[30px] text-balance" style={BODY_COLOR}>
          ABA claims depend on authorizations, so Prime Therapy Billing builds them into your rate. Each BCBA on your team gets{" "}
          {perBcbaPerMonth} prior authorizations a month at no charge, and any request past that costs {formatUsd(overageEach)}.
          Billing itself runs from {formatPct(BILLING_RATE_MAX)} down to {formatPct(BILLING_RATE_MIN)} of monthly collections.
        </p>

        {/* Segmented rate bar: one strip, deeper colour as the rate drops */}
        <ul className="list-none m-0 p-0 mx-auto grid max-w-[1040px] grid-cols-1 md:grid-cols-3 overflow-hidden rounded-[16px] border border-[#591e60]/20 shadow-[0_10px_24px_-10px_rgba(89,30,96,0.35)]">
          {BILLING_TIERS.map((tier, index) => (
            <li key={tier.id} className={`flex flex-col items-center justify-center px-5 py-6 text-center ${SEGMENT_STYLES[index]} ${index > 0 ? "border-t md:border-t-0 md:border-l border-[#591e60]/15" : ""}`}>
              <p className="font-heading text-[15px] font-bold leading-[1.3]">{tier.range.replace("/mo", " a month")}</p>
              <p className={`font-heading mt-2 text-[40px] font-extrabold leading-none ${index === 2 ? "text-[#f5a5a5]" : "text-[#d95959]"}`}>
                {formatPct(tier.ratePct)}
              </p>
              <p className={`mt-2 text-[14px] font-medium ${index === 2 ? "text-white/80" : ""}`} style={index === 2 ? undefined : BODY_COLOR}>
                {SEGMENT_NOTES[tier.id]}
              </p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-8 grid max-w-[1040px] grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Authorization allowance */}
          <div className="flex flex-col rounded-[16px] border-2 border-[#591e60] bg-white px-6 py-7 sm:px-8">
            <div className="flex items-center gap-4">
              <span className="font-heading text-[64px] sm:text-[72px] font-extrabold leading-none text-[#d95959]">{perBcbaPerMonth}</span>
              <p className="font-heading text-[19px] sm:text-[20px] font-extrabold leading-[1.3] text-[#591e60] text-balance">
                Free prior authorizations per BCBA, every&nbsp;month
              </p>
            </div>
            <p className="mt-4 text-[15px] leading-[1.6]" style={BODY_COLOR}>
              A practice with {EXAMPLE.bcbas} BCBAs files up to {INCLUDED_AUTHS} requests a month at no charge. Initial
              requests and reauthorizations both count toward that allowance, and each one past it
              costs&nbsp;{formatUsd(overageEach)}.
            </p>
            <h3 className="font-heading mt-6 text-[17px] font-extrabold text-[#591e60]">Also in Your ABA Billing Rate</h3>
            <ul className="mt-3 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.4] text-[#333333]">
                  <span aria-hidden="true" className="mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Sample invoice */}
          <div className="flex flex-col rounded-[16px] bg-white px-6 py-7 sm:px-8 shadow-[0_16px_36px_-14px_rgba(89,30,96,0.45)]">
            <div className="flex items-baseline justify-between gap-3 border-b-2 border-[#591e60] pb-3">
              <h3 className="font-heading text-[19px] sm:text-[20px] font-extrabold text-[#591e60]">
                Sample Month for a {EXAMPLE.bcbas}&#8209;BCBA Center
              </h3>
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[#d95959]">Example</span>
            </div>
            <dl className="m-0 text-[15px]" style={BODY_COLOR}>
              {[
                ["Collections this month", formatUsd(EXAMPLE.collections)],
                [`Billing fee at ${formatPct(EXAMPLE_FEE.tier.ratePct)}`, formatUsd(EXAMPLE_FEE.fee)],
                [`${INCLUDED_AUTHS} prior authorizations (included)`, formatUsd(0)],
                [`${EXTRA_AUTHS} extra authorizations at ${formatUsd(overageEach)}`, formatUsd(EXTRA_AUTH_COST)],
                ["Eligibility checks", formatUsd(0)],
                ["Setup", formatUsd(BILLING_TERMS.setupFee)],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#591e60]/20 py-2.5">
                  <dt>{label}</dt>
                  <dd className="m-0 font-semibold tabular-nums text-[#591e60]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex items-baseline justify-between gap-4 pt-4">
              <span className="font-heading text-[17px] font-extrabold text-[#591e60]">Total for the month</span>
              <span className="font-heading text-[30px] font-extrabold leading-none tabular-nums text-[#d95959]">{formatUsd(EXAMPLE_TOTAL)}</span>
            </div>
          </div>
        </div>

        <div className="font-body mx-auto mt-10 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Price My ABA Practice
          </Link>
        </div>
      </div>
    </section>
  );
}
