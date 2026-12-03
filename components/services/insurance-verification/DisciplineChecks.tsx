import type { ReactNode } from "react";
import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_CHECKS_ID } from "./constants";

const ROWS: [ReactNode, string][] = [
  ["Physical therapy", "Shared rehab visit pool, Medicare PT and SLP threshold use, auth trigger visit, workers' comp or auto claim details"],
  ["Occupational therapy", "Separate Medicare OT threshold, rehab versus habilitative visits, pediatric OT under Medicaid"],
  ["Speech therapy", "Threshold shared with PT, pooled or separate speech limit, habilitative coverage for developmental delays"],
  ["ABA", "Fully insured or self-funded plan, state mandate caps, authorized units, EVV, TRICARE autism coverage"],
  [
    <>
      Mental health
      <span className="block whitespace-normal font-body text-[13px] md:text-[14px] font-normal text-[#591e60]/80">
        Counselors, LCSWs, LMFTs, psychologists
      </span>
    </>,
    "Behavioral health administrator, parity-compliant limits, telehealth place of service, out-of-network benefits",
  ],
  ["Medicare patients", "Part B or Medicare Advantage, KX threshold use, certifying physician in PECOS, payer order"],
  ["Medicaid patients", "Current managed care plan, behavioral health carve-out, renewal date, state EVV rule"],
];

// SECTION 5: DISCIPLINE AND PAYER CHECKS (anchor target of the hero's secondary link)
// The shared brand table on the lilac band, with its caption above and the closing line under it.
export default function DisciplineChecks() {
  return (
    <section id={DISCIPLINE_CHECKS_ID} className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Therapy-Specific Checks"
          // Wide enough on desktop for the intro to sit in two rows
          wideIntro
          introClassName="lg:max-w-[1200px]!"
          heading={
            <>
              <Accent>Insurance Verification for Therapists</Accent>, Built Around Each Discipline and Payer
            </>
          }
          intro="Prime Therapy Billing checks each discipline a patient sees on its own, since PT, OT, SLP, ABA, and mental health can sit under different benefits or even different companies. Medicare and Medicaid patients get extra checks on top."
        />

        <div className="mx-auto max-w-[1100px]">
          <p className="mb-4 text-center text-[14px] leading-[1.5] text-[#591e60]">
            What physical therapy, occupational therapy, speech therapy, ABA, and mental health insurance verification include.
          </p>
          <DataTable headers={["Discipline or Payer", "What We Check Beyond Active Coverage"]} rows={ROWS} plain lastColumnBold={false} />
          <p className="mt-[10px] text-center font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
            Every item lands on the benefits summary your front desk sees before the visit.
          </p>
        </div>
      </div>
    </section>
  );
}
