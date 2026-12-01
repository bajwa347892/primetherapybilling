import type { ReactNode } from "react";
import { Eyebrow, H2, H3, Icon, Section, TextLink } from "./shared";

const REASONS: { title: string; icon: string[]; body: ReactNode }[] = [
  {
    title: "Billing and Marketing Together",
    icon: ["M8 3H5a2 2 0 0 0-2 2v3", "M21 8V5a2 2 0 0 0-2-2h-3", "M3 16v3a2 2 0 0 0 2 2h3", "M16 21h3a2 2 0 0 0 2-2v-3", "M8 12h8", "M12 8v8"],
    body: <>Your marketing, credentialing, and billing can sit with one team, so a new payer contract, an expired listing, or a denied claim reaches the people running your campaigns.</>,
  },
  {
    title: "Payer-Smart Ad Budgets",
    icon: ["M3 3v18h18", "m7 15 4-4 3 3 5-6"],
    body: (
      <>
        For practices that also bill with us, claim data shows which plans pay on time and{" "}
        <TextLink href="/denial-management-for-therapists">which deny most</TextLink>, so ad budget goes to the payers worth growing.
      </>
    ),
  },
  {
    title: "Therapy Practices Only",
    icon: ["M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"],
    body: (
      <>
        <TextLink href="/therapy-specialties">Every client is a therapy practice</TextLink>: PT, OT, SLP, ABA, or mental health. That&apos;s why our pages and campaigns already account for plan-of-care rules, prior authorizations, and each discipline&apos;s ethics code.
      </>
    ),
  },
  {
    title: "Works With Your EHR",
    icon: ["M4 4h16v12H4Z", "M2 20h20", "m9 10 2 2 4-4"],
    body: <>Our team works in 50+ electronic health record (EHR) systems, including SimplePractice, TherapyNotes, WebPT, and CentralReach. Booking links and intake forms are set up around the system your front desk uses.</>,
  },
  {
    title: "You Own Your Accounts",
    icon: ["M7 11V7a5 5 0 0 1 10 0v4", "M5 11h14v10H5Z", "M12 15v2"],
    body: <>Your website, ad accounts, and Google Business Profile stay in your name. We work inside them, so nothing is held back if you switch vendors.</>,
  },
];

// Grid placement: three across then two wider cards on desktop; the fifth card spans the row on tablets
const PLACEMENT = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "md:col-span-2 lg:col-span-3"];

// SECTION 7: WHY PRIME THERAPY BILLING
export default function WhyPrime() {
  return (
    <Section id="why-prime">
      <div className="mb-3 sm:mb-4">
        <Eyebrow>The Billing Advantage</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        Why Prime Therapy Billing Fits <span className="text-[#d95959]">Insurance-Based Practices</span>
      </H2>
      <p className="max-w-[1100px] mt-[15px] mb-[30px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        Prime Therapy Billing sees what happens after the lead: the eligibility check, the claim, and the payment. That view shapes how we approach marketing for therapists.
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 auto-rows-fr gap-6">
        {REASONS.map((reason, i) => (
          <article
            key={reason.title}
            className={`group h-full flex flex-col sm:flex-row items-start gap-5 rounded-[12px] bg-white border border-[#E8DEEA] p-6 sm:p-7 shadow-[0_8px_24px_rgba(40,10,48,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(40,10,48,0.12)] hover:border-[#d95959]/40 ${PLACEMENT[i]}`}
          >
            <span className="shrink-0 w-12 h-12 rounded-full bg-[#fbf6fa] text-[#591e60] border border-[#591e60]/15 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#d95959] group-hover:border-[#d95959] group-hover:text-white">
              <Icon paths={reason.icon} />
            </span>
            <div>
              <H3 className="mb-3">{reason.title}</H3>
              <p className="text-[16px] leading-[1.6] text-[#333333]">{reason.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
