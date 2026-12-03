import type { ReactNode } from "react";
import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_AR_ID } from "./constants";

const ROWS: ReactNode[][] = [
  [
    "Physical therapy",
    "Visits past the plan's approved count, and comp or auto cases waiting on an adjuster",
    "Match visits to the authorization before refiling, and log each adjuster contact",
  ],
  [
    "Occupational therapy",
    "Claims near the separate Medicare OT threshold, and rehab visits billed to a habilitative benefit",
    "Track OT threshold use on its own, and rebill under the right benefit",
  ],
  [
    "Speech therapy",
    "Pediatric Medicaid patients who switched plans, with claims sent to the old one",
    "Refile with the plan in force on the date of service",
  ],
  [
    "ABA",
    "Sessions billed past the authorized units or end date",
    <>
      Reconcile units against each authorization and hand overages to our{" "}
      <Link href="/therapy-prior-authorization" className="underline underline-offset-2 hover:text-[#d95959]">
        authorization specialists
      </Link>
    </>,
  ],
  [
    "Mental health",
    "Claims at the wrong company when a behavioral health administrator pays, and sessions held for unsigned notes",
    "Refile with the paying administrator, and list each session waiting on a note",
  ],
  [
    "Medicaid patients",
    "Coverage gaps from six-month renewals for most expansion adults from 2027, and shorter retroactive coverage",
    "Recheck eligibility at each renewal and rebill retroactive months while they count",
  ],
  [
    "Medicare Advantage patients",
    "Non-contracted clean claims unpaid after 30 days",
    "Escalate under the federal prompt-pay standard; contracted claims follow your contract",
  ],
];

// SECTION 7: AR BY DISCIPLINE AND PAYER
// The shared brand table on the lilac band, with its caption above.
export default function DisciplineAR() {
  return (
    <section id={DISCIPLINE_AR_ID} className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Discipline and Payer"
          heading={
            <>
              Where <Accent>Therapy AR</Accent> Gets Stuck, by Discipline and Payer
            </>
          }
          intro="Sort a therapy aging report by discipline, and the stuck claims bunch up in different places for each one. Medicaid and Medicare Advantage patients add their own rules on top."
        />

        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-center text-[14px] leading-[1.5] text-[#591e60]">
            Physical therapy, occupational therapy, speech therapy, ABA, and mental health accounts receivable, row by row.
          </p>
          <DataTable headers={["Discipline or Payer", "Where Claims Stall", "What We Do"]} rows={ROWS} plain lastColumnBold={false} />
        </div>
      </div>
    </section>
  );
}
