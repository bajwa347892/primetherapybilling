import { SECTION_PADDING, SectionHeader, Accent } from "./ui";

// One row per treatment area: its common codes, then what we check
const AREAS = [
  {
    area: "Stroke and Neuro Rehab",
    codes: ["I69 (e.g., I69.351)", "G35 subcodes (MS)", "G20 subcodes (Parkinson's)", "G80 (cerebral palsy)"],
    check: "Full specificity; G35, G20 and G80 on their own aren't billable",
  },
  {
    area: "Hand and Upper Extremity",
    codes: ["S-codes", "M65 (tenosynovitis)", "M70 (soft tissue overuse)"],
    check: "7th character \"D\" on rehab visits, plus laterality",
  },
  {
    area: "Pediatric",
    codes: ["F82 (motor coordination disorder)", "F84.0 (autism)"],
    check: "Each payer's coverage rules for the treatment billed",
  },
  {
    area: "Cognitive and Daily Living",
    codes: ["F06.8", "Z74.09", "Z73.6"],
    check: "Underlying condition coded first with F06.8; Z codes as secondary, not primary",
  },
];

// The "See All OT ICD-10 Codes" button was removed until the OT ICD-10 guide page exists (Hamza, 2026-12-02)

const HEADERS = ["Treatment Area", "Common ICD-10 Codes", "What Gets Checked"];

// SECTION 8: DIAGNOSIS CODING
// One premium table: purple header row, then a row per treatment area with its common codes and the check we run.
// Scrolls sideways inside its own rounded box on narrow phones instead of widening the page.
export default function DiagnosisCoding() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="OT ICD-10 Codes"
          heading={
            <>
              Precise <Accent>ICD-10 Coding</Accent> for Occupational Therapy Claims
            </>
          }
          intro="ICD-10 codes for occupational therapists have to match the condition the OT is treating, coded to full specificity. A vague or non-billable diagnosis can deny a claim even when the CPT code is right. The diagnosis always comes from your OT's documentation, and each one gets checked as billable and matched to the treatment before the claim goes out."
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
                    <td className="mt-4 rounded-xl bg-[#fbf6fa] px-4 py-3 lg:mt-0 lg:rounded-none lg:bg-transparent lg:px-5 lg:py-4 align-top text-[16px] lg:text-[15px] leading-[1.6] lg:leading-[1.5] text-[#333333] before:mb-1 before:block before:font-heading before:text-[12px] before:font-bold before:uppercase before:tracking-wider before:text-[#591e60]/70 before:content-['Common_ICD-10_Codes'] lg:before:content-none">{item.codes.join(", ")}</td>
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
      </div>
    </section>
  );
}
