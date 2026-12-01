import type { ReactNode } from "react";
import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";

// Illustration above the monthly denial report card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/imgs/denial-management/Denial%20Prevention.webp";

// Purple links on the white list card
const LINK_CLASS = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";

const FIXES: { key: string; text: ReactNode }[] = [
  {
    key: "eligibility",
    text: (
      <>
        Eligibility denials go to our{" "}
        <Link href="/insurance-verification-for-therapists" className={LINK_CLASS}>
          insurance verification team
        </Link>{" "}
        for a coverage re-check before the next visit.
      </>
    ),
  },
  {
    key: "authorization",
    text: (
      <>
        Authorization denials go to our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization team
        </Link>
        , so the renewal goes in before the auth runs out.
      </>
    ),
  },
  { key: "modifier", text: "Modifier and unit errors turn into a pre-submission check on every claim for that payer." },
  {
    key: "network",
    text: (
      <>
        Network and enrollment denials go to our{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
          credentialing team
        </Link>{" "}
        to fix the provider record.
      </>
    ),
  },
  { key: "kx", text: "Medicare patients close to the KX threshold get flagged before their claims need the modifier." },
  { key: "policy", text: "Payer policy changes get logged, so the next claim follows the new rule." },
];

// SECTION 6: PREVENTION AND MONTHLY REPORT
// Same design as the Insurance Verification "Re-Verification" section. Desktop: eyebrow, heading and intro over a
// white card listing the six upstream fixes (coral dots, dark text) on the left; on the right an
// illustration sits on top of the monthly denial report card, whose bottom lines up with the list card.
// Stacked (text, list, image, report card) on phones and tablets.
export default function Prevention() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,840px)_minmax(0,1fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-4 sm:mb-5">
              <Eyebrow>Denial Prevention</Eyebrow>
            </div>
            <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
              How We Fix the Cause Behind Each <Accent>Therapy Denial</Accent>
            </h2>
            <p className="max-w-[900px] text-[16px] md:text-[18px] leading-[1.6] font-normal mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
              An appeal handles one claim. The cause behind it can deny dozens more, so claim denial prevention is part of every
              account we run:
            </p>

            <ul className="mt-6 w-full space-y-6 sm:space-y-8 rounded-[12px] bg-white px-6 py-8 sm:px-10 sm:py-10 text-left shadow-[0_24px_60px_-34px_rgba(89,30,96,0.6)]">
              {FIXES.map((fix) => (
                <li key={fix.key} className="flex gap-4 sm:gap-5 text-[16px] font-medium leading-[1.6] text-[#333]">
                  <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                  <span>{fix.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustration on top of the monthly denial report card. On desktop the column is laid over the row (absolute),
              so the left column alone sets the height: the card sits on the bottom, level with the list card, and the
              image fills whatever height is left above it. */}
          <div className="mx-auto w-full max-w-[560px] lg:relative lg:max-w-none">
            <div className="flex flex-col justify-end lg:absolute lg:inset-0">
              <div className="lg:min-h-0 lg:flex-1">
                <SectionImage src={SECTION_IMAGE} shape="aspect-[1/1] lg:aspect-auto lg:h-full" fit="contain" className="object-bottom" />
              </div>
              <div className="shrink-0 rounded-[12px] bg-white p-7 sm:p-9 border border-[#591e60]/[0.08] shadow-[0_8px_24px_rgba(89,30,96,0.12)]">
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">
                  Your Monthly Denial Report
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#591e60]">
                  Once a month, you get a denial report broken out by payer and discipline, down to the CARC code. It shows
                  dollars recovered, dollars still open, appeals pending, and the upstream fixes we made. Your specialist walks
                  you through it on a call and points out the payer costing you the most.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
