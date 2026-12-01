import type { ReactNode } from "react";

// Button style for the right-hand side of the banner: white with coral text and border, filling coral with white
// text on hover. Every button in the banner uses it, including a second action such as a phone link.
export const CTA_BUTTON_CLASS =
  "btn-hover inline-flex w-full items-center justify-center gap-3 text-center font-semibold text-[16px] leading-none min-h-[48px] px-5 py-3 rounded-lg border-2 border-[#591e60] bg-white text-[#591e60] [--btn-hover-fill:#d95959]! [--btn-hover-ink:#ffffff]! shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-all duration-200";
export const CTA_OUTLINE_CLASS = CTA_BUTTON_CLASS;
// Solid coral main button for banners that pair it with a call button: coral with white text, white with coral text on hover
export const CTA_SOLID_CLASS =
  "btn-hover inline-flex w-full items-center justify-center gap-3 text-center font-semibold text-[16px] leading-none min-h-[48px] px-5 py-3 rounded-lg border-2 border-[#d95959] bg-[#d95959] text-white [--btn-hover-fill:#ffffff]! [--btn-hover-ink:#d95959]! shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-all duration-200";

// Mid-page CTA banner used across the site: dark purple (#591e60) box with two soft white arcs in the corners,
// split into two columns (stacked on phones). On the left the eyebrow pill, the statement as a white heading and an
// optional description; on the right `aside` (e.g. the email form) or, without it, the `button` content.
// Site rule: the heading stays white with only 3 or 4 words in coral. Pass those words as `highlight` (the heading
// must then be a plain string), or wrap them in <span className="text-[#d95959]"> yourself.
export default function CtaBanner({
  children,
  button,
  className = "",
  eyebrow = "Free Assessment",
  description,
  aside,
  highlight,
  centered = false,
  wideSide = false,
}: {
  children: ReactNode;
  button?: ReactNode;
  className?: string;
  eyebrow?: string;
  description?: ReactNode;
  aside?: ReactNode;
  highlight?: string;
  // One centered column (eyebrow, larger heading, description, then the button) in place of the two-column split.
  // Off by default, so every existing banner keeps its layout.
  centered?: boolean;
  // Centered banner only: a 560px button area (in place of 320px) so two buttons can sit side by side. Off by default.
  wideSide?: boolean;
}) {
  const side = aside ?? button;
  const at = highlight && typeof children === "string" ? children.indexOf(highlight) : -1;
  const heading =
    at < 0 || !highlight || typeof children !== "string" ? (
      children
    ) : (
      <>
        {children.slice(0, at)}
        <span className="text-[#d95959]">{highlight}</span>
        {children.slice(at + highlight.length)}
      </>
    );
  return (
    <div
      className={`relative isolate w-full max-w-[1040px] mx-auto overflow-hidden rounded-[16px] ${centered ? "px-6 md:px-14 py-6 md:py-7" : "px-8 md:px-14 lg:px-[140px] py-8 md:py-10"} flex flex-col items-center bg-[#591e60] text-white shadow-[0_24px_60px_-30px_rgba(89,30,96,0.7)] ${className}`}
    >
      {/* Two thick arcs glowing in from the corners (left lower, right upper). From 1024px, where the box has room for them */}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 240 240" className="pointer-events-none absolute -left-[110px] top-1/2 hidden h-[240px] w-[240px] -translate-y-[30%] lg:block">
        <defs>
          <linearGradient id="cta-arc-left" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r="82" fill="none" stroke="url(#cta-arc-left)" strokeWidth="30" />
      </svg>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 240 240" className="pointer-events-none absolute -right-[110px] top-1/2 hidden h-[240px] w-[240px] -translate-y-[75%] lg:block">
        <defs>
          <linearGradient id="cta-arc-right" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r="82" fill="none" stroke="url(#cta-arc-right)" strokeWidth="30" />
      </svg>

      {centered ? (
        <div className="relative z-10 flex w-full min-w-0 flex-col items-center text-center">
          {eyebrow && (
            <span className="font-heading mb-3 inline-block rounded-full border border-[#591e60] bg-white px-[14px] py-[4px] text-[13px] font-semibold tracking-wide text-[#591e60] shadow-sm">{eyebrow}</span>
          )}
          <h4 className="font-heading max-w-[720px] text-[22px] font-bold leading-[1.3] tracking-tight text-white text-balance">{heading}</h4>
          {description && <p className="mt-2 max-w-[620px] text-[15px] font-normal leading-[1.55] text-white/90 sm:text-[16px] text-pretty">{description}</p>}
          {side && <div className={`mt-4 w-full ${wideSide ? "max-w-[560px]" : "max-w-[320px]"}`}>{side}</div>}
        </div>
      ) : (
        // One centred column: eyebrow, heading, description, then the button(s). From 640px buttons size to their
        // text (at least 260px wide), and a pair of buttons sits side by side in one row.
        <div className="relative z-10 flex w-full min-w-0 flex-col items-center text-center">
          {eyebrow && (
            <span className="font-heading mb-3 inline-block rounded-full border border-[#591e60] bg-white px-[14px] py-[5px] text-[13px] font-semibold tracking-wide text-[#591e60] shadow-sm">{eyebrow}</span>
          )}
          <h4 className="font-heading max-w-[720px] text-[22px] font-bold leading-[1.3] tracking-tight text-white text-balance">{heading}</h4>
          {description && <p className="mt-3 max-w-[680px] text-[16px] font-normal leading-[1.6] text-white/90 text-pretty">{description}</p>}
          {side && <div className="mt-5 flex w-full min-w-0 justify-center sm:[&_a]:w-auto sm:[&_a]:min-w-[260px] sm:[&_button]:w-auto sm:[&_button]:min-w-[260px]">{side}</div>}
        </div>
      )}
    </div>
  );
}
