import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import { SECTION_PADDING, SectionHeader, Accent, ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

// Credentialing rates from config/pricing.ts. Sample launch quote: Medicare and Medicaid plus four commercial plans.
const COMMERCIAL = formatUsd(CREDENTIALING.commercial);
const GOVERNMENT = formatUsd(CREDENTIALING.government);
const SAMPLE = { government: 2, commercial: 4 };
const SAMPLE_GOVERNMENT = SAMPLE.government * CREDENTIALING.government;
const SAMPLE_COMMERCIAL = SAMPLE.commercial * CREDENTIALING.commercial;
const SAMPLE_TOTAL = formatUsd(SAMPLE_GOVERNMENT + SAMPLE_COMMERCIAL);

// Paste each rate's icon link into `icon`; until then a dashed slot holds its place
const RATES = [
  {
    price: COMMERCIAL,
    unit: "per commercial payer application",
    title: "Commercial Plan Credentialing",
    text: "Each fee takes one plan from start to signed contract. It covers application prep, CAQH alignment, payer follow-up, and confirmation of your effective date and fee schedule.",
    icon: "/cards%20imgs/practice%20startup/Transparent%20Pricing/Commercial%20Plan%20Credentialing%20(2).webp",
  },
  {
    price: GOVERNMENT,
    unit: "per government payer application",
    title: "Medicare and Medicaid Enrollment",
    text: "It covers your PECOS or state portal filing, replies to every development request, effective-date tracking, and EFT setup so payments land in your practice account.",
    icon: "/cards%20imgs/practice%20startup/Transparent%20Pricing/Medicare%20and%20Medicaid%20Enrollment%20(2).webp",
  },
];

const QUOTE_LINES = [
  { label: `Medicare and Medicaid at ${GOVERNMENT} each`, amount: formatUsd(SAMPLE_GOVERNMENT) },
  { label: `Four commercial plans at ${COMMERCIAL} each`, amount: formatUsd(SAMPLE_COMMERCIAL) },
  { label: "Billing setup carries no extra fee.", amount: "$0", muted: true },
];

const BUTTON_BASE =
  "btn-hover [--btn-hover-ring:transparent]! inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border-2 border-[#591e60] px-6 text-center text-[16px] font-semibold shadow-sm transition-all duration-200";

// SECTION 5: CREDENTIALING PRICING
// Two soft lilac panels side by side (stacked below 1024px).
// Left: the two rates. Each sits on the panel; the one you point at lifts onto a white card (the first one by default).
// Right: the sample launch quote as white line rows with raised amount chips, a purple total bar, then the two buttons.
export default function Pricing() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Transparent Pricing"
          heading={
            <>
              Flat-Rate <Accent>Credentialing Pricing</Accent> for New Therapy Practices
            </>
          }
          intro="Credentialing is billed per application, so a new practice pays only for the plans it joins. Your launch plan lists every fee before the first application goes in, and nothing gets filed until you approve that list."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Rates */}
          <ul className="group/rates flex flex-col gap-3 rounded-[16px] bg-[#f3eaf3] p-3 sm:p-4">
            {RATES.map((rate) => (
              <li
                key={rate.title}
                className="flex flex-1 flex-col rounded-[16px] p-5 transition-[background-color,box-shadow,translate] duration-300 ease-out sm:p-7 hover:-translate-y-0.5 hover:!bg-white hover:!shadow-[4px_10px_24px_-6px_rgba(40,10,48,0.35)] first:bg-white first:shadow-[4px_10px_24px_-6px_rgba(40,10,48,0.35)] group-hover/rates:first:bg-transparent group-hover/rates:first:shadow-none"
              >
                <div className="flex items-center gap-4">
                  <CardIcon src={rate.icon} alt={rate.title} className="h-[clamp(56px,5vw,72px)] w-[clamp(56px,5vw,72px)] shrink-0" />
                  <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{rate.title}</h3>
                </div>

                <p className="mt-5 flex items-center gap-3">
                  <span className="font-heading text-[clamp(48px,4.6vw,64px)] font-extrabold leading-none tracking-tight text-[#d95959]">{rate.price}</span>
                  <span className="max-w-[160px] text-[16px] font-medium leading-[1.3] text-[#591e60]">{rate.unit}</span>
                </p>

                <p className="mt-5 flex gap-3 border-t border-[#591e60]/15 pt-5 text-[16px] leading-[1.6] text-[lab(27.1134_-0.956401_-12.3224)]">
                  <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#d95959]" />
                  {rate.text}
                </p>
              </li>
            ))}
          </ul>

          {/* Sample launch quote, then the buttons */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-1 flex-col rounded-[16px] bg-[#f3eaf3] p-4 sm:p-6">
              <div className="px-2 pt-2 text-center">
                <p className="font-heading text-[13px] font-bold uppercase tracking-[0.16em] text-[#d95959]">Sample Launch Quote</p>
                <p className="mt-2 font-heading text-[clamp(26px,2.4vw,32px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">Solo LPC</p>
                <p className="mx-auto mt-3 max-w-[420px] text-[16px] leading-[1.5] text-[#591e60]">
                  A solo LPC opening with Medicare, Medicaid, and four commercial plans:
                </p>
                <span aria-hidden="true" className="mx-auto mt-5 block h-px w-4/5 bg-[#591e60]/20" />
              </div>

              <dl className="mt-5 flex flex-col gap-3">
                {QUOTE_LINES.map((line) => (
                  <div key={line.label} className="flex items-center justify-between gap-3 rounded-[12px] bg-white py-2 pl-5 pr-2">
                    <dt className="text-[15px] leading-[1.4] text-[#333]">{line.label}</dt>
                    <dd
                      className={`shrink-0 rounded-[10px] bg-white px-3 py-1.5 font-heading text-[clamp(22px,2vw,28px)] font-extrabold leading-none shadow-[0_6px_16px_-4px_rgba(89,30,96,0.35)] ${
                        line.muted ? "text-[#591e60]" : "text-[#d95959]"
                      }`}
                    >
                      {line.amount}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto pt-5">
                <dl className="flex items-center justify-between gap-4 rounded-[16px] bg-[#591e60] px-6 py-5 shadow-[0_14px_30px_-14px_rgba(40,10,48,0.6)]">
                  <dt className="font-heading text-[clamp(18px,1.6vw,21px)] font-extrabold text-white">Credentialing total</dt>
                  <dd className="font-heading text-[clamp(36px,3.4vw,46px)] font-extrabold leading-none tracking-tight text-[#e86b6b]">{SAMPLE_TOTAL}</dd>
                </dl>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[320px] flex-col gap-3">
              <a href={`#${ASSESSMENT_FORM_ID}`} className={`${BUTTON_BASE} bg-[#591e60] text-white`}>
                Get My Credentialing Quote
              </a>
              <Link href="/pricing" className={`${BUTTON_BASE} bg-white text-[#591e60]`}>
                See Full Pricing
              </Link>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-[760px] text-center text-[16px] leading-[1.6] text-[#333]">
          Pricing for Medicaid managed care plans, recredentialing, and closed-panel appeals is on the pricing page.
        </p>
      </div>
    </section>
  );
}
