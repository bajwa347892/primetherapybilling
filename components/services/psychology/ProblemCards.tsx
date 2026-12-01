"use client";

import React, { useState } from "react";

type Problem = { title: string; text: string };

// Resting position of each card in the tray (wide screens): even cards stand in front, odd cards sit higher behind them
const OFFSETS = [0, -70, 0, -70, 0, -40];
const TILTS = [-3, 2, -1, 3, -2, 6];
// Height every card rises to on hover: all of them stop on the same line, just clear of the
// tray lip, so the space above the tray only has to fit one lifted card
const LIFT = 140;

// Reveal timing. Going in: the card lifts, the corner circle spreads over the whole card, then the heading and
// description rise in. Going out runs faster and in reverse, so moving across the cards never feels sluggish.
const EASE = "cubic-bezier(0.65,0,0.35,1)";
const EASE_OUT = "cubic-bezier(0.22,1,0.36,1)";
// Circle in the bottom-right corner: 44px wide, 16px in from both edges, so its centre sits 38px from each edge
const CIRCLE_AT = "calc(100% - 38px) calc(100% - 38px)";

// One card. At rest: white, with the title, soft circles and a solid purple circle in the bottom-right corner.
// Active (hovered, focused or tapped): the circle's colour spreads across the card, then the heading and description appear on it.
// `drop` (the front cards: 1st, 3rd, 5th) sits the resting heading a little lower in the tray; once the card is active it
// moves back to its usual place
function RevealCard({ problem, active, drop = false }: { problem: Problem; active: boolean; drop?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-white p-5 shadow-[0_14px_30px_-14px_rgba(52,18,61,0.55)]">
      <h3 className={`font-heading relative text-center transition-transform duration-500 ease-out ${drop && !active ? "xl:translate-y-8" : ""} text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]`}>{problem.title}</h3>
      {/* Soft circles */}
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#591e60]/10" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[38%] h-16 w-16 rounded-full bg-[#591e60]/10" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-[38%] right-6 h-10 w-10 rounded-full bg-[#591e60]/15" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-[32%] right-14 h-5 w-5 rounded-full bg-[#591e60]/15" />

      {/* The corner circle and the colour it spreads into: one purple layer clipped to a circle that grows from the
          corner until it covers the whole card (a clip keeps the edge crisp all the way, unlike scaling a dot) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#6e2a77] to-[#591e60]"
        style={{
          clipPath: `circle(${active ? "150%" : "22px"} at ${CIRCLE_AT})`,
          transition: active ? `clip-path 750ms ${EASE} 180ms` : `clip-path 520ms ${EASE} 120ms`,
        }}
      />

      {/* Heading and description, shown once the colour has filled the card */}
      <div className="pointer-events-none absolute inset-0 flex flex-col p-5">
        <p
          aria-hidden="true"
          className="font-heading text-center text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#f07a7a]"
          style={{
            opacity: active ? 1 : 0,
            transform: active ? "none" : "translateY(10px)",
            transition: active ? `opacity 420ms ${EASE_OUT} 620ms, transform 520ms ${EASE_OUT} 620ms` : "opacity 160ms ease-out, transform 160ms ease-out",
          }}
        >
          {problem.title}
        </p>
        <p
          className="mt-3 text-[15px] leading-[1.5] text-white/95"
          style={{
            opacity: active ? 1 : 0,
            transform: active ? "none" : "translateY(12px)",
            transition: active ? `opacity 460ms ${EASE_OUT} 720ms, transform 560ms ${EASE_OUT} 720ms` : "opacity 160ms ease-out, transform 160ms ease-out",
          }}
        >
          {problem.text}
        </p>
      </div>
    </div>
  );
}

// SECTION 3 cards: six problem cards standing in a purple tray (wide screens). Hovering a card lifts it out of the
// tray, its corner circle spreads purple over the card and the fix appears; leaving drops it back.
// Keyboard focus does the same, and on touch screens a tap opens a card (tapping another moves to that one).
// Below 1280px the cards sit in a grid (no tray) and reveal the same way.
export default function ProblemCards({ problems }: { problems: Problem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const leave = (index: number) => setActive((current) => (current === index ? null : current));

  return (
    // Wide screens (1280px+): the tray, up to 1308px wide; the cards are sized as a share of its width so they widen with it. Smaller screens: the same cards in a plain grid, without the tray
    <div className="@container relative mx-auto w-full xl:h-[470px] xl:max-[1439.98px]:h-[486px] xl:max-w-[1308px]">
      {/* Back panel, with a taller tab on the left */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 hidden h-[340px] w-[24%] rounded-[12px] bg-gradient-to-b from-[#7a3482] to-[#591e60] xl:block" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 hidden h-[285px] rounded-[12px] bg-gradient-to-b from-[#6e2a77] to-[#591e60] xl:block" />

      {/* Cards */}
      <ul className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:absolute xl:bottom-[20px] xl:left-1/2 xl:flex xl:-translate-x-1/2 xl:items-end xl:gap-0">
        {problems.map((problem, index) => {
          const lifted = active === index;
          const front = index % 2 === 0;
          return (
            <li
              key={problem.title}
              tabIndex={0}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => leave(index)}
              onFocus={() => setActive(index)}
              onBlur={() => leave(index)}
              onClick={() => setActive(index)}
              className={`relative h-[390px] cursor-default outline-none focus-visible:ring-2 focus-visible:ring-[#d95959] focus-visible:ring-offset-4 rounded-[12px] w-full max-w-[340px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] xl:h-[360px] xl:max-[1439.98px]:h-[376px] xl:w-[22.5cqw] xl:max-w-none xl:shrink-0 xl:[transform:var(--card-transform)] xl:[z-index:var(--card-z)] xl:after:absolute xl:after:inset-x-0 xl:after:top-full xl:after:h-[var(--card-bridge)] xl:after:content-[''] ${index ? "xl:-ml-[7.6cqw]" : ""}`}
              style={
                {
                  "--card-z": lifted ? 30 : front ? 12 : 8,
                  // While lifted, an invisible strip under the card fills the space it rose out of, so a pointer resting near
                  // its bottom edge stays on the card instead of dropping it, lifting it again and making it bounce
                  "--card-bridge": lifted ? `${LIFT + 80}px` : "0px",
                  "--card-transform": lifted
                    ? `translateY(-${LIFT}px) rotate(0deg)`
                    : `translateY(${OFFSETS[index]}px) rotate(${TILTS[index]}deg)`,
                } as React.CSSProperties
              }
            >
              <RevealCard problem={problem} active={lifted} drop={front} />
            </li>
          );
        })}
      </ul>

      {/* Front lip of the tray, covering the lower part of the resting cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 hidden h-[110px] rounded-[12px] bg-gradient-to-b from-[#6e2a77] to-[#4a1850] shadow-[0_-10px_24px_-12px_rgba(52,18,61,0.6)] xl:block"
      >
          <span className="absolute left-5 top-1/2 flex -translate-y-1/2 flex-col gap-2">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#d95959]" />
            ))}
          </span>
          <span className="absolute right-8 top-6 flex gap-2">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#d95959]" />
            ))}
          </span>
      </div>
    </div>
  );
}
