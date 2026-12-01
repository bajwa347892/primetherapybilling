import type { ReactNode } from "react";

// Shared pieces for the Marketing for Therapists page. Headings, eyebrows and buttons come from the
// Group Practices page (components/group-practices/shared.tsx) so the type scale and colours match the site.
export { Eyebrow, H2, H3, TextLink, PrimaryButton, SecondaryButton, CoralButton } from "@/components/group-practices/shared";

// The hero consult form; every "Book My Marketing Consult" and "Help Me Choose a Service" link jumps here
export const CONSULT_ID = "marketing-consult";
export const CONSULT_ANCHOR = `#${CONSULT_ID}`;

// Outbound link to a source (opens in a new tab), styled like the site's inline text links
export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[#d95959] underline underline-offset-2 hover:text-[#591e60] transition-colors"
    >
      {children}
    </a>
  );
}

// Section wrapper: 60px top and bottom, 1320px content width, white or #fbf6fa background
export function Section({
  id,
  tint = false,
  children,
  className = "",
}: {
  id?: string;
  tint?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`font-body scroll-mt-[110px] w-full py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 ${tint ? "bg-[#fbf6fa]" : "bg-white"} ${className}`}
    >
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">{children}</div>
    </section>
  );
}

// Line icon drawn from one or more 24x24 stroke paths
export function Icon({ paths, className = "w-6 h-6" }: { paths: string[]; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function CheckDot({ className = "" }: { className?: string }) {
  return (
    <span className={`shrink-0 w-5 h-5 rounded-full bg-[#591e60] text-white flex items-center justify-center ${className}`} aria-hidden="true">
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12 4.5 4.5L19 7" />
      </svg>
    </span>
  );
}
