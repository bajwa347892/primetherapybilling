import type { ReactNode } from "react";
import CardIcon from "@/components/about-us/CardIcon";
import { Eyebrow, ExtLink, H2, H3, Section } from "./shared";

// Card images (public/cards imgs/marketing/HIPAA and Ethics), one per card named after its title
const IMAGE_DIR = "/cards%20imgs/marketing/HIPAA%20and%20Ethics";

const RULES: { title: string; body: ReactNode }[] = [
  {
    title: "Website Tracking",
    body: (
      <>
        A 2024 court ruling struck down only{" "}
        <ExtLink href="https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html">part of HHS&apos;s tracking guidance</ExtLink>. Trackers on patient portals and booking pages can still disclose PHI, and Google doesn&apos;t offer a BAA for Google Analytics, so we keep it off those pages.
      </>
    ),
  },
  {
    title: "Reviews and Replies",
    body: (
      <>
        Replying to a review can confirm someone is your patient. A New Jersey psychiatric practice{" "}
        <ExtLink href="https://www.hhs.gov/about/news/2023/06/05/hhs-office-civil-rights-reaches-agreement-health-care-provider-new-jersey-disclosed-phi-response-negative-online-reviews.html">paid $30,000 to settle with HHS</ExtLink> after its replies disclosed health information. Our replies never confirm care, and we never write fake or paid-for reviews.
      </>
    ),
  },
  {
    title: "Gifts and Referrals",
    body: (
      <>
        Gifts to Medicare or Medicaid patients should stay within federal nominal-value limits:{" "}
        <ExtLink href="https://oig.hhs.gov/documents/special-advisory-bulletins/887/OIG-Policy-Statement-Gifts-of-Nominal-Value.pdf">up to $15 per item and $75 per patient a year</ExtLink>. Paying anyone to refer federal program patients can be a felony under the Anti-Kickback Statute.
      </>
    ),
  },
];

// SECTION 5: COMPLIANCE. Each card leads with the number that makes the rule matter.
export default function Compliance() {
  return (
    <Section id="compliance">
      <div className="mb-3 sm:mb-4">
        <Eyebrow>HIPAA and Ethics</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        <span className="text-[#d95959]">Compliance-First</span> Marketing for Therapy Practices
      </H2>
      <p className="max-w-[1100px] mt-[15px] mb-[30px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        HIPAA-compliant marketing comes down to where tracking code runs, how reviews get answered, and what you offer patients or referral sources. We build those rules into marketing for therapists from the start.
      </p>

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 auto-rows-fr gap-6">
        {RULES.map((rule) => (
          <article
            key={rule.title}
            className="group h-full flex flex-col rounded-[12px] bg-white border border-[#E8DEEA] overflow-hidden shadow-[0_8px_24px_rgba(40,10,48,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(40,10,48,0.12)]"
          >
            {/* Icon band: the icon with the card's heading beside it, in white */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#6e2a77] to-[#4a1850] px-6 sm:px-7 py-3 text-white flex items-center gap-4">
              <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-[14px] border-white/10" />
              {/* Card image (public/cards imgs/marketing/HIPAA and Ethics/<card title>.webp) on a white circle so its
                  purple outline reads on the purple band */}
              <span className="shrink-0 w-[72px] h-[72px] rounded-full bg-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.35)] flex items-center justify-center">
                <CardIcon src={`${IMAGE_DIR}/${encodeURIComponent(rule.title)}.webp`} className="w-[66px] h-[66px]" />
              </span>
              <H3 className="relative !text-white">{rule.title}</H3>
            </div>
            <div className="flex-1 p-6 sm:p-7">
              <p className="text-[16px] leading-[1.6] text-[#333333]">{rule.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
