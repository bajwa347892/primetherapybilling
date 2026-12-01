import Link from "next/link";
import { Container, FluidSection } from "@/components/FluidLayout";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };
const COMMERCIAL = formatUsd(CREDENTIALING.commercial);
const GOVERNMENT = formatUsd(CREDENTIALING.government);

// Worked example, calculated from the pricing file so it stays right if a price changes.
// Pricing rule: the government price ($150) shows only on its card, so the intro and example use commercial payers only.
const EXAMPLE_COMMERCIAL_PAYERS = 5;
const EXAMPLE_TOTAL = formatUsd(EXAMPLE_COMMERCIAL_PAYERS * CREDENTIALING.commercial);

type PriceCard = { id: string; name: string; covers: string; price: string; unit: string; note: string };

const PRICE_CARDS: PriceCard[] = [
  {
    id: "commercial",
    name: "Commercial Payers",
    covers: "Aetna, Cigna, UnitedHealthcare and Optum, Blue Cross plans, and regional plans",
    price: COMMERCIAL,
    unit: "per payer",
    note: "Filed within 24 hours of complete documents",
  },
  {
    id: "government",
    name: "Medicare and Medicaid",
    covers: "Medicare enrollment through PECOS and your state's Medicaid program",
    price: GOVERNMENT,
    unit: "per payer",
    note: "Filed alongside your commercial applications",
  },
  {
    id: "mco",
    name: "Medicaid Managed Care",
    covers: "Each managed care plan's separate credentialing application",
    price: formatUsd(CREDENTIALING.medicaidManagedCare),
    unit: "per plan",
    note: "Filed with your state Medicaid enrollment",
  },
];

// Confirmed by Hamza on 2026-11-25: CAQH upkeep, re-credentialing, and EFT/ERA setup are included in the per-payer price
const INCLUDED = ["CAQH setup and upkeep", "Re-credentialing", "EFT and ERA setup", "Account manager follow-up", "Refund guarantee"];

// SECTION 5B: PRICING (same design as the homepage pricing section)
// The intro answers "how much does it cost" on its own, so search engines and AI answers can quote it without the cards.
export default function Pricing() {
  return (
    <FluidSection className="bg-[#fbf6fa] overflow-hidden">
      <Container className="flex flex-col items-center text-center">
        <Reveal preset="blurUp" className="mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Pricing
          </span>
        </Reveal>

        <RevealGroup stagger={0.1} delay={0.1} amount={0.3} className="flex flex-col items-center max-w-full">
          <RevealItem as="h2" preset="blurUp" className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold text-[#591e60] tracking-tight leading-[1.15] max-w-[900px] text-balance">
            <span className="text-[#d95959]">Affordable Credentialing Pricing</span> for Therapists, Published per Payer
          </RevealItem>

          <RevealItem as="p" preset="blurUp" className="font-body text-[18px] leading-relaxed max-w-3xl lg:max-w-[1000px] lg:text-balance mt-[15px] mb-[30px] font-normal" style={BODY_COLOR}>
            Prime Therapy Billing publishes its credentialing prices, so you know the total before any application goes out.
            You pay per payer application, with commercial plans from {COMMERCIAL}.
            CAQH upkeep, re‑credentialing, EFT and ERA setup, and payer follow-up come included, and a refund guarantee backs
            every application.
          </RevealItem>
        </RevealGroup>

        {/* Price cards: stacked on phones, three across from tablet up */}
        <ul className="[perspective:1400px] grid w-full max-w-[1040px] list-none grid-cols-1 gap-6 p-0 m-0 mb-8 md:grid-cols-3">
          {PRICE_CARDS.map((card, index) => (
            <Reveal as="li" key={card.id} preset="flipUp" index={index} columns={[[768, 3]]} className="h-full">
              <div className="relative flex h-full flex-col items-center overflow-hidden rounded-[12px] border border-[#591e60] bg-white px-6 pt-7 pb-6 text-center shadow-[0_12px_10px_-8px_rgba(0,0,0,0.42)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_14px_-8px_rgba(0,0,0,0.5)]">
                <div className="absolute top-0 left-0 right-0 h-2.5 bg-[#591e60]" />
                <h3 className="font-heading text-[22px] font-extrabold leading-tight text-[#591e60] text-balance md:min-h-[2.5em] flex items-center justify-center">{card.name}</h3>
                {/* Title and coverage lines get a fixed height from tablet up, so the prices stay level across the row */}
                <p className="font-body mt-1 text-[15px] leading-[1.5] font-semibold text-balance md:min-h-[6em]" style={BODY_COLOR}>
                  {card.covers}
                </p>
                <p className="font-heading mt-4 text-[44px] font-extrabold leading-none text-[#d95959]">{card.price}</p>
                <p className="font-body mt-2 text-[15px]" style={BODY_COLOR}>{card.unit}</p>
                <p className="font-body mt-4 w-full border-t border-[#591e60]/15 pt-4 text-[15px] font-semibold text-[#591e60]">
                  {card.note}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Included with every application: the purple banner zooms in softly, then its points pop in one after another */}
        <Reveal preset="zoomIn" duration={0.9} amount={0.35} className="relative isolate w-full max-w-[1040px] overflow-hidden bg-[#591e60] text-white rounded-[16px] px-8 md:px-14 py-9 md:py-11 shadow-lg">
          {[
            "left-[-6px] top-[7%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "left-[16px] top-[30%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "left-[7px] top-[58%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "left-[-3px] top-[84%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
            "right-[-6px] top-[9%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "right-[14px] top-[36%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "right-[6px] top-[64%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "right-[-3px] top-[88%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
          ].map((dot) => (
            <span key={dot} aria-hidden="true" className={`pointer-events-none absolute -translate-y-1/2 rounded-full md:hidden ${dot}`} />
          ))}
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-24 md:block">
            <circle cx="14" cy="22" r="14" fill="#d95959" opacity=".85" />
            <circle cx="54" cy="42" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="24" cy="104" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="10" cy="169" r="11" fill="#c79bcc" opacity=".75" />
          </svg>
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-24 md:block">
            <circle cx="82" cy="26" r="14" fill="#d95959" opacity=".85" />
            <circle cx="44" cy="64" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="72" cy="126" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="86" cy="171" r="11" fill="#c79bcc" opacity=".75" />
          </svg>

          <div className="relative z-10 flex flex-col items-center text-center">
            <h3 className="font-heading text-[20px] font-bold leading-[1.3] text-white mb-5">
              Included With <span className="whitespace-nowrap text-[#f5a5a5]">Every Application</span>
            </h3>
            <RevealGroup as="ul" stagger={0.12} delay={0.45} amount={0.5} className="w-full list-none m-0 p-0 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              {INCLUDED.map((label) => (
                <RevealItem
                  as="li"
                  preset="pop"
                  duration={0.6}
                  key={label}
                  className="font-body inline-flex items-center gap-2.5 text-white text-[15px] md:text-[16px] font-semibold leading-none"
                >
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-[#d95959] shrink-0" />
                  {label}
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="font-body mt-5 text-[14px] leading-relaxed text-white/80 max-w-[620px] text-balance">
              Example: a solo LCSW joining {EXAMPLE_COMMERCIAL_PAYERS} commercial plans pays{" "}
              <span className="whitespace-nowrap">
                {EXAMPLE_COMMERCIAL_PAYERS} × {COMMERCIAL} = <span className="font-bold text-white">{EXAMPLE_TOTAL}</span>
              </span>
              .
            </p>
            {/* Buttons inside the banner: coral main button and a white outlined one, so both read on the purple */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link href="/pricing" className="btn-hover inline-flex items-center justify-center min-h-[46px] font-body border-2 border-[#d95959] bg-[#d95959] text-white text-[16px] font-semibold leading-none px-5 py-[10px] rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer">
                See All Prices
              </Link>
              <Link href="/contact-us" className="btn-hover inline-flex items-center justify-center min-h-[46px] font-body border-2 border-white bg-transparent text-white text-[16px] font-semibold leading-none px-5 py-[10px] rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer">
                Get My Credentialing Quote
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </FluidSection>
  );
}
