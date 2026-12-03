import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

type CodeRow = { code: string; covers: string; bills: string };

// TODO: replace with the SLP CPT code guide URL once that page is published (the content gives a placeholder only)
export const SLP_CPT_GUIDE_URL = "#";
// The guide links stay hidden until the guide page exists (same as the correct-content site)
export const SLP_CPT_GUIDE_READY = SLP_CPT_GUIDE_URL !== "#";

// The content table's rows, grouped by its Category column; each category has its own colour
const GROUPS: { category: string; color: string; codes: CodeRow[] }[] = [
  {
    category: "Treatment",
    color: "#591e60",
    codes: [
      { code: "92507", covers: "Individual speech, language, and voice treatment", bills: "One unit per session, through 2026" },
      { code: "92654, 92655", covers: "Fluency", bills: "30-minute base plus 15-minute add-on, from 2027" },
      { code: "92656, 92657", covers: "Speech sound production", bills: "30-minute base plus 15-minute add-on, from 2027" },
      { code: "92658, 92659", covers: "Language", bills: "30-minute base plus 15-minute add-on, from 2027" },
      { code: "92660, 92661", covers: "Combined speech sound and language", bills: "30-minute base plus 15-minute add-on, from 2027" },
      { code: "92662, 92663", covers: "Voice, upper airway, and resonance", bills: "30-minute base plus 15-minute add-on, from 2027" },
      { code: "92508", covers: "Group treatment", bills: "Per session" },
      { code: "G0903", covers: "Medicare pediatric treatment", bills: "Once per day, from 2027" },
    ],
  },
  {
    category: "Evaluation",
    color: "#d95959",
    codes: [
      { code: "92521 to 92524", covers: "Fluency, speech sound, combined, and voice evaluations", bills: "Per evaluation" },
      { code: "96105", covers: "Aphasia assessment", bills: "Per hour" },
      { code: "96125", covers: "Standardized cognitive testing", bills: "Per hour" },
    ],
  },
  {
    category: "Dysphagia",
    color: "#a2588f",
    codes: [
      { code: "92526", covers: "Swallowing treatment", bills: "One unit per session" },
      { code: "92610", covers: "Swallowing evaluation", bills: "Per evaluation" },
      { code: "92611, 92612", covers: "Video swallow study (MBS) and endoscopic study (FEES)", bills: "Per study" },
    ],
  },
  {
    category: "AAC",
    color: "#8572b3",
    codes: [
      { code: "92605, 92618", covers: "Non-speech-generating device evaluation", bills: "First hour, then each 30 minutes" },
      { code: "92607, 92608", covers: "Speech-generating device evaluation", bills: "First hour, then each 30 minutes" },
      { code: "92606, 92609", covers: "Device training and programming", bills: "Per session" },
    ],
  },
  {
    category: "Cognitive",
    color: "#e0857a",
    codes: [{ code: "97129, 97130", covers: "Cognitive function intervention", bills: "First 15 minutes, then each 15" }],
  },
  {
    category: "Caregiver",
    color: "#3e1243",
    codes: [
      { code: "97550 to 97552", covers: "Caregiver training (CPT)", bills: "30-minute base, 15-minute add-on, group" },
      { code: "G0541 to G0543", covers: "Caregiver training in direct care (Medicare)", bills: "30-minute base, 15-minute add-on, group" },
    ],
  },
];

// SECTION 8: CPT CODES
// One code table. The category cell spans its rows, and each category's "Bills" cells are tinted in its colour.
export default function CptCodes() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="SLP CPT Codes"
          heading={
            <>
              Every <Accent>Speech Therapy CPT Code</Accent> We Bill, Updated for 2027
            </>
          }
          intro="Prime Therapy Billing codes the full SLP set, from evaluation and dysphagia to AAC and caregiver training. The timed treatment codes that replace 92507 on January 1, 2027 are already loaded, so your claims carry the right code on the right date."
        />

        {/* Laptops and up: one table. Below 1024px each category becomes its own card (category strip on top, then
            one row per code), so the "Bills" column is never cut off or hidden in a sideways scroll. */}
        <div className="lg:overflow-x-hidden lg:rounded-[12px] lg:bg-white lg:shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
          <table className="block lg:table w-full lg:min-w-[820px] border-collapse text-left">
            <thead className="hidden lg:table-header-group">
              <tr>
                <th scope="col" className="font-heading bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white w-[20%]">CPT / HCPCS Code</th>
                <th scope="col" className="font-heading bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white w-[45%]">Service Description</th>
                <th scope="col" className="font-heading bg-[#d95959] px-5 py-3 text-[17px] font-bold text-white w-[35%]">How It Bills</th>
              </tr>
            </thead>
            {GROUPS.map((group) => (
              <tbody
                key={group.category}
                className="mb-5 block overflow-hidden rounded-[12px] bg-white shadow-[0_6px_20px_-8px_rgba(89,30,96,0.18)] last:mb-0 lg:mb-0 lg:table-row-group lg:overflow-visible lg:rounded-none lg:shadow-none"
              >
                {group.codes.map((row, index) => (
                  <tr
                    key={row.code}
                    className="flex flex-col gap-1 border-t border-[#591e60]/[0.08] px-5 py-4 first:border-t-0 sm:grid sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:items-start sm:gap-x-5 lg:table-row lg:border-t-0 lg:p-0 group relative transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 hover:scale-[1.012] hover:bg-white hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]"
                  >
                    {/* Category name: the header strip of each card below 1024px; the table has no category column */}
                    {index === 0 && (
                      <th
                        scope="rowgroup"
                        className="-mx-5 -mt-4 mb-3 block bg-(--cat-tint) px-5 py-3.5 sm:col-span-3 lg:hidden align-top"
                        style={{ "--cat-tint": `${group.color}14` } as React.CSSProperties}
                      >
                        <span className="font-heading text-[16px] font-extrabold text-[#591e60]">{group.category}</span>
                      </th>
                    )}
                    <td className="font-heading block p-0 lg:table-cell lg:px-5 lg:py-4 align-top text-[17px] lg:text-[15px] font-extrabold text-[#591e60] whitespace-nowrap transition-colors duration-300 group-hover:text-[#d95959]">{row.code}</td>
                    <td className="block p-0 lg:table-cell lg:px-5 lg:py-4 align-top text-[16px] lg:text-[15px] leading-[1.5] text-[#333333]">{row.covers}</td>
                    {/* On cards the Bills line gets its own label and a box tinted with its category colour; in the table it sits on white */}
                    <td
                      className="mt-2 block rounded-lg bg-(--bills-tint) px-3 py-2 sm:mt-0 lg:table-cell lg:rounded-none lg:bg-white lg:px-5 lg:py-4 align-top text-[15px] font-normal leading-[1.5] text-[lab(27.1134_-0.956401_-12.3224)] before:block before:font-heading before:text-[11px] before:font-bold before:uppercase before:tracking-wider before:text-[#d95959] before:content-['Bills'] lg:before:content-none"
                      style={{ "--bills-tint": `${group.color}1a` } as React.CSSProperties}
                    >
                      {row.bills}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        {SLP_CPT_GUIDE_READY && (
        <p className="mt-10 text-center text-[16px] md:text-[18px] leading-[1.6] text-[#591e60]">
          Need the rules behind each code? See our{" "}
          <Link href={SLP_CPT_GUIDE_URL} className="font-semibold text-[#d95959] underline underline-offset-4 decoration-[#d95959]/60 transition-colors hover:text-[#591e60] hover:decoration-[#591e60]/60">
            speech therapy CPT code guide
          </Link>
          .
        </p>
        )}
      </div>
    </section>
  );
}
