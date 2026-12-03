"use client";

import { useEffect, useRef, useState } from "react";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TIERS, formatPct, formatUsd } from "@/config/pricing";

// The billing tiers from config/pricing.ts, so the chart always shows the published rates. The y position is the rate
// plotted to scale: the highest rate sits at TOP_Y, the lowest at BOTTOM_Y.
const TOP_Y = 84;
const BOTTOM_Y = 196;
const thousands = (n: number) => `$${n / 1000}K`;
const TIERS = BILLING_TIERS.map((tier) => ({
  collections: tier.range.replace("/mo", ""),
  short:
    "minCollections" in tier && "maxCollections" in tier
      ? `${thousands(tier.minCollections)}–${thousands(tier.maxCollections)}`
      : "maxCollections" in tier
        ? `Under ${thousands(tier.maxCollections)}`
        : `Over ${thousands(tier.minCollections)}`,
  point: formatPct(tier.ratePct),
  minimum: "monthlyMinimum" in tier ? `${formatUsd(tier.monthlyMinimum)} monthly minimum` : "",
  y: Math.round(BOTTOM_Y - ((tier.ratePct - BILLING_RATE_MIN) / (BILLING_RATE_MAX - BILLING_RATE_MIN || 1)) * (BOTTOM_Y - TOP_Y)),
}));

// Rate line chart: x is the collections tier, y is the rate. viewBox 0 0 560 290.
// Collection labels sit under each point
const LABEL_X = [110, 280, 450];
const CHART_X = LABEL_X;
const LINE = TIERS.map((tier, index) => `${index ? "L" : "M"} ${CHART_X[index]} ${tier.y}`).join(" ");
const AREA_LEFT = CHART_X[0];
const AREA_RIGHT = CHART_X[TIERS.length - 1];

// Share of the line's length at which each point sits, so a point appears exactly when the line reaches it
const SEGMENTS = TIERS.slice(1).map((tier, i) => Math.hypot(CHART_X[i + 1] - CHART_X[i], tier.y - TIERS[i].y));
const TOTAL = SEGMENTS.reduce((sum, length) => sum + length, 0);
const POINT_AT = TIERS.map((_, i) => SEGMENTS.slice(0, i).reduce((sum, length) => sum + length, 0) / TOTAL);

// The line draws from the first point to the last over this time, with a soft start and a soft finish
const DRAW_MS = 4200;
const REGROW_MS = 2800;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// `label` names the chart for screen readers; other service pages pass their own discipline
export default function RateChart({ label = "OT billing rate" }: { label?: string }) {
  const figureRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const revealRef = useRef<SVGRectElement>(null);
  const [started, setStarted] = useState(false);
  // How many points the line has reached so far (it draws from the first point to the last)
  const [reached, setReached] = useState(0);

  // Start once the chart scrolls into view
  useEffect(() => {
    const node = figureRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setStarted(true);
      setReached(TIERS.length);
      if (lineRef.current) lineRef.current.style.strokeDashoffset = "0";
      if (revealRef.current) {
        revealRef.current.setAttribute("x", String(AREA_LEFT));
        revealRef.current.setAttribute("width", String(AREA_RIGHT - AREA_LEFT));
      }
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Draw the line frame by frame from left to right; the shaded area follows the tip of the line
  useEffect(() => {
    if (!started || reached === TIERS.length) return;
    const line = lineRef.current;
    const reveal = revealRef.current;
    if (!line || !reveal) return;
    const length = line.getTotalLength();
    let frame = 0;
    let begin = 0;
    let lastReached = 0;

    const step = (now: number) => {
      if (!begin) begin = now;
      const progress = easeInOut(Math.min((now - begin) / DRAW_MS, 1));
      // A positive offset that shrinks to 0 reveals the stroke from the start of the path forwards
      line.style.strokeDashoffset = String(1 - progress);
      const tipX = Math.max(line.getPointAtLength(progress * length).x, AREA_LEFT);
      reveal.setAttribute("width", String(tipX - AREA_LEFT));
      let current = lastReached;
      while (current < TIERS.length && progress >= POINT_AT[current] - 0.001) current += 1;
      if (current !== lastReached) {
        lastReached = current;
        setReached(current);
      }
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    line.style.visibility = "visible";
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  // On hover, once the first draw is done, the line alone grows again; points, prices and area stay put
  const regrowFrame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(regrowFrame.current), []);
  const regrow = () => {
    const line = lineRef.current;
    if (!line || reached !== TIERS.length || regrowFrame.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let begin = 0;
    const step = (now: number) => {
      if (!begin) begin = now;
      const progress = easeInOut(Math.min((now - begin) / REGROW_MS, 1));
      line.style.strokeDashoffset = String(1 - progress);
      if (progress < 1) regrowFrame.current = requestAnimationFrame(step);
      else regrowFrame.current = 0;
    };
    regrowFrame.current = requestAnimationFrame(step);
  };

  return (
    <figure ref={figureRef} onMouseEnter={regrow} className="h-full rounded-[12px] bg-white p-2 sm:p-3">
      <svg
        viewBox="18 2 524 318"
        className="block h-auto w-full"
        role="img"
        aria-label={`${label} by monthly collections: ${TIERS.map((tier) => `${tier.collections.toLowerCase()} is ${tier.point}${tier.minimum ? ` with a ${tier.minimum}` : ""}`).join(", ")}`}
      >
        <defs>
          <linearGradient id="ot-rate-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#591e60" />
            <stop offset="100%" stopColor="#3e1243" />
          </linearGradient>
          <linearGradient id="ot-rate-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="ot-rate-reveal">
            <rect ref={revealRef} x={AREA_LEFT} y="0" width="0" height="300" />
          </clipPath>
        </defs>
        <style>{`
          @keyframes ot-rate-float { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, -4px, 0); } }
          .ot-rate-float {
            animation: ot-rate-float 4.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
            will-change: transform;
            backface-visibility: hidden;
          }
          @media (prefers-reduced-motion: reduce) { .ot-rate-float { animation: none; } }
        `}</style>
        {/* Dark plot panel: only the graph area, the card stays white */}
        <rect x="24" y="4" width="512" height="256" rx="14" fill="url(#ot-rate-bg)" />
        {/* Grid */}
        {TIERS.map(({ y }) => (
          <line key={y} x1="36" x2="524" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.12" strokeDasharray="4 6" />
        ))}
        {/* Area and line */}
        <path
          d={`${LINE} L ${AREA_RIGHT} 260 L ${AREA_LEFT} 260 Z`}
          fill="url(#ot-rate-area)"
          clipPath="url(#ot-rate-reveal)"
        />
        <path
          ref={lineRef}
          d={LINE}
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          style={{ strokeDashoffset: 1, visibility: started ? "visible" : "hidden" }}
        />
        {TIERS.map((tier, index) => {
          const best = index === TIERS.length - 1;
          const shown = index < reached;
          return (
            <g key={tier.collections}>
              <circle
                cx={CHART_X[index]}
                cy={tier.y}
                r="6"
                fill={best ? "#d95959" : "#591e60"}
                stroke="#ffffff"
                strokeWidth="3"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  opacity: shown ? 1 : 0,
                  transform: shown ? "scale(1)" : "scale(0.4)",
                  transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out",
                }}
              />
              {/* Price floats gently in place once it has appeared */}
              <g className="ot-rate-float" style={{ animationDelay: `${index * -0.8}s` }}>
                <text
                  x={CHART_X[index]}
                  y={tier.y - 18}
                  textAnchor="middle"
                  className="font-heading max-sm:text-[21px]"
                  fontSize="17"
                  fontWeight="800"
                  fill={best ? "#f59a9a" : "#ffffff"}
                  style={{
                    opacity: shown ? 1 : 0,
                    transform: shown ? "translateY(0)" : "translateY(6px)",
                    transition: "opacity 500ms ease-out 80ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 80ms",
                  }}
                >
                  {tier.point}
                </text>
              </g>
              {/* Starter tier: the monthly minimum, small above its rate, clear of the line */}
              {tier.minimum && (
                <text
                  x={CHART_X[index]}
                  y={tier.y - 44}
                  textAnchor="middle"
                  className="max-sm:text-[15px]"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="#ffffff"
                  fillOpacity="0.8"
                  style={{ opacity: shown ? 1 : 0, transition: "opacity 500ms ease-out 200ms" }}
                >
                  {tier.minimum}
                </text>
              )}
              {/* The chart scales down with its card, so phones get short labels at a larger size (about 12px on screen) */}
              <text x={LABEL_X[index]} y="286" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#333333" className="max-sm:hidden">
                {tier.collections}
              </text>
              <text x={LABEL_X[index]} y="288" textAnchor="middle" fontSize="20" fontWeight="600" fill="#333333" className="sm:hidden" aria-hidden="true">
                {tier.short}
              </text>
            </g>
          );
        })}
        <text x="280" y="314" textAnchor="middle" className="font-heading max-sm:text-[17px]" fontSize="11" fontWeight="700" letterSpacing="2" fill="#d95959">
          MONTHLY COLLECTIONS
        </text>
      </svg>
    </figure>
  );
}
