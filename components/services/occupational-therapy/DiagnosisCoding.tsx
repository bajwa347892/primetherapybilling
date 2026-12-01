import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";

// One row per treatment area: its common codes, then what we check
const AREAS = [
  {
    area: "Stroke and neuro rehab",
    codes: ["I69 (e.g., I69.351)", "G35 subcodes (MS)", "G20 subcodes (Parkinson's)", "G80 (cerebral palsy)"],
    check: "Full specificity; G35 and G20 on their own aren't billable",
  },
  {
    area: "Hand and upper extremity",
    codes: ["S-codes", "M65 (tenosynovitis)", "M70 (soft tissue overuse)"],
    check: "7th character \"D\" on rehab visits, plus laterality",
  },
  {
    area: "Pediatric",
    codes: ["F82 (motor coordination disorder)", "F84.0 (autism)"],
    check: "Each payer's coverage rules for the treatment billed",
  },
  {
    area: "Cognitive and daily living",
    codes: ["F06.8", "Z74.09", "Z73.6"],
    check: "Underlying condition coded first with F06.8; Z codes as secondary, not primary",
  },
];

// TODO: replace with the OT ICD-10 guide URL once that page is published (the content gives a placeholder only)
const ICD10_GUIDE_URL = "#";

const HEADERS = ["Treatment area", "Common codes", "What we check"];

// SECTION 8: DIAGNOSIS CODING
// One premium table: purple header row, then a row per treatment area with its common codes and the check we run.
// Scrolls sideways inside its own rounded box on narrow phones instead of widening the page.
export default function DiagnosisCoding() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="OT ICD-10 Codes"
          heading={
            <>
              Precise <Accent>ICD-10 Coding</Accent> for Occupational Therapy Claims
            </>
          }
          intro="ICD-10 codes for occupational therapists have to match the condition the OT is treating, coded to full specificity. A vague or non-billable diagnosis can deny a claim even when the CPT code is right. We don't choose diagnoses; we verify the documented one is billable and supports the treatment."
        />

        {/* Laptops and up: a three-column table. Below 1024px each row becomes a card (area, its codes, and
            what we check), two side by side on tablets, so nothing is cut off or hidden in a sideways scroll. */}
        <div className="lg:overflow-hidden lg:rounded-[12px] lg:bg-white lg:shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
          <div>
            <table className="block lg:table w-full border-collapse text-left">
              <thead className="hidden lg:table-header-group">
                <tr>
                  {HEADERS.map((header, index) => (
                    <th
                      key={header}
                      scope="col"
                      className={`font-heading px-5 py-3 text-[17px] font-bold text-white ${index === HEADERS.length - 1 ? "bg-[#d95959]" : "bg-[#591e60]"} ${index === 0 ? "w-[26%]" : index === 1 ? "w-[38%]" : ""}`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:table-row-group">
                {AREAS.map((item) => (
                  <tr
                    key={item.area}
                    className="flex flex-col rounded-[12px] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(89,30,96,0.35)] lg:table-row lg:rounded-none lg:p-0 lg:shadow-none group relative transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 hover:scale-[1.012] lg:hover:bg-white hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)] lg:hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]"
                  >
                    <th scope="row" className="p-0 lg:px-5 lg:py-4 align-top">
                      <span className="font-heading block text-[20px] lg:text-[15px] font-bold lg:font-extrabold leading-[1.35] text-[#591e60] transition-colors duration-300 group-hover:text-[#d95959]">
                        {item.area}
                      </span>
                    </th>
                    <td className="mt-4 rounded-xl bg-[#fbf6fa] px-4 py-3 lg:mt-0 lg:rounded-none lg:bg-transparent lg:px-5 lg:py-4 align-top text-[16px] lg:text-[15px] leading-[1.6] lg:leading-[1.5] text-[#333333] before:mb-1 before:block before:font-heading before:text-[12px] before:font-bold before:uppercase before:tracking-wider before:text-[#591e60]/70 before:content-['Common_codes'] lg:before:content-none">{item.codes.join(", ")}</td>
                    <td className="mt-4 p-0 lg:mt-0 lg:px-5 lg:py-4 align-top">
                      <span className="flex items-start gap-3 text-[16px] leading-[1.6] text-[#333333] lg:text-[15px] lg:leading-[1.5] lg:font-bold lg:text-[#591e60]">
                        <svg
                          className="mt-[3px] h-5 w-5 shrink-0 text-[#d95959]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                        {item.check}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href={ICD10_GUIDE_URL}
            className="btn-hover [--btn-hover-ring:transparent]! inline-flex items-center justify-center gap-3 rounded-lg border-2 border-[#591e60] bg-white px-6 min-h-[48px] font-semibold text-[16px] text-[#591e60] transition-colors"
          >
            See All OT ICD-10 Codes <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
