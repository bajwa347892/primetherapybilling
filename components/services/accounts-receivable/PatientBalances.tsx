import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";

const PRACTICE_KEEPS = [
  "Payment plan terms, including any finance charge",
  "Small-balance write-offs, under your written financial policy",
  "The decision to send an account to collections",
  "Balances already in default when we took over",
];

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 6: PATIENT BALANCES
// White band: eyebrow, heading and two paragraphs on the left; the "What Stays With Your Practice" card on the right.
// Stacked on phones and tablets.
export default function PatientBalances() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:items-center lg:gap-12">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 sm:mb-5">
            <Eyebrow>After Insurance Pays</Eyebrow>
          </div>
          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
            <Accent>Patient Balance Follow-Up</Accent> for Therapy Practices
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] mt-[15px]" style={TEXT_COLOR}>
            A patient seen twice a week can owe coinsurance on eight visits a month. Balances climb faster in January, when
            calendar-year deductibles reset. Older balances from a backlog go out with each date of service spelled out, so a bill
            from last spring isn&apos;t a surprise.
          </p>
          <p className="mt-4 text-[16px] md:text-[18px] leading-[1.6]" style={TEXT_COLOR}>
            Some balances can&apos;t go to the patient at all. Medicaid patients owe only Medicaid&apos;s own cost sharing on covered
            services, and QMB patients can&apos;t be billed for Medicare cost sharing. For uninsured and self-pay patients, we flag
            any bill $400 or more above its Good Faith Estimate, since the patient can dispute that gap.
          </p>
        </div>

        <div className="rounded-[12px] border-2 border-[#d95959] bg-white p-7 sm:p-9">
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">
            What Stays With Your Practice
          </h3>
          <ul className="mt-5 space-y-4">
            {PRACTICE_KEEPS.map((item) => (
              <li key={item} className="flex gap-4 text-[16px] leading-[1.6] text-[#333333]">
                <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#591e60]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
