import type { ReactNode } from "react";

// Cited words link to their external source once the link is pasted into constants.ts; until then they're plain text
export default function SourceLink({ href, children, className }: { href: string; children: ReactNode; className: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <>{children}</>
  );
}
