import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_LAUNCH_ID } from "./constants";

const HEADERS = ["Discipline", "Taxonomy Codes", "Medicare Status", "Launch Details Prime Sets Up"];

const DISCIPLINES = [
  {
    name: "Physical Therapy",
    href: "/specialities/physical-therapy-billing",
    taxonomy: "PT 225100000X; PTA 225200000X",
    medicare: "Eligible. New PT practices get a Medicare site visit.",
    details: "GP and CQ modifiers, KX threshold tracking ($2,540 shared with SLP in 2027), and office readiness for the site visit",
  },
  {
    name: "Occupational Therapy",
    href: "/specialities/occupational-therapy-billing-services",
    taxonomy: "OT 225X00000X; OTA 224Z00000X",
    medicare: "Eligible",
    details: "GO modifier, CO modifier for OTA services, and a separate KX threshold ($2,540 in 2027)",
  },
  {
    name: "Speech-Language Pathology",
    href: "/specialities/speech-therapy-billing-services",
    taxonomy: "SLP 235Z00000X",
    medicare: "Eligible",
    details: "GN modifier and the new treatment codes 92654 to 92663 loaded for 2027, since 92507 retires January 1, 2027",
  },
  {
    name: "ABA Therapy",
    href: "/specialities/aba-therapy-billing",
    taxonomy: "BCBA 103K00000X; BCaBA 106E00000X; RBT 106S00000X",
    medicare: "Not a Medicare benefit. Launch runs through Medicaid and commercial plans.",
    details:
      "Prior authorization before the first session, RBT and BCaBA supervision rules for each payer, and each state's Medicaid rules for enrolling RBTs",
  },
  {
    name: "Mental Health",
    href: "/specialities/mental-health-billing-services",
    taxonomy: "LCSW 1041C0700X; LPC 101YP2500X; MHC 101YM0800X; LMFT 106H00000X; Psychologist 103TC0700X; PMHNP 363LP0808X",
    medicare: "LCSW, psychologist, and PMHNP eligible. LMFTs and MHCs, including LPCs, since January 1, 2024.",
    details:
      "Good Faith Estimates for self-pay clients, DEA registration for PMHNPs, and telehealth place of service and modifier rules for each payer",
  },
];

const NAME_LINK_CLASS = "no-underline hover:text-[#d95959]";

// Codes separated by semicolons, one per line
function CodeList({ codes }: { codes: string }) {
  return (
    <>
      {codes.split("; ").map((code) => (
        <span key={code} className="block whitespace-nowrap">
          {code}
        </span>
      ))}
    </>
  );
}

// SECTION 6: DISCIPLINE TABLE (anchor target of the hero's secondary link)
// The shared brand table on desktop and tablets; each row becomes a stacked card on phones. Discipline names link to
// each discipline's billing page.
export default function DisciplineTable() {
  return (
    <section id={DISCIPLINE_LAUNCH_ID} className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          wideIntro
          eyebrow="Discipline-Specific Setup"
          heading={
            <>
              What Each <Accent>Therapy Discipline</Accent> Needs Before the First Claim
            </>
          }
          intro="A PT clinic and an ABA agency open under very different payer rules. Prime builds each launch around your discipline's own taxonomy codes, Medicare status, and claim requirements, so the setup fits how your claims will be read from day one."
        />

        {/* Tablets and desktop: table */}
        <div className="hidden md:block">
          <DataTable
            headers={HEADERS}
            rows={DISCIPLINES.map((discipline) => [
              <Link key="name" href={discipline.href} className={NAME_LINK_CLASS}>
                {discipline.name}
              </Link>,
              <CodeList key="codes" codes={discipline.taxonomy} />,
              discipline.medicare,
              discipline.details,
            ])}
          />
        </div>

        {/* Phones: one stacked card per discipline */}
        <ul className="flex flex-col gap-6 md:hidden">
          {DISCIPLINES.map((discipline) => (
            <li key={discipline.name} className="overflow-hidden rounded-[12px] border border-[#591e60]/15 bg-white shadow-[0_8px_24px_rgba(89,30,96,0.08)]">
              <h3 className="bg-[#591e60] px-5 py-3.5 font-heading text-[20px] font-bold leading-[1.3] text-white">
                <Link href={discipline.href} className="hover:text-[#f2b1b1]">
                  {discipline.name}
                </Link>
              </h3>
              <dl className="flex flex-col gap-4 px-5 py-4 text-[16px] leading-[1.5] text-[#333]">
                <div>
                  <dt className="font-heading text-[14px] font-bold text-[#591e60]">{HEADERS[1]}</dt>
                  <dd className="mt-1">
                    <CodeList codes={discipline.taxonomy} />
                  </dd>
                </div>
                <div>
                  <dt className="font-heading text-[14px] font-bold text-[#591e60]">{HEADERS[2]}</dt>
                  <dd className="mt-1">{discipline.medicare}</dd>
                </div>
                <div>
                  <dt className="font-heading text-[14px] font-bold text-[#591e60]">{HEADERS[3]}</dt>
                  <dd className="mt-1">{discipline.details}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-[900px] text-center text-[16px] md:text-[18px] leading-[1.6]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Opening with more than one discipline under one roof? Prime runs every discipline on the same launch timeline, with one
          specialist tracking all of it.{" "}
          <Link href="/group-practices" className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
            See Group Practice Billing →
          </Link>
        </p>
      </div>
    </section>
  );
}
