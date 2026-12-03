import Link from "next/link";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

// Prices come from config/pricing.ts. The $150 government price appears on this page only in this table
// (Hamza, 2026-11-26). CAQH upkeep, recredentialing, and EFT/ERA setup are included (confirmed 2026-11-25).
const PRICE_CARDS = [
  { id: "commercial", name: "Commercial payer", price: formatUsd(CREDENTIALING.commercial), unit: "per payer application" },
  { id: "government", name: "Medicare or Medicaid", price: formatUsd(CREDENTIALING.government), unit: "per payer application" },
  { id: "mco", name: "Medicaid managed care plan", price: formatUsd(CREDENTIALING.medicaidManagedCare), unit: "per plan" },
];

const INCLUDED = ["Recredentialing", "CAQH upkeep and re‑attestation", "EFT and ERA setup"];

// SECTION 4: HOW MUCH INSURANCE CREDENTIALING COSTS PER PAYER
export default function CredentialingPricing() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col items-center">
      {/* Top Tag */}
      <div className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
        Priced per Payer
      </div>

      {/* Main Section Heading */}
      <h2 className="font-heading max-w-[1100px] text-[#591e60] text-[clamp(30px,3vw,42px)] font-extrabold tracking-tight leading-[1.15] text-center mb-3 text-balance">
        How Much <span className="text-[#d95959]">Insurance Credentialing</span> Costs per&nbsp;Payer
      </h2>

      {/* Subtitle / Description */}
      <p className="font-body max-w-[900px] text-center leading-relaxed mb-10 sm:mb-14 px-2 font-normal text-[18px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
        Credentialing is a one-time project for each payer, so it&apos;s billed per application instead of folded into your
        billing rate. Every application includes CAQH upkeep and recredentialing at no extra&nbsp;cost.
      </p>

      {/* Content Wrapper */}
      <div className="w-full max-w-[1320px] flex flex-col">
        {/* Two-Column Grid: price cards (left) + illustration (right) - vertically centered */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col">
            {/* Ticket-style price cards: payer type on the left, a dashed tear line with notches, price on the right.
                A different design from the credentialing page's top-bar cards and this page's badge cards. */}
            <ul className="list-none m-0 p-0 flex flex-col gap-4">
              {PRICE_CARDS.map((card) => (
                <li
                  key={card.id}
                  className="relative flex items-stretch rounded-[14px] border border-[#591e60]/15 bg-white shadow-[0_10px_24px_-12px_rgba(89,30,96,0.4)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <span aria-hidden="true" className="w-2 shrink-0 rounded-l-[14px] bg-[#d95959]" />
                  <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
                    <h3 className="font-heading text-[17px] sm:text-[20px] font-extrabold leading-[1.25] text-[#591e60]">{card.name}</h3>
                  </div>
                  {/* Tear line with a notch at the top and bottom edge */}
                  <div aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-[#591e60]/20">
                    <span className="absolute -top-[9px] -left-[9px] h-4 w-4 rounded-full border border-[#591e60]/15 bg-white [clip-path:inset(50%_0_0_0)]" />
                    <span className="absolute -bottom-[9px] -left-[9px] h-4 w-4 rounded-full border border-[#591e60]/15 bg-white [clip-path:inset(0_0_50%_0)]" />
                  </div>
                  <div className="flex w-[120px] sm:w-[150px] shrink-0 flex-col items-center justify-center px-3 py-4 text-center">
                    <p className="font-heading text-[30px] sm:text-[36px] font-extrabold leading-none text-[#d95959]">{card.price}</p>
                    <p className="font-body mt-1.5 text-[12px] sm:text-[13px] font-medium leading-[1.3]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>{card.unit}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Included items as small check cards */}
            <ul className="mt-4 list-none m-0 p-0 grid grid-cols-1 min-[480px]:grid-cols-3 gap-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-2.5 rounded-[12px] border border-dashed border-[#591e60]/30 bg-[#fbf6fa] px-3.5 py-3">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#591e60]">
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 6.2 5 8.5l4.5-5" />
                    </svg>
                  </span>
                  <span className="font-body text-[14px] sm:text-[15px] font-semibold leading-[1.3] text-[#591e60]">
                    {item}
                    <span className="block text-[12px] font-medium text-[#d95959]">Included</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Footnotes, sitting just under the price card */}
            <div className="mt-5 space-y-2 text-left px-1 sm:px-2">
              <p className="font-body text-[14px] sm:text-[16px] font-medium italic leading-relaxed" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
                Medicaid pricing covers state enrollment. Each managed care plan files its own application and is priced on its&nbsp;own.
              </p>
              <p className="font-body text-[14px] sm:text-[16px] leading-relaxed" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
                Each application is tracked by a dedicated account manager, who keeps after the payer until you&apos;re&nbsp;enrolled.{" "}
                <Link href="/insurance-credentialing-for-therapists" className="font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]">
                  See how credentialing&nbsp;works
                </Link>
              </p>
            </div>
          </div>

          {/* Right Column: specialist illustration, gesturing toward the price table (hidden on mobile & tablet).
              Its feet sit level with the table's bottom edge; like the pricing hero figure, the artwork's ground
              shadow runs to its bottom edge, so the last 10% fades out instead of ending on a hard line */}
          <div className="lg:col-span-5 xl:col-span-6 hidden lg:flex items-end justify-center pl-4">
            {/* The shadow sits on a wrapper: on the image itself the fade mask would trim it */}
            <div className="w-full max-w-[400px] xl:max-w-[450px] drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)]">
              <img
                src="/imgs/pricing-page/credentialing%20img%20v2.webp"
                alt="Credentialing specialist presenting per-payer pricing"
                loading="lazy"
                decoding="async"
                className="block w-full h-auto object-contain select-none pointer-events-none mask-[linear-gradient(to_bottom,black_90%,transparent)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
