import Link from "next/link";
import type { ReactNode } from "react";
import CardIcon from "@/components/about-us/CardIcon";
import { Eyebrow, ExtLink, H2, H3, Icon, Section, TextLink } from "./shared";

// Card images (public/cards imgs/marketing/By Discipline), one per card named after its title
const IMAGE_DIR = "/cards%20imgs/marketing/By%20Discipline";

const DISCIPLINES: { title: string; body: ReactNode; link: { href: string; label: string } }[] = [
  {
    title: "Physical Therapy",
    body: (
      <>
        Physical therapy marketing pairs physician referrals with local search, because every state allows some form of direct access. Medicare still requires a physician or non-physician practitioner to certify the plan of care. Before posting patient stories, get signed HIPAA authorization:{" "}
        <ExtLink href="https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/complete-pt/index.html">one PT practice paid $25,000</ExtLink> to settle over this.
      </>
    ),
    link: { href: "/specialities/physical-therapy-billing", label: "PT billing services" },
  },
  {
    title: "Occupational Therapy",
    body: <>Occupational therapy referrals come from pediatricians, neurologists, case managers, and school or early intervention teams, so referral partner pages matter. Medicare patients need a certified plan of care, and therapy above $2,480 in 2026 ($2,540 in 2027) needs the KX modifier. AOTA&apos;s 2025 code bars misleading claims and posting patient details on social media.</>,
    link: { href: "/specialities/occupational-therapy-billing-services", label: "OT billing services" },
  },
  {
    title: "Speech Therapy",
    body: <>Speech therapy marketing usually starts with the people who notice delays first: pediatricians, teachers, and ENTs. School outreach, local SEO, and parent-facing Meta ads reach families before a referral happens. ASHA&apos;s ethics guidance says to use a client&apos;s comments only with explicit permission, and never to pressure clients for praise.</>,
    link: { href: "/specialities/speech-therapy-billing-services", label: "Speech therapy billing" },
  },
  {
    title: "ABA Therapy",
    body: (
      <>
        ABA therapy marketing has to reach parents early, since the AAP recommends autism screening at 18 and 24 months. Most Medicaid and commercial plans require prior authorization, and self-funded employer plans generally aren&apos;t bound by state autism mandates.{" "}
        <ExtLink href="https://bacb.com/wp-content/ethics-code-for-behavior-analysts/">BACB 5.07</ExtLink> bars ad testimonials from current clients or their parents and caregivers.
      </>
    ),
    link: { href: "/specialities/aba-therapy-billing", label: "ABA billing" },
  },
  {
    title: "Mental Health",
    body: <>Mental health marketing leans on Psychology Today and payer directories, because clients often search by insurance first. Medicare has covered marriage and family therapists and mental health counselors since 2024, so practices with those licenses can now market to Medicare patients once enrolled. APA, ACA, and AAMFT codes bar soliciting testimonials from current clients.</>,
    link: { href: "/specialities/mental-health-billing-services", label: "Mental health billing" },
  },
];

// Grid placement: 3 + 2 centred on desktop (6 columns), 2 + 2 + 1 centred on tablets (4 columns)
const PLACEMENT = ["", "", "", "lg:col-start-2", "md:col-start-2 lg:col-start-auto"];

// SECTION 4: BY DISCIPLINE
export default function Disciplines() {
  return (
    <Section id="by-discipline" tint>
      <div className="mb-3 sm:mb-4">
        <Eyebrow>By Discipline</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        Discipline-Specific <span className="text-[#d95959]">Marketing for Therapists</span>
      </H2>
      <p className="max-w-[1100px] mt-[15px] mb-[30px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        Each discipline gets patients from different referral sources and faces different payer rules before the first visit, so each one needs its own marketing plan.
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 auto-rows-fr gap-6">
        {DISCIPLINES.map((d, i) => (
          <article
            key={d.title}
            className={`group h-full md:col-span-2 flex flex-col rounded-[12px] bg-white overflow-hidden shadow-[0_8px_24px_rgba(40,10,48,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(40,10,48,0.12)] ${PLACEMENT[i]}`}
          >
            <div className="flex items-center gap-4 px-6 sm:px-7 pt-6 sm:pt-7">
              {/* Card image: public/cards imgs/marketing/By Discipline/<card title>.webp */}
              <CardIcon
                src={`${IMAGE_DIR}/${encodeURIComponent(d.title)}.webp`}
                className="shrink-0 w-[88px] h-[88px] -my-3 drop-shadow-[0_4px_6px_rgba(89,30,96,0.3)] transition-transform duration-300 group-hover:scale-110"
              />
              <H3>{d.title}</H3>
            </div>
            <p className="flex-1 px-6 sm:px-7 pt-4 pb-6 text-[16px] leading-[1.6] text-[#333333]">{d.body}</p>
            <Link
              href={d.link.href}
              className="flex items-center justify-between gap-3 border-t border-[#E8DEEA] bg-[#fdfafd] px-6 sm:px-7 py-4 font-heading text-[15px] font-bold text-[#591e60] transition-colors hover:bg-[#591e60] hover:text-white"
            >
              {d.link.label}
              <Icon paths={["M5 12h14", "m13 6 6 6-6 6"]} className="w-5 h-5" />
            </Link>
          </article>
        ))}
      </div>

      <p className="mt-8 max-w-[900px] text-center text-[16px] md:text-[18px] leading-[1.6] text-gray-700">
        <TextLink href="/group-practices">Group and multi-discipline practices</TextLink> get separate pages and referral lists for each service line, all under one brand and one website.
      </p>

      {/* Soft CTA */}
      <div className="mt-8 w-full max-w-[960px] flex flex-col sm:flex-row items-center sm:items-start gap-5 rounded-[16px] bg-white border-2 border-[#591e60] p-6 sm:p-8 text-center sm:text-left shadow-[0_24px_60px_-30px_rgba(89,30,96,0.35)]">
        <CardIcon
          src={`${IMAGE_DIR}/marketing%20pays%20off.webp`}
          className="shrink-0 w-[88px] h-[88px] -my-4 drop-shadow-[0_4px_6px_rgba(89,30,96,0.3)]"
        />
        <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#333]">
          <span className="font-heading font-bold text-[#591e60]">Marketing pays off when each new patient&apos;s coverage checks out.</span> Our eligibility team can{" "}
          <TextLink href="/insurance-verification-for-therapists">verify benefits before the first visit</TextLink>, so a booked session doesn&apos;t turn into a denied claim.
        </p>
      </div>
    </Section>
  );
}
