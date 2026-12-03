import { altFromSrc } from "@/utils/altFromSrc";
import type { ReactNode } from "react";
import CardAction from "@/components/CardAction";
import SwipeRow from "@/components/services/SwipeRow";
import DirectionalFrame from "@/components/services/DirectionalFrame";

export type HoverRevealCard = {
  key: string | number;
  // Closed-card heading; may hold a line break or a link
  title: ReactNode;
  // Plain-text title: the open-card heading and the button's accessible name
  label: string;
  description: ReactNode;
  // Kept from the earlier icon design; not shown on the card
  icon?: string;
  // Background image of the closed card; until it is filled in a stand-in from PLACEHOLDER_IMAGES is shown
  image?: string;
  // Where the button goes; without one it goes to the Contact Us page (see components/CardAction.tsx)
  href?: string;
  buttonLabel?: string;
};

// Grid by card count, all with 24px gaps; a swipe row on phones (see SwipeRow):
// 6 and 9 cards: 2 columns on tablets, 3 per row from 1024px (3 + 3, or 3 x 3)
// 8 cards: 2 columns on tablets, 4 per row from 1280px (4 + 4)
const GRID_BY_COUNT: Record<number, string> = {
  6: "sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:max-w-[1128px] lg:mx-auto",
  8: "sm:grid sm:grid-cols-2 sm:gap-6 xl:grid-cols-4",
  9: "sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:max-w-[1128px] lg:mx-auto",
};

// Stand-in background images until each card gets its own (square or wide images from public/imgs)
const PLACEHOLDER_IMAGES = [
  "/imgs/About-us-page/hero%20image.webp",
  "/imgs/physical-therapy-page/pt%20billing%20difference.webp",
  "/imgs/About-us-page/Practices%20sizes%20image.webp",
  "/imgs/mental-health-billing-page/behavioural%20health%20difference/Prior%20Authorization%20Volume%20Runs%20Higher%20in%20Behavioral%20Health.webp",
  "/imgs/physical-therapy-page/Practices%20type.webp",
  "/imgs/About-us-page/specilazition%20means%20here.webp",
  "/imgs/Compassionate%20Occupational%20Therapy%20Care.webp",
  "/imgs/mental-health-billing-page/behavioural%20health%20difference/Parity%20Denials%20Need%20a%20Different%20Appeal%20Than%20Medical%20Necessity%20Denial.webp",
  "/imgs/mental-health-billing-page/behavioural%20health%20difference/Psychotherapy%20Notes%20Carry%20a%20Separate%20HIPAA%20Protection%20Level.webp",
];

// Service card.
// Closed: a photo fills the card and the title sits in the bottom-left corner over a dark purple fade.
// No icon, no ring badge and no decorative circles.
// Open: purple fades in over the whole image, the frame sweeps in from the side the mouse entered, and the coral title,
// description and button fade in. The open layer sits in the normal flow, so the card is always tall enough for its description.
// `radius` (px) overrides the 24px card corners; the frame around an open card follows it, 9px further out
// `alwaysOpen` shows the open state all the time: no photo, purple card with coral title, description and button
// (the frame still sweeps in on hover)
function Card({ card, image, radius, alwaysOpen = false }: { card: HoverRevealCard; image?: string; radius?: number; alwaysOpen?: boolean }) {
  const cornerStyle = radius !== undefined ? { borderRadius: radius } : undefined;
  const TitleTag = alwaysOpen ? "h3" : "p";
  return (
    <div className="p-[11px] sm:p-0 h-full">
      {/* The frame sweeps in from the side the mouse enters and out toward the side it leaves (see DirectionalFrame) */}
      <DirectionalFrame
        className="group/card relative h-full w-full max-w-[360px] mx-auto rounded-[12px] outline-none"
        frameRadius={radius !== undefined ? radius + 9 : undefined}
      >
        <div className="relative isolate flex h-full min-h-[clamp(270px,21vw,285px)] flex-col overflow-hidden rounded-[12px] bg-[#e9dcea]" style={cornerStyle}>
          {/* Background photo with a dark purple fade at the bottom so the title stays readable */}
          {image && (
            <img
              src={image}
              alt={altFromSrc(image)}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-top"
            />
          )}
          {!alwaysOpen && (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-20 bg-gradient-to-t from-[#3d1242]/85 via-[#3d1242]/25 to-transparent"
            />
          )}

          {/* Purple fill: fades in evenly over the whole image (always on for alwaysOpen cards) */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 bg-gradient-to-br from-[#62236a] to-[#4a1650] ${alwaysOpen ? "" : "opacity-0 transition-opacity duration-500 ease-out mouse:group-hover/card:opacity-100 group-focus-within/card:opacity-100"}`}
          />

          {/* Closed: title in the bottom-left corner */}
          {!alwaysOpen && (
            <h3 className="absolute bottom-0 left-0 right-0 hyphens-auto pb-6 pl-6 pr-6 text-left font-heading text-[clamp(19px,6vw,22px)] font-extrabold leading-[1.25] tracking-tight text-white text-balance whitespace-pre-line transition-all duration-300 mouse:group-hover/card:translate-y-2 mouse:group-hover/card:opacity-0 group-focus-within/card:translate-y-2 group-focus-within/card:opacity-0">
              {card.title}
            </h3>
          )}

          {/* Open: coral title, description and button */}
          <div className={`relative flex flex-1 flex-col p-5 ${alwaysOpen ? "" : "pointer-events-none opacity-0 translate-y-2 transition-all duration-500 ease-out mouse:group-hover/card:pointer-events-auto mouse:group-hover/card:translate-y-0 mouse:group-hover/card:opacity-100 mouse:group-hover/card:delay-100 group-focus-within/card:pointer-events-auto group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 group-focus-within/card:delay-100"}`}>
            {/* The card's heading when always open; otherwise a visual repeat of the closed-card h3 */}
            <TitleTag aria-hidden={alwaysOpen ? undefined : true} className="font-heading text-[20px] font-extrabold leading-[1.2] tracking-tight text-[#f08585]">
              {card.label}
            </TitleTag>
            <div className="mt-3 text-[14px] xl:text-[15px] leading-relaxed text-white/95 [&_a]:text-white [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-[#f2b1b1]">
              {card.description}
            </div>
            <div className="mt-auto flex justify-center pt-4">
              <CardAction
                href={card.href}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border-2 border-[#591e60] bg-white px-4 py-2 text-center text-[14px] font-semibold leading-tight text-[#591e60] shadow-[0_4px_12px_rgba(0,0,0,0.22)] [--btn-hover-fill:#d95959]! [--btn-hover-ink:#ffffff]! cursor-pointer"
              >
                {card.buttonLabel ?? "Explore"}
              </CardAction>
            </div>
          </div>
        </div>
      </DirectionalFrame>
    </div>
  );
}

// The service cards grid shared by the service pages, the home page and the pricing page.
// `wrap` lets a page add its own scroll-in animation around each card.
export default function HoverRevealCards({
  cards,
  label,
  wrap,
  cardRadius,
  alwaysOpen = false,
  equalRows = false,
}: {
  cards: HoverRevealCard[];
  // Every grid row as tall as the tallest one, so all the cards are the same size (off by default)
  equalRows?: boolean;
  // Show every card open, without photos (the home page); other pages keep the photo cards that open on hover
  alwaysOpen?: boolean;
  // Corner radius (px) of every card; leave out for the standard 24px
  cardRadius?: number;
  // What the row holds, read out by screen readers ("ABA billing services")
  label: string;
  wrap?: (card: ReactNode, index: number) => ReactNode;
}) {
  const gridClassName = `${GRID_BY_COUNT[cards.length] ?? GRID_BY_COUNT[9]}${equalRows ? " sm:auto-rows-fr" : ""}`;
  return (
    <SwipeRow label={label} gridClassName={gridClassName}>
      {cards.map((card, index) => {
        const image = alwaysOpen ? undefined : card.image || PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];
        const node = <Card key={card.key} card={card} image={image} radius={cardRadius} alwaysOpen={alwaysOpen} />;
        // The wrapper's perspective gives a page's tilt-in animation its 3D depth
        return wrap ? <div key={card.key} className="h-full [perspective:1400px]">{wrap(node, index)}</div> : node;
      })}
    </SwipeRow>
  );
}
