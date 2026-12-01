"use client";

import { useEffect, useRef, useState } from "react";

// Outline for the "Your Data" cards: the purple line draws itself from 0 to 100% each time the card scrolls
// into view, and two coral strips (always half the outline apart) travel around it non-stop.
// isLeft decides the strips' starting corners: bottom-left + top-right for left cards, bottom-right + top-left for right ones.
const INSET = 2; // the line runs 2px inside the frame so the 4px coral strips aren't clipped
const RADIUS = 28; // 30px frame corner minus the inset
const DRAW_MS = 1400;
const LOOP_S = 10;

export default function AnimatedFrame({ isLeft, className = "" }: { isLeft: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);

    // Re-arms when the card leaves the screen, so the line draws again on every visit
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const w = Math.max(size.w - INSET * 2, 0);
  const h = Math.max(size.h - INSET * 2, 0);
  const r = Math.min(RADIUS, w / 2, h / 2);
  const a = Math.max(w - 2 * r, 0); // straight top / bottom
  const b = Math.max(h - 2 * r, 0); // straight left / right
  const q = (Math.PI * r) / 2; // one corner arc
  const P = 2 * a + 2 * b + 4 * q; // full outline length

  // SVG rects start at the top-left (after the corner) and run clockwise: distance to the middle of each corner
  const cornerTR = a + q / 2;
  const cornerBR = a + q + b + q / 2;
  const strip = Math.min(0.12 * size.w + 0.42 * size.h, P / 2 - 8); // same length as the old corner strips
  const startCorner = isLeft ? cornerTR : cornerBR; // the other strip sits exactly half the outline away
  const startOffset = strip / 2 - startCorner;

  const drawn = inView || reduceMotion;
  const ready = P > 0;

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true">
      {ready && (
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          {/* Purple outline */}
          <rect
            x={INSET}
            y={INSET}
            width={w}
            height={h}
            rx={r}
            ry={r}
            fill="none"
            stroke="#591e60"
            strokeWidth={1}
            strokeDasharray={P}
            strokeDashoffset={drawn ? 0 : P}
            style={{ transition: drawn && !reduceMotion ? `stroke-dashoffset ${DRAW_MS}ms ease-in-out` : "none" }}
          />
          {/* Two coral strips travelling around the outline */}
          <rect
            x={INSET}
            y={INSET}
            width={w}
            height={h}
            rx={r}
            ry={r}
            fill="none"
            stroke="#d95959"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={`${strip} ${P / 2 - strip}`}
            strokeDashoffset={startOffset}
            style={{
              opacity: drawn ? 1 : 0,
              transition: reduceMotion ? "none" : `opacity 400ms ease-out ${drawn ? DRAW_MS - 300 : 0}ms`,
            }}
          >
            {!reduceMotion && (
              <animate
                attributeName="stroke-dashoffset"
                from={startOffset}
                to={startOffset - P}
                dur={`${LOOP_S}s`}
                repeatCount="indefinite"
              />
            )}
          </rect>
        </svg>
      )}
    </div>
  );
}
