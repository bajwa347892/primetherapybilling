import { altFromSrc } from "@/utils/altFromSrc";
import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import RateChart from "./RateChart";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";
import { BILLING_RATE_MIN, BILLING_TIERS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

const [STARTER] = BILLING_TIERS;

// Paste the switching card's image link here; until then a dashed placeholder holds its place
const SECTION_IMAGE = "/cards%20imgs/Occupational%20Therapy%20Billing/OT%20Billing%20Pricing/Switching%20From%20Another%20Biller.webp";

// Paste each point's icon image link into `icon`; until then an empty dashed slot holds its place in the circle
const DETAILS = [
  {
    title: "Included at Every Tier",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/OT%20Billing%20Pricing/Included%20at%20Every%20Tier.webp",
    good: true,
    text: "Unlimited eligibility checks and prior authorizations, claim scrubbing, ERA payment posting, denials, AR follow-up, patient statements, and monthly reporting.",
  },
  {
    title: "Never on Your Invoice",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/OT%20Billing%20Pricing/Never%20on%20Your%20Invoice.webp",
    good: false,
    text: `No setup fee, no per-verification or per-authorization charges, and no platform fees. The Starter tier, for OT clinics collecting below ${formatUsd(STARTER.maxCollections)} monthly, has a ${formatUsd(STARTER.monthlyMinimum)} minimum.`,
  },
  {
    title: "Credentialing",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/OT%20Billing%20Pricing/Credentialing.webp",
    good: true,
    text: `Priced separately, from ${formatUsd(CREDENTIALING.commercial)} per commercial payer.`,
  },
];

// SECTION 10: PRICING AND SWITCHING
// A white panel with the rate line chart on the left and what every tier covers as a step list on the right,
// then switching from another biller as a CTA card with an image along the panel's bottom.
export default function Pricing() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="OT Billing Pricing"
          heading={
            <>
              Transparent, Affordable <Accent>OT Billing Pricing</Accent> With No Setup Fees
            </>
          }
          intro={`Prime Therapy Billing charges one percentage for your full OT workflow, starting at ${formatPct(BILLING_RATE_MIN)} of monthly collections. The rate applies only to money your clinic actually collects, so a claim that never pays costs you nothing.`}
        />

        {/* Rate line chart beside what the rate covers */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-center gap-8 lg:gap-12 rounded-[16px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] p-4 sm:p-6 lg:p-8">
          <RateChart />
          <ol className="relative flex flex-col gap-8">
            {/* Dotted line joining the steps */}
            <span aria-hidden="true" className="absolute left-[27px] top-12 bottom-12 border-l-2 border-dotted border-[#591e60]/30" />
            {DETAILS.map((detail) => (
              <li key={detail.title} className="relative flex gap-5">
                <span
                  aria-hidden="true"
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white ring-[3px] ${
                    detail.good ? "text-[#591e60] ring-[#591e60]" : "text-[#d95959] ring-[#d95959]"
                  } shadow-[0_0_0_6px_#ffffff]`}
                >
                  {detail.icon ? (
                    <img src={detail.icon} alt={altFromSrc(detail.icon)} loading="lazy" decoding="async" className="h-12 w-12 object-contain" />
                  ) : (
                    <span className="h-7 w-7 rounded-full border-2 border-dashed border-current opacity-40" />
                  )}
                </span>
                <div>
                  <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{detail.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.6] text-[#333333]">{detail.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Switching + compare link, inside the panel along its bottom */}
          <div className="col-span-full -mt-5 mx-auto w-full max-w-[1160px] grid grid-cols-1 md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)_auto] items-center gap-6 lg:gap-8 rounded-[16px] border-2 border-[#591e60] p-4 sm:p-5">
            <SectionImage src={SECTION_IMAGE} shape="aspect-[4/3]" />
            <div>
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">Switching From Another Biller</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#333333]">
                Your open AR comes with you. An aging report gets pulled first, and claims still inside timely filing limits get
                worked before anything else, since Medicare allows 12 months from the date of service.
              </p>
            </div>
            <Link
              href="/pricing"
              className="md:col-start-2 lg:col-start-auto justify-self-start btn-hover [--btn-hover-ring:transparent]! inline-flex shrink-0 items-center justify-center gap-3 rounded-lg border-2 border-[#591e60] bg-white px-6 min-h-[48px] font-semibold text-[16px] text-[#591e60] transition-colors"
            >
              See All Prices <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
