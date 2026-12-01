"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

// Phones (under 640px): the cards sit in one sideways swipe row that snaps card by card, with the next card
// peeking in, plus a counter, a progress bar and previous / next arrows under it. Long card stacks stop
// turning into thousands of pixels of scrolling.
// From 640px the row turns back into the normal grid given in `gridClassName`, and the controls hide.
// Each card is wrapped in a `display: contents` box from 640px, so the grid lays the cards out directly.
export default function SwipeRow({
  children,
  gridClassName,
  label,
  dark = false,
}: {
  children: ReactNode;
  gridClassName: string;
  // What the row holds, read out by screen readers ("OT billing services")
  label: string;
  // Controls drawn for a purple section
  dark?: boolean;
}) {
  const items = Children.toArray(children);
  const total = items.length;
  const rowRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row || !row.firstElementChild) return;
    const first = row.children[0] as HTMLElement;
    const second = row.children[1] as HTMLElement | undefined;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    // At the far end, count the last card as current even if it can't scroll fully to the left edge
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    setIndex(atEnd ? total - 1 : Math.min(total - 1, Math.max(0, Math.round(row.scrollLeft / step))));
  }, [total]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [update]);

  const go = (to: number) => {
    const row = rowRef.current;
    const card = row?.children[Math.min(total - 1, Math.max(0, to))] as HTMLElement | undefined;
    if (row && card) row.scrollTo({ left: card.offsetLeft - (row.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
  };

  const muted = dark ? "text-white/70" : "text-[#591e60]/70";
  const strong = dark ? "text-white" : "text-[#591e60]";
  const track = dark ? "bg-white/20" : "bg-[#591e60]/12";
  const arrow = dark
    ? "border-white/40 text-white disabled:opacity-35"
    : "border-[#591e60]/30 text-[#591e60] disabled:opacity-35";

  return (
    <div>
      <div
        ref={rowRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={`swipe-row flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-2 outline-none sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:snap-none ${gridClassName}`}
      >
        {items.map((item, i) => (
          <div key={i} className="snap-start shrink-0 w-[85%] flex sm:contents" aria-roledescription="slide" aria-label={`${i + 1} of ${total}`}>
            {item}
          </div>
        ))}
      </div>

      {/* Phone controls */}
      <div className="sm:hidden mt-5 flex items-center gap-4">
        <span className={`font-heading text-[14px] font-bold tabular-nums ${muted}`}>
          <span className={strong}>{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
        </span>
        <span className={`relative h-1 flex-1 rounded-full overflow-hidden ${track}`} aria-hidden="true">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-[#d95959] transition-[width] duration-300"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous card"
            className={`btn-plain w-11 h-11 rounded-full border flex items-center justify-center transition-opacity ${arrow}`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === total - 1}
            aria-label="Next card"
            className={`btn-plain w-11 h-11 rounded-full border flex items-center justify-center transition-opacity ${arrow}`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
