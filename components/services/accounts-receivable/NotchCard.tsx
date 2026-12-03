"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import { useEffect, useRef, useState } from "react";

// Card for the Backlog Cleanup section with a circular notch cut out of its top-right corner, where the before/after
// gauge sits. The outline is drawn as one SVG path (measured to the card's size) so the two points where the notch
// meets the card's edges are rounded off instead of sharp.
const CORNER = 36; // card corner radius
const NOTCH_INSET = 44; // notch centre, in from the top and right edges
const NOTCH_RADIUS = 64;
const FILLET = 14; // rounding where the notch meets the top and right edges
const GAUGE_SIZE = 104;

// Distance along each edge from the corner to where the rounding starts:
// the fillet circle touches the edge and the notch circle, so its centre sits sqrt((R+r)^2 - (inset-r)^2) from the notch centre
const FILLET_OFFSET = NOTCH_INSET + Math.sqrt((NOTCH_RADIUS + FILLET) ** 2 - (NOTCH_INSET - FILLET) ** 2);

function outlinePath(w: number, h: number) {
  const cx = w - NOTCH_INSET;
  const cy = NOTCH_INSET;
  // Top fillet centre, and its touch point with the notch
  const f1x = w - FILLET_OFFSET;
  const f1y = FILLET;
  const d = NOTCH_RADIUS + FILLET;
  const t1x = f1x + (FILLET * (cx - f1x)) / d;
  const t1y = f1y + (FILLET * (cy - f1y)) / d;
  // Right fillet centre (mirror of the top one across the notch's diagonal), and its touch point with the notch
  const f2x = w - FILLET;
  const f2y = FILLET_OFFSET;
  const t2x = f2x + (FILLET * (cx - f2x)) / d;
  const t2y = f2y + (FILLET * (cy - f2y)) / d;

  return [
    `M ${CORNER} 0`,
    `L ${f1x} 0`,
    `A ${FILLET} ${FILLET} 0 0 1 ${t1x} ${t1y}`,
    `A ${NOTCH_RADIUS} ${NOTCH_RADIUS} 0 0 0 ${t2x} ${t2y}`,
    `A ${FILLET} ${FILLET} 0 0 1 ${w} ${f2y}`,
    `L ${w} ${h - CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${w - CORNER} ${h}`,
    `L ${CORNER} ${h}`,
    `A ${CORNER} ${CORNER} 0 0 1 0 ${h - CORNER}`,
    `L 0 ${CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${CORNER} 0`,
    "Z",
  ].join(" ");
}

// Before/after gauge: coral "before" half, purple "after" half, needle pointing toward "after"
function Gauge() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <path d="M10 40 A22 22 0 0 1 30 18.1" fill="none" stroke="#d95959" strokeWidth="9" />
      <path d="M34 18.1 A22 22 0 0 1 54 40" fill="none" stroke="#591e60" strokeWidth="9" />
      <path d="M4.5 38 L10 46 L15.5 38 Z" fill="#d95959" />
      <path d="M48.5 38 L54 46 L59.5 38 Z" fill="#591e60" />
      <text x="15" y="31" fontSize="4.6" fontWeight="700" fill="#fff" transform="rotate(-48 15 31)">BEFORE</text>
      <text x="38" y="21" fontSize="4.6" fontWeight="700" fill="#fff" transform="rotate(42 38 21)">AFTER</text>
      <path d="M32 42 L44 30" stroke="#591e60" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="42" r="4" fill="none" stroke="#591e60" strokeWidth="2.4" />
    </svg>
  );
}

export default function NotchCard({ title, text, color, icon }: { title: string; text: string; color: string; icon?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full drop-shadow-[0_10px_14px_rgba(50,15,60,0.16)]">
      {/* Card shape: white fill with the coloured outline, notch and rounded joins included */}
      {size.w > 0 && (
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <path d={outlinePath(size.w, size.h)} fill="#fff" stroke={color} strokeWidth={1.5} />
        </svg>
      )}

      <div className="relative h-full px-8 pb-8 pt-10 sm:px-12">
        {/* Keeps the heading and text clear of the notch: they wrap around this empty corner block */}
        <span aria-hidden="true" className="float-right h-[76px] w-[96px] sm:w-[80px]" />
        <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{title}</h3>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#333333]">{text}</p>
      </div>

      {/* Icon (or, without one, the gauge) in a ringed circle, centred in the notch */}
      <div
        aria-hidden="true"
        className="absolute flex items-center justify-center rounded-full border-[4px] bg-white p-[7px]"
        style={{
          borderColor: color,
          width: GAUGE_SIZE,
          height: GAUGE_SIZE,
          top: NOTCH_INSET - GAUGE_SIZE / 2,
          right: NOTCH_INSET - GAUGE_SIZE / 2,
        }}
      >
        {icon ? <img src={icon} alt={altFromSrc(icon)} loading="lazy" decoding="async" className="h-full w-full object-contain" /> : <Gauge />}
      </div>
    </div>
  );
}
