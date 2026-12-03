import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow, H2, H3, TextLink } from "./shared";

const SPECIALTIES: { label: string; href?: string }[] = [
  { label: "Physical Therapy", href: "/specialities/physical-therapy-billing" },
  { label: "Occupational Therapy", href: "/specialties/occupational-therapist" },
  { label: "Speech Therapy", href: "/specialties/speech-language-pathologist" },
  { label: "ABA Therapy", href: "/specialities/aba-therapy-billing" },
  { label: "Mental Health", href: "/specialities/mental-health-billing-services" },
  { label: "Psychology", href: "/specialties/psychologist" },
  { label: "PMHNP", href: "/specialties/pmhnp" },
];

const CARDS: { title: string; body: ReactNode }[] = [
  {
    title: "The Full Billing Cycle for Every Clinician",
    body: (
      <>
        Everything a solo practice needs still applies, multiplied by your roster. We verify benefits before the first visit, track prior authorizations, scrub and submit claims within one business day of charge entry, post every ERA, appeal denials, and send patient statements. None of it is billed as an add-on.
      </>
    ),
  },
  {
    title: "NPI and Tax ID Setup",
    body: (
      <>
        Group claims carry two NPIs. Your group&apos;s Type 2 NPI sits in the billing provider field, and each clinician&apos;s Type 1 NPI goes in the rendering field. Payers disagree on which one they contract with, so we document the setup for every payer and keep each clinician&apos;s Medicare reassignment current.
      </>
    ),
  },
  {
    title: "Credentialing for Every Clinician",
    body: (
      <>
        Eight clinicians across 15 payers means 120 enrollments to keep current. We track every one, keep CAQH attested every 120 days, file Medicare enrollments in PECOS, and start recredentialing before a deadline hits. New hires and departures follow their own playbook,{" "}
        <TextLink href="#group-problems">covered below</TextLink>. See{" "}
        <TextLink href="/insurance-credentialing-for-therapists">credentialing for group practices</TextLink>.
      </>
    ),
  },
  {
    title: "AR Follow-Up and Reporting by Clinician",
    body: (
      <>
        One AR total hides who&apos;s driving it. Picture 10 clinicians where two hold 60% of the aged AR; the total looks normal while those two lose money every week. We work AR by clinician and payer from day 15, and your monthly report shows first-pass rate, AR days, and denial reasons for each clinician.
      </>
    ),
  },
  {
    title: "Assistant and Supervised Clinician Billing",
    body: (
      <>
        Medicare pays PTA and OTA services at 85% and expects the CQ or CO modifier once an assistant provides more than 10% of a service. Outpatient therapy lines also need GP, GO, or GN. ABA credential modifiers vary by state Medicaid program, and Medicare doesn&apos;t cover services an SLPA provides, so we set the rule for each clinician type.
      </>
    ),
  },
  {
    title: "Group Session Billing",
    body: (
      <>
        Each attendee in a group session goes out on a separate claim: 90853 for group psychotherapy, 97150 for PT and OT, 92508 for SLP, and 97154 or 97158 for ABA. We check every group claim against the plan&apos;s rules before it goes out. See{" "}
        <TextLink href="#group-therapy-faq">how group therapy is billed</TextLink>.
      </>
    ),
  },
];

// SECTION 3: WHAT'S INCLUDED
export default function WhatsIncluded() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <Eyebrow>What&apos;s included</Eyebrow>
        </div>
        <H2 className="text-center max-w-[1050px] mb-3 sm:mb-4">
          Expert <span className="text-[#d95959]">Billing and Credentialing</span> Services Shaped by Years of Therapy Claims
        </H2>
        <p className="max-w-[1320px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6] mb-6">
          Therapy claims break in their own ways. A 90837 note goes out without the session&apos;s start and stop times. An ABA session bills past its authorized units. Our billers have worked those denials for years, so the fixes are built into every group account before the first claim goes out.
        </p>

        {/* Capsules in two centred rows: the label and first four on top, the last three below (rows still wrap on phones) */}
        <div className="flex flex-col items-center gap-2.5 mb-10 sm:mb-14 max-w-[1000px]">
          {[SPECIALTIES.slice(0, 4), SPECIALTIES.slice(4)].map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-wrap items-center justify-center gap-2.5">
              {rowIndex === 0 && <span className="font-heading text-[16px] font-bold text-[#591e60] mr-1">We bill for:</span>}
              {row.map(({ label, href }) =>
                href ? (
                  <Link
                    key={label}
                    href={href}
                    className="btn-hover bg-white border border-[#591e60] text-[#591e60] rounded-full px-4 py-1.5 text-[14px] font-semibold"
                  >
                    {label}
                  </Link>
                ) : (
                  <span key={label} className="bg-white border border-[#591e60] text-[#591e60] rounded-full px-4 py-1.5 text-[14px] font-semibold">
                    {label}
                  </span>
                )
              )}
            </div>
          ))}
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6">
          {CARDS.map((card, i) => (
            <article
              key={card.title}
              className="h-full flex flex-col rounded-lg bg-white border border-[#E8DEEA] border-t-4 border-t-[#591e60] p-6 sm:p-7 shadow-[0_8px_24px_rgba(40,10,48,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(40,10,48,0.12)] hover:border-t-[#d95959]"
            >
              <span className="font-heading text-[14px] font-extrabold text-[#d95959] mb-2">{String(i + 1).padStart(2, "0")}</span>
              <H3 className="min-h-[55px] mb-3">{card.title}</H3>
              <p className="text-[16px] leading-[1.6] text-[#333333]">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
