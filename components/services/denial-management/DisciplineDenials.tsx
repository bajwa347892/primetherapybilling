import type { ReactNode } from "react";
import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_DENIALS_ID } from "./constants";

const ROWS: [ReactNode, string][] = [
  [
    "Physical therapy",
    "Missing GP modifier, pooled rehab visit limits, visits past the approved count (CARC 198), KX on the threshold shared with speech",
  ],
  [
    "Occupational therapy",
    "Missing GO modifier, KX on the separate OT threshold, CO and GO pairing errors on OTA visits, rehab versus habilitative visit limits",
  ],
  [
    "Speech therapy",
    "Missing GN modifier, KX on the threshold shared with PT, habilitative coverage for developmental delays, dysphagia documentation for medical necessity",
  ],
  [
    "ABA",
    "Credential modifiers each payer requires, rendering-provider rules for RBTs, concurrent 97153 and 97155 billing, EVV in states that apply it to ABA",
  ],
  [
    <>
      Mental health
      <span className="block whitespace-normal font-body text-[13px] md:text-[14px] font-normal text-[#591e60]/80">
        Counselors, LCSWs, LMFTs, psychologists
      </span>
    </>,
    "Session-count authorizations, telehealth place of service and modifiers, claims sent to the medical plan when a behavioral health carve-out pays, clinicians still in credentialing",
  ],
  [
    "Medicare Advantage patients",
    "Prior auth denials, which must state a specific reason since 2026, and plan criteria stricter than Original Medicare allows",
  ],
  [
    "Medicaid patients",
    "Wrong managed care plan after a switch, MCO-specific prior auth rules, state timely filing limits, EVV mismatches where the state applies EVV",
  ],
];

// SECTION 5: DENIALS BY DISCIPLINE (anchor target of the hero's secondary link)
// The shared brand table on the lilac band, with its caption above.
export default function DisciplineDenials() {
  return (
    <section id={DISCIPLINE_DENIALS_ID} className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Payer-Specific Rules"
          heading={
            <>
              <Accent>Denial Management for Therapists</Accent>, Discipline by Discipline
            </>
          }
          intro="A speech therapy claim and an ABA claim can come back denied on the same day for reasons that have nothing in common. Prime Therapy Billing works each discipline by the rules its payers apply."
        />

        <div className="mx-auto max-w-[1100px]">
          <p className="mb-4 text-center text-[14px] leading-[1.5] text-[#591e60]">
            Physical therapy, occupational therapy, speech therapy, ABA, and mental health claim denials we work.
          </p>
          <DataTable headers={["Discipline or Payer", "Denials We Work"]} rows={ROWS} plain lastColumnBold={false} />
        </div>
      </div>
    </section>
  );
}
