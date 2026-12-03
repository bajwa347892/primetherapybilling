"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import { useState, type ReactNode } from "react";

export type PracticeIcon = "solo" | "group" | "pediatric" | "hand" | "multi" | "ota" | "brain" | "screen" | "new";
// `name` is the plain-text name, needed when `title` is a link
export type PracticeCard = { title: ReactNode; name?: string; description: ReactNode; icon: PracticeIcon; image?: string };

// Coral line icons, one per practice type
const ICONS: Record<PracticeIcon, ReactNode> = {
  // One clinician
  solo: (
    <>
      <circle cx="32" cy="20" r="10" />
      <path d="M14 54c0-10 8-18 18-18s18 8 18 18" />
    </>
  ),
  // A team of clinicians
  group: (
    <>
      <circle cx="32" cy="18" r="8" />
      <path d="M18 50c0-8 6-14 14-14s14 6 14 14" />
      <circle cx="14" cy="24" r="6" />
      <path d="M4 48c0-6 4-10 10-10" />
      <circle cx="50" cy="24" r="6" />
      <path d="M60 48c0-6-4-10-10-10" />
    </>
  ),
  // Stacked play blocks
  pediatric: (
    <>
      <rect x="10" y="36" width="20" height="20" rx="3" />
      <rect x="34" y="36" width="20" height="20" rx="3" />
      <rect x="22" y="12" width="20" height="20" rx="3" />
      <path d="M28 22h8M32 18v8" />
    </>
  ),
  // Open hand
  hand: (
    <path d="M22 34V14a4 4 0 0 1 8 0v16M30 30V10a4 4 0 0 1 8 0v20M38 30V14a4 4 0 0 1 8 0v20M46 32v-8a4 4 0 0 1 8 0v14c0 12-8 20-20 20h-2c-8 0-12-4-16-10l-8-12a4 4 0 0 1 6-5l6 7" />
  ),
  // Three disciplines side by side
  multi: (
    <>
      <rect x="6" y="14" width="14" height="36" rx="4" />
      <rect x="25" y="14" width="14" height="36" rx="4" />
      <rect x="44" y="14" width="14" height="36" rx="4" />
      <path d="M13 24v4M32 24v4M51 24v4" />
    </>
  ),
  // Assistant working under a supervisor: person with a check badge
  ota: (
    <>
      <circle cx="26" cy="20" r="10" />
      <path d="M8 54c0-10 8-18 18-18 5 0 9 2 12 5" />
      <circle cx="46" cy="44" r="11" />
      <path d="m41 44 4 4 7-8" />
    </>
  ),
  // Brain (neuropsychology)
  brain: (
    <>
      <path d="M30 10c-6 0-10 4-10 9-6 1-10 6-10 12 0 5 3 9 7 11 0 7 5 12 11 12 1 0 2 0 2-1V10Z" />
      <path d="M34 10c6 0 10 4 10 9 6 1 10 6 10 12 0 5-3 9-7 11 0 7-5 12-11 12-1 0-2 0-2-1V10Z" />
      <path d="M20 30c4 0 6 2 6 6M44 30c-4 0-6 2-6 6" />
    </>
  ),
  // Screen with a person on a video call
  screen: (
    <>
      <rect x="6" y="10" width="52" height="34" rx="4" />
      <circle cx="32" cy="24" r="6" />
      <path d="M22 40c1-5 5-8 10-8s9 3 10 8M24 54h16M32 44v10" />
    </>
  ),
  // New practice: a door with a spark
  new: (
    <>
      <path d="M12 56V14a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v42M6 56h40" />
      <circle cx="32" cy="34" r="2" />
      <path d="M52 8v10M47 13h10M50 28v6M47 31h6" />
    </>
  ),
};

// Widths inside a row of 24px gaps: the open card takes 2.4 shares, each closed card 1 share.
// cqw is the row's width (the row is a size container), so both layers keep their open/closed size
// while the card itself is growing or shrinking, and the text never re-wraps mid-animation.
const OPEN_WIDTH = "lg:w-[calc((100cqw-48px)*2.4/4.4)]";
const CLOSED_WIDTH = "lg:w-[calc((100cqw-48px)/4.4)]";
// Centre of the white circle in a closed tile's bottom-right corner (28px padding + half the 44px circle), where the
// `reveal` white starts spreading from
const CIRCLE_AT = "calc((100cqw - 48px) / 4.4 - 50px) calc(100% - 50px)";
const REVEAL_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

function Row({ cards, defaultOpen, reveal, heightClass }: { cards: PracticeCard[]; defaultOpen: number; reveal: boolean; heightClass: string }) {
  const [active, setActive] = useState(defaultOpen);

  return (
    <div className={`@container contents lg:flex ${heightClass} lg:gap-6`}>
      {cards.map((card, index) => {
        const open = index === active;
        return (
          <article
            key={index}
            tabIndex={0}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className={`relative overflow-hidden rounded-[12px] outline-none transition-[flex-grow,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#d95959] lg:basis-0 bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] ${
              open
                ? "lg:grow-[2.4] lg:shadow-[0_18px_40px_-18px_rgba(89,30,96,0.35)]"
                : "lg:grow lg:cursor-pointer lg:bg-[#591e60]"
            } ${reveal ? "lg:bg-[#591e60]" : ""}`}
          >
            {/* `reveal` (desktop): the white spreads out of the closed tile's corner circle across the whole card before
                the content appears, and shrinks back into the circle when the card closes */}
            {reveal && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-white lg:block"
                style={{
                  clipPath: `circle(${open ? "150%" : "22px"} at ${CIRCLE_AT})`,
                  transition: open ? `clip-path 750ms ${REVEAL_EASE} 100ms` : `clip-path 600ms ${REVEAL_EASE} 150ms`,
                }}
              />
            )}
            {/* Open layer: title and description on the left, coral icon on the right. Tablets (two cards per
                row) put a small icon above the title, so the text keeps the full card width. */}
            <div
              className={`flex h-full items-center justify-between gap-6 p-8 sm:p-9 md:flex-col-reverse md:items-start md:justify-end md:gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6 transition-[opacity,visibility] lg:absolute lg:inset-y-0 lg:left-0 ${OPEN_WIDTH} ${
                open
                  ? `duration-500 ${reveal ? "delay-[650ms]" : "delay-200"} lg:visible lg:opacity-100`
                  : "duration-200 lg:invisible lg:opacity-0"
              }`}
            >
              <div className="min-w-0 flex-1 lg:max-w-[420px]">
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{card.title}</h3>
                {/* Same dark slate as the section intro under the H2 */}
                <p className="mt-3 text-[16px] leading-[1.7] text-[lab(27.1134_-0.956401_-12.3224)]">{card.description}</p>
              </div>
              {/* An image icon (when given) in place of the drawn one, same size and motion */}
              {card.image ? (
                <img src={card.image} alt={altFromSrc(card.image)} aria-hidden="true" loading="lazy" decoding="async" className={`object-contain hidden h-24 w-24 shrink-0 sm:block md:h-14 md:w-14 lg:h-36 lg:w-36 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "lg:scale-100 lg:rotate-0" : "lg:scale-75 lg:-rotate-12"
                }`} />
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="#d95959"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`hidden h-24 w-24 shrink-0 sm:block md:h-14 md:w-14 lg:h-36 lg:w-36 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "lg:scale-100 lg:rotate-0" : "lg:scale-75 lg:-rotate-12"
                  }`}
                >
                  {ICONS[card.icon]}
                </svg>
                )}
            </div>

            {/* Closed layer (desktop only): purple tile with the title, soft circles, "Read More..." and an arrow */}
            <div
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 hidden flex-col justify-between p-7 lg:flex ${CLOSED_WIDTH} transition-opacity ${
                open ? "pointer-events-none opacity-0 duration-200" : `opacity-100 duration-500 ${reveal ? "delay-[650ms]" : "delay-200"}`
              }`}
            >
              <span className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-white/25" />
              <span className="pointer-events-none absolute bottom-16 left-24 h-14 w-14 rounded-full bg-white/15" />
              <p className="font-heading relative mt-5 text-[22px] font-extrabold leading-[1.25] tracking-tight text-white">{card.title}</p>
              <div className="relative flex items-end justify-between">
                <span className="text-[14px] font-medium text-white">Read More...</span>
                {/* With `reveal` the circle is plain white (the white spreads out of it), without the arrow */}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#591e60] shadow-md">
                  {!reveal && (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  )}
                </span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

// Rows of three: one card open (the first card in the first row and the last card in the second row, until
// another is hovered), the others as purple tiles.
// Hovering, focusing or tapping a tile opens it and folds the open one. Below desktop every card shows open.
// `reveal`: opening a tile spreads white out of its corner circle (which shows without an arrow) before the content appears
// `heightClass`: the row height from 1024px (default 270px, then 240px from 1280px)
export default function PracticeRows({
  cards,
  reveal = false,
  heightClass = "lg:h-[270px] xl:h-[240px]",
}: {
  cards: PracticeCard[];
  reveal?: boolean;
  heightClass?: string;
}) {
  const rows: PracticeCard[][] = [];
  for (let i = 0; i < cards.length; i += 3) rows.push(cards.slice(i, i + 3));
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:flex lg:flex-col">
      {rows.map((row, index) => (
        <Row key={index} cards={row} defaultOpen={index % 2 === 0 ? 0 : row.length - 1} reveal={reveal} heightClass={heightClass} />
      ))}
    </div>
  );
}
