import { SECTION_PADDING, SectionHeader, Accent } from "./ui";

const MEDICARE_CHECKS = [
  "Plan-of-care certification by a physician or NPP, with recertification at least every 90 days",
  "Since 2025, no signature needed on the initial plan if a referral is on file and the plan is sent within 30 days",
  "Progress reports at least every 10 treatment days",
  "Maintenance therapy, covered under the Jimmo v. Sebelius settlement when skilled care is needed, even without expected improvement",
  "Medicare Advantage plans, which must follow Traditional Medicare coverage rules",
  "Telehealth, which OTs can bill to Medicare through December 31, 2027",
];

// Simple white card with a coral bar down its left edge; the three cards stack one under another
export const CARD =
  "relative flex w-full flex-col overflow-hidden rounded-[12px] border border-[#591e60]/10 border-l-4 border-l-[#d95959] bg-white px-7 py-8 shadow-[0_4px_16px_rgba(89,30,96,0.07)] sm:px-10";
export const TITLE = "relative font-heading text-[24px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]";
// Same dark slate as the section intro under the H2
export const TEXT = "relative text-[17px] leading-[1.5] text-[lab(27.1134_-0.956401_-12.3224)]";

// SECTION 7: MEDICARE, MEDICAID, AND COMMERCIAL RULES
// Three simple white cards: Medicare full width on top, the other two side by side below it (no scroll animation).
export default function PayerRules() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-x-clip`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Payer Rules"
          heading={
            <>
              Compliant OT Billing for <Accent>Medicare, Medicaid, and Commercial</Accent> Payers
            </>
          }
          intro="Each payer type plays by different rules, and OT claims fail when a biller applies one payer's rules to another. Here's how the big three differ, and what we track for each."
        />

        <div className="mx-auto flex max-w-[1320px] flex-col gap-6">
          {/* Medicare */}
          <article className={`${CARD} !border-2 !border-[#591e60]`}>
            {/* No side image on this card: its text uses the full width */}
            <h3 className={TITLE}>Does Medicare Cover Occupational Therapy?</h3>
            <p className={`mt-3 ${TEXT}`}>
              Yes. Medicare Part B covers outpatient OT when it&apos;s medically necessary and delivered under a certified plan of
              care. On every Medicare patient, we track:
            </p>
            <ul className="relative mt-3 grid grid-cols-1 gap-y-1.5 md:grid-cols-2 md:gap-x-12">
              {MEDICARE_CHECKS.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                  <span className={TEXT}>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Lower two cards in one row (stacked on phones and tablets) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Hospital billing */}
          <article className={`${CARD} !border-l-[#591e60]`}>
            <h3 className={TITLE}>What Does Hospital Billing Look Like for OT?</h3>
            <p className={`mt-3 ${TEXT}`}>
              Hospital outpatient departments, rehab agencies, and SNFs billing Part B file OT on the UB-04 (837I) with a 043X
              revenue code, the CPT code, and GO on every line. Private practices file on the CMS-1500 (837P). Either way,
              Medicare pays outpatient OT from the Physician Fee Schedule, not the hospital outpatient payment system. Critical
              access hospitals are the exception: they&apos;re paid on reasonable cost.
            </p>
          </article>

          {/* Medicaid and commercial */}
          <article className={`${CARD} !border-l-[#591e60]`}>
            <h3 className={TITLE}>How Medicaid and Commercial Plans Differ</h3>
            <p className={`mt-3 ${TEXT}`}>
              Medicare rules don&apos;t carry over automatically. Commercial plans often cap yearly visits, sometimes across PT and
              OT combined, and many require prior authorization after the evaluation. Some count units per code instead of total
              minutes. The 85% OTA payment cut is Medicare&apos;s; other payers apply it only if their policy or your contract does.
              Medicaid rules change by state, especially for pediatric and school-based OT.
            </p>
          </article>
          </div>
        </div>
      </div>
    </section>
  );
}
