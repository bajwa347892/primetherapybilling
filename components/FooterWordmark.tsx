"use client";

import { useRef } from "react";

// The large decorative "PRIME" word at the top of the footer (used in components/footer.tsx).
// It spans the full 1320px content width (and the full width on smaller screens): the letters are spread
// to exactly the box's width and the whole word scales with it. The word fades from coral into the
// background; where the cursor is over it, a soft circle around the cursor shows the letters in full colour.
const W = 1320;
const H = 232;

export default function FooterWordmark() {
  const svgRef = useRef<SVGSVGElement>(null);
  const spotRef = useRef<SVGCircleElement>(null);
  const layerRef = useRef<SVGTextElement>(null);

  // Moves the circle to the cursor (converted from screen pixels to the drawing's own units)
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg || !spotRef.current || !layerRef.current) return;
    const r = svg.getBoundingClientRect();
    spotRef.current.setAttribute("cx", String(((e.clientX - r.left) * W) / r.width));
    spotRef.current.setAttribute("cy", String(((e.clientY - r.top) * H) / r.height));
    layerRef.current.style.opacity = "1";
  };

  const leave = () => {
    if (layerRef.current) layerRef.current.style.opacity = "0";
  };

  const word = {
    x: 0,
    y: 228,
    textLength: W,
    lengthAdjust: "spacing" as const,
    fontSize: 320,
    fontWeight: 900,
  };

  return (
    <div aria-hidden="true" className="w-[92%] max-w-[1320px] mx-auto pt-10 md:pt-14 select-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full h-auto"
        focusable="false"
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <defs>
          <linearGradient id="footer-prime-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d95959" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#d95959" stopOpacity="0.26" />
            <stop offset="91%" stopColor="#2c1334" stopOpacity="0" />
          </linearGradient>
          {/* Soft-edged circle: solid in the middle, fading out at its edge */}
          <radialGradient id="footer-prime-spot-fill">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="55%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="footer-prime-spot" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <circle ref={spotRef} cx={-500} cy={-500} r="150" fill="url(#footer-prime-spot-fill)" />
          </mask>
        </defs>

        <text {...word} fill="url(#footer-prime-fade)" style={{ fontFamily: "var(--font-montserrat)" }}>
          PRIME
        </text>
        {/* Full-colour copy of the word, visible only inside the circle around the cursor */}
        <text
          ref={layerRef}
          {...word}
          fill="#d95959"
          mask="url(#footer-prime-spot)"
          style={{ fontFamily: "var(--font-montserrat)", opacity: 0, transition: "opacity 250ms ease" }}
        >
          PRIME
        </text>
      </svg>
    </div>
  );
}
