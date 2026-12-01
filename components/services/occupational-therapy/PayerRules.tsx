import type { ReactNode } from "react";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";
import HorizontalPin from "./HorizontalPin";
import SectionImage from "@/components/SectionImage";

const MEDICARE_CHECKS = [
  "Plan-of-care certification by a physician or NPP, with recertification at least every 90 days",
  "Since 2025, no signature needed on the initial plan if a referral is on file and the plan is sent within 30 days",
  "Progress reports at least every 10 treatment days",
  "Maintenance therapy, covered under the Jimmo v. Sebelius settlement when skilled care is needed, even without expected improvement",
  "Medicare Advantage plans, which must follow Traditional Medicare coverage rules",
  "Telehealth, which OTs can bill to Medicare through December 31, 2027",
];

// Cards in a sideways row: one full-width card on screen at a time
export const CARD =
  "relative flex shrink-0 snap-start flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] px-7 pb-8 pt-14 sm:px-12 w-full";
export const TITLE = "relative font-heading text-[24px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]";
// Same dark slate as the section intro under the H2
export const TEXT = "relative text-[17px] leading-[1.5] text-[lab(27.1134_-0.956401_-12.3224)]";

// Purple sweep in the top left corner of every card
export function CornerSweep() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 h-[110px] w-[58%] md:w-[30%]"
      viewBox="0 0 360 110"
      preserveAspectRatio="none"
    >
      <path d="M0 0 H360 C210 2 60 24 0 110 Z" fill="#591e60" />
    </svg>
  );
}

// Paste each card's background image link here (shown faded behind the text); empty = no image
// TEMPORARY: one shared image behind all three cards until each card's own image is ready
const OT_CARD_IMAGE = "/imgs/Compassionate%20Occupational%20Therapy%20Care.png";
const BACKGROUND_IMAGES = {
  medicare: OT_CARD_IMAGE,
  hospital: OT_CARD_IMAGE,
  medicaid: OT_CARD_IMAGE,
};

// Paste each card's side image link here (shown on the right of its text); empty = dashed placeholder
// Files: public/imgs/Payer Rules/<card title>.webp
const SIDE_IMAGES = {
  hospital: "/imgs/Payer%20Rules/What%20Does%20Hospital%20Billing%20Look%20Like%20for%20OT.webp",
  medicaid: "/imgs/Payer%20Rules/How%20Medicaid%20and%20Commercial%20Plans%20Differ.webp",
};

// Text on the left; on desktop the image sits on the right as its own rounded card (38% wide, centred in the right 45% of the card and 36px in from the top and bottom,
// so the outer card keeps its size). On phones and tablets the image drops below the text instead.
function CardBody({ image, children }: { image: string; children: ReactNode }) {
  return (
    <>
      {/* my-auto centres the text vertically in the card (the card is a column flexbox) */}
      <div className="min-w-0 lg:my-auto lg:max-w-[calc(55%-40px)]">{children}</div>
      <div className="relative mt-8 lg:hidden">
        <SectionImage src={image} shape="aspect-[4/3]" />
      </div>
      {image ? (
        // The box stretches between the top and bottom offsets (an <img> on its own keeps its natural height
        // and ignores the bottom one), and the image fills the box
        <div className="absolute inset-y-9 right-[3.5%] hidden w-[38%] overflow-hidden rounded-[12px] shadow-[0_18px_40px_-18px_rgba(89,30,96,0.45)] ring-4 ring-white lg:block">
          <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-y-9 right-[3.5%] hidden w-[38%] rounded-[12px] border-2 border-dashed border-[#591e60]/40 bg-[#591e60]/[0.04] lg:block" />
      )}
    </>
  );
}

// Card background: the faded image under a white wash, then a lilac wave along the bottom edge with
// soft purple bubbles rising from the bottom right corner
export function CardBackdrop({ image }: { image: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px]">
      {/* Pinned to the top so the top of the image always shows in full; any cropping happens at the bottom */}
      {image && (
        <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top opacity-[0.15]" />
      )}
      {/* Clear at the top, fading the image out into white towards the bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/75 via-40% to-white to-65%" />
      {/* Bottom wave */}
      <svg className="absolute inset-x-0 bottom-0 h-[140px] w-full" viewBox="0 0 1200 110" preserveAspectRatio="none">
        {/* One soft band: high on the left, dipping low past the middle, then lifting again at the right edge */}
        <path d="M0 42 C 300 28 600 62 860 88 C 1010 104 1120 82 1200 38 V110 H0 Z" fill="#591e60" fillOpacity="0.08" />
      </svg>
      {/* Bubbles */}
      <span className="absolute -bottom-12 right-[3%] h-44 w-44 rounded-full bg-[#591e60]/30" />
      <span className="absolute bottom-[96px] right-[13%] h-14 w-14 rounded-full bg-[#591e60]/25" />
      <span className="absolute bottom-[170px] right-[7%] h-8 w-8 rounded-full bg-[#591e60]/30" />
      <span className="absolute bottom-[140px] right-[3.5%] h-5 w-5 rounded-full bg-[#591e60]/30" />
    </div>
  );
}

// SECTION 7: MEDICARE, MEDICAID, AND COMMERCIAL RULES
// Three white cards with a purple corner sweep. The row sticks in the middle of the screen and slides
// from right to left in step with the page scroll (see HorizontalPin.tsx), then the page carries on down.
export default function PayerRules() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-x-clip`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Payer Rules"
          heading={
            <>
              Compliant OT Billing for <Accent>Medicare, Medicaid, and Commercial</Accent> Payers
            </>
          }
          intro="Each payer type plays by different rules, and OT claims fail when a biller applies one payer's rules to another. Here's how the big three differ, and what we track for each."
        />

        {/* Slightly narrower than the section so each card is a bit less wide, still one per screen */}
        <div className="mx-auto max-w-[1200px]">
        <HorizontalPin>
          {/* Medicare */}
          <article className={CARD}>
            <CardBackdrop image={BACKGROUND_IMAGES.medicare} />
            <CornerSweep />
            {/* No side image on this card: its text uses the full width */}
            <h3 className={TITLE}>Does Medicare Cover Occupational Therapy?</h3>
            <p className={`mt-3 ${TEXT}`}>
              Yes. Medicare Part B covers outpatient OT when it&apos;s medically necessary and delivered under a certified plan of
              care. On every Medicare patient, we track:
            </p>
            <ul className="relative mt-3 grid grid-cols-1 gap-y-1.5 md:grid-cols-2 md:gap-x-12">
              {MEDICARE_CHECKS.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                  <span className={TEXT}>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Hospital billing */}
          <article className={CARD}>
            <CardBackdrop image={BACKGROUND_IMAGES.hospital} />
            <CornerSweep />
            <CardBody image={SIDE_IMAGES.hospital}>
              <h3 className={TITLE}>What Does Hospital Billing Look Like for OT?</h3>
              <p className={`mt-3 ${TEXT}`}>
                Hospital outpatient departments, rehab agencies, and SNFs billing Part B file OT on the UB-04 (837I) with a 043X
                revenue code, the CPT code, and GO on every line. Private practices file on the CMS-1500 (837P). Either way,
                Medicare pays outpatient OT from the Physician Fee Schedule, not the hospital outpatient payment system. Critical
                access hospitals are the exception: they&apos;re paid on reasonable cost.
              </p>
            </CardBody>
          </article>

          {/* Medicaid and commercial */}
          <article className={CARD}>
            <CardBackdrop image={BACKGROUND_IMAGES.medicaid} />
            <CornerSweep />
            <CardBody image={SIDE_IMAGES.medicaid}>
              <h3 className={TITLE}>How Medicaid and Commercial Plans Differ</h3>
              <p className={`mt-3 ${TEXT}`}>
                Medicare rules don&apos;t carry over automatically. Commercial plans often cap yearly visits, sometimes across PT and
                OT combined, and many require prior authorization after the evaluation. Some count units per code instead of total
                minutes. The 85% OTA payment cut is Medicare&apos;s; other payers apply it only if their policy or your contract does.
                Medicaid rules change by state, especially for pediatric and school-based OT.
              </p>
            </CardBody>
          </article>
        </HorizontalPin>
        </div>
      </div>
    </section>
  );
}
