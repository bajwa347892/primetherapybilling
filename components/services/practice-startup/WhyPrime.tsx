import type { ReactNode } from "react";
import { BUSINESS_PHONE } from "@/config/contact";
import { CREDENTIALING, formatUsd } from "@/config/pricing";
import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";
import { PRACTICE_MARKETING_URL } from "./constants";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

const BLOCKS: { title: string; text: ReactNode; link?: { label: string; href: string } }[] = [
  {
    title: "Therapy-Only Expertise",
    text: "Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide. That focus shows in details a general credentialing firm tends to miss: the right modifier for each discipline, taxonomy codes that match your license, ABA authorizations, and Good Faith Estimates for self-pay clients.",
  },
  {
    title: "From Credentialing to Client Marketing, One Team",
    text: "With a separate vendor for each piece of your launch, setup errors and timing gaps fall into the handoffs. At Prime, the team that files your applications also loads your payers and audits your first claims. Marketing runs on the same launch timeline, so your practice starts reaching clients as your payers go live.",
    // Shows once the marketing page link is added in constants.ts
    link: PRACTICE_MARKETING_URL ? { label: "See Practice Marketing →", href: PRACTICE_MARKETING_URL } : undefined,
  },
  {
    title: "One Specialist, Start to Finish",
    text: (
      <>
        A dedicated launch specialist owns your file from the intake call to your first paid claim. You get one name and one
        number,{" "}
        <a href={BUSINESS_PHONE.href} className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
          {BUSINESS_PHONE.display}
        </a>
        , plus regular updates showing where every application stands with every payer.
      </>
    ),
  },
  {
    title: "Upfront Pricing, No Lock-In",
    text: `Credentialing runs ${formatUsd(CREDENTIALING.commercial)} per commercial application and ${formatUsd(CREDENTIALING.government)} per government application, quoted before anything is filed. Billing has no setup fee and no long-term contract, so staying with Prime after launch is entirely your call.`,
  },
];

// SECTION 8: WHY OUTSOURCE
// Two columns from 1024px: eyebrow, heading and lead paragraph pinned on the left while the four numbered blocks
// (large 01 to 04 numerals) scroll on the right. Stacked on phones and tablets.
export default function WhyPrime() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING}`}>
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:sticky lg:top-28 lg:items-start lg:self-start lg:text-left">
          <div className="mb-4 sm:mb-5">
            <Eyebrow>Why Prime</Eyebrow>
          </div>
          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
            Why New Therapy Practices <Accent>Hand Their Launch to Prime</Accent>
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] mt-[15px]" style={TEXT_COLOR}>
            Doing it yourself costs more than hours on hold. Medicare ties your effective date to the filing date of the
            application that gets approved, so a rejected application doesn&apos;t hold your place in line. Every resubmission
            pushes your first billable date later, and those weeks don&apos;t come back.
          </p>
        </div>

        <ol className="flex flex-col divide-y divide-[#591e60]/10">
          {BLOCKS.map((block, index) => (
            <li key={block.title} className="grid grid-cols-[64px_minmax(0,1fr)] gap-5 py-7 first:pt-0 last:pb-0 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-6">
              <span aria-hidden="true" className="font-heading text-[48px] font-extrabold leading-none tracking-tight text-[#d95959] sm:text-[64px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{block.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#333]">{block.text}</p>
                {block.link && (
                  <a href={block.link.href} className="mt-3 inline-block text-[16px] font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
                    {block.link.label}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
