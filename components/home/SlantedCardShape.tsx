"use client";

import { useLayoutEffect, useRef, useState } from "react";

// The slanted accent + white card behind each "Why Therapy-Only" card. The shape is designed on a 320 x 420 grid and
// stretched to the card, but the corners are drawn in real pixels so every corner is a true 12px radius at any size.
const RADIUS = 12;
const ACCENT: [number, number][] = [[42, 28], [312, 1], [312, 405], [42, 405]];
const CARD: [number, number][] = [[4, 22], [304, 22], [304, 380], [4, 421]];

function roundedPath(points: [number, number][], sx: number, sy: number, r: number) {
  const pts = points.map(([x, y]) => [x * sx, y * sy] as [number, number]);
  const n = pts.length;
  let d = "";
  pts.forEach((p, i) => {
    const prev = pts[(i - 1 + n) % n];
    const next = pts[(i + 1) % n];
    const v1 = [prev[0] - p[0], prev[1] - p[1]];
    const v2 = [next[0] - p[0], next[1] - p[1]];
    const l1 = Math.hypot(v1[0], v1[1]);
    const l2 = Math.hypot(v2[0], v2[1]);
    const angle = Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / (l1 * l2))));
    const t = Math.min(r / Math.tan(angle / 2), l1 / 2, l2 / 2);
    const rr = t * Math.tan(angle / 2);
    const a = [p[0] + (v1[0] / l1) * t, p[1] + (v1[1] / l1) * t];
    const b = [p[0] + (v2[0] / l2) * t, p[1] + (v2[1] / l2) * t];
    const sweep = v1[0] * v2[1] - v1[1] * v2[0] < 0 ? 1 : 0;
    // Rounded to 2 decimals: the server and the browser compute the trig slightly differently in the last digits,
    // which made the server HTML not match the browser's (a hydration warning)
    const f = (value: number) => Math.round(value * 100) / 100;
    d += `${i === 0 ? "M" : "L"}${f(a[0])} ${f(a[1])} A${f(rr)} ${f(rr)} 0 0 ${sweep} ${f(b[0])} ${f(b[1])} `;
  });
  return d + "Z";
}

export default function SlantedCardShape({ accent }: { accent: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 320, h: 420 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width && height) setSize({ w: width, h: height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sx = size.w / 320;
  const sy = size.h / 420;

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${size.w} ${size.h}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <path d={roundedPath(ACCENT, sx, sy, RADIUS)} fill={accent} />
      <path
        d={roundedPath(CARD, sx, sy, RADIUS)}
        fill="white"
        className="drop-shadow-[-8px_12px_12px_rgba(0,0,0,0.14)]"
      />
    </svg>
  );
}
