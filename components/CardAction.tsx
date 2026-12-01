import Link from "next/link";
import type { ReactNode } from "react";

// ── Card action ─────────────────────────────────────────────────
// The button at the foot of a card: a link to the related page on the site, or to the
// Contact Us page when the card has no page of its own. Pass the button's own classes as `className`.
export default function CardAction({
  href = "/contact-us",
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  // Links get the buttons' hover circle through .btn-hover. A btn-plain (text-only) button has no
  // circle, so its link just turns coral on hover, as btn-plain buttons do
  const linkClass = className.includes("btn-plain")
    ? `${className.replace("btn-plain", "")} hover:text-[#d95959]`
    : `btn-hover ${className}`;
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}
