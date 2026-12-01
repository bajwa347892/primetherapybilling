"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import CardIcon from "@/components/about-us/CardIcon";

export type StageCard = { title: string; text: ReactNode; icon: string };
export type Stage = {
  title: string;
  // Card grid columns from 1280px (two-card and four-card stages use 2, the three-card stage uses 3)
  columns: string;
  // Optional cap on the card grid width (centred), e.g. "max-w-[900px]" for narrower cards
  gridWidth?: string;
  // Show the cards as a sliding row (3 at a time on desktop, 2 on tablets, 1 on phones) with arrows on both sides
  carousel?: boolean;
  cards: StageCard[];
};

// Every stage's cards share one size: a third of the row on desktop, half on tablets, the full width on phones
// Two cards per row from 768px, one on phones. On desktop the row is narrowed to two cards of the original one-third
// width (centred), so every stage shows two cards at a time at the same card size
const ROW_WIDTH = "mx-auto w-full xl:w-[calc((100%-48px)*0.74+24px)]";
const CARD_WIDTH = "basis-full md:basis-[calc((100%-24px)/2)]";
const CARD_SIZE = `self-stretch ${CARD_WIDTH}`;

// One service card: illustration slot on top, soft purple circles in the corners, centred title, then the text
// `minHeight`: the shared card height (the tallest card of every stage), so all stages' cards are the same size
function Card({ card, className = "h-full", hidden = false, minHeight }: { card: StageCard; className?: string; hidden?: boolean; minHeight?: number }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      // Cards slid out of view can't be reached with the keyboard
      inert={hidden || undefined}
      style={minHeight ? { minHeight } : undefined}
      className={`relative isolate flex flex-col overflow-hidden rounded-[12px] bg-white px-[clamp(20px,3vw,40px)] pb-6 pt-4 shadow-[4px_10px_18px_-4px_rgba(20,0,25,0.55)] ${className}`}
    >
      {/* Decorative circles: one cut off by the top-left corner, a cluster of three on the right */}
      <span aria-hidden="true" className="absolute -left-4 -top-4 -z-10 h-12 w-12 rounded-full bg-[#591e60]/45" />
      <span aria-hidden="true" className="absolute right-4 top-4 -z-10 h-[clamp(32px,3.2vw,42px)] w-[clamp(32px,3.2vw,42px)] rounded-full bg-[#591e60]/45" />
      <span aria-hidden="true" className="absolute right-[clamp(34px,3.4vw,46px)] top-[clamp(38px,3.6vw,48px)] -z-10 h-6 w-6 rounded-full bg-[#591e60]/45" />
      <span aria-hidden="true" className="absolute right-6 top-[clamp(62px,5.6vw,74px)] -z-10 h-3 w-3 rounded-full bg-[#591e60]/45" />

      <CardIcon src={card.icon} alt={card.title} className="mx-auto h-[clamp(80px,7.2vw,100px)] w-[clamp(96px,8.6vw,120px)] shrink-0" />
      <h3 className="mt-3 text-center font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{card.title}</h3>
      <p className="mt-2 text-[16px] leading-[1.6] text-[lab(27.1134_-0.956401_-12.3224)]">{card.text}</p>
    </li>
  );
}

// How many cards the carousel shows at once; matches the card widths above (1 on phones, 2 from 768px)
function useVisibleCount() {
  const [visible, setVisible] = useState(3);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const update = () => setVisible(md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
    };
  }, []);
  return visible;
}

// Round arrow button on the edge of the carousel; fades away at the end it points to
function Arrow({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous card" : "Next card"}
      className={`btn-plain no-btn-effect !absolute top-1/2 z-20 flex h-10 w-10 items-center sm:h-12 sm:w-12 justify-center rounded-full bg-white text-[#591e60] shadow-[0_8px_22px_rgba(20,0,25,0.45)] transition-[opacity,translate,scale,background-color,color] duration-300 ease-out hover:bg-[#d95959] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
        dir === "prev" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
      } ${disabled ? "pointer-events-none -translate-y-1/2 scale-75 opacity-0" : "-translate-y-1/2 scale-100 opacity-100"}`}
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
      </svg>
    </button>
  );
}

// Sliding row of cards: the track moves one card per step with a soft ease-out; arrows sit on the left and right edges,
// touch screens can swipe, the arrow keys work when the row has focus, and dots below show the position
function CardCarousel({ cards, label, minHeight }: { cards: StageCard[]; label: string; minHeight?: number }) {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, cards.length - visible);
  const current = Math.min(index, maxIndex);
  const swipeStart = useRef<number | null>(null);

  const go = (to: number) => setIndex(Math.min(maxIndex, Math.max(0, to)));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={ROW_WIDTH}>
      <div className="relative">
      {/* Viewport: clips the row sideways, with room above and below for the card shadows */}
      <div
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
        className="-my-4 overflow-hidden rounded-[12px] py-4 outline-none touch-pan-y focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <ul
          className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          // Each step moves the row by one card plus one 24px gap
          style={{ transform: `translateX(calc(${current} * -1 * (100% + 24px) / ${visible}))` }}
        >
          {cards.map((card, i) => (
            <Card
              key={card.title}
              card={card}
              hidden={i < current || i >= current + visible}
              minHeight={minHeight}
              className={`shrink-0 ${CARD_SIZE}`}
            />
          ))}
        </ul>
      </div>

      <Arrow dir="prev" disabled={current === 0} onClick={() => go(current - 1)} />
      <Arrow dir="next" disabled={current === maxIndex} onClick={() => go(current + 1)} />
      </div>

      {/* Position dots */}
      {maxIndex > 0 && (
        <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <span
              key={i}
              onClick={() => go(i)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-500 ease-out ${i === current ? "w-7 bg-[#d95959]" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Showing cards {current + 1} to {Math.min(cards.length, current + visible)} of {cards.length}
      </p>
    </div>
  );
}

// SECTION 3 body: a purple box with a tab per stage. The chosen tab turns coral and its stage label and cards show
// below. Every stage stays in the page (inactive ones are hidden), so search engines read all nine services.
export default function StageTabs({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Shared card height: every card of every stage is laid out (unseen) at the real card width, and the tallest one sets
  // the minimum height of all visible cards. Re-measured whenever the width changes, so it stays right at any screen size.
  const measureRef = useRef<HTMLUListElement>(null);
  const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);
  useEffect(() => {
    const list = measureRef.current;
    if (!list) return;
    const measure = () => {
      const tallest = Math.max(0, ...Array.from(list.children, (li) => (li as HTMLElement).offsetHeight));
      setCardHeight(tallest || undefined);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  // Arrow keys, Home and End move between tabs (standard tab pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = stages.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative mx-auto w-full max-w-[1320px] rounded-[16px] bg-[#591e60] px-6 py-[clamp(20px,2.4vw,32px)]">
      {/* Unseen measuring row: all nine cards at the real card width, each at its natural height (see cardHeight) */}
      <div aria-hidden="true" inert className="pointer-events-none invisible absolute inset-x-6 top-0">
      <ul ref={measureRef} className={`flex flex-wrap items-start gap-6 ${ROW_WIDTH}`}>
        {stages.flatMap((stage) => stage.cards).map((card) => (
          <Card key={card.title} card={card} className={`shrink-0 ${CARD_WIDTH}`} />
        ))}
      </ul>
      </div>

      {/* Tab bar */}
      <div
        role="tablist"
        aria-label="Launch stages"
        className="mx-auto grid max-w-[1000px] grid-cols-3 rounded-lg bg-white shadow-[4px_8px_14px_rgba(10,0,15,0.4)]"
      >
        {stages.map((stage, i) => {
          const selected = i === active;
          return (
            <button
              key={stage.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`stage-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`stage-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`btn-plain no-btn-effect relative flex min-h-[52px] items-center justify-center rounded-lg px-2 py-2.5 text-center font-heading text-[clamp(12px,1.45vw,19px)] font-bold uppercase leading-[1.2] tracking-wide transition-colors duration-300 cursor-pointer sm:min-h-[56px] ${
                selected ? "z-10 bg-[#d95959] text-white shadow-[2px_4px_10px_rgba(0,0,0,0.25)]" : "text-[#591e60] hover:text-[#d95959]"
              } ${i > 0 && !selected && i - 1 !== active ? "before:absolute before:inset-y-2 before:left-0 before:w-px before:bg-[#591e60]/15" : ""}`}
            >
              {stage.title}
            </button>
          );
        })}
      </div>

      {/* One panel per stage; only the chosen one shows */}
      {stages.map((stage, i) => (
        <div key={stage.title} id={`stage-panel-${i}`} role="tabpanel" aria-labelledby={`stage-tab-${i}`} hidden={i !== active}>
          {i === active && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <p className="mt-[clamp(16px,1.8vw,22px)] mb-[clamp(12px,1.4vw,16px)] text-center font-heading text-[clamp(24px,2.4vw,30px)] font-extrabold uppercase tracking-wide text-[#d95959]">
                Stage {i + 1}
              </p>
              {stage.carousel ? (
                <CardCarousel cards={stage.cards} label={`${stage.title} services`} minHeight={cardHeight} />
              ) : (
                // Same card size as the carousel, centred (a two-card stage shows two one-third cards side by side)
                <ul className="flex flex-wrap justify-center gap-6">
                  {stage.cards.map((card) => (
                    <Card key={card.title} card={card} className={`shrink-0 ${CARD_SIZE}`} minHeight={cardHeight} />
                  ))}
                </ul>
              )}
            </motion.div>
          )}
          {/* Inactive stages keep their text in the HTML for search engines */}
          {i !== active && (
            <ul>
              {stage.cards.map((card) => (
                <li key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
