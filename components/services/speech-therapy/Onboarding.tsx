import CardIcon from "@/components/about-us/CardIcon";
import FlowLine from "@/components/services/occupational-therapy/FlowLine";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Paste each step's icon link into `icon`; until then an empty dashed slot holds its place
const STEPS = [
  {
    title: "Free Reimbursement Review",
    when: "Before signing",
    description: "Recent claims and open AR get checked, so you see what is recoverable before committing to anything.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/Free%20Reimbursement%20Review.webp",
  },
  {
    title: "Discovery and Access",
    when: "At kickoff",
    description: "Your payer mix gets mapped and your EHR and clearinghouse access is set up, with your SLPs documenting exactly where they do today.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/Discovery%20and%20Access.webp",
  },
  {
    title: "Setup",
    when: "Before the first claim",
    description: "GN, KX, the 2027 timed codes, and your fee schedules get built into your charge templates, and ERA and EFT routing is verified.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/Setup.webp",
  },
  {
    title: "First Clean Claims",
    when: "As soon as setup clears",
    description: "Claims go out after a setup audit of NPI, taxonomy, fee schedule, and modifiers, so your billing never pauses during the switch.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/First%20Clean%20Claims.webp",
  },
  {
    title: "Old AR Recovery",
    when: "Runs in parallel",
    description: "Your backlog is worked alongside new claims, starting with anything still inside timely filing. Nothing writes off without your sign-off.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/Old%20AR%20Recovery.webp",
  },
  {
    title: "First Monthly Report",
    when: "Your first month",
    description: "Your dedicated specialist reviews collections by payer and AR aging with you.",
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/First%20Monthly%20Report.webp",
  },
];

// The winding line is drawn in pieces so every bend gets the same radius:
// a "U-turn" on one side of each step (top, side and bottom edge, both outer corners rounded),
// a straight run between steps that stops where the U-turns begin, and open ends at the first and last step.
// Paste the icon link for the tile where the line starts
const START_ICON = "/cards%20imgs/Speech%20Therapy%20Billing/How%20Onboarding%20Works/Onboarding%20Start.webp";
// The static line is invisible; FlowLine draws the dark line as the page scrolls
const LINE_COLOR = "transparent";
const TURN = "w-14"; // width of a U-turn = the corner radius (56px)
const RADIUS = "56px";

// SECTION 12: ONBOARDING (same winding, scroll-drawn line as the OT How We Work section)
export default function Onboarding() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="How Onboarding Works"
          heading={
            <>
              Switch <Accent>Speech Therapy Billing Companies</Accent> Without a Gap in Your Revenue
            </>
          }
          intro="Switching billers is where practices lose a month of cash flow. Prime Therapy Billing runs onboarding so claims keep going out during the transition. Your old AR backlog gets worked at the same time, so nothing sits waiting for the handover to finish."
        />

        {/* Narrower than the page so each icon sits close to its text */}
        <div className="relative max-w-[960px] mx-auto">
        {/* Start of the line: an icon tile in the centre, the line dropping from it and curving into step 1.
            Phones skip it: there the steps run down one straight rail (see FlowLine). */}
        <div className="hidden sm:block relative h-[200px] -mb-[5px]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10 flex h-28 w-28 items-center justify-center rounded-[12px] bg-white shadow-[0_24px_50px_-24px_rgba(89,30,96,0.55)] border border-[#591e60]/[0.06]">
            <CardIcon src={START_ICON} alt="SLP billing onboarding" className="h-16 w-16 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
          </div>
          <span
            aria-hidden="true"
            data-flow-start
            className="absolute left-1/2 -translate-x-[2.5px] top-28 bottom-0 w-14 border-l-[5px] border-b-[5px]"
            style={{ borderColor: LINE_COLOR, borderBottomLeftRadius: RADIUS }}
          />
        </div>
        <ol id="slp-steps-line" className="flex flex-col">
          {STEPS.map((step, index) => {
            const turnRight = index % 2 === 0;
            const isFirst = index === 0;
            const isLast = index === STEPS.length - 1;

            return (
              <li key={step.title} className={`relative ${isFirst ? "" : "-mt-[5px]"}`}>
                {/* U-turn on the bend side */}
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-y-0 ${TURN} border-y-[5px] ${turnRight ? "right-0 border-r-[5px]" : "left-0 border-l-[5px]"}`}
                  style={{
                    borderColor: LINE_COLOR,
                    ...(turnRight
                      ? { borderTopRightRadius: RADIUS, borderBottomRightRadius: RADIUS }
                      : { borderTopLeftRadius: RADIUS, borderBottomLeftRadius: RADIUS }),
                  }}
                />
                {/* Line from the start curve to step 1 */}
                {isFirst && (
                  <span aria-hidden="true" className="hidden sm:block absolute top-0 left-[calc(50%+52px)] right-14 h-[5px]" style={{ backgroundColor: LINE_COLOR }} />
                )}
                {/* Straight run to the next step's U-turn, or the line leaving the last step */}
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute bottom-0 h-[5px] ${isLast ? (turnRight ? "left-0 right-14" : "left-14 right-0") : "left-14 right-14"}`}
                  style={{ backgroundColor: LINE_COLOR }}
                />

                {/* Node on the bend */}
                <span
                  aria-hidden="true"
                  className={`hidden sm:block absolute z-10 top-1/2 -translate-y-1/2 h-[72px] w-4 rounded-full bg-[#d95959] ${
                    turnRight ? "-right-[5.5px]" : "-left-[5.5px]"
                  }`}
                />

                {/* Icon tile and text; the icon sits on the side away from the bend. Phones: a small tile on the
                    left rail with the text beside it at full width */}
                <div
                  className={`relative flex flex-row items-start sm:items-center gap-5 py-5 sm:py-7 ${
                    turnRight ? "sm:gap-16 lg:gap-20 sm:pl-10 sm:pr-24" : "sm:gap-10 sm:pr-10 sm:pl-24 sm:flex-row-reverse sm:justify-between"
                  }`}
                >
                  <div data-flow-node className="flex h-14 w-14 sm:h-40 sm:w-40 shrink-0 items-center justify-center rounded-[12px] sm:rounded-[12px] bg-white shadow-[0_24px_50px_-28px_rgba(89,30,96,0.5)] border border-[#591e60]/[0.06]">
                    <CardIcon src={step.icon} alt={step.title} className="h-9 w-9 sm:h-28 sm:w-28 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
                  </div>

                  <div className={`min-w-0 max-w-[480px] ${turnRight ? "" : "sm:mr-auto"}`}>
                    <span className="font-heading inline-flex items-center rounded-md bg-[#591e60] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                      Step {index + 1} <span className="mx-1.5 opacity-60">·</span> {step.when}
                    </span>
                    <h3 className="font-heading mt-3 sm:mt-4 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{step.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.6] text-[#333333]">{step.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        {/* Light that flows along the line as the page scrolls */}
        <FlowLine listId="slp-steps-line" />
        </div>

        {/* What we need from you */}
        <div className="mx-auto mt-12 flex max-w-[960px] flex-col items-start gap-5 rounded-[12px] bg-white p-7 shadow-[0_4px_16px_rgba(89,30,96,0.07)] sm:flex-row sm:items-center sm:p-8">
          <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-[#d95959] text-white">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z" />
              <path d="M8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2" />
              <path d="m9 14 2 2 4-4" />
            </svg>
          </span>
          <div>
            <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">What We Need From You</h3>
            <p className="mt-2 text-[16px] leading-[1.6] text-[#333333]">
              EHR and clearinghouse logins, your SLPs&apos; NPIs, payer contracts and fee schedules, and a recent AR aging report.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
