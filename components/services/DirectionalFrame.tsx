"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

// Same query as the site's `mouse:` variant (app/globals.css), so the frame follows the mouse only where hover opens the card
const MOUSE_QUERY = "(min-width: 48rem) and (hover: hover) and (pointer: fine)";
const DURATION = "clip-path 450ms cubic-bezier(0.22, 1, 0.36, 1)";

type Side = "top" | "right" | "bottom" | "left";

// The frame's corner radius unless a card passes its own
const DEFAULT_RADIUS = 21;

// The frame clipped down to a zero-width strip on one side. The clip uses the frame's own corner radius, so a frame
// with smaller corners isn't cut off at its corners
const HIDDEN: Record<Side, (radius: number) => string> = {
  left: (radius) => `inset(0 100% 0 0 round ${radius}px)`,
  right: (radius) => `inset(0 0 0 100% round ${radius}px)`,
  top: (radius) => `inset(0 0 100% 0 round ${radius}px)`,
  bottom: (radius) => `inset(100% 0 0 0 round ${radius}px)`,
};
const shown = (radius: number) => `inset(0 0 0 0 round ${radius}px)`;

// The card edge the pointer is closest to
function nearestSide(event: PointerEvent<HTMLDivElement>): Side {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const distances: [Side, number][] = [
    ["left", x],
    ["right", rect.width - x],
    ["top", y],
    ["bottom", rect.height - y],
  ];
  return distances.reduce((a, b) => (b[1] < a[1] ? b : a))[0];
}

// The hover card's outer box with its frame. With a mouse, the frame sweeps in from the side the pointer enters
// and sweeps out toward the side it leaves. Tap or keyboard focus shows the whole frame, as before.
// `frameRadius` (px) sets the frame's corner radius for cards with smaller corners; without it the frame keeps 21px (12px cards)
export default function DirectionalFrame({ className, children, frameRadius }: { className: string; children: ReactNode; frameRadius?: number }) {
  const frame = useRef<HTMLSpanElement>(null);
  const radius = frameRadius ?? DEFAULT_RADIUS;

  const usesMouse = (event: PointerEvent) => event.pointerType === "mouse" && window.matchMedia(MOUSE_QUERY).matches;

  const onEnter = (event: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el || !usesMouse(event)) return;
    // Start clipped to the entry side, then open the clip across the card
    el.ontransitionend = null;
    el.style.transition = "none";
    el.style.clipPath = HIDDEN[nearestSide(event)](radius);
    el.style.opacity = "1";
    void el.offsetWidth;
    el.style.transition = DURATION;
    el.style.clipPath = shown(radius);
  };

  const onLeave = (event: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el || !usesMouse(event)) return;
    // Close the clip toward the exit side, then hand the frame back to the stylesheet (focus state)
    el.style.transition = DURATION;
    el.style.clipPath = HIDDEN[nearestSide(event)](radius);
    el.ontransitionend = () => {
      el.ontransitionend = null;
      el.style.transition = "none";
      el.style.removeProperty("clip-path");
      el.style.removeProperty("opacity");
      requestAnimationFrame(() => el.style.removeProperty("transition"));
    };
  };

  return (
    <div tabIndex={0} className={className} onPointerEnter={onEnter} onPointerLeave={onLeave}>
      {/* Frame around the open card */}
      <span
        ref={frame}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[9px] rounded-[21px] border-2 border-[#8a5c8e] bg-[#f6eef6]/40 opacity-0 transition-opacity duration-500 ease-out group-focus-within/card:opacity-100"
        style={frameRadius !== undefined ? { borderRadius: frameRadius } : undefined}
      />
      {children}
    </div>
  );
}
