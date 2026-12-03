import { SECTION_PADDING, SectionHeader, Accent } from "./ui";

type CodeRow = { code: string; covers: string; mistake: string };

// The intro's three groups, each with the codes from the content table
const GROUPS: { title: string; timed: boolean; color: string; codes: CodeRow[] }[] = [
  {
    title: "OT Evaluation Codes, Billed by Complexity",
    timed: false,
    color: "#591e60",
    codes: [
      { code: "97165", covers: "OT evaluation, low complexity", mistake: "Level the note doesn't support" },
      { code: "97166", covers: "OT evaluation, moderate complexity", mistake: "Level the note doesn't support" },
      { code: "97167", covers: "OT evaluation, high complexity", mistake: "Level the note doesn't support" },
      { code: "97168", covers: "OT re-evaluation", mistake: "Billed for routine progress checks" },
    ],
  },
  {
    title: "Timed Treatment Codes, Billed in 15-Minute Units",
    timed: true,
    color: "#d95959",
    codes: [
      { code: "97530", covers: "Functional therapeutic activities", mistake: "Units above documented minutes" },
      { code: "97110", covers: "Therapeutic exercise", mistake: "Units above documented minutes" },
      { code: "97535", covers: "Self-care and home management training", mistake: "No daily-living goal in the note" },
      { code: "97533", covers: "Sensory integration", mistake: "Aetna, Cigna, and UHC treat it as unproven" },
      { code: "97129 / 97130", covers: "Cognitive intervention, first and each added 15 minutes", mistake: "Billing deleted code 97532" },
      { code: "97760", covers: "Orthotic training, first visit", mistake: "Used on follow-ups instead of 97763" },
      { code: "97763", covers: "Orthotic or prosthetic follow-up", mistake: "Billing deleted code 97762" },
      { code: "97035", covers: "Ultrasound", mistake: "Billed as untimed" },
    ],
  },
  {
    title: "Untimed Codes, Billed Once per Session",
    timed: false,
    color: "#a2588f",
    codes: [
      { code: "97150", covers: "Group therapy", mistake: "Billed as one-on-one time" },
      { code: "G0283", covers: "Unattended e-stim (Medicare)", mistake: "Billing 97014 to Medicare" },
    ],
  },
];

// SECTION 6: OT CODE QUICK REFERENCE
// One table lists every code, with each group's mistake cells tinted in that group's colour.
export default function CptCodes() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="OT CPT Codes"
          heading={
            <>
              Essential <Accent>Occupational Therapy CPT Codes</Accent> and How We Bill Them
            </>
          }
          intro="The occupational therapy CPT codes on most claims come in three groups. Evaluation codes are billed by complexity, timed treatment codes in 15-minute units, and untimed codes once per session. Here are the codes OT clinics bill most, and the mistake that trips each one up."
        />

        {/* Code table: purple header row, bold code column, and the mistake column highlighted in coral.
            Below 1024px the same rows turn into cards (one per code, edged in its group colour), so no
            column is ever cut off or hidden behind a sideways scroll. */}
        <div className="lg:overflow-hidden lg:rounded-[12px] lg:bg-white lg:shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
          <table className="block lg:table w-full border-collapse text-left">
            <thead className="hidden lg:table-header-group">
              <tr>
                <th scope="col" className="font-heading bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white w-[16%]">CPT / HCPCS Code</th>
                <th scope="col" className="font-heading bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white w-[38%]">Service Description</th>
                <th scope="col" className="font-heading bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white w-[14%]">Timed?</th>
                <th scope="col" className="font-heading bg-[#d95959] px-5 py-3 text-[17px] font-bold text-white w-[32%]">Common Billing Mistake</th>
              </tr>
            </thead>
            {GROUPS.map((group) => (
              <tbody key={group.title} className="grid gap-4 sm:grid-cols-2 sm:gap-6 mb-4 sm:mb-6 last:mb-0 lg:table-row-group lg:mb-0">
                {group.codes.map((row) => (
                  <tr
                    key={row.code}
                    // Hover: the row grows a touch and floats on a soft shadow, and its code turns orange
                    className="group relative grid grid-cols-[1fr_auto] grid-rows-[auto_1fr_auto] gap-x-3 rounded-[12px] border-l-[5px] bg-white p-5 shadow-[0_6px_20px_-8px_rgba(89,30,96,0.18)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 hover:scale-[1.012] hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)] lg:table-row lg:rounded-none lg:border-l-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:bg-white lg:hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]"
                    style={{ borderLeftColor: group.color }}
                  >
                    <th scope="row" className="font-heading self-center p-0 lg:px-5 lg:py-4 align-top text-[20px] lg:text-[15px] font-extrabold text-[#591e60] transition-colors duration-300 group-hover:text-[#d95959]">{row.code}</th>
                    <td className="col-span-2 row-start-2 mt-1.5 p-0 lg:mt-0 lg:px-5 lg:py-4 align-top text-[16px] lg:text-[15px] leading-[1.5] text-[#333333]">{row.covers}</td>
                    <td className="col-start-2 row-start-1 self-center p-0 lg:px-5 lg:py-4 align-top text-[15px] leading-[1.5] text-[#333333]">
                      {/* Cards: a Timed / Untimed tag. Table: Yes / No under the "Timed?" header */}
                      <span className="lg:hidden inline-block rounded-full border border-[#591e60]/20 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-[#591e60]">
                        {group.timed ? "Timed" : "Untimed"}
                      </span>
                      <span className="hidden lg:inline">{group.timed ? "Yes" : "No"}</span>
                    </td>
                    {/* On phone and tablet cards the mistake gets its own label and a box tinted with its group's bar colour;
                        in the table it sits on white like every other cell */}
                    <td
                      className="col-span-2 row-start-3 mt-4 rounded-xl bg-(--mistake-tint) px-4 py-3 lg:mt-0 lg:rounded-none lg:bg-white lg:px-5 lg:py-4 align-top text-[15px] font-bold leading-[1.5] text-[#591e60] before:mb-1 before:block before:font-heading before:text-[12px] before:font-bold before:uppercase before:tracking-wider before:text-[#d95959] before:content-['Common_billing_mistake'] lg:before:content-none"
                      style={{ "--mistake-tint": `${group.color}${group.timed ? "21" : group.color === "#591e60" ? "1a" : "1f"}` } as React.CSSProperties}
                    >
                      {row.mistake}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
