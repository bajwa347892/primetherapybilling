import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";
import PracticeRows, { type PracticeCard } from "./PracticeRows";

const LINK_CLASS = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";

const PRACTICE_CARDS: PracticeCard[] = [
  {
    title: "Solo OT Private Practices",
    icon: "solo",
    image: "/cards%20imgs/Who%20We%20Serve/Solo%20OT%20Private%20Practices.webp",
    description:
      "New to insurance or tired of doing it yourself? We handle your private practice billing, from credentialing and payer setup to every claim, so you can stay on the treatment floor.",
  },
  {
    title: "Group OT Practices",
    icon: "group",
    image: "/cards%20imgs/Who%20We%20Serve/Group%20OT%20Practices.webp",
    description:
      "Multiple OTs mean multiple NPIs and schedules. We bill each provider correctly and report collections and denials provider by provider.",
  },
  {
    title: "Pediatric OT Clinics",
    icon: "pediatric",
    image: "/cards%20imgs/Who%20We%20Serve/Pediatric%20OT%20Clinics.webp",
    description:
      "Pediatric OT leans on Medicaid, and several commercial plans deny sensory integration (97533). We check each payer's rules before the visit, not after the denial.",
  },
  {
    title: "Hand Therapy Clinics",
    icon: "hand",
    image: "/cards%20imgs/Who%20We%20Serve/Hand%20Therapy%20Clinics.webp",
    description:
      "We bill orthotic training on the right visit (97760 first, 97763 after) and pair custom splints with the correct L-codes.",
  },
  {
    title: "Multi-Discipline Rehab Clinics",
    icon: "multi",
    image: "/Who%20We%20Serve/Multi-Discipline%20Rehab%20Clinics.webp",
    description: (
      <>
        PT, OT, and SLP each need their own modifier (GP, GO, GN), and Medicare tracks OT&apos;s KX threshold separately. We
        keep every discipline&apos;s claims apart. See our{" "}
        <Link href="/physical-therapy-billing" className={LINK_CLASS}>
          physical therapy billing
        </Link>{" "}
        and{" "}
        <Link href="/specialties/speech-language-pathologist" className={LINK_CLASS}>
          speech therapy billing
        </Link>{" "}
        pages.
      </>
    ),
  },
  {
    title: "Clinics With OTAs",
    icon: "ota",
    image: "/cards%20imgs/Who%20We%20Serve/Clinics%20With%20OTAs.webp",
    description:
      "We apply CO when OTA time passes 10% and bill under the supervising OT. Since 2025, Medicare allows general supervision of OTAs in private practice, and we keep your billing aligned with it.",
  },
];

const SPECIALIZED_SERVICES = [
  "Pediatric occupational therapy",
  "Geriatric occupational therapy",
  "Neurological rehabilitation (stroke, brain injury, MS, Parkinson's)",
  "Hand and upper extremity therapy",
  "Cognitive rehabilitation",
  "Home health occupational therapy",
  "School-based occupational therapy",
  "Work rehabilitation",
];

// SECTION 9: WHO WE WORK WITH
// Two rows of three practice cards: one open card (lilac, with a coral icon) beside two purple tiles; hovering a
// tile opens it (see PracticeRows.tsx). Then the specialized services in a lilac box with coral ticks.
export default function WhoWeWorkWith() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Who We Serve"
          heading={
            <>
              Dedicated <Accent>Occupational Therapy Medical Billing</Accent> for Every Type of Practice
            </>
          }
          intro="Different OT settings break in different places, so billing for occupational therapy has to fit the rules your practice actually runs into. We set it up that way from day one."
        />

        <PracticeRows reveal cards={PRACTICE_CARDS} />

        <div className="mt-6 rounded-[16px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] p-7 sm:p-10">
          <h3 className="font-heading text-center text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">Specialized OT Services We Bill For</h3>
          {/* Two rows of four on desktop; two per row on tablets, one on phones */}
          <ul className="mt-6 flex flex-wrap justify-center gap-x-8">
            {SPECIALIZED_SERVICES.map((service) => (
              <li
                key={service}
                className="flex w-full items-start gap-3 py-3.5 text-[16px] italic leading-[1.5] text-[#591e60] sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-6rem)/4)]"
              >
                <svg
                  aria-hidden="true"
                  className="mt-[1px] h-6 w-6 shrink-0 text-[#d95959]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m4 12.5 5 5L20 6" />
                </svg>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
