import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_RULES_ID } from "./constants";

const ROWS: string[][] = [
  [
    "Physical therapy",
    "UnitedHealthcare Medicare Advantage requests through the UHC provider portal, managed in Optum's systems; Humana Medicare Advantage review by Cohere Health, re-evaluations included; Evolent for many Wellcare plans; American Specialty Health for Cigna in some markets",
  ],
  [
    "Occupational therapy",
    "The same Medicare Advantage reviewers as PT; visits per approval against plan of care dates; evaluation exemptions that differ by program",
  ],
  [
    "Speech therapy",
    "92507 deleted on January 1, 2027, with no UnitedHealthcare notice yet on whether the timed codes replacing it need Medicare Advantage review; no speech category on Humana's national Medicare Advantage list; evaluations reviewed in some Evolent Medicaid programs",
  ],
  [
    "ABA",
    "Separate assessment approval on many plans, TRICARE included; unit counts kept per code; six-month periods on many plans; state autism coverage rules for fully insured plans",
  ],
  [
    "Mental health",
    "Plan-by-plan rules; Indiana Medicaid review after 20 units per member and provider in a rolling year; the behavioral health plan the state assigns; medical necessity criteria in-network providers can request under parity rules",
  ],
];

// SECTION 6: PRIOR AUTHORIZATION BY DISCIPLINE (anchor target of the hero's secondary link)
// The shared brand table on the lilac band, with its caption above and the closing line below.
export default function DisciplineRules() {
  return (
    <section id={DISCIPLINE_RULES_ID} className={`scroll-mt-24 font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Discipline Rules"
          heading={
            <>
              <Accent>Therapy Prior Authorization</Accent> in 2027: What Changes by Discipline
            </>
          }
          intro="Take a UnitedHealthcare Medicare Advantage patient who sees both PT and speech. PT runs on a plan of care the portal reviews, while the speech codes change on January 1, 2027 with their review status unpublished. Every discipline has its own split."
        />

        <div className="mx-auto max-w-[1100px]">
          <p className="mb-4 text-center text-[14px] leading-[1.5] text-[#591e60]">
            What we track in 2027 for physical therapy, occupational therapy, speech therapy, ABA, and mental health prior
            authorization.
          </p>
          <DataTable headers={["Discipline", "What We Track in 2027"]} rows={ROWS} plain lastColumnBold={false} />
          <p className="mt-[10px] text-center font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
            Every approval&apos;s limits sit in one tracker your specialist can pull up.
          </p>
        </div>
      </div>
    </section>
  );
}
