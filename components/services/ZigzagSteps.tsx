// Used by the Insurance Verification "VOB Process", Denial Management "Process" and Prior Authorization "Lifecycle" sections.
// Zigzag step cards for a dark section: outlined cards in a row, every other one dropped lower, each with a round
// "STEP 01" badge (on top for the raised cards, at the bottom for the lowered ones) and an arrow leading to the next.
// From 1024px the steps sit in one row; below that they stack (two per row on tablets) with the badge on top.
import type { ReactNode } from "react";

export type ZigzagStep = {
  title: string;
  // May hold links; they show white and underlined on the dark section
  description: ReactNode;
};

function StepBadge({ number, low }: { number: number; low: boolean }) {
  return (
    <div
      className={`font-heading absolute right-6 z-10 flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full border-4 border-white bg-white leading-none shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] -top-[42px] ${
        low ? "lg:top-auto lg:-bottom-[42px] lg:right-auto lg:left-6" : ""
      }`}
    >
      <span className="text-[15px] font-extrabold tracking-wide text-[#591e60]">STEP</span>
      <span className="mt-1 text-[24px] font-extrabold text-[#d95959]">{String(number).padStart(2, "0")}</span>
    </div>
  );
}

export default function ZigzagSteps({ steps }: { steps: ZigzagStep[] }) {
  const columns = steps.length === 5 ? "lg:grid-cols-5" : steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ol className={`mt-[30px] grid list-none grid-cols-1 gap-x-8 gap-y-16 p-0 pt-[42px] sm:grid-cols-2 ${columns} lg:gap-y-0 lg:pb-[42px]`}>
      {steps.map((step, index) => {
        const low = index % 2 === 1;
        return (
          <li key={step.title} className={`relative ${low ? "lg:pt-[110px]" : "lg:pb-[110px]"}`}>
            {/* Arrow from the previous card into this one (one row only) */}
            {index > 0 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 32 12"
                className="absolute -left-8 top-[150px] hidden h-3 w-8 text-white lg:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 6h26M23 1.5 28.5 6 23 10.5" />
              </svg>
            )}

            <div
              className={`relative flex h-full flex-col rounded-[16px] border-2 border-white/70 px-6 pb-7 pt-[56px] transition-colors duration-300 hover:border-white hover:bg-white/[0.06] ${
                low ? "lg:pb-[60px] lg:pt-7" : ""
              }`}
            >
              <StepBadge number={index + 1} low={low} />
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-white">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
