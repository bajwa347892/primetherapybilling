import type { ReactNode } from "react";
import { Eyebrow, ExtLink, H2, H3, Section } from "./shared";

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Discovery Call",
    body: <>A specialist learns your discipline, payer list, care settings, and how many new patients each clinician can take. Telehealth clinicians also list the states where they&apos;re licensed, so campaigns stay inside them.</>,
  },
  {
    title: "Marketing Audit",
    body: <>The audit covers your website, Google Business Profile, directory listings, ad accounts, and tracking setup. It flags trackers on booking or intake pages and listings that don&apos;t match your credentialing records.</>,
  },
  {
    title: "Payer-First Plan",
    body: <>Next comes a marketing plan for your private practice: which services to start with, and which payers and locations each campaign targets. Nothing launches until you approve it.</>,
  },
  {
    title: "Build and Launch",
    body: (
      <>
        Our team builds or fixes the pages, profiles, and campaigns in the plan. Any vendor that handles protected health information (PHI) for your practice is a{" "}
        <ExtLink href="https://www.law.cornell.edu/cfr/text/45/160.103">business associate</ExtLink>, so we sign a business associate agreement first.
      </>
    ),
  },
  {
    title: "Monthly Reporting",
    body: <>Each month, your specialist walks you through calls, form leads, and booked first visits by channel. For practices that also use our billing services, reports can show which channels bring in patients whose claims get paid.</>,
  },
];

// SECTION 3: HOW IT WORKS. A connected five-step timeline: across the page on desktop, down the left on phones and tablets.
export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="mb-3 sm:mb-4">
        <Eyebrow>How It Works</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        Our <span className="text-[#d95959]">Payer-First</span> Marketing Process
      </H2>
      <p className="max-w-[1100px] mt-[15px] mb-[30px] sm:mb-10 text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        Every engagement follows the same five steps, starting with your payer list and clinician capacity. That order keeps campaigns aimed at patients your practice can see and bill. Your dedicated specialist runs each step and stays your contact after launch.
      </p>

      <ol className="relative w-full grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Connector: horizontal behind the markers on desktop, vertical on smaller screens */}
        <span aria-hidden="true" className="pointer-events-none absolute hidden xl:block top-[28px] left-[10%] right-[10%] h-[3px] rounded-full bg-gradient-to-r from-[#591e60] via-[#a0457a] to-[#d95959]" />
        <span aria-hidden="true" className="pointer-events-none absolute xl:hidden left-[27px] top-[28px] bottom-[28px] w-[3px] rounded-full bg-gradient-to-b from-[#591e60] via-[#a0457a] to-[#d95959]" />

        {STEPS.map((step, i) => (
          <li key={step.title} className="group relative flex xl:flex-col items-start xl:items-center gap-4 xl:gap-5">
            <span className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-white border-[3px] border-[#591e60] flex items-center justify-center font-heading text-[18px] font-extrabold text-[#591e60] shadow-[0_0_0_6px_#fff] transition-colors duration-300 group-hover:bg-[#d95959] group-hover:border-[#d95959] group-hover:text-white">
              {i + 1}
            </span>
            <article className="flex-1 w-full h-full rounded-[12px] bg-white border border-[#E8DEEA] p-6 shadow-[0_8px_24px_rgba(40,10,48,0.06)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(40,10,48,0.12)]">
              <H3 className="mb-3">{step.title}</H3>
              <p className="text-[16px] leading-[1.6] text-[#333333]">{step.body}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
