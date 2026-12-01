"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import CtaBanner, { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// Shared pieces for the Psychology Billing Services page.
// Every assessment button on the page scrolls to the hero form and tells it which button was used (cta_source).

export const ASSESSMENT_FORM_ID = "assessment";
export const CTA_SOURCE_EVENT = "psych-cta-source";

const BUTTON_CLASS =
  "btn-hover [--btn-hover-ring:transparent]! inline-flex items-center justify-center gap-3 text-center bg-[#d95959] text-white font-semibold text-[16px] px-6 sm:px-8 min-h-[48px] rounded-lg shadow-md transition-colors";

// Button that jumps to the hero assessment form and records which CTA sent the visitor there
export function AssessmentLink({ children, source, className = BUTTON_CLASS }: { children: ReactNode; source: string; className?: string }) {
  return (
    <a
      href={`#${ASSESSMENT_FORM_ID}`}
      onClick={() => window.dispatchEvent(new CustomEvent(CTA_SOURCE_EVENT, { detail: source }))}
      className={className}
    >
      {children}
    </a>
  );
}

// CTA that closes a section, in the boxed banner design the other service pages use (purple box, corner circles,
// centred white statement, coral button below; see components/group-practices/CtaBanner.tsx)
// `highlight`: the 3 or 4 words of `lead` shown in coral; the rest stays white
export function SectionCta({ lead, button, href, highlight }: { lead: string; button: string; href?: string; highlight?: string }) {
  return (
    <CtaBanner
      className="mt-10 sm:mt-12"
      highlight={highlight}
      button={
        href ? (
          <Link href={href} className={CTA_BUTTON_CLASS}>
            {button}
            <Arrow />
          </Link>
        ) : (
          <AssessmentLink source={button} className={CTA_BUTTON_CLASS}>
            {button}
            <Arrow />
          </AssessmentLink>
        )
      }
    >
      {lead}
    </CtaBanner>
  );
}

function Arrow() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14m-7-7 7 7-7 7" />
    </svg>
  );
}
