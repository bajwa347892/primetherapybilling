"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type VobStep = {
  title: string;
  description: string;
  // Paste the step's icon link here; until then the shield-check mark shows
  icon: string;
};

// Shield with a check mark, the stand-in for every step and denial icon
export function ShieldCheck({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.6 7.5 10 4.3-1.4 7.5-5.4 7.5-10v-6L12 2.5Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  );
}

// ── Steps that hold the page and move one step per scroll ───────
// When the block reaches the centre of the screen (below the fixed site header), the page stops there and each scroll
// gesture (one wheel flick, one trackpad swipe, one swipe on a touch screen, or one arrow / Page Down key press) moves
// the steps on by exactly one, with a fixed-length glide. How fast or how far the visitor scrolls makes no difference:
// the rest of a gesture, including trackpad momentum, is ignored, so steps can't be skipped. After the last step, the
// next scroll down lets the page carry on; at the first step, a scroll up lets the page go back up. Coming back up from
// below plays the steps in reverse the same way.
// Two steps show at a time: the current step fully clear, the next one below it faded and slightly blurred; the rest
// are hidden. A step leaving at the top blurs and fades out within a short rise (no clipped edge), and the next one
// fades in from below. The block shrinks a little on short screens so it always fits. Below 768px, when the visitor
// prefers reduced motion, or on a screen too short even for the shrunk block, the steps show as the plain list instead.

// Space between one step and the next inside the window
const STEP_GAP = 48;
// Length (ms) of the glide from one step to the next
const STEP_DURATION = 900;
// A pause (ms) in wheel or trackpad input this long ends a gesture; the next input after it is a new scroll
const GESTURE_GAP = 220;
// Smallest wheel movement (px) counted as a scroll, so a stray nudge doesn't move a step
const MIN_WHEEL = 8;
// Smallest finger swipe (px) counted as a scroll on touch screens
const MIN_SWIPE = 30;
// The waiting (next) step: how faded and how blurred it sits
const NEXT_OPACITY = 0.35;
const NEXT_BLUR = 3;
// A step leaving at the top blurs and fades out over this share of one step's travel, rising only a little
const EXIT_SPAN = 0.4;
const EXIT_RISE = 0.45;
const EXIT_BLUR = 10;
// A step arriving from below fades in over this share of one step's travel
const ENTER_SPAN = 0.5;
const ENTER_BLUR = 8;
// Slight shrink on steps that aren't current, for depth
const SHRINK = 0.03;
// Room left for the fixed site header above the pinned block
const HEADER_ROOM = 100;
// Breathing room kept above and below the pinned block
const EDGE = 24;
// On shorter screens the pinned block shrinks to fit below the site header, down to this size; any smaller and the
// steps show as the plain list instead
const MIN_SCALE = 0.7;

// Smooth start and end for a 0 to 1 value
const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};
// Gentle start, gentle finish for the glide between steps
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function VobStepsPin({ header, steps }: { header: ReactNode; steps: VobStep[] }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [layout, setLayout] = useState<{ slot: number; height: number } | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const block = stickyRef.current;
    const list = listRef.current;
    if (!outer || !block || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const last = steps.length - 1;
    let on = false;
    let slot = 0;
    let tallest = 0; // height of one step
    let fullHeight = 0; // block height with the window open for the current and the next step
    let blockScale = 1;
    let lastKey = "";
    let blockTop = 0; // where the block sits on screen while the page is held (centred below the site header)
    let step = 0; // the step that is (or is becoming) current
    let current = 0; // animated position, 0 = first step current
    let from = 0;
    let startTime = 0;
    let frame = 0;
    let locked = false; // the page is held and scrolls move the steps
    let lastWheel = 0;
    let lastInput = 0; // last wheel or touch scroll, to tell a visitor's scroll from a link or script scroll
    let prevY = window.scrollY;
    let wheelSum = 0;
    let gestureUsed = false;
    let touchY: number | null = null;
    let touchUsed = false;

    // Places each step from the animated position
    const apply = () => {
      // The window keeps one fixed height for every step (the section never grows or shrinks while the steps play);
      // only the steps inside it move
      if (on) {
        list.style.height = `${slot + tallest}px`;
        // A shrunk block still takes its full height in the page; pull the content after it up by the difference
        outer.style.marginBottom = blockScale < 1 ? `${(-fullHeight * (1 - blockScale)).toFixed(2)}px` : "";
      } else {
        list.style.height = "";
      }
      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        if (!on) {
          item.style.transform = item.style.opacity = item.style.filter = item.style.visibility = "";
          return;
        }
        const d = index - current; // 0 = current step, 1 = next step, negative = already passed
        let opacity = 0;
        let blur = 0;
        let y = d * slot;
        let scale = 1 - SHRINK;
        if (d <= -EXIT_SPAN || d >= 1 + ENTER_SPAN) {
          opacity = 0;
        } else if (d < 0) {
          // Leaving at the top: blurs and fades out quickly, rising only a short way (no hard cut-off edge)
          const t = smooth(-d / EXIT_SPAN);
          opacity = 1 - t;
          blur = t * EXIT_BLUR;
          y = d * slot * EXIT_RISE;
          scale = 1 - SHRINK * t;
        } else if (d <= 1) {
          // Current step (d = 0) easing into the waiting spot below (d = 1), or back
          const t = smooth(d);
          opacity = 1 - (1 - NEXT_OPACITY) * t;
          blur = t * NEXT_BLUR;
          scale = 1 - SHRINK * t;
        } else {
          // Arriving from below into the waiting spot
          const t = smooth((d - 1) / ENTER_SPAN);
          opacity = NEXT_OPACITY * (1 - t);
          blur = NEXT_BLUR + t * (ENTER_BLUR - NEXT_BLUR);
        }
        item.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        item.style.opacity = opacity.toFixed(3);
        item.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "";
        item.style.visibility = opacity < 0.005 ? "hidden" : "";
      });
    };

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / STEP_DURATION);
      current = from + (step - from) * easeInOut(progress);
      apply();
      frame = progress < 1 ? requestAnimationFrame(tick) : 0;
    };

    // Glides to a step (starting from wherever the steps are now, so a reversal mid-glide stays smooth)
    const goTo = (next: number) => {
      step = Math.min(last, Math.max(0, next));
      from = current;
      startTime = performance.now();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Jumps without a glide (used when the page reaches the block some other way, such as a link or the scrollbar)
    const jumpTo = (next: number) => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      step = current = from = next;
      apply();
    };

    // Page position at which the block sits centred below the site header
    const holdY = () => block.getBoundingClientRect().top + window.scrollY - blockTop;

    const hold = () => {
      locked = true;
      window.scrollTo({ top: holdY(), behavior: "instant" });
    };

    // One scroll gesture while the page is held: move a step, or let the page go at either end
    const onGesture = (direction: number) => {
      if (direction > 0) {
        if (step < last) goTo(step + 1);
        else locked = false;
      } else if (step > 0) {
        goTo(step - 1);
      } else {
        locked = false;
      }
    };

    // Would moving the page by `delta` carry the block through its held position, with steps still to play that way?
    const reachesHold = (delta: number) => {
      const y = window.scrollY;
      const target = holdY();
      const reach = window.innerHeight * 0.5;
      if (delta > 0) return step < last && y + delta >= target && y <= target + reach;
      return step > 0 && y + delta <= target && y >= target - reach;
    };

    const onWheel = (event: WheelEvent) => {
      if (!on || event.ctrlKey) return;
      const now = performance.now();
      const newGesture = now - lastWheel > GESTURE_GAP;
      lastWheel = lastInput = now;
      const delta =
        event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * window.innerHeight : event.deltaY;

      if (!locked) {
        if (!reachesHold(delta)) return;
        // Arriving: hold the page with the block centred; the rest of this gesture is used up by arriving
        event.preventDefault();
        hold();
        gestureUsed = true;
        return;
      }

      event.preventDefault();
      if (newGesture) {
        wheelSum = 0;
        gestureUsed = false;
      }
      if (gestureUsed) return;
      wheelSum += delta;
      if (Math.abs(wheelSum) < MIN_WHEEL) return;
      gestureUsed = true;
      onGesture(Math.sign(wheelSum));
      // Letting go at either end: this event was held back, so move the page by it to keep things responsive
      if (!locked) window.scrollBy({ top: delta, behavior: "instant" });
    };

    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? null;
      touchUsed = false;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!on || touchY === null) return;
      const y = event.touches[0]?.clientY ?? touchY;
      const delta = touchY - y; // positive = swiping up = scrolling down
      lastInput = performance.now();
      if (!locked) {
        if (!reachesHold(delta)) return;
        event.preventDefault();
        hold();
        touchUsed = true;
        return;
      }
      event.preventDefault();
      if (touchUsed || Math.abs(delta) < MIN_SWIPE) return;
      touchUsed = true;
      onGesture(Math.sign(delta));
    };

    const onKey = (event: KeyboardEvent) => {
      if (!locked || event.altKey || event.ctrlKey || event.metaKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const down = ["ArrowDown", "PageDown", " "].includes(event.key) && !event.shiftKey;
      const up = ["ArrowUp", "PageUp"].includes(event.key) || (event.key === " " && event.shiftKey);
      if (!down && !up) return;
      event.preventDefault();
      onGesture(down ? 1 : -1);
      if (!locked) window.scrollBy({ top: down ? 100 : -100, behavior: "smooth" });
    };

    const onScroll = () => {
      if (!on) return;
      const target = holdY();
      const y = window.scrollY;
      const fromY = prevY;
      prevY = y;
      // The browser glides wheel scrolls, so the page can pass the held position between wheel events. If a visitor's
      // own scroll carried it through, with steps still to play that way, stop it there
      if (!locked && performance.now() - lastInput < 600) {
        const passedDown = fromY < target && y >= target && step < last;
        const passedUp = fromY > target && y <= target && step > 0;
        if (passedDown || passedUp) {
          hold();
          gestureUsed = true;
          touchUsed = true;
          prevY = window.scrollY;
          return;
        }
      }
      if (locked) {
        const drift = window.scrollY - target;
        // A big jump (a link, the scrollbar, a "back to top" button) means the visitor went elsewhere: let the page go
        if (Math.abs(drift) > window.innerHeight * 0.75) locked = false;
        // Otherwise keep the page still (soaks up any momentum that slips through)
        else if (Math.abs(drift) > 1) window.scrollTo({ top: target, behavior: "instant" });
        return;
      }
      // Reached without the wheel (scrollbar, link): the first step shows above the block, the last step below it
      if (!frame) {
        const want = window.scrollY > target + 2 ? last : window.scrollY < target - 2 ? 0 : step;
        if (want !== step) jumpTo(want);
      }
    };

    const measure = () => {
      // The window's own height changes as the empty spot closes; skip re-measuring when nothing else changed
      const key = [block.offsetWidth, block.offsetHeight - list.offsetHeight, window.innerWidth, window.innerHeight].join("|");
      if (key === lastKey) return;
      lastKey = key;
      // Clears any height left on the wrapper by an earlier version of this section (it no longer adds scroll room)
      outer.style.height = "";
      const wide = window.matchMedia("(min-width: 768px)").matches;
      // Natural height of the tallest step (the equal-height rule is lifted while measuring)
      itemRefs.current.forEach((item) => item && (item.style.minHeight = "0px"));
      tallest = Math.max(...itemRefs.current.map((item) => item?.offsetHeight ?? 0));
      itemRefs.current.forEach((item) => item && (item.style.minHeight = ""));
      slot = tallest + STEP_GAP;
      // Window shows the current step and the next one
      const windowHeight = slot + tallest;
      const height = block.offsetHeight - list.offsetHeight + windowHeight;
      // Space between the fixed site header and the bottom of the screen; the block is centred in it
      const room = window.innerHeight - HEADER_ROOM;
      const scale = Math.min(1, (room - EDGE * 2) / height);
      on = wide && steps.length > 1 && scale >= MIN_SCALE;
      setLayout(on ? { slot, height: tallest } : null);
      if (on) {
        fullHeight = height;
        blockScale = scale;
        blockTop = HEADER_ROOM + (room - height * scale) / 2;
        block.style.transform = scale < 1 ? `scale(${scale})` : "";
        block.style.transformOrigin = "top center";
        if (!locked && !frame) jumpTo(window.scrollY > holdY() + 2 ? last : step);
        else apply();
      } else {
        locked = false;
        block.style.transform = "";
        outer.style.marginBottom = "";
        jumpTo(0);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(block);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [steps.length]);

  const pinned = layout !== null;

  return (
    <div ref={outerRef} className="relative">
      <div ref={stickyRef}>
        {header}

        {/* Timeline: a clipped window when pinned, the plain list otherwise */}
        <ol
          ref={listRef}
          data-no-reveal
          className={`mx-auto max-w-[1320px] ${pinned ? "relative" : "flex flex-col gap-8 md:gap-10"}`}
          // Height is set by the animation (the window closes up once the last step is current)
          style={pinned ? ({ "--step-height": `${layout.height}px` } as CSSProperties) : undefined}
        >
          {steps.map((step, index) => {
            const last = index === steps.length - 1;
            return (
              <li
                key={step.title}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                className={`grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 gap-y-1 md:grid-cols-[140px_112px_minmax(0,230px)_minmax(0,1fr)] md:items-center md:gap-x-8 ${
                  // Every step the same height when pinned, so the rings sit exactly one slot apart
                  pinned ? "absolute inset-x-0 top-0 min-h-(--step-height) origin-left will-change-[transform,opacity,filter]" : ""
                }`}
              >
                {/* Step number */}
                <p className="col-start-2 row-start-1 font-heading text-[18px] font-extrabold uppercase leading-[1.1] tracking-tight text-[#d95959] md:col-start-1 md:text-right md:text-[28px]">
                  Step <span className="md:block">{String(index + 1).padStart(2, "0")}</span>
                </p>

                {/* Ring with the icon, joined to the next ring by a line */}
                <div className="relative col-start-1 row-span-3 row-start-1 flex justify-center self-stretch md:col-start-2 md:row-span-1 md:items-center">
                  {!last && (
                    <span
                      aria-hidden="true"
                      // When pinned, the line fades out towards its lower end, so the waiting step's line never hangs into empty space
                      className={`absolute left-1/2 top-8 w-0.5 -translate-x-1/2 md:top-1/2 ${pinned ? "bg-linear-to-b from-white/40 to-transparent" : "bg-white/35 h-[calc(100%+32px)] md:h-[calc(100%+40px)]"}`}
                      style={pinned ? { height: layout.slot } : undefined}
                    />
                  )}
                  <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-white/85 bg-[#4a1a58] md:h-28 md:w-28">
                    {step.icon ? (
                      <img src={step.icon} alt={altFromSrc(step.icon)} loading="lazy" decoding="async" className="h-1/2 w-1/2 object-contain" />
                    ) : (
                      <ShieldCheck className="h-8 w-8 text-white md:h-14 md:w-14" />
                    )}
                  </span>
                </div>

                {/* Step title */}
                <h3 className="col-start-2 row-start-2 font-heading text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#d95959] text-balance md:col-start-3 md:row-start-1">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="col-start-2 row-start-3 mt-1 text-[16px] leading-[1.6] text-white md:col-start-4 md:row-start-1 md:mt-0">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
