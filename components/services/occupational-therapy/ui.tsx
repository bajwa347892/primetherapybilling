import type { ReactNode } from "react";
import GroupCtaBanner, { CTA_BUTTON_CLASS, CTA_SOLID_CLASS } from "@/components/group-practices/CtaBanner";
import { BUSINESS_PHONE } from "@/config/contact";
import DarkSectionBg from "@/components/DarkSectionBg";

// Shared pieces for the Occupational Therapy Billing Services page sections.
// They follow the site scale used on the other service pages: 1320px content width, 60px section padding,
// home-hero eyebrow, 42px / 30px H2, 18px intro in the same dark slate as the other service pages.

export const SECTION_PADDING = "py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16";

// Where every "free assessment" button on this page goes: the form in the hero
export const ASSESSMENT_FORM_ID = "ot-assessment-form";

export function Eyebrow({ children, onWhite = true }: { children: ReactNode; onWhite?: boolean }) {
  return (
    <span
      className={`font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm`}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  heading,
  intro,
  onWhite = true,
  dark = false,
  wideIntro = false,
  introClassName = "",
}: {
  eyebrow: string;
  heading: ReactNode;
  intro?: ReactNode;
  onWhite?: boolean;
  dark?: boolean;
  // Lets a long intro use the full 1320px content width (so it fits in fewer rows on desktop)
  wideIntro?: boolean;
  // Extra classes for the intro paragraph (e.g. a wider max width so it fits in two rows)
  introClassName?: string;
}) {
  return (
    <div className={`flex flex-col items-center text-center mb-[30px] mx-auto ${wideIntro ? "max-w-[1320px] [&>h2]:max-w-[1000px] [&>p]:max-w-[1060px]" : "max-w-[1000px]"}`}>
      <div className="mb-4 sm:mb-5">
        <Eyebrow onWhite={onWhite && !dark}>{eyebrow}</Eyebrow>
      </div>
      <h2
        className={`font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight ${
          dark ? "text-white" : "text-[#591e60]"
        }`}
      >
        {heading}
      </h2>
      {intro && (
        <p
          className={`leading-[1.6] font-normal max-w-[900px] mt-[15px] text-[16px] md:text-[18px] ${dark ? "text-white" : ""} ${introClassName}`}
          // Same intro colour as the other service pages
          style={dark ? undefined : { color: "lab(27.1134 -0.956401 -12.3224)" }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#d95959]">{children}</span>;
}

// Purple call-to-action strip placed between sections; the button scrolls to the hero assessment form
// `light` is for a banner that follows a purple section, so the two don't merge
export function CtaBanner({ heading, line, button, light = false }: { heading?: string; line: string; button: string; light?: boolean }) {
  if (light) {
    return (
      <section className="font-body w-full bg-[#fbf6fa] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden max-w-[1320px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 text-center lg:text-left rounded-[16px] bg-white border border-[#591e60]/[0.08] shadow-[0_24px_60px_-34px_rgba(89,30,96,0.4)] px-6 py-8 sm:px-10">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#d95959] via-[#a2588f] to-[#591e60]" />
          <p className="font-heading font-bold text-[20px] md:text-[24px] leading-[1.3] text-[#591e60]">{line}</p>
          <a
            href={`#${ASSESSMENT_FORM_ID}`}
            className="btn-hover shrink-0 inline-flex items-center justify-center gap-3 bg-[#591e60] text-white font-semibold text-[16px] px-6 sm:px-8 min-h-[48px] rounded-lg shadow-md transition-colors"
          >
            {button}
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="font-body relative w-full bg-[#591e60] overflow-hidden py-[44px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="absolute bottom-0 left-0 w-full pointer-events-none overflow-hidden leading-none z-0" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920.18 412.93"
          className="w-full h-auto min-w-[1200px] block"
          preserveAspectRatio="none"
        >
          <path
            d="M.18,164.93s426.38-.66,722.14,125.08c39.95,16.98,83.5,23.91,126.76,20.27,78.21-6.58,200.28-49.35,340.1-166.35,0,0,243.33-205.32,731-125.49v394.49H0l.18-248Z"
            fill="#8572b3"
            opacity="0.26"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 text-center lg:text-left">
        <div className="flex-1 min-w-0 max-w-[860px]">
          {heading && (
            <h2 className="font-heading text-[clamp(26px,2.6vw,36px)] font-extrabold leading-[1.15] tracking-tight text-white mb-3">
              {heading}
            </h2>
          )}
          <p className={`text-white/95 ${heading ? "font-normal leading-[1.6] text-[16px] md:text-[18px]" : "font-heading font-bold text-[20px] md:text-[24px] leading-[1.3]"}`}>
            {line}
          </p>
        </div>
        <a
          href={`#${ASSESSMENT_FORM_ID}`}
          className="btn-hover shrink-0 inline-flex items-center justify-center gap-3 border-2 border-[#591e60] bg-white text-[#591e60] [--btn-hover-fill:#d95959]! [--btn-hover-ink:#ffffff]! font-semibold text-[16px] px-6 sm:px-8 min-h-[48px] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-colors"
        >
          {button}
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}

// Call version of the banner's right-hand side: the button on top (jumps to the page's hero form), then the phone
// number in a white field-style box that starts a call when tapped. Same label, sizes and colours as EmailCtaForm.
export function CallCtaActions({ button, href = `#${ASSESSMENT_FORM_ID}` }: { button: string; href?: string }) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      {/* Call button (white, purple text) and the main button (coral, white text; white with coral text on hover) side by side, stacked on phones */}
      <a
        href={BUSINESS_PHONE.href}
        aria-label={`Call ${BUSINESS_PHONE.display}`}
        className="btn-hover inline-flex w-full min-w-0 items-center justify-center gap-3 text-center font-semibold text-[16px] leading-none min-h-[48px] px-5 py-3 rounded-lg border-2 border-[#591e60] bg-white text-[#591e60] [--btn-hover-fill:#d95959]! [--btn-hover-ink:#ffffff]! shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition-all duration-200"
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
        </svg>
        {BUSINESS_PHONE.display}
      </a>
      <a href={href} className={CTA_SOLID_CLASS}>
        {button}
      </a>
    </div>
  );
}

// Boxed CTA in the Group Practices banner design (purple box, corner circles, centred statement, coral button),
// sitting on a white band under the section before it. Below the statement, a button jumps to the page's hero form.
// `soft` gives the band the light lilac background, for a banner that follows a lilac section
// `highlight`: the two or three words of the heading shown in coral; the rest of the heading is purple
// `call`: swap the email field for the button plus a tap-to-call phone number (CallCtaActions)
export function BoxedCtaBanner({ statement, accent, line, button, soft = false, eyebrow = "Free Assessment", highlight, call = false }: { statement: string; accent?: string; line?: string; button: string; soft?: boolean; eyebrow?: string; highlight?: string; call?: boolean }) {
  const heading = `${statement}${accent ?? ""}`;
  const at = highlight ? heading.indexOf(highlight) : -1;
  return (
    <section className={`font-body w-full ${soft ? "bg-[#fbf6fa]" : "bg-white"} pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16`}>
      <GroupCtaBanner
        eyebrow={eyebrow}
        description={line}
        aside={
          call ? (
            <CallCtaActions button={button} />
          ) : (
            <a href={`#${ASSESSMENT_FORM_ID}`} className={CTA_BUTTON_CLASS}>
              {button}
            </a>
          )
        }
      >
        {at < 0 ? (
          heading
        ) : (
          <>
            {heading.slice(0, at)}
            <span className="text-[#d95959]">{highlight}</span>
            {heading.slice(at + (highlight?.length ?? 0))}
          </>
        )}
      </GroupCtaBanner>
    </section>
  );
}

// Brand-styled table used by the rules, CPT, diagnosis and pricing sections; on phones it shrinks to fit the
// screen (see fitOnMobile) so the whole table shows without sideways scrolling.
// Site-wide table style: purple header row, then white rows with no outer border, no row dividers and no stripes.
export function DataTable({
  headers,
  rows,
  firstColumnBold = true,
  lastColumnBold = true,
  fitOnMobile = true,
}: {
  headers: string[];
  rows: ReactNode[][];
  firstColumnBold?: boolean;
  // false sets the last column at normal weight in the section description grey
  lastColumnBold?: boolean;
  // On by default: on phones (below 640px) the table fits the screen with smaller text and padding instead of scrolling sideways.
  // Every current table is 2 or 3 columns; a wider table should get a stacked card view on phones instead (see group-practices/Switching.tsx)
  fitOnMobile?: boolean;
  // Older options, kept so existing callers still compile: every table is now plain (white rows, no border or dividers)
  plain?: boolean;
  whiteRows?: boolean;
}) {
  return (
    // Same design as the Speech Therapy CPT code table: purple header with the last column in coral, white rows,
    // bold purple first and last columns
    <div className="w-full overflow-x-auto lg:overflow-x-hidden rounded-[12px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
      <table className={`w-full ${fitOnMobile ? "sm:min-w-[560px]" : "min-w-[560px]"} border-collapse text-left`}>
        <thead>
          <tr>
            {headers.map((header, headerIndex) => (
              <th key={header} scope="col" className={`font-heading ${fitOnMobile ? "px-2.5 py-2.5 text-[14px] sm:px-5 sm:py-3 sm:text-[17px]" : "px-5 py-3 text-[17px]"} font-bold text-white ${headerIndex === headers.length - 1 ? "bg-[#d95959]" : "bg-[#591e60]"}`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={`bg-white group relative transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 lg:hover:scale-[1.012] hover:bg-white hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]`}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`${fitOnMobile ? "text-[13px] px-2.5 py-3 sm:text-[15px] sm:px-5 sm:py-4" : "text-[15px] px-5 py-4"} leading-[1.5] align-top ${
                    cellIndex === 0 && firstColumnBold
                      ? `font-heading font-extrabold text-[#591e60] ${fitOnMobile ? "sm:whitespace-nowrap" : "whitespace-nowrap"} transition-colors duration-300 group-hover:text-[#d95959]`
                      : cellIndex === row.length - 1
                        ? lastColumnBold
                          ? "font-bold text-[#591e60]"
                          : "font-normal text-[lab(27.1134_-0.956401_-12.3224)]"
                        : "text-[#333333]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
