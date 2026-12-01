import Link from "next/link";
import type { ReactNode } from "react";

// Shared pieces for the Group Practices page, matching the type scale and colours of the other service pages

// Eyebrow: same classes as the home hero eyebrow; white fill on every section
export function Eyebrow({ children, onTint = false, className = "" }: { children: ReactNode; onTint?: boolean; className?: string }) {
  return (
    <span
      className={`font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm ${className}`}
    >
      {children}
    </span>
  );
}

// H2: 42px desktop, 30px mobile, weight 800, line height 1.15
export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] ${className}`}>
      {children}
    </h2>
  );
}

// H3: flat 22px, weight 800
export function H3({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={`font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] ${className}`}>
      {children}
    </h3>
  );
}

// Inline text link inside body copy
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-[#d95959] underline underline-offset-2 hover:text-[#591e60] transition-colors">
      {children}
    </Link>
  );
}

const BUTTON_BASE =
  "btn-hover [--btn-hover-ring:transparent]! inline-flex items-center justify-center text-center font-semibold text-[16px] leading-none min-h-[48px] px-5 sm:px-6 py-3 border-2 rounded-lg shadow-sm transition-all duration-200 cursor-pointer";

// Primary: purple button (same as the hero buttons on the other service pages)
export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${BUTTON_BASE} bg-[#591e60] border-[#591e60] text-white ${className}`}>
      {children}
    </Link>
  );
}

// Secondary: white button with a purple outline
export function SecondaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${BUTTON_BASE} bg-white border-[#591e60] text-[#591e60] ${className}`}>
      {children}
    </Link>
  );
}

// Coral button for dark (purple) sections
export function CoralButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${BUTTON_BASE} bg-[#d95959] border-[#d95959] text-white ${className}`}>
      {children}
    </Link>
  );
}

export const QUOTE_ANCHOR = "#group-quote";
