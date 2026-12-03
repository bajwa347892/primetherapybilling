import { altFromSrc } from "@/utils/altFromSrc";
import Image from "next/image";
import Link from "next/link";
import RateChart from "@/components/services/occupational-therapy/RateChart";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

const COMPARISON = [
  {
    factor: "Cost",
    inHouse: "Salary, benefits, software, and clearinghouse fees, paid whether claims pay or not",
    prime: `From ${formatPct(BILLING_RATE_MIN)} of collections, set by your volume, with no cost on a claim that never pays`,
  },
  { factor: "SLP rules", inHouse: "One person keeping up with GN, KX, the 2027 timed codes, and every payer update", prime: "A therapy-only team billing SLP claims every day" },
  { factor: "Software", inHouse: "You buy and run billing software", prime: "Billing runs inside your current EHR, with no platform fee" },
  { factor: "Coverage", inHouse: "Billing stalls during PTO, sick days, or turnover", prime: "A dedicated specialist backed by a full team" },
  { factor: "Denials and AR", inHouse: "Worked when time allows", prime: "Denials and AR worked on a set schedule, with the status in your monthly report" },
  { factor: "Start and exit", inHouse: "Weeks to hire and train", prime: "No hiring or training, and you can cancel with 30 days' notice" },
];

const H3 = "font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]";

function Cross() {
  return (
    <svg aria-hidden="true" className="mt-[3px] h-5 w-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  );
}

// SECTION 11: PRICING
// 1. In-house biller vs Prime as a comparison table, with the Prime column raised as a purple card.
// 2. Rates by monthly collections: heading and animated rate chart on the left,
// 3. what every tier includes and what never appears on the invoice on the right, then the link to the full pricing page.
export default function Pricing() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="SLP Billing Pricing"
          heading={
            <>
              Affordable <Accent>Speech Therapy Billing Outsourcing</Accent> With Transparent Pricing
            </>
          }
          // Two lines on desktop (1280px and up): a 1100px-wide box, centred even though it is wider than the intro box; it wraps normally on smaller screens
          intro={
            <span className="xl:relative xl:left-1/2 xl:inline-block xl:w-[1100px] xl:-translate-x-1/2">
              {`Speech therapy billing costs a percentage of what you collect, starting at ${formatPct(BILLING_RATE_MIN)} and set by your monthly volume. Prime Therapy Billing bills therapy claims only, so the fee comes out of collected revenue and a claim that never pays costs you nothing.`}
            </span>
          }
        />

        {/* 1. In-house biller vs Prime Therapy Billing */}
        <h3 className={`${H3} mb-6 text-center`}>In-house billing vs Prime Therapy Billing</h3>
        {/* Laptops and up: a three-column table on one white panel with a soft shadow (no row stripes).
            Below 1024px each factor becomes its own "versus" card (factor, the in-house answer,
            then Prime's answer), two side by side on tablets, so the Prime column is never cut off. */}
        <div className="lg:rounded-[12px] lg:bg-white lg:px-2 lg:pb-4 lg:shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-[18%_minmax(0,1fr)_minmax(0,1fr)] lg:gap-0">
            {/* Header row (table only) */}
            <div className="hidden lg:block" />
            <div className="font-heading hidden lg:block px-6 pb-4 pt-6 text-[17px] font-bold text-[#591e60]/70">In-house SLP biller</div>
            <div className="font-heading hidden lg:block px-6 pb-4 pt-6 text-[17px] font-bold text-[#591e60]">Prime Therapy Billing</div>

            {COMPARISON.map((row) => {
              return (
                <div
                  key={row.factor}
                  className="flex flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_10px_28px_-16px_rgba(89,30,96,0.35)] lg:contents"
                >
                  <div className={`font-heading px-5 py-3.5 lg:py-2.5 text-[18px] lg:text-[16px] font-extrabold text-[#591e60] bg-[#fbf6fa] lg:bg-transparent`}>
                    {row.factor}
                  </div>
                  <div className={`flex gap-3 px-5 lg:px-6 py-3.5 lg:py-2.5 text-[16px] leading-[1.55] text-gray-600`}>
                    <Cross />
                    <span>
                      <span className="lg:hidden mb-0.5 block font-heading text-[12px] font-bold uppercase tracking-wider text-gray-500">In-house biller</span>
                      {row.inHouse}
                    </span>
                  </div>
                  <div className={`flex flex-1 gap-3 bg-white px-5 lg:px-6 py-4 lg:py-2.5 text-[16px] font-medium leading-[1.55] text-[#333333] lg:bg-transparent`}>
                    <svg aria-hidden="true" className="mt-[3px] h-5 w-5 shrink-0 text-[#d95959]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12.5 4.5 4.5L19 7" />
                    </svg>
                    <span>
                      <span className="lg:hidden mb-0.5 block font-heading text-[12px] font-bold uppercase tracking-wider text-[#d95959]">Prime Therapy Billing</span>
                      {row.prime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Rates by monthly collections */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-center gap-x-12 gap-y-4 rounded-[16px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] p-5 sm:p-8 lg:p-10">
          <h3 className={`${H3} col-span-full text-center text-[28px]!`}>SLP Billing Rates by Monthly Collections</h3>
          <RateChart label="SLP billing rate" />

          {/* 3. Included and never charged */}
          <div className="mt-4 lg:mt-0 flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <Image src="/icons/faq/included.webp" alt={altFromSrc("/icons/faq/included.webp")} aria-hidden="true" width={72} height={72} className="h-[72px] w-[72px] shrink-0 object-contain" />
            <div>
              <h3 className={H3}>Included at Every Tier</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#333333]">
                Unlimited eligibility checks and prior authorizations, claim scrubbing, ERA payment posting, denials, AR follow-up,
                patient statements, and monthly reporting.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Image src="/icons/pricing-page/no%20hidden%20costs/1%20Setup%20Fees.webp" alt={altFromSrc("/icons/pricing-page/no%20hidden%20costs/1%20Setup%20Fees.webp")} aria-hidden="true" width={72} height={72} className="h-[72px] w-[72px] shrink-0 object-contain" />
            <div>
              <h3 className={H3}>Never on Your Invoice</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#333333]">
                No setup, per-verification, platform, or termination fees. Cancel with 30 days&apos; notice. Credentialing has its own
                pricing.
              </p>
            </div>
          </div>
          </div>

          {/* Link to the full pricing page, inside the panel along its bottom */}
          <div className="col-span-full mt-6 flex justify-center">
            <Link
              href="/pricing"
              className="btn-hover [--btn-hover-ring:transparent]! inline-flex items-center justify-center gap-3 rounded-lg border-2 border-[#591e60] bg-white px-6 min-h-[48px] font-semibold text-[16px] text-[#591e60] transition-colors"
            >
              Compare All Pricing Tiers <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
