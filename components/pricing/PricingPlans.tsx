import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_TERMS, BILLING_TIERS, billingFee, formatPct, formatUsd } from "@/config/pricing";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
const [STARTER, GROWTH, SCALE] = BILLING_TIERS;

// Worked-example collections per tier. They differ from the PT ($30k/$90k/$200k), mental health ($12k/$60k/$180k),
// and ABA ($110k) examples, and every fee is worked out by billingFee() from config/pricing.ts.
const EXAMPLES: Record<string, number> = { starter: 25_000, growth: 75_000, scale: 250_000 };

// One sentence per card. Each is phrased differently so the three cards don't read as a template.
const describe = (id: string, minimum: number | undefined) => {
  const collections = EXAMPLES[id];
  const fee = formatUsd(billingFee(collections).fee);
  if (id === "starter") {
    return `For solo therapists and practices still building a caseload. A ${formatUsd(minimum ?? 0)} monthly minimum applies, and a ${formatUsd(collections)} month costs ${fee}.`;
  }
  if (id === "growth") {
    return `For group practices adding clinicians and payers. Collect ${formatUsd(collections)} in a month and your billing fee is ${fee}.`;
  }
  return `For multi-location groups and large practices. This is the lowest published rate, so ${formatUsd(collections)} in collections means a ${fee} fee.`;
};

// SECTION 2: THERAPY BILLING COST BY MONTHLY COLLECTIONS (right after the hero, so the answer continues by practice size)
export default function PricingPlans() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col items-center justify-center overflow-hidden">
      <div className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
        Your Monthly Rate
      </div>

      <h2 className="font-heading max-w-[1100px] text-[#591e60] text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-center text-balance">
        Transparent Therapy Billing Costs With <span className="text-[#d95959]">No Hidden&nbsp;Charges</span>
      </h2>

      <p className="font-body max-w-[900px] text-center text-[18px] leading-relaxed font-normal mt-[15px] mb-12 sm:mb-14 px-2 text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
        Prime Therapy Billing works out your fee from the money your practice collected that month. Under{" "}
        {formatUsd(STARTER.maxCollections)} is billed at {formatPct(STARTER.ratePct)} with a {formatUsd(STARTER.monthlyMinimum)} minimum,{" "}
        {formatUsd(GROWTH.minCollections)} to {formatUsd(GROWTH.maxCollections)} at {formatPct(GROWTH.ratePct)}, and anything above{" "}
        {formatUsd(SCALE.minCollections)} at {formatPct(SCALE.ratePct)}. When collections cross into another band, that month&apos;s
        fee uses the new rate. Eligibility checks and prior authorizations are part of the rate, with the ABA allowance noted under
        the&nbsp;cards.
      </p>

      <ul className="list-none m-0 w-full max-w-[1120px] grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-5 lg:gap-x-6 px-2 xl:px-0 justify-items-center">
        {BILLING_TIERS.map((tier) => (
          <li key={tier.id} className="relative w-full max-w-[420px] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative h-full bg-white rounded-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-purple-50/60 pt-9 pb-6 px-6 flex flex-col">
              <div className="absolute -top-4 right-0 z-20">
                <p className="font-heading min-w-[170px] text-center bg-[#591e60] text-white text-[16px] font-bold italic tracking-wide px-6 py-2.5 rounded-[12px] shadow-[0_12px_22px_rgba(40,10,48,0.45)] border border-[#66266e]">
                  {formatPct(tier.ratePct)} of collections
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <p className="font-heading mb-1 text-[13px] font-bold uppercase tracking-[0.14em] text-[#591e60]">{tier.name}</p>
                <h3 className="font-heading text-[22px] text-[#C05745] font-bold italic leading-snug md:max-lg:min-h-[4.125em]">
                  {tier.range.replace("/mo", "")}
                  <br />
                  a month
                </h3>
              </div>

              <p className="font-body mt-4 text-[16px] text-gray-700 leading-relaxed font-normal text-left">
                {describe(tier.id, "monthlyMinimum" in tier ? tier.monthlyMinimum : undefined)}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="font-body mt-10 max-w-[820px] text-center text-[16px] leading-relaxed text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
        At every tier, each BCBA on an ABA team gets {perBcbaPerMonth} free prior authorizations monthly, and extras
        are {formatUsd(overageEach)}&nbsp;apiece.
      </p>

      <div className="font-body mt-8 w-full max-w-[320px]">
        <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
          Get My Rate in Writing
        </Link>
      </div>
    </section>
  );
}
