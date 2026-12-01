"use client";

import { useEffect, useRef } from "react";

// ── Cursor follower ─────────────────────────────────────────────
// A small dot that glides after the mouse pointer and comes to rest behind the arrow, centred on its tip (the arrow is drawn on top of it).
// Over a form (or any text field) the pointer becomes the text cursor, so the dot keeps out of the way:
// it waits just outside the form's edge, at the point nearest the pointer, until the pointer leaves.
// Mouse and pen only: it never shows on touch screens. With reduced motion it follows without the glide.

const SIZE = 16; // dot diameter (px)
const REST_OFFSET = { x: 0, y: -1 }; // where the dot's centre sits relative to the arrow's tip: centred on it, so the arrow sits on top of the dot
const FORM_GAP = 14; // distance kept from a form's edge while the pointer is inside it
const EASE = 0.08; // share of the remaining distance covered each frame (lower = lazier glide)
const WRITING_AREAS = "form, input, textarea, select, [contenteditable='true']";

// Closest point just outside `rect` to (x, y): pushed out through the nearest edge
function outside(rect: DOMRect, x: number, y: number) {
  const toLeft = x - rect.left;
  const toRight = rect.right - x;
  const toTop = y - rect.top;
  const toBottom = rect.bottom - y;
  const nearest = Math.min(toLeft, toRight, toTop, toBottom);
  if (nearest === toLeft) return { x: rect.left - FORM_GAP, y };
  if (nearest === toRight) return { x: rect.right + FORM_GAP, y };
  if (nearest === toTop) return { x, y: rect.top - FORM_GAP };
  return { x, y: rect.bottom + FORM_GAP };
}

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    // Only for a real mouse or pen; phones and tablets have no arrow to follow
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pos = { x: 0, y: 0 }; // where the dot is drawn
    const goal = { x: 0, y: 0 }; // where it is heading
    let pointer = { x: 0, y: 0 };
    let area: Element | null = null; // the form / field the pointer is over, if any
    let shown = false;
    let frame = 0;

    const updateGoal = () => {
      if (area) {
        // Re-measured every frame so the dot stays clear of the form while the page scrolls
        const spot = outside(area.getBoundingClientRect(), pointer.x, pointer.y);
        goal.x = spot.x;
        goal.y = spot.y;
      } else {
        goal.x = pointer.x + REST_OFFSET.x;
        goal.y = pointer.y + REST_OFFSET.y;
      }
    };

    const draw = () => {
      dot.style.transform = `translate3d(${pos.x - SIZE / 2}px, ${pos.y - SIZE / 2}px, 0)`;
    };

    const tick = () => {
      updateGoal();
      if (reduceMotion) {
        pos.x = goal.x;
        pos.y = goal.y;
      } else {
        pos.x += (goal.x - pos.x) * EASE;
        pos.y += (goal.y - pos.y) * EASE;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      const target = event.target instanceof Element ? event.target : null;
      const field = target?.closest(WRITING_AREAS) ?? null;
      // A whole form keeps the dot outside it; a field outside any form keeps it outside the field
      area = field ? (field.closest("form") ?? field) : null;
      if (!shown) {
        // First movement: start at the goal instead of gliding in from the corner
        updateGoal();
        pos.x = goal.x;
        pos.y = goal.y;
        draw();
        dot.style.opacity = "1";
        shown = true;
      }
    };

    const hide = () => {
      dot.style.opacity = "0";
      shown = false;
    };
    const onLeaveWindow = (event: MouseEvent) => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeaveWindow);
    window.addEventListener("blur", hide);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeaveWindow);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-[#591e60] opacity-0 shadow-[0_2px_6px_rgba(89,30,96,0.35)] ring-2 ring-white/80 transition-opacity duration-200 will-change-transform"
      style={{ width: SIZE, height: SIZE }}
    />
  );
}
