import { altFromSrc } from "@/utils/altFromSrc";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Paste each phase's badge icon image link into `icon`; until then a dashed slot holds its place
const PHASES = [
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/2027%20Code%20Change/Now%20to%20December%2031%2C%202026.webp",
    when: "Now to December 31, 2026",
    text: "Treatment minutes get verified in your notes, and each session type maps to its new code pair. Charge templates load the new codes, and each payer's fee schedule gets confirmed to carry them before January 1.",
  },
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/2027%20Code%20Change/January%201%2C%202027.webp",
    when: "January 1, 2027",
    text: "Sessions on or after January 1 bill with the timed codes 92654 to 92663. December 2026 sessions billed in January keep 92507, since the code that applies follows the date of service. Eligible Medicare pediatric visits bill G0903, one unit per patient each day.",
  },
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/2027%20Code%20Change/January%20to%20March%202027.webp",
    when: "January to March 2027",
    text: "Payments on every new code get tracked by payer, and underpayments from fee schedules that lag get appealed. Your dedicated specialist reviews the results with you each month, so a payer paying 92654 at the old 92507 rate gets caught early.",
  },
];

// Badge geometry: a 68px circle centred on the card's bottom edge, sitting in a notch 10px wider than the badge.
// The two corners where the notch meets the bottom edge are rounded with a 10px curve: a small circle tangent to
// both the bottom edge and the notch (its centre FILLET_X from the middle, FILLET px above the bottom).
const BADGE = 68;
const NOTCH = BADGE / 2 + 10;
const FILLET = 10;
const FILLET_X = Math.sqrt((NOTCH + FILLET) ** 2 - FILLET ** 2);
const solid = "linear-gradient(#000,#000)";
const fillet = (side: -1 | 1) =>
  `radial-gradient(circle ${FILLET}px at calc(50% ${side < 0 ? "-" : "+"} ${FILLET_X}px) calc(100% - ${FILLET}px), #000 ${FILLET - 0.5}px, transparent ${FILLET}px)`;
// Top layer cuts the notch (intersect); the layers under it add up to "everything except the two corner slivers"
const NOTCH_MASK_STYLE = {
  maskImage: [
    `radial-gradient(circle at 50% 100%, transparent ${NOTCH - 0.5}px, #000 ${NOTCH}px)`,
    solid,
    solid,
    solid,
    fillet(-1),
    fillet(1),
  ].join(", "),
  maskSize: `100% 100%, 100% calc(100% - ${FILLET}px), calc(50% - ${FILLET_X}px) 100%, calc(50% - ${FILLET_X}px) 100%, 100% 100%, 100% 100%`,
  maskPosition: "0 0, top, left, right, 0 0, 0 0",
  maskRepeat: "no-repeat",
  maskComposite: "intersect, add, add, add, add, add",
} as const;
const NOTCH_MASK_WEBKIT = {
  WebkitMaskImage: NOTCH_MASK_STYLE.maskImage,
  WebkitMaskSize: NOTCH_MASK_STYLE.maskSize,
  WebkitMaskPosition: NOTCH_MASK_STYLE.maskPosition,
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskComposite: "source-in, source-over, source-over, source-over, source-over, source-over",
};

// Phase card: purple header with the date, lilac body with the text, and an icon badge in a notch at the bottom.
// The notch is cut with a mask, so the shadow sits on the wrapper (drop-shadow follows the cut shape).
function PhaseCard({ icon, when, text }: { icon: string; when: string; text: string }) {
  return (
    <li className="relative flex flex-col pb-[34px]">
      <div className="flex h-full flex-col drop-shadow-[0_3px_5px_rgba(0,0,0,0.1)]">
        <div className="flex h-full flex-col overflow-hidden rounded-[12px]" style={{ ...NOTCH_MASK_STYLE, ...NOTCH_MASK_WEBKIT }}>
          <div className="flex min-h-[60px] items-center justify-center bg-[#591e60] px-6 py-3">
            <h3 className="font-heading text-center text-[22px] font-extrabold leading-[1.25] tracking-tight text-white text-balance">{when}</h3>
          </div>
          <p className="flex-1 bg-[#f3ebf3] px-6 pt-6 pb-[60px] text-center text-[16px] leading-[1.6] text-[#333333]">{text}</p>
        </div>
      </div>
      {/* Icon circle: 4px white border and no fill (inside its set size, so the circle and icon keep their size) with a
          soft shadow so the white edge shows against the white section */}
      <span
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full border-4 border-white shadow-[0_4px_10px_rgba(89,30,96,0.18)]"
        style={{ width: BADGE, height: BADGE }}
      >
        {icon ? (
          <img src={icon} alt={altFromSrc(icon)} loading="lazy" decoding="async" className="h-16 w-16 object-contain" />
        ) : (
          <span aria-hidden="true" className="h-10 w-10 rounded-full border-2 border-dashed border-white/60" />
        )}
      </span>
    </li>
  );
}

// SECTION 7: 2027 CODE TRANSITION
// Three phase cards in a row (stacked on phones).
export default function CodeTransition() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="2027 Code Change"
          heading={
            <>
              Your <Accent>2027 SLP Code</Accent> Transition, Done Before <Accent>January 1</Accent>
            </>
          }
          intro="On January 1, 2027, CPT deletes 92507 and ten timed codes, 92654 to 92663, take its place. Prime Therapy Billing moves your practice over before the deadline, so your first January claims pay at the new rates."
        />

        {/* Three phases across from 1024px; one centred column below that (three across on a tablet left each
            card only a few words per line) */}
        {/* Full 1320px width with the site's 24px card gap */}
        <ol className="mx-auto grid max-w-[640px] grid-cols-1 gap-6 lg:max-w-[1320px] lg:grid-cols-3">
          {PHASES.map((phase) => (
            <PhaseCard key={phase.when} icon={phase.icon} when={phase.when} text={phase.text} />
          ))}
        </ol>
      </div>
    </section>
  );
}
