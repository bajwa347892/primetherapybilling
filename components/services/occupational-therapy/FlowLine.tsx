"use client";

import { useEffect, useId, useRef, useState } from "react";

// ── Scroll-drawn line on the How We Work section ─────────────────────
// Draws the same winding path as the line's borders (see HowWeWork.tsx) on top of them as a dark purple line
// that is drawn in with the scroll position,.
// The path is rebuilt from the steps' measured positions whenever the layout changes size.

const RADIUS = 56; // the border radius of every bend
const STROKE = 5; // the border width
// Travelling capsules: each is CAPSULE px long with CAPSULE_GAP px of line between them, and moves one
// capsule-plus-gap along the line every CAPSULE_MS
const CAPSULE = 150;
const CAPSULE_GAP = 450;
const CAPSULE_MS = 2600;
// Line drawing: how softly the drawn length follows the scroll (higher = softer and a little slower),
// and the fastest it may grow, in px of line per second
const SMOOTH_MS = 170;
const MAX_SPEED = 3200;

// Layout distance from `el` down to the top of `ancestor`. Uses offsetTop, which ignores transforms, so the
// site's scroll-in animations (components/motion/AutoReveal.tsx moves blocks while they fade in) can't shift it.
function topWithin(el: HTMLElement, ancestor: HTMLElement): number {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    y += node.offsetTop;
    const parent = node.offsetParent as HTMLElement | null;
    // offsetParent skipped past the ancestor: measure the rest from the ancestor's side instead
    if (parent && !ancestor.contains(parent)) return y - topWithin(ancestor, parent);
    node = parent;
  }
  return y;
}

// Phones (under 640px): the steps stack along one straight rail through the centre of each step's icon tile
// (marked data-flow-node), instead of winding left and right
const RAIL_QUERY = "(max-width: 639.98px)";
const isRail = () => typeof window !== "undefined" && window.matchMedia(RAIL_QUERY).matches;

function buildRail(list: HTMLElement) {
  const wrapper = list.parentElement ?? list;
  const nodes = Array.from(list.querySelectorAll<HTMLElement>("[data-flow-node]"));
  if (!nodes.length) return "";
  const first = nodes[0];
  const x = first.offsetLeft + first.offsetWidth / 2;
  // One run in each gap, from the bottom of a tile to the top of the next, so the line never crosses a tile
  const GAP = 8;
  let d = "";
  for (let i = 0; i < nodes.length - 1; i++) {
    const from = topWithin(nodes[i], wrapper) + nodes[i].offsetHeight + GAP;
    const to = topWithin(nodes[i + 1], wrapper) - GAP;
    if (to > from) d += `M ${x} ${from} V ${to} `;
  }
  return d.trim();
}

function buildPath(list: HTMLElement) {
  if (isRail()) return buildRail(list);
  const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
  if (!items.length) return "";
  const W = list.clientWidth;
  const half = STROKE / 2;
  const r = RADIUS - half;
  // Every position is measured from the wrapper the SVG is pinned to
  const wrapper = list.parentElement ?? list;
  const rows = items.map((li) => {
    const top = topWithin(li, wrapper);
    return { top: top + half, bottom: top + li.offsetHeight - half };
  });

  // The line starts at the tile above step 1, drops down and curves into step 1's top line
  const start = wrapper.querySelector<HTMLElement>("[data-flow-start]");
  let d: string;
  if (start) {
    const startY = topWithin(start, wrapper);
    const x = W / 2;
    d = `M ${x} ${startY} V ${rows[0].top - r} A ${r} ${r} 0 0 0 ${x + r} ${rows[0].top}`;
  } else {
    d = `M 0 ${rows[0].top}`;
  }
  rows.forEach((row, index) => {
    const turnRight = index % 2 === 0;
    if (turnRight) {
      d += ` H ${W - RADIUS} A ${r} ${r} 0 0 1 ${W - half} ${row.top + r} V ${row.bottom - r} A ${r} ${r} 0 0 1 ${W - RADIUS} ${row.bottom}`;
    } else {
      d += ` H ${RADIUS} A ${r} ${r} 0 0 0 ${half} ${row.top + r} V ${row.bottom - r} A ${r} ${r} 0 0 0 ${RADIUS} ${row.bottom}`;
    }
  });
  d += ` H ${(rows.length - 1) % 2 === 0 ? 0 : W}`;
  return d;
}

// The straight run after the last corner: where it starts and ends, so it can fade out
function tailOf(list: HTMLElement) {
  const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
  if (!items.length) return { y: 0, fromX: 0, toX: 0 };
  const W = list.clientWidth;
  const last = items[items.length - 1];
  const y = topWithin(last, list.parentElement ?? list) + last.offsetHeight - STROKE / 2;
  const turnRight = (items.length - 1) % 2 === 0;
  return turnRight ? { y, fromX: W - RADIUS, toX: 0 } : { y, fromX: RADIUS, toX: W };
}

export default function FlowLine({ listId }: { listId: string }) {
  const [geometry, setGeometry] = useState({ d: "", width: 0, height: 0, rail: false, tail: { y: 0, fromX: 0, toX: 0 } });
  const maskId = `flow-mask-${useId().replace(/:/g, "")}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const revealRef = useRef<SVGPathElement>(null);

  // Rebuild the path whenever the steps change size
  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list) return;
    const box = list.parentElement ?? list;
    const update = () =>
      setGeometry({ d: buildPath(list), width: box.clientWidth, height: box.clientHeight, rail: isRail(), tail: tailOf(list) });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    // Entrance animations move the steps after the first measurement without changing the box size,
    // so measure again whenever an animation or transition inside the box finishes, and once the page settles
    box.addEventListener("animationend", update);
    box.addEventListener("transitionend", update);
    window.addEventListener("load", update);
    const settle = window.setTimeout(update, 1500);
    return () => {
      observer.disconnect();
      box.removeEventListener("animationend", update);
      box.removeEventListener("transitionend", update);
      window.removeEventListener("load", update);
      window.clearTimeout(settle);
    };
  }, [listId]);

  // Draw the line with the scroll position: it grows while scrolling down, stops when scrolling stops,
  // and shrinks back while scrolling up. The drawn length glides toward the scroll position every frame
  // (eased, with a top speed), so wheel steps never show as jumps and the line flows in like water.
  useEffect(() => {
    const svg = svgRef.current;
    const reveal = revealRef.current;
    if (!svg || !reveal || !geometry.d) return;
    // Real length of the path in px (pathLength only rescales the dash units)
    const length = Math.max(1, reveal.getTotalLength());
    let frame = 0;
    let last = 0;
    let current = -1;
    let target = 0;

    // The front of the line sits about 60% down the screen
    const measure = () => {
      const rect = svg.getBoundingClientRect();
      return Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
    };
    const paint = () => {
      reveal.style.strokeDashoffset = String(100 * (1 - current));
    };

    const tick = (now: number) => {
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      const diff = target - current;
      if (Math.abs(diff) * length < 0.5) {
        current = target;
        paint();
        frame = 0;
        last = 0;
        return;
      }
      // Ease toward the target, but never faster than the top speed
      let step = diff * (1 - Math.exp(-dt / SMOOTH_MS));
      const maxStep = (MAX_SPEED * dt) / 1000 / length;
      if (Math.abs(step) > maxStep) step = Math.sign(step) * maxStep;
      current += step;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // First paint: show the line already drawn up to where the page is, without animating from zero
    target = current = measure();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [geometry]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[1] overflow-visible"
      style={{ width: geometry.width, height: geometry.height }}
      preserveAspectRatio="xMinYMin meet"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width || 1} ${geometry.height || 1}`}
    >
      {geometry.d && (
        <>
          {/* Only the part of the path already drawn by scrolling is shown */}
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x={-30} y={-30} width={geometry.width + 60} height={geometry.height + 60}>
              <path
                ref={revealRef}
                d={geometry.d}
                pathLength={100}
                fill="none"
                stroke="#ffffff"
                strokeWidth={24}
                strokeDasharray="100 100"
                strokeDashoffset={100}
              />
            </mask>
            {/* Near the end of the last run the line's opacity drops to nothing, so its end point never shows */}
            <linearGradient
              id={`${maskId}-tail`}
              gradientUnits="userSpaceOnUse"
              x1={geometry.tail.fromX}
              y1={0}
              x2={geometry.tail.toX}
              y2={0}
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#ffffff" />
              <stop offset="95%" stopColor="#000000" />
            </linearGradient>
            {/* Soft coral glow around the travelling capsules */}
            <filter id={`${maskId}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feFlood floodColor="#d95959" floodOpacity="0.9" />
              <feComposite in2="blur" operator="in" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <style>{`
              @keyframes flow-capsules-move { to { stroke-dashoffset: -${CAPSULE + CAPSULE_GAP}; } }
              .flow-capsules { animation: flow-capsules-move ${CAPSULE_MS}ms linear infinite; }
              @media (prefers-reduced-motion: reduce) { .flow-capsules { animation: none; } }
            `}</style>
            <mask id={`${maskId}-fade`} maskUnits="userSpaceOnUse" x={-30} y={-30} width={geometry.width + 60} height={geometry.height + 60}>
              <rect x={-30} y={-30} width={geometry.width + 60} height={geometry.height + 60} fill="#ffffff" />
              {/* Over the last straight run only: full line at the corner, gone well before the end.
                  The phone rail ends on the last step's tile, so it needs no fade. */}
              {!geometry.rail && <rect
                x={Math.min(geometry.tail.fromX, geometry.tail.toX)}
                y={geometry.tail.y - 20}
                width={Math.abs(geometry.tail.toX - geometry.tail.fromX) + 30}
                height={40}
                fill={`url(#${maskId}-tail)`}
              />}
            </mask>
          </defs>
          <g mask={`url(#${maskId}-fade)`}>
          <g mask={`url(#${maskId})`}>
            {/* The dark line itself */}
            <path d={geometry.d} fill="none" stroke="#591e60" strokeWidth={STROKE} />
            {/* Glowing coral capsules that travel along the drawn line, over and over */}
            <path
              className="flow-capsules"
              d={geometry.d}
              fill="none"
              stroke="#ff9e9e"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={`${CAPSULE} ${CAPSULE_GAP}`}
              filter={`url(#${maskId}-glow)`}
            />
          </g>
          </g>
        </>
      )}
    </svg>
  );
}
