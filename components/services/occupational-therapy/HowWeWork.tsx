import CardIcon from "@/components/about-us/CardIcon";
import FlowLine from "./FlowLine";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";

// Paste each step's icon link into `icon`; until then an empty dashed slot holds its place
const STEPS = [
  {
    title: "Free Billing Assessment",
    description: "A sample of your recent OT claims and open AR gets reviewed, and you see what's fixable before you sign anything.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Free%20Billing%20Assessment.webp",
  },
  {
    title: "Setup and Onboarding",
    description: "Your EHR gets connected, and each OT's payer enrollment and taxonomy is confirmed. GO and CO rules are then built into your charge templates.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Setup%20and%20Onboarding.webp",
  },
  {
    title: "First Clean Claims",
    description: "Live claims start going out once each OT's credentialing is confirmed active, every one scrubbed against the rules set up during onboarding.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/First%20Clean%20Claims.webp",
  },
  {
    title: "Daily Claim Work",
    description: "Eligibility is checked before visits, every note is coded for units and modifiers, and claims are scrubbed before submission.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Daily%20Claim%20Work.webp",
  },
  {
    title: "Denials and AR",
    description: "New denials are worked by cause, and your existing AR is picked up and prioritized before filing windows close.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Denials%20and%20AR.webp",
  },
  {
    title: "Monthly Review",
    description: "You get a monthly OT report and a call with your account manager to walk through collections, denials, and next steps.",
    icon: "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Monthly%20Review.webp",
  },
];

// The winding line is drawn in pieces so every bend gets the same radius:
// a "U-turn" on one side of each step (top, side and bottom edge, both outer corners rounded),
// a straight run between steps that stops where the U-turns begin, and open ends at the first and last step.
// Paste the icon link for the tile where the line starts
const START_ICON = "/cards%20imgs/Occupational%20Therapy%20Billing/How%20Onboarding%20Works/Onboarding%20Start.webp";
// The static line is invisible; FlowLine draws the dark line as the page scrolls
const LINE_COLOR = "transparent";
const TURN = "w-14"; // width of a U-turn = the corner radius (56px)
const RADIUS = "56px";

// SECTION 4: HOW WE WORK
export default function HowWeWork() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="How Onboarding Works"
          heading={
            <>
              A Simple <Accent>Six-Step Process</Accent> From First Call to Paid OT Claims
            </>
          }
          intro="Switching billers shouldn't stall your cash flow. Here's how Prime Therapy Billing takes over your OT claims, starting with a free claim review and ending in a monthly report."
        />

        {/* Narrower than the page so each icon sits close to its text */}
        <div className="relative max-w-[960px] mx-auto">
        {/* Start of the line: an icon tile in the centre, the line dropping from it and curving into step 1.
            Phones skip it: there the steps run down one straight rail (see FlowLine). */}
        <div className="hidden sm:block relative h-[200px] -mb-[5px]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10 flex h-28 w-28 items-center justify-center rounded-[12px] bg-white shadow-[0_24px_50px_-24px_rgba(89,30,96,0.55)] border border-[#591e60]/[0.06]">
            <CardIcon src={START_ICON} alt="OT billing onboarding" className="h-20 w-20 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
          </div>
          <span
            aria-hidden="true"
            data-flow-start
            className="absolute left-1/2 -translate-x-[2.5px] top-28 bottom-0 w-14 border-l-[5px] border-b-[5px]"
            style={{ borderColor: LINE_COLOR, borderBottomLeftRadius: RADIUS }}
          />
        </div>
        <ol id="ot-steps-line" className="flex flex-col">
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
                      Step {index + 1}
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
        <FlowLine listId="ot-steps-line" />
        </div>
      </div>
    </section>
  );
}
