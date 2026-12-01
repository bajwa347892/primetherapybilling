import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_RULES_ID } from "./constants";

const ROWS: string[][] = [
  [
    "Physical therapy",
    "UnitedHealthcare Medicare Advantage review through Optum; Humana Medicare Advantage review by Cohere Health, re-evaluations included; Evolent for many Wellcare plans; American Specialty Health for Cigna in some markets",
  ],
  [
    "Occupational therapy",
    "The same Medicare Advantage reviewers as PT; visits per approval against plan of care dates; evaluation exemptions that differ by program",
  ],
  [
    "Speech therapy",
    "UnitedHealthcare Medicare Advantage treatment codes off review since October 1, 2026; no speech category on Humana's national Medicare Advantage list; evaluations reviewed in some Evolent Medicaid programs",
  ],
  [
    "ABA",
    "Separate assessment approval on many plans, TRICARE included; unit counts kept per code; six-month periods on many plans; state autism coverage rules for fully insured plans",
  ],
  [
    "Mental health",
    "Plan-by-plan rules; Indiana Medicaid review after 20 units per member and provider in a rolling year (2026 module); the behavioral health plan the state assigns; medical necessity criteria in-network providers can request under parity rules",
  ],
];

// SECTION 6: PRIOR AUTHORIZATION BY DISCIPLINE (anchor target of the hero's secondary link)
// The shared brand table on the lilac band, with its caption above and the closing line below.
export default function DisciplineRules() {
  return (
    <section id={DISCIPLINE_RULES_ID} className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Discipline Rules"
          heading={
            <>
              <Accent>Therapy Prior Authorization</Accent> in 2026: What Changes by Discipline
            </>
          }
          intro="Take a UnitedHealthcare Medicare Advantage patient who sees both PT and speech. On most of those plans, PT still needs a request, while speech treatment came off the list on October 1, 2026. Every discipline has its own version of that split."
        />

        <div className="mx-auto max-w-[1100px]">
          <p className="mb-4 text-center text-[14px] leading-[1.5] text-[#591e60]">
            What we track in 2026 for physical therapy, occupational therapy, speech therapy, ABA, and mental health prior
            authorization.
          </p>
          <DataTable headers={["Discipline", "What We Track in 2026"]} rows={ROWS} plain />
          <p className="mt-6 text-center font-heading text-[18px] font-bold leading-[1.4] text-[#591e60]">
            Every approval&apos;s limits sit in one tracker your specialist can pull up.
          </p>
        </div>
      </div>
    </section>
  );
}
