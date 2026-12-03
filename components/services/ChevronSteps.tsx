import CardIcon from "@/components/about-us/CardIcon";

export type ChevronStep = {
  id: number;
  title: string;
  description: string;
  dayLabel: string;
  highlights: string[];
  icon?: string;
};

type ChevronStepsProps = {
  steps: ChevronStep[];
  // One icon for every card (a file in /public). Without it each card shows its own `icon`, or an empty slot.
  iconSrc?: string;
  className?: string;
};

// Card grid columns. Five steps: 3 + 2 from 1024px (the last two centred with the 6-column trick), 2 + 2 + 1 (last
// centred) on tablets. Four steps: 2 x 2 across the full 1320px section width. One column on phones.
// White 1px border; on hover the card turns plum with light text.
// Cards stay compact: 18px top and bottom padding, 8px between title and text, 12px above the footer.
const GRID = {
  4: "max-w-[1320px] sm:grid-cols-2",
  5: "max-w-[1320px] sm:grid-cols-2 lg:grid-cols-6",
};
const CARD_SPAN = {
  4: () => "",
  5: (index: number) =>
    `lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""} ${index === 4 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-12px)] lg:mx-0 lg:w-auto" : ""}`,
};

// Step cards shared by the "Switching Over" timelines (Medical Billing, ABA, Credentialing, Mental Health, Physical
// Therapy). Static cards: heading and text on the left, a thin divider, the step's icon on the right, and a footer with
// the step's day label and position dots. Every card is white.
// Every card in the grid is the same height, with a 24px gap both ways, and the layout scales fluidly at every width.
export default function ChevronSteps({ steps, iconSrc, className = "" }: ChevronStepsProps) {
  const count = steps.length >= 5 ? 5 : 4;
  // On hover the card turns plum and its text, divider and dots turn light
  const hoverCard = "group transition-colors duration-300 hover:border-[#591e60] hover:bg-[#591e60]";
  const dark = (classes: string) => ` transition-colors duration-300 ${classes}`;

  return (
    <ol className={`mx-auto grid w-full list-none grid-cols-1 gap-6 p-0 sm:auto-rows-fr ${GRID[count]} ${className}`}>
      {steps.map((step, index) => {
        const icon = iconSrc ?? step.icon ?? "";

        return (
          <li
            key={step.id}
            className={`${hoverCard} flex h-full flex-col rounded-[12px] px-6 py-[18px] shadow-[6px_8px_18px_-4px_rgba(89,30,96,0.22)] sm:px-7 ${CARD_SPAN[count](index)} border border-white bg-white`}
          >
            {/* Heading and text beside the divider and icon */}
            <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] gap-4">
              <div className="min-w-0">
                <h3
                  className={`font-heading text-[clamp(19px,6vw,22px)] font-extrabold leading-[1.25] tracking-tight text-balance text-[#591e60]${dark("group-hover:text-white")}`}
                >
                  {step.title.replace(/\n/g, " ")}
                </h3>
                <p className={`mt-2 text-[16px] leading-[1.5] text-[#333]${dark("group-hover:text-white/90")}`}>{step.description}</p>
              </div>

              <div className={`flex items-center border-l pl-4 border-[#591e60]/35${dark("group-hover:border-white/40")}`}>
                <CardIcon
                  src={icon}
                  className="h-[clamp(64px,6vw,84px)] w-[clamp(64px,6vw,84px)] shrink-0 drop-shadow-[0_4px_6px_rgba(89,30,96,0.3)]"
                />
              </div>
            </div>

            {/* Footer: when this step happens, and where it sits in the sequence */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <span
                className="font-heading text-[14px] font-bold leading-none tracking-wide text-[#d95959]"
              >
                {step.dayLabel.replace(/\n/g, " ")}
              </span>
              <span className="flex items-center gap-1" aria-hidden="true">
                {steps.map((dot, dotIndex) =>
                  dotIndex === index ? (
                    <span key={dot.id} className={`h-2.5 w-5 rounded-full bg-[#591e60]${dark("group-hover:bg-white")}`} />
                  ) : (
                    <span
                      key={dot.id}
                      className={`h-2.5 w-2.5 rounded-full border border-[#591e60]/60${dark("group-hover:border-white/70")}`}
                    />
                  ),
                )}
              </span>
              <span className="sr-only">
                Step {index + 1} of {steps.length}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
