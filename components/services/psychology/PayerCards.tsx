"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import CardIcon from "@/components/about-us/CardIcon";

export type PayerCard = { title: string; text: ReactNode; icon: string };

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
// Centre of the arrow button: the bottom row is an 88px label, an 8px gap and the 32px arrow, centred in the card, with
// 28px of padding under it
const ARROW_AT = "calc(50% + 48px) calc(100% - 44px)";

// One payer card. Default: white card with soft rippling rings behind a large icon, the title, the first two lines of
// the text (cut off with ...) and "Read more..." with an arrow. Clicking "Read more..." or the arrow opens the other
// side: the card turns purple, the icon moves to the top left with the title beside it in coral, and the full text
// shows in white. "Read more..." becomes "See less" and the arrow turns to point back; clicking either one returns the
// card to its default look.
function Card({ payer }: { payer: PayerCard }) {
  const [open, setOpen] = useState(false);

  // On devices with a mouse, hovering the arrow opens the card, and moving off the card closes it again
  const hasMouse = () => window.matchMedia("(hover: hover)").matches;

  return (
    <li
      onMouseLeave={() => {
        if (hasMouse()) setOpen(false);
      }}
      className={`relative flex flex-col overflow-hidden rounded-[12px] bg-white p-7 text-center transition-[box-shadow,transform] duration-500 ${EASE} mouse:hover:-translate-y-1 ${
        open
          ? "shadow-[0_22px_40px_-16px_rgba(52,18,61,0.6)]"
          : "shadow-[0_14px_30px_-14px_rgba(52,18,61,0.45)] mouse:hover:shadow-[0_22px_40px_-16px_rgba(52,18,61,0.6)]"
      }`}
    >
      {/* The purple spreads out of the arrow button: a purple layer clipped to a circle centred on the arrow, which grows
          until it covers the whole card (and shrinks back into the arrow on close, after the text has faded) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#591e60]"
        style={{
          clipPath: `circle(${open ? "150%" : "16px"} at ${ARROW_AT})`,
          opacity: open ? 1 : 0,
          transition: open
            ? `clip-path 750ms cubic-bezier(0.65, 0, 0.35, 1), opacity 0ms`
            : `clip-path 600ms cubic-bezier(0.65, 0, 0.35, 1) 200ms, opacity 0ms linear 800ms`,
        }}
      />
      {/* Soft rings behind the icon: only their top 60% shows, solid at the top and fading out below that */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 h-[240px]"
        style={{
          maskImage: "linear-gradient(to bottom, #000 0%, #000 30%, transparent 60%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 30%, transparent 60%)",
        }}
      >
        {/* Three rings rippling outward one after another (see .ring-ripple in globals.css); the negative delays
            start them mid-wave so the rings are already spread out when the page loads */}
        {[240, 190, 140].map((size, ring) => (
          <span
            key={size}
            className={`ring-ripple absolute inset-x-0 top-0 mx-auto h-[240px] w-[240px] rounded-full border transition-colors duration-500 ${
              open ? "border-white/15" : "border-[#591e60]/15"
            }`}
            style={{ "--ring-scale": size / 240, animationDelay: `${-ring * 2}s` } as CSSProperties}
          />
        ))}
      </div>
      {/* Bubbles in the bottom left corner */}
      <span aria-hidden="true" className={`pointer-events-none absolute -bottom-14 -left-12 h-40 w-40 rounded-full transition-colors duration-500 ${open ? "bg-white/15" : "bg-[#591e60]/10"}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-24 left-20 h-8 w-8 rounded-full transition-colors duration-500 ${open ? "bg-white/10" : "bg-[#591e60]/10"}`} />

      {/* Both sides share one grid cell, so the card always has the height of the taller side and never jumps */}
      <div className="relative grid flex-1">
        {/* Default side */}
        <div
          aria-hidden={open}
          className={`flex flex-col items-center transition-[opacity,transform] duration-300 [grid-area:1/1] ${open ? "pointer-events-none -translate-y-3 opacity-0" : ""}`}
        >
          <CardIcon src={payer.icon} alt={payer.title} className="mt-4 h-28 w-28 drop-shadow-[0_6px_10px_rgba(89,30,96,0.3)]" />
          <h3 className="font-heading mx-auto mt-4 max-w-[230px] text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{payer.title}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-[#333333]">{payer.text}</p>
        </div>

        {/* Other side */}
        <div
          aria-hidden={!open}
          className={`flex flex-col transition-[opacity,transform] duration-500 [grid-area:1/1] ${open ? "translate-y-0 opacity-100 delay-[500ms]" : "pointer-events-none translate-y-3 opacity-0"}`}
        >
          <div className="flex items-center gap-4 text-left">
            <CardIcon src={payer.icon} alt="" className="h-16 w-16 shrink-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]" />
            <p className="font-heading text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#f07a7a]">{payer.title}</p>
          </div>
          <p className="mt-5 text-[15px] leading-[1.6] text-white/95 [&_a]:text-white [&_a]:underline">{payer.text}</p>
        </div>
      </div>

      {/* "Read more..." and the arrow, in the same place on both sides */}
      <div className="relative z-10 mt-4 flex items-center justify-center gap-2">
        {/* Default: "Read more..." opens the card. Open: the same spot reads "See less" and closes it again */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          tabIndex={-1}
          // Fixed width, text against the arrow, so the arrow stays in the same place for both labels
          className={`btn-plain w-[88px] cursor-pointer text-right text-[14px] font-semibold transition-colors duration-500 ${open ? "text-[#f07a7a]" : "text-[#d95959]"}`}
        >
          {open ? "See less" : "Read more..."}
        </button>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          onMouseEnter={() => {
            if (hasMouse()) setOpen(true);
          }}
          aria-expanded={open}
          aria-label={open ? `Close ${payer.title}` : `Read more about ${payer.title}`}
          className={`btn-plain flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 transition-colors duration-500 ${
            open ? "border-white text-white" : "border-[#591e60] text-[#591e60]"
          }`}
        >
          <svg
            className={`h-4 w-4 transition-transform duration-500 ${EASE} ${open ? "rotate-180" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default function PayerCards({ cards }: { cards: PayerCard[] }) {
  return (
    <ul className="mx-auto grid max-w-[1140px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((payer) => (
        <Card key={payer.title} payer={payer} />
      ))}
    </ul>
  );
}
