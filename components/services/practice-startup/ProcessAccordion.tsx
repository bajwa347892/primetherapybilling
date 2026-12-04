"use client";

import { useEffect, useRef, useState } from "react";
import CardIcon from "@/components/about-us/CardIcon";

export type AccordionStep = {
  title: string;
  paragraphs: string[];
  youGet: string;
  stallPoint: string;
  // Illustration for the open card; until a link is filled in, a dashed slot holds its place
  image: string;
};

// Width shares: the open card is twice as wide as each closed strip (2 : 1 : 1 : 1 : 1), as in the mockup. In the 1320px row
// with four 4px gaps that is 435px open and 217px per strip, the widths the two content layers below are drawn at
const OPEN_GROW = 2;
const CLOSED_GROW = 1;
// How long the width change takes. While it runs, pointer events from panels sliding under a still pointer are ignored,
// so the row never jumps from card to card on its own
const MOVE_MS = 650;

// The step's number, title and content as the open (white) card
function OpenCard({ step, index }: { step: AccordionStep; index: number }) {
  return (
    <div className="flex h-full flex-col px-8 pb-8 pt-6 text-left">
      <div className="flex items-center gap-4">
        <span className="font-heading text-[84px] font-extrabold leading-[0.8] tracking-tight text-[#d95959]">{index + 1}</span>
        {/* Larger icon; the negative margin keeps the row at its old height, so the card and text don't move */}
        <CardIcon src={step.image} alt={step.title} className="ml-auto -my-3 h-[96px] w-[128px] shrink-0" />
      </div>
      <h3 className="font-heading mt-5 text-[26px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#591e60]">{step.title}</h3>
      {step.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-2 text-[14px] leading-[1.55] text-[lab(27.1134_-0.956401_-12.3224)]">
          {paragraph}
        </p>
      ))}
      <div className="mt-4 flex flex-col gap-2.5">
        <div>
          <span className="font-heading inline-block rounded-full bg-[#591e60] px-2.5 py-0.5 text-[11px] font-semibold text-white">You get</span>
          <p className="mt-1 text-[13px] leading-[1.4] text-[lab(27.1134_-0.956401_-12.3224)]">{step.youGet}</p>
        </div>
        <div>
          <span className="font-heading inline-block rounded-full bg-[#591e60] px-2.5 py-0.5 text-[11px] font-semibold text-white">
            Stall point we catch
          </span>
          <p className="mt-1 text-[13px] leading-[1.4] text-[lab(27.1134_-0.956401_-12.3224)]">{step.stallPoint}</p>
        </div>
      </div>
    </div>
  );
}

// "Explore" with the white arrow circle
function Explore() {
  return (
    <span className="flex items-center gap-2.5 text-[18px] text-white">
      Explore
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#591e60]">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </span>
  );
}

// The closed (purple) strip. Strips alternate between two layouts, as in the mockup:
// A: Explore at the top, the title in the middle, the faded number at the bottom
// B: the faded number at the top, Explore in the middle, the title at the bottom
function ClosedStrip({ step, index, layoutB }: { step: AccordionStep; index: number; layoutB: boolean }) {
  const number = (
    // Big faded number pulled past the strip's left edge so the strip hides about a fifth of it, as in the mockup
    <span aria-hidden="true" className="font-heading -ml-[0.22em] block text-[clamp(200px,16cqw,240px)] font-extrabold leading-[0.75] tracking-tight text-[#d95959]/45">
      {index + 1}
    </span>
  );
  const title = <p className="font-heading text-[24px] font-extrabold leading-[1.2] tracking-tight text-white">{step.title}</p>;
  return layoutB ? (
    <div className="flex h-full flex-col px-3 pb-7 pt-8">
      {number}
      <div className="mt-auto flex flex-col gap-24">
        <Explore />
        {title}
      </div>
    </div>
  ) : (
    <div className="flex h-full flex-col px-3 pt-8">
      <Explore />
      <div className="mt-28">{title}</div>
      {/* Pushed well past the bottom edge, so the strip crops its foot */}
      <div className="mt-auto -mb-10">{number}</div>
    </div>
  );
}

// SECTION 4 steps as a hover accordion (from 1280px): purple strips side by side, with step 1 open on load (also after a refresh).
// Hovering (or focusing) a strip opens it while the pointer is on it; clicking keeps it open after the pointer leaves
// (click it again to close). Only one card is ever open: hovering another strip opens that one instead, and the clicked
// card reopens when the pointer leaves the row.
// Below 1280px every step shows as an open card, one under another.
export default function ProcessAccordion({ steps }: { steps: AccordionStep[] }) {
  // The card kept open by a click (step 1 on load), and the card under the pointer (or keyboard focus)
  const [pinned, setPinned] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? pinned;
  const movingUntil = useRef(0);
  // A strip the pointer moved over while the row was still resizing; it opens as soon as the resize ends. Only real
  // pointer movement sets it, so panels sliding under a still pointer never open on their own.
  const pending = useRef<number | null>(null);
  const retry = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => () => clearTimeout(retry.current), []);

  const hover = (index: number, moved = false) => {
    if (index === activeRef.current) {
      pending.current = null;
      return;
    }
    const wait = movingUntil.current - performance.now();
    if (wait > 0) {
      if (moved) {
        pending.current = index;
        clearTimeout(retry.current);
        retry.current = setTimeout(() => {
          if (pending.current !== null) hover(pending.current);
        }, wait + 10);
      }
      return;
    }
    pending.current = null;
    movingUntil.current = performance.now() + MOVE_MS;
    setHovered(index);
  };
  const leaveRow = () => {
    pending.current = null;
    clearTimeout(retry.current);
    setHovered(null);
  };
  const toggle = (index: number) => {
    pending.current = null;
    setPinned((current) => (current === index ? null : index));
    setHovered(null);
  };

  return (
    <>
      {/* Wide screens: the accordion */}
      {/* A size container, so the two content layers below are drawn at the real open / closed widths at any screen
          width (1/3 and 1/6 of the row after the four 4px gaps). The row grows a little taller as the screen narrows,
          so the open card's text always fits */}
      <ol onMouseLeave={leaveRow} className="@container mx-auto hidden h-[clamp(500px,calc(1110px-42vw),560px)] w-full max-w-[1320px] gap-1 xl:flex">
        {steps.map((step, index) => {
          const isOpen = index === active;
          // Count only the closed strips, so the two layouts alternate across them
          const closedIndex = active === null || index < active ? index : index - 1;
          return (
            <li
              key={step.title}
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={`Step ${index + 1}: ${step.title}`}
              onMouseEnter={() => hover(index)}
              onMouseMove={() => hover(index, true)}
              onFocus={() => hover(index)}
              onBlur={() => setHovered(null)}
              onClick={() => toggle(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggle(index);
                }
              }}
              className={`relative min-w-0 overflow-hidden rounded-[12px] outline-none transition-[flex-grow,background-color] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#d95959] focus-visible:ring-offset-2 ${
                isOpen ? "bg-white shadow-[0_14px_40px_-24px_rgba(89,30,96,0.5)]" : "cursor-pointer bg-[#591e60]"
              }`}
              style={{ flexGrow: isOpen ? OPEN_GROW : CLOSED_GROW, flexBasis: 0 }}
            >
              {/* Open content at its full width, so it never reflows while the card widens; fades in once there is room */}
              <div
                className={`absolute inset-y-0 left-0 w-[calc((100cqw-16px)/3)] transition-opacity ${isOpen ? "opacity-100 delay-300 duration-500" : "pointer-events-none opacity-0 duration-150"}`}
                aria-hidden={!isOpen}
              >
                <OpenCard step={step} index={index} />
              </div>
              {/* Closed strip */}
              <div
                className={`absolute inset-y-0 left-0 w-[calc((100cqw-16px)/6)] transition-opacity ${isOpen ? "pointer-events-none opacity-0 duration-150" : "opacity-100 delay-200 duration-500"}`}
                aria-hidden={isOpen}
              >
                <ClosedStrip step={step} index={index} layoutB={closedIndex % 2 === 1} />
              </div>
            </li>
          );
        })}
      </ol>

      {/* Smaller screens: every step open, one under another */}
      <ol className="mx-auto flex w-full max-w-[560px] flex-col gap-4 xl:hidden">
        {steps.map((step, index) => (
          <li key={step.title} className="overflow-hidden rounded-[12px] bg-white shadow-[0_14px_40px_-24px_rgba(89,30,96,0.5)]">
            <OpenCard step={step} index={index} />
          </li>
        ))}
      </ol>
    </>
  );
}
