import { Eyebrow, H2 } from "./shared";
import { BILLING_TIERS, billingFee, formatPct, formatUsd } from "@/config/pricing";

// Worked example for three offices, from config/pricing.ts: the rate and fee follow the tiers
const [, GROWTH] = BILLING_TIERS;
const EXAMPLE_COLLECTIONS = 120_000;
const EXAMPLE = billingFee(EXAMPLE_COLLECTIONS);

const OFFICE_MAP = [
  "Service facility address and NPI for every payer",
  "Place of service per visit: 11 for office, 10 or 02 for telehealth, 12 for home, 03 for school",
  "Payer contracts, fee schedules, and Medicaid location records tied to the right site",
  "New offices added to Medicare in PECOS within 30 days and to commercial rosters before opening day",
  "Collections, denials, and AR days reported by office as well as by clinician",
];

// SECTION 6: MULTI-LOCATION
// One full-width white card: the example on top, then the office map with the coral pricing card beside it
export default function MultiLocation() {
  return (
    <section id="multi-location" className="font-body scroll-mt-[110px] w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <Eyebrow>Two offices or twenty</Eyebrow>
        </div>
        <H2 className="text-center max-w-[1000px] mb-3 sm:mb-4">
          The Best Medical Billing Service for <span className="text-[#d95959]">Multi-Location</span> Therapy Practices
        </H2>
        <p className="max-w-[1200px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6] mb-10 sm:mb-14">
          A second office doubles the places a claim can go wrong. Each site needs its own setup with every payer, and a mistake at one office can hide inside the group&apos;s totals. We build each office&apos;s setup before its first claim, then report results by site.
        </p>

        <div className="w-full">

          <div className="flex flex-col gap-6">
            {/* Example and office map in one full-width card, stacked */}
            <div className="rounded-[12px] bg-white border border-[#ece3ee] shadow-[0_24px_60px_-30px_rgba(40,10,48,0.25)] p-7 sm:p-10 flex flex-col">
              {/* Example */}
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] mb-4">
                What a Two-Office Setup Looks Like
              </h3>
              <p className="text-[16px] leading-[1.7] text-[#333333]">
                Say your group runs one office in each of two counties, and both bill the same Medicaid managed care plan. Many plans load each service location separately in their provider file. A claim from the second office that carries the first office&apos;s address can deny, even when the clinician and the code are both right.
              </p>

              <div className="my-7 sm:my-8 border-t border-[#ece3ee]" aria-hidden="true" />

              {/* Office map on the left, coral pricing card on the right (stacked on phones and tablets) */}
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] gap-8 lg:gap-10 lg:items-center">
                <div>
                  <h4 className="font-heading text-[20px] font-semibold leading-[1.3] text-[#591e60] mb-5">
                    Here&apos;s what we map for each office:
                  </h4>
                  <ol className="space-y-4">
                    {OFFICE_MAP.map((item, i) => (
                      <li key={item} className="flex gap-4">
                        <span className="shrink-0 font-heading text-[14px] font-normal text-[#d95959] w-6 pt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[16px] leading-[1.6] text-[#333333]">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Pricing card */}
                <div className="relative overflow-hidden rounded-[12px] bg-white border-2 border-[#d95959] p-6 sm:p-7 flex flex-col gap-4">
                  <div className="relative shrink-0" aria-hidden="true">
                    <p className="font-heading font-extrabold text-[48px] sm:text-[52px] leading-none tracking-tight text-[#d95959]">{formatUsd(EXAMPLE.fee)}</p>
                    <p className="text-[14px] text-[#333333]/80 mt-1.5">a month for 3 offices</p>
                  </div>
                  <p className="relative text-[16px] md:text-[18px] leading-[1.65] font-normal text-[#333333]">
                    A new office adds collections, not fees. Once combined collections reach <span className="font-semibold text-[#591e60]">{formatUsd(GROWTH.minCollections)}</span> a month, the whole group moves to the <span className="font-semibold text-[#591e60]">{formatPct(GROWTH.ratePct)}</span> rate. Three offices with 14 clinicians collecting <span className="font-semibold text-[#591e60]">{formatUsd(EXAMPLE_COLLECTIONS)}</span> a month pay <span className="font-semibold text-[#591e60]">{formatUsd(EXAMPLE.fee)}</span>, with no per-office or per-clinician fee.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
