"use client";

import { usePathname } from "next/navigation";

// Floating "Add as a preferred source on Google" badge on the right edge of the screen.
// Shows only the Google "G"; on hover or keyboard focus it widens to the left to show the text.
// Mounted once in app/layout.tsx; hidden on the admin pages.
const PREFERRED_SOURCE_URL = "https://www.google.com/preferences/source?q=https://primetherapybilling.com/";

export default function GooglePreferredSource() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={PREFERRED_SOURCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Add Prime Therapy Billing as a preferred source on Google"
      className="gps-badge group fixed right-3 top-1/2 z-40 flex h-[60px] -translate-y-1/2 items-center overflow-hidden rounded-[14px] border-2 border-[#591e60] bg-white shadow-[0_6px_18px_rgba(89,30,96,0.22)] transition-[width,box-shadow,border-color] duration-300 ease-out hover:border-[#d95959] hover:shadow-[0_10px_24px_rgba(89,30,96,0.3)] focus-visible:border-[#d95959] focus-visible:outline-none"
    >
      <span className="flex h-full w-[56px] shrink-0 items-center justify-center">
        <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
      </span>
      <span className="w-[230px] shrink-0 pr-4 text-[14px] font-semibold leading-[1.3] text-[#591e60] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:opacity-100">
        Add as a <span className="text-[#d95959]">Prime Therapy Billing</span> preferred source on Google
      </span>
      <style>{`
        .gps-badge { width: 60px; }
        .gps-badge:hover, .gps-badge:focus-visible { width: 290px; }
        @media (prefers-reduced-motion: reduce) {
          .gps-badge, .gps-badge * { transition: none !important; }
        }
      `}</style>
    </a>
  );
}
