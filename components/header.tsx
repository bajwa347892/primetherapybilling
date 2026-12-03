// components/Header.tsx
"use client";

import { BUSINESS_PHONE } from "@/config/contact";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { altFromSrc } from "@/utils/altFromSrc";

// ─── Navigation Data ──────────────────────────────────────────────────────────
const THERAPY_SPECIALTIES = [
  {
    category: "Mental & Behavioral Health",
    items: [
      { href: "/specialties/mental-health-therapist", label: "Mental Health Therapist" },
      { href: "/specialties/psychologist", label: "Psychologist" },
      { href: "/specialties/psychiatrist", label: "Psychiatrist" },
      { href: "/specialties/licensed-counselor", label: "Licensed Counselor (LPC/LPCC)" },
      { href: "/specialties/marriage-family-therapist", label: "Marriage & Family Therapist" },
      { href: "/specialties/social-worker", label: "Clinical Social Worker (LCSW)" },
    ],
  },
  {
    category: "Rehabilitation Therapies",
    items: [
      { href: "/specialties/physical-therapist", label: "Physical Therapist" },
      { href: "/specialties/occupational-therapist", label: "Occupational Therapist" },
      { href: "/specialties/speech-language-pathologist", label: "Speech-Language Pathologist" },
      { href: "/specialties/aba-therapist", label: "ABA Therapist" },
      { href: "/specialties/respiratory-therapist", label: "Respiratory Therapist" },
    ],
  },
  {
    category: "Specialized Therapies",
    items: [
      { href: "/specialties/art-music-therapist", label: "Art & Music Therapist" },
      { href: "/specialties/substance-abuse-counselor", label: "Substance Abuse Counselor" },
      { href: "/specialties/chiropractor", label: "Chiropractor" },
      { href: "/specialties/massage-therapist", label: "Massage Therapist" },
      { href: "/specialties/neuropsychologist", label: "Neuropsychologist" },
    ],
  },
];

const BILLING_SERVICES = [
  {
    href: "/services/medical-billing-therapists",
    label: "Medical Billing Therapists",
    desc: "Full-cycle billing built for therapy practices",
    iconPaths: [
      "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z",
      "M14 2v6h6",
      "M16 13H8",
      "M16 17H8",
      "M10 9H8",
    ],
  },
  {
    href: "/specialities/aba-therapy-billing",
    label: "ABA Therapy Billing",
    desc: "15-minute units, modifiers, and authorizations",
    iconPaths: [
      "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    ],
  },
  {
    href: "/insurance-credentialing-for-therapists", // Canonical URL; the old /services/ path redirects here
    label: "Insurance Credentialing Therapists", // ✅ UPDATED
    desc: "Every payer filed under your own NPI",
    iconPaths: [
      "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    ],
  },
  {
    href: "/therapy-practice-startup-services",
    label: "Practice Startup",
    desc: "Entity, NPI, credentialing, and billing setup for new practices",
    iconPaths: [
      "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
    ],
  },
  {
    href: "/specialities/mental-health-billing-services",
    label: "Mental Health Billing",
    desc: "Session codes, telehealth, and carve-outs",
    iconPaths: [
      "M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01",
    ],
  },
  {
    href: "/specialities/physical-therapy-billing",
    label: "Physical Therapy",
    desc: "Timed codes, the 8-minute rule, KX and CQ",
    iconPaths: [
      "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
    ],
  },
  {
    href: "/specialities/occupational-therapy-billing-services",
    label: "Occupational Therapy Billing",
    desc: "OT evaluations, timed codes, CO modifiers, and authorizations",
    iconPaths: [
      "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    ],
  },
  {
    href: "/specialities/speech-therapy-billing-services",
    label: "Speech Therapy Billing",
    desc: "GN on every line and the 2027 timed codes",
    iconPaths: [
      "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    ],
  },
  {
    href: "/specialities/psychology-billing-services",
    label: "Psychology Billing",
    desc: "Testing codes, authorizations, and therapy claims",
    iconPaths: [
      "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    ],
  },
  {
    href: "/insurance-verification-for-therapists",
    label: "Insurance Verification",
    desc: "Benefits checked per discipline before every visit",
    iconPaths: [
      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    ],
  },
  {
    href: "/therapy-prior-authorization",
    label: "Prior Authorization",
    desc: "Every auth tracked and renewed before visits run out",
    iconPaths: [
      "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    ],
  },
  {
    href: "/denial-management-for-therapists",
    label: "Denial Management",
    desc: "Every denial corrected or appealed before the deadline",
    iconPaths: [
      "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    ],
  },
  {
    href: "/therapy-accounts-receivable-management",
    label: "Accounts Receivable Management",
    desc: "Backlog cleanup and follow-up on every open claim",
    iconPaths: [
      "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    ],
  },
];

// ─── Christmas ticker stars: position, size and animation timing (seconds) ────
const XMAS_STARS = [
  { top: "12%", left: "4%", size: 10, drift: 9, twinkle: 1.8, delay: 0 },
  { top: "55%", left: "13%", size: 7, drift: 12, twinkle: 2.4, delay: 0.6 },
  { top: "20%", left: "24%", size: 9, drift: 10, twinkle: 2, delay: 1.2 },
  { top: "60%", left: "35%", size: 6, drift: 14, twinkle: 1.6, delay: 0.3 },
  { top: "8%", left: "46%", size: 11, drift: 11, twinkle: 2.6, delay: 0.9 },
  { top: "58%", left: "57%", size: 8, drift: 9, twinkle: 1.9, delay: 1.5 },
  { top: "15%", left: "68%", size: 7, drift: 13, twinkle: 2.2, delay: 0.4 },
  { top: "52%", left: "78%", size: 10, drift: 10, twinkle: 1.7, delay: 1.1 },
  { top: "10%", left: "88%", size: 8, drift: 12, twinkle: 2.5, delay: 0.7 },
  { top: "56%", left: "96%", size: 9, drift: 11, twinkle: 2.1, delay: 1.8 },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/company/prime-therapy-billing",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    href: "#",
    label: "Twitter / X",
    path: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
  },
  {
    href: "https://www.facebook.com/primetherapybilling",
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    href: "https://www.instagram.com/primetherapybilling/",
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
];

// ─── Services mega menu layout ────────────────────────────────────────────────
// Titled groups; each group lists services from BILLING_SERVICES by their page link.
// Two-column grid: Therapy Billing (left) and Credentialing (right) on the first row,
// Getting Paid spans the second row and lists its pages two to a row
const MEGA_MENU_COLUMNS: { title: string; hrefs: string[]; wide?: boolean; full?: boolean }[][] = [
  [
    { title: "Therapy Billing", hrefs: ["/services/medical-billing-therapists"] },
  ],
  [
    { title: "Credentialing", hrefs: ["/insurance-credentialing-for-therapists"] },
  ],
  [
    { title: "Getting Paid", full: true, hrefs: ["/insurance-verification-for-therapists", "/therapy-prior-authorization", "/denial-management-for-therapists", "/therapy-accounts-receivable-management"] },
  ],
];
// Specialty billing pages: listed in the Specialties dropdown (and its mobile menu) instead of Services
const SPECIALTY_BILLING_HREFS = [
  "/specialities/mental-health-billing-services",
  "/specialities/psychology-billing-services",
  "/specialities/aba-therapy-billing",
  "/specialities/physical-therapy-billing",
  "/specialities/occupational-therapy-billing-services",
  "/specialities/speech-therapy-billing-services",
];
// Practice Startup has its own top-level link in the menu bar, like Pricing and About Us
const PRACTICE_STARTUP_HREF = "/therapy-practice-startup-services";
const SPECIALTY_BILLING_PAGES = SPECIALTY_BILLING_HREFS.map((href) => BILLING_SERVICES.find((service) => service.href === href)!);

// ─── Current page in the desktop menu bar ─────────────────────────────────────
// The top-level item for the open page (or, for a dropdown, any page it lists) has coral text; the others keep the
// purple text that turns coral on hover. The dropdown panels are unchanged.
const SERVICES_MENU_HREFS = MEGA_MENU_COLUMNS.flat().flatMap((group) => group.hrefs);
// The States We Serve page is kept off the menus for now
const WHO_WE_SERVE_HREFS = ["/group-practices"];
const isOnPage = (pathname: string | null, hrefs: string[]) =>
  !!pathname && hrefs.some((href) => pathname === href || pathname.startsWith(`${href}/`));
// Desktop nav items: description colour, coral on hover; the item for the open page stays #591e60
const navItemClass = (active: boolean) =>
  `flex items-center h-full px-3 xl:px-4 text-sm font-semibold transition-colors ${
    active ? "text-[#591e60]" : "text-[lab(27.1134_-0.956401_-12.3224)] hover:text-[#d95959]"
  }`;


// ─── Mega menu icon colours, cycled per item ──────────────────────────────────
const SERVICE_ICON_TONES = [
  "linear-gradient(135deg, #7a2a82, #591e60)",
  "linear-gradient(135deg, #e87a7a, #d95959)",
  "linear-gradient(135deg, #7a2a82, #591e60)",
];

// ─── Service icon images (public/icons/header/webp), matched to each service by its page ──────
// A service listed here shows its image in the Services dropdown and the mobile menu; any other
// service falls back to the drawn icon below.
const SERVICE_ICON_IMAGES: Record<string, string> = {
  "/services/medical-billing-therapists": "/icons/header/webp/1%20-%20Medical%20Billing%20Therapists.webp",
  "/specialities/aba-therapy-billing": "/icons/header/webp/2%20-%20ABA%20Therapy%20Billing.webp",
  "/insurance-credentialing-for-therapists": "/icons/header/webp/3%20-%20Insurance%20Credentialing%20Therapists.webp",
  "/specialities/mental-health-billing-services": "/icons/header/webp/4%20-%20Mental%20Health%20Billing.webp",
  "/specialities/physical-therapy-billing": "/icons/header/webp/5%20-%20Physical%20Therapy.webp",
  "/specialities/psychology-billing-services": "/icons/Psychology%20Billing%20header%20icon.webp",
  "/specialities/occupational-therapy-billing-services": "/icons/Occupational%20Therapy%20Billing%20header%20icon.webp",
  "/specialities/speech-therapy-billing-services": "/icons/Speech%20Therapy%20Billing%20header%20icon.webp",
  // Services (public/cards imgs/header-service)
  "/insurance-verification-for-therapists": "/cards%20imgs/header-service/Insurance%20Verification.webp",
  "/therapy-prior-authorization": "/cards%20imgs/header-service/Prior%20Authorization.webp",
  "/denial-management-for-therapists": "/cards%20imgs/header-service/Denial%20Management.webp",
  "/therapy-accounts-receivable-management": "/cards%20imgs/header-service/Accounts%20Receivable%20Management.webp",
  // Who We Serve (public/cards imgs/header who we serve)
  "/group-practices": "/cards%20imgs/header%20who%20we%20serve/Group%20practices.webp",
  "/states": "/cards%20imgs/header%20who%20we%20serve/states%20we%20serve%20.webp",
};

// ─── Service Icon ─────────────────────────────────────────────────────────────
function ServiceIcon({ paths, tone }: { paths: string[]; tone: string }) {
  return (
    <div
      style={{
        width: 40,
        height: 40,
        flexShrink: 0,
        background: tone,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 14px rgba(17,51,86,.18)",
      }}
    >
      <svg
        className="w-5 h-5 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    </div>
  );
}

// ─── Mobile Service Icon (smaller) ────────────────────────────────────────────
function MobileServiceIcon({ paths }: { paths: string[] }) {
  return (
    <div
      style={{
        width: 20,
        height: 20,
        flexShrink: 0,
        background: "#f6eff6",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        className="w-3 h-3 text-[#591e60]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    </div>
  );
}

// ─── Chevron Icon ─────────────────────────────────────────────────────────────
function ChevronDown({ rotated }: { rotated?: boolean }) {
  return (
    <svg
      className={`w-3 h-3 transition-transform duration-200 ${rotated ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

// ─── Dropdown animation ───────────────────────────────────────────────────────
// The panel drops in from just under the trigger (fades, slides 10px, grows from 97%), then its
// items follow one after another; closing is a short fade so the menu never vanishes abruptly.
const DROPDOWN_EASE = [0.22, 1, 0.36, 1] as const;
const dropdownPanel: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.32, ease: DROPDOWN_EASE, staggerChildren: 0.035, delayChildren: 0.06 },
  },
  exit: { opacity: 0, y: 6, scale: 0.985, transition: { duration: 0.16, ease: "easeIn" } },
};
const dropdownItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: DROPDOWN_EASE } },
};

// ─── Mega menu ────────────────────────────────────────────────────────────────
// The layout every desktop dropdown uses: a purple intro panel on the left (eyebrow, heading, a line
// of text, small pills, a coral button and the illustration standing at its foot), then the pages in
// three columns of titled groups, each page with its icon and a one-line description.
type MegaMenuItem = { href: string; label: string; desc: string; iconPaths: string[] };
type MegaMenuData = {
  // Small label above the heading; an empty string shows none
  eyebrow: string;
  heading: string;
  // Line of text under the heading; leave out for none
  text?: string;
  pills: string[];
  // Coral button under the pills; leave out for no button
  cta?: { href: string; label: string };
  // Set true to leave out the illustration at the foot of the purple panel
  hideImage?: boolean;
  // Panel's own illustration (a half-length figure that stands on the panel's bottom edge); leave out for the default specialist
  image?: string;
  // Set true to leave out the whole purple panel and show just the pages, in a small dropdown
  hidePanel?: boolean;
  // Set true to lay the page groups out on a two-column grid instead of three
  twoColumns?: boolean;
  // A `wide` group spans two of the three columns and lists its pages in two columns;
  // a `full` group spans all three and lists its pages two to a row. An empty title shows no eyebrow.
  columns: { title: string; items: MegaMenuItem[]; wide?: boolean; full?: boolean }[][];
};

const serviceItems = (hrefs: string[]): MegaMenuItem[] =>
  hrefs.flatMap((href) => BILLING_SERVICES.filter((service) => service.href === href));

const SERVICES_MENU: MegaMenuData = {
  // No eyebrow above the heading in this panel
  eyebrow: "",
  heading: "Your whole revenue cycle, one therapy-only team",
  text: "One team for billing, coding, credentialing and collections, working inside the EHR you already use.",
  pills: [],
  twoColumns: true,
  columns: MEGA_MENU_COLUMNS.map((column) => column.map((group) => ({ title: group.title, wide: group.wide, full: group.full, items: serviceItems(group.hrefs) }))),
};

const SPECIALTIES_MENU: MegaMenuData = {
  // No eyebrow above the heading in this panel
  eyebrow: "",
  heading: "Billing built for each therapy specialty",
  pills: [],
  image: "/imgs/header-dropdown/Dropdown%20Specialties.webp",
  // Six pages in three rows of two, no group eyebrows
  columns: [
    [
      {
        title: "",
        full: true,
        items: serviceItems([
          "/specialities/mental-health-billing-services",
          "/specialities/psychology-billing-services",
          "/specialities/aba-therapy-billing",
          "/specialities/physical-therapy-billing",
          "/specialities/occupational-therapy-billing-services",
          "/specialities/speech-therapy-billing-services",
        ]),
      },
    ],
  ],
};

const WHO_WE_SERVE_MENU: MegaMenuData = {
  eyebrow: "Who We Serve",
  heading: "Therapy practices of every size, in every state",
  text: "From a growing group to a multi-state team, one billing partner that scales with you.",
  pills: [],
  // A plain list of its two pages: no purple panel, no group eyebrows
  hidePanel: true,
  columns: [
    [
      {
        title: "",
        items: [
          {
            href: "/group-practices",
            label: "Group Practices",
            desc: "Billing support for growing therapy teams",
            iconPaths: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m16-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm6 13v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"],
          },
        ],
      },
    ],
  ],
};

function MegaMenu({ eyebrow, heading, text, pills, cta, hideImage, image, hidePanel, twoColumns, columns }: MegaMenuData) {
  const pathname = usePathname();
  return (
    <div className={hidePanel ? "" : "grid grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]"}>
      {!hidePanel && (
      <motion.div
        variants={dropdownItem}
        className={`relative flex flex-col overflow-hidden bg-gradient-to-b from-[#6e2a77] to-[#4a1850] px-6 pt-7 xl:px-7 text-white ${hideImage ? "pb-7" : ""}`}
      >
        {eyebrow && <span className="font-heading text-[12px] font-bold uppercase tracking-[0.18em] text-white/80">{eyebrow}</span>}
        <p className={`relative z-10 font-heading ${eyebrow ? "mt-3" : ""} text-[20px] xl:text-[24px] font-extrabold leading-[1.2] tracking-tight`}>{heading}</p>
        {text && <p className="mt-3 text-[14px] leading-[1.55] text-white/90">{text}</p>}
        {pills.length > 0 && (
        <div className="mt-4 flex flex-col items-start gap-2">
          {pills.map((pill) => (
            <span key={pill} className="whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-3 py-1 text-[11px] xl:text-[12px] font-semibold">
              {pill}
            </span>
          ))}
        </div>
        )}
        {cta && (
        <Link
          href={cta.href}
          className="btn-hover mt-5 inline-flex min-h-[42px] w-fit items-center gap-2 rounded-lg bg-[#d95959] px-4 text-[14px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.35)]"
        >
          {cta.label}
          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        )}
        {/* Illustration standing at the bottom of the panel */}
        {!hideImage && (
        <div className={`relative mt-auto -mb-2 ${image ? "h-[245px]" : "h-[235px]"} pt-4`}>
          <img
            src={image ?? "/imgs/header-dropdown/Dropdown%20Specialist.webp"}
            alt={altFromSrc(image ?? "/imgs/header-dropdown/Dropdown%20Specialist.webp")}
            aria-hidden="true"
            decoding="async"
            className={`absolute left-1/2 ${image ? "bottom-4 h-[225px]" : "bottom-2 h-[360px] translate-y-[35%]"} w-auto max-w-none -translate-x-1/2 object-contain object-top drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]`}
          />
        </div>
        )}
      </motion.div>
      )}

      {/* Two page columns when the menu asks for them (Services), otherwise three */}
      <div className={hidePanel ? "px-4 py-3" : `grid ${twoColumns ? "grid-cols-2 gap-y-6" : "grid-cols-3"} gap-x-6 xl:gap-x-8 px-6 xl:px-8 py-7`}>
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className={`flex flex-col gap-6 ${column.some((group) => group.full) ? "col-span-full" : column.some((group) => group.wide) ? "col-span-2" : ""}`}>
            {column.map((group) => (
              <motion.div key={group.title || "group"} variants={dropdownItem}>
                {group.title && (
                <p className="font-heading mb-3 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#d95959]">
                  <span className="shrink-0">{group.title}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#591e60]/15" />
                </p>
                )}
                <ul className={`list-none gap-1 p-0 m-0 ${group.full ? "grid grid-cols-2 gap-x-6 gap-y-3 xl:gap-x-8" : group.wide ? "grid grid-cols-2 gap-x-6 xl:gap-x-8" : "flex flex-col"}`}>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`group -mx-2 flex items-start gap-3.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-[#fbf6fa] ${pathname === item.href ? "bg-[#fbf6fa]" : ""}`}
                      >
                        {/* Pages with an icon image show it; the others keep the line icon in a soft tile */}
                        {SERVICE_ICON_IMAGES[item.href] ? (
                          <img
                            src={SERVICE_ICON_IMAGES[item.href]}
                            alt={altFromSrc(SERVICE_ICON_IMAGES[item.href])}
                            width={40}
                            height={40}
                            decoding="async"
                            className="h-10 w-10 shrink-0 object-contain scale-[1.3] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]"
                          />
                        ) : (
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f6eff6] text-[#591e60] transition-colors group-hover:bg-[#591e60] group-hover:text-white">
                            <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                              {item.iconPaths.map((d) => (
                                <path key={d} d={d} />
                              ))}
                            </svg>
                          </span>
                        )}
                        <span className="flex min-w-0 flex-col">
                          <span className="font-heading text-[15px] font-bold leading-snug text-[#591e60] transition-colors group-hover:text-[#d95959]">
                            {item.label}
                          </span>
                          <span className="mt-1 text-[13px] leading-[1.5] text-gray-600">{item.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Desktop Dropdown Wrapper ─────────────────────────────────────────────────
// `fullWidth` spans the panel across the whole header bar (the mega menu) instead of centring it under the trigger;
// `maxWidth` (px) caps a full-width panel and centres it in the header bar
function DesktopDropdown({
  label,
  width,
  fullWidth = false,
  maxWidth,
  active = false,
  children,
}: {
  label: string;
  // The open page is one this dropdown lists: the trigger text is coral
  active?: boolean;
  width?: number;
  fullWidth?: boolean;
  maxWidth?: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const moveListenerRef = useRef<((e: MouseEvent) => void) | null>(null);

  const stopWatchingPointer = () => {
    if (moveListenerRef.current) {
      document.removeEventListener("mousemove", moveListenerRef.current);
      moveListenerRef.current = null;
    }
  };

  // Full-width menus (Services, Specialties) stay open while the pointer moves out to the left or
  // right of the panel, and close once it goes below the panel or back up into the header bar
  const isBesidePanel = (y: number) => {
    const trigger = ref.current?.getBoundingClientRect();
    const panel = panelRef.current?.getBoundingClientRect();
    if (!trigger || !panel) return false;
    return y >= trigger.bottom && y <= panel.bottom;
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    stopWatchingPointer();
    setOpen(true);
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    if (fullWidth && isBesidePanel(e.clientY)) {
      stopWatchingPointer();
      const onMove = (ev: MouseEvent) => {
        if (!isBesidePanel(ev.clientY)) {
          stopWatchingPointer();
          timeoutRef.current = setTimeout(() => setOpen(false), 100);
        }
      };
      moveListenerRef.current = onMove;
      document.addEventListener("mousemove", onMove);
      return;
    }
    timeoutRef.current = setTimeout(() => setOpen(false), 100);
  };

  // Stop watching the pointer once the menu closes (a click, a link) or the header unmounts
  useEffect(() => {
    if (!open) stopWatchingPointer();
  }, [open]);
  useEffect(() => () => stopWatchingPointer(), []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div
      ref={ref}
      className={`${fullWidth ? "" : "relative "}h-full flex items-center`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`btn-plain gap-1 ${navItemClass(active)}`}
      >
        {label}
        <ChevronDown rotated={open} />
      </button>

      <AnimatePresence>
      {open && (
        // The top padding bridges the gap to the trigger so the menu stays open while the pointer crosses it
        <motion.div
          variants={dropdownPanel}
          initial="hidden"
          animate="show"
          exit="exit"
          className={fullWidth ? "absolute top-full left-4 right-4 pt-3 z-50" : "absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50"}
          style={fullWidth ? { originY: 0 } : { width, originY: 0 }}
          onClick={() => setOpen(false)}
        >
          {!fullWidth && (
            <span
              aria-hidden="true"
              className="absolute top-[6px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-white rounded-[2px]"
            />
          )}
          <div
            ref={panelRef}
            className={`relative bg-white rounded-xl ${fullWidth ? "overflow-hidden" : ""} ${maxWidth ? "mx-auto" : ""}`}
            style={{ boxShadow: "0 18px 50px rgba(17,51,86,.18)", maxWidth }}
          >
            {children}
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

// ─── Mobile Accordion ─────────────────────────────────────────────────────────
function MobileAccordion({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="btn-plain flex items-center justify-between w-full py-3 px-4 text-[#591e60] font-semibold cursor-pointer hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
      >
        <span>{label}</span>
        <ChevronDown rotated={open} />
      </button>
      {open && <div className="pb-2">{children}</div>}
    </div>
  );
}

// ─── Main Header Component ────────────────────────────────────────────────────
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">

      {/* TOP BAR */}
      <div className="hidden md:block pointer-events-auto">
        <div
          aria-label="Contact information"
          className="bg-[#591e60] text-white overflow-hidden transition-all duration-[350ms] ease-in-out"
          style={{
            maxHeight: scrolled ? 50 : 0,
            opacity: scrolled ? 1 : 0,
            paddingTop: scrolled ? 6 : 0,
            paddingBottom: scrolled ? 6 : 0,
            boxShadow:
              "rgba(50,50,93,0.25) 0px 6px 12px -2px, rgba(0,0,0,0.3) 0px 3px 7px -3px",
          }}
        >
          <div className="w-full max-w-[1352px] mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-4 text-[13px]">
              <a
                href={BUSINESS_PHONE.href}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
                <span>+1 {BUSINESS_PHONE.display}</span>
              </a>
              <span className="text-white/30 select-none">|</span>
              <a
                href="mailto:info@primetherapybilling.com"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>info@primetherapybilling.com</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="w-6 h-6 btn-hover btn-social rounded-full bg-white text-[#591e60] flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div
        className="pointer-events-auto bg-white transition-all duration-[350ms] ease-in-out"
        style={{
          margin: scrolled ? "0" : "10px 12px 0 12px",
          borderRadius: scrolled ? 0 : 12,
          boxShadow:
            "rgba(50,50,93,0.25) 0px 6px 12px -2px, rgba(0,0,0,0.3) 0px 3px 7px -3px",
        }}
      >
        <div className="w-full max-w-[1352px] mx-auto px-4 flex items-center justify-between h-16 relative">

          {/* LOGO */}
          <Link
            href="/"
            onClick={handleHomeClick}
            aria-label="Prime Therapy Billing — Go to homepage"
            className="flex-shrink-0"
          >
            <Image
              src="/header-logo.webp"
              alt="Prime Therapy Billing Logo"
              width={1258}
              height={415}
              loading="eager"
              className="object-contain h-auto w-[140px] sm:w-[160px] lg:w-[180px]"
            />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center h-full ml-auto" aria-label="Main navigation">

            {/* Services and Specialties are full-width mega menus (see MegaMenu) with a purple intro panel
                on the left; Who We Serve is a small dropdown listing just its pages */}
            <DesktopDropdown label="Services" fullWidth maxWidth={960} active={isOnPage(pathname, SERVICES_MENU_HREFS)}>
              <MegaMenu {...SERVICES_MENU} />
            </DesktopDropdown>

            <DesktopDropdown label="Specialties" fullWidth maxWidth={960} active={isOnPage(pathname, SPECIALTY_BILLING_HREFS)}>
              <MegaMenu {...SPECIALTIES_MENU} />
            </DesktopDropdown>

            <DesktopDropdown label="Who We Serve" width={360} active={isOnPage(pathname, WHO_WE_SERVE_HREFS)}>
              <MegaMenu {...WHO_WE_SERVE_MENU} />
            </DesktopDropdown>

            <Link href={PRACTICE_STARTUP_HREF} className={navItemClass(isOnPage(pathname, [PRACTICE_STARTUP_HREF]))}>
              Practice Startup
            </Link>

            <Link href="/pricing" className={navItemClass(isOnPage(pathname, ["/pricing"]))}>
              Pricing
            </Link>

            <Link href="/marketing-for-therapists" className={navItemClass(isOnPage(pathname, ["/marketing-for-therapists"]))}>
              Marketing
            </Link>

            <Link href="/about-us" className={navItemClass(isOnPage(pathname, ["/about-us"]))}>
              About Us
            </Link>

            <Link href="/blog" className={navItemClass(isOnPage(pathname, ["/blog"]))}>
              Blog
            </Link>

            <div className="ml-6 xl:ml-8">
              <Link
                href="/contact-us"
                className="btn-hover animate-pulse-ring bg-[#d95959] text-white px-5 py-2 rounded text-sm font-semibold hover:bg-[#c94c4c] transition-colors block"
              >
                Contact Us
              </Link>
            </div>
          </nav>

          {/* MOBILE HAMBURGER */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="p-2 text-gray-800 cursor-pointer hover:bg-gray-100 rounded transition-colors"
            >
              <span className="block w-6 h-[3px] bg-current mb-[5px] rounded-sm" />
              <span className="block w-6 h-[3px] bg-current mb-[5px] rounded-sm" />
              <span className="block w-6 h-[3px] bg-current rounded-sm" />
            </button>
          </div>
        </div>
      </div>

      {/* CHRISTMAS PROMO TICKER: its own rounded bar just below the navbar card, matching the card's width */}
      <div
        className="pointer-events-auto relative transition-all duration-[350ms] ease-in-out"
        style={{ margin: scrolled ? "0" : "0 12px" }}
      >
        <Link
          href="/contact-us"
          aria-label="Christmas special: therapy medical billing at just 1.99%. Claim your Christmas deal today. T&Cs apply."
          className="xmas-ticker relative block overflow-hidden text-white text-[13px] sm:text-sm font-semibold py-1.5 transition-all duration-[350ms] ease-in-out"
          style={{
            borderRadius: scrolled ? 0 : 8,
            background: "linear-gradient(90deg, #0a2416 0%, #0f3a22 50%, #0a2416 100%)",
            boxShadow: "rgba(50,50,93,0.25) 0px 6px 12px -2px, rgba(0,0,0,0.3) 0px 3px 7px -3px",
          }}
        >
          {/* Stars drifting and twinkling behind the text */}
          <span className="pointer-events-none absolute inset-0" aria-hidden="true">
            {XMAS_STARS.map((star, i) => (
              <span
                key={i}
                className="xmas-star absolute text-[#ffd76a]"
                style={{
                  top: star.top,
                  left: star.left,
                  fontSize: star.size,
                  animationDuration: `${star.drift}s, ${star.twinkle}s`,
                  animationDelay: `${star.delay}s, ${star.delay}s`,
                }}
              >
                ★
              </span>
            ))}
          </span>
          {/* The text fades out at both ends */}
          <span
            className="relative block [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
            aria-hidden="true"
          >
            <span className="xmas-ticker-track flex w-max items-center whitespace-nowrap">
              {[0, 1].map((copy) => (
                <span key={copy} className="flex items-center">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="flex items-center">
                      <span>
                        🎄 CHRISTMAS SPECIAL! Get Therapy Medical Billing at Just{" "}
                        <strong className="mx-0.5 inline-block rounded-full border border-[#ff6b6b]/60 bg-gradient-to-b from-[#e0323d] to-[#a3121c] px-2.5 py-px font-extrabold text-white shadow-[0_0_8px_rgba(230,57,70,0.6)]">
                          1.99%
                        </strong>
                        . Save More &amp; Grow Your Practice with Prime Therapy Billing!
                      </span>
                      <span className="xmas-sparkle px-4 text-[#ff4d5a]">✦</span>
                      <span className="underline decoration-[#e63946] decoration-2 underline-offset-4">
                        Claim Your Christmas Deal Today!
                      </span>
                      <span className="px-1.5">|</span>
                      <span>T&amp;Cs Apply.</span>
                      <span className="xmas-sparkle px-10 text-[#ff4d5a]">✦</span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </span>
        </Link>
        {/* Santa Claus badge over the right end of the bar */}
        <svg
          className="pointer-events-none absolute -top-4 right-2 h-[46px] w-[40px] drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)] sm:right-3"
          viewBox="0 0 40 46"
          aria-hidden="true"
        >
          {/* Hat */}
          <path d="M8 17 C9 7 17 2 26 4 C31 5 34 9 35 13 L33 17 Z" fill="#d42a35" />
          <path d="M26 4 C31 5 34 9 35 13" fill="none" stroke="#a3121c" strokeWidth="1" />
          <circle cx="35" cy="14" r="3.2" fill="#ffffff" />
          {/* Beard and hair, a round white face plate */}
          <circle cx="20" cy="29" r="15" fill="#ffffff" />
          <circle cx="20" cy="29" r="15" fill="none" stroke="#e6e6e6" strokeWidth="0.8" />
          {/* Face */}
          <ellipse cx="20" cy="24.5" rx="8" ry="6.5" fill="#f6c9a8" />
          <circle cx="16.8" cy="23.5" r="1.1" fill="#2b2b2b" />
          <circle cx="23.2" cy="23.5" r="1.1" fill="#2b2b2b" />
          <circle cx="14.5" cy="26.5" r="1.6" fill="#f29a9a" opacity="0.7" />
          <circle cx="25.5" cy="26.5" r="1.6" fill="#f29a9a" opacity="0.7" />
          <circle cx="20" cy="26.3" r="1.5" fill="#e0505a" />
          {/* Moustache */}
          <path d="M20 28.6 C17.5 27.4 14.5 28 13.5 30 C16 31 18.5 30.4 20 29.4 C21.5 30.4 24 31 26.5 30 C25.5 28 22.5 27.4 20 28.6 Z" fill="#ffffff" stroke="#e6e6e6" strokeWidth="0.5" />
          {/* Hat brim */}
          <rect x="6.5" y="15.5" width="27" height="5.5" rx="2.75" fill="#ffffff" stroke="#e6e6e6" strokeWidth="0.5" />
        </svg>
      </div>
      <style>{`
        .xmas-ticker-track { animation: xmas-ticker-scroll 60s linear infinite; }
        .xmas-ticker:hover .xmas-ticker-track { animation-play-state: paused; }
        @keyframes xmas-ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .xmas-star {
          line-height: 1;
          animation-name: xmas-star-drift, xmas-star-twinkle;
          animation-timing-function: linear, ease-in-out;
          animation-iteration-count: infinite, infinite;
        }
        @keyframes xmas-star-drift {
          from { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-40px, 3px) rotate(180deg); }
          to { transform: translate(-80px, 0) rotate(360deg); }
        }
        @keyframes xmas-star-twinkle {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 1; }
        }
        .xmas-sparkle { display: inline-block; animation: xmas-star-twinkle 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .xmas-ticker-track, .xmas-star, .xmas-sparkle { animation: none; }
        }
      `}</style>

      {/* MOBILE MENU OVERLAY + DRAWER */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 pointer-events-auto"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`
          fixed top-0 left-0 h-full w-[300px] sm:w-[340px] bg-white z-50
          flex flex-col overflow-hidden pointer-events-auto
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-4 bg-[#591e60] flex-shrink-0">
          <Link href="/" onClick={handleHomeClick} aria-label="Home">
            <Image
              src="/footer-logo-white.webp"
              alt="Prime Therapy Billing"
              width={360}
              height={118}
              loading="lazy"
              className="object-contain h-8 w-auto"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded cursor-pointer transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto">
          <nav className="p-4 flex flex-col" aria-label="Mobile navigation">

            <MobileAccordion label="Services">
              <div className="ml-4 border-l-2 border-[#591e60]/20 pl-3 space-y-0.5">
                {BILLING_SERVICES.filter((item) => !SPECIALTY_BILLING_HREFS.includes(item.href) && item.href !== PRACTICE_STARTUP_HREF).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 py-1.5 px-2 text-sm text-[#591e60] hover:text-[#d95959] hover:bg-gray-50 rounded transition-colors ${pathname === item.href ? "bg-gray-50" : ""}`}
                  >
                    {SERVICE_ICON_IMAGES[item.href] ? (
                      <img
                        src={SERVICE_ICON_IMAGES[item.href]}
                        alt={altFromSrc(SERVICE_ICON_IMAGES[item.href])}
                        width={24}
                        height={24}
                        decoding="async"
                        className="h-6 w-6 shrink-0 object-contain drop-shadow-[0_2px_3px_rgba(89,30,96,0.3)]"
                      />
                    ) : (
                      <MobileServiceIcon paths={item.iconPaths} />
                    )}
                    {item.label}
                  </Link>
                ))}
              </div>
            </MobileAccordion>

            <MobileAccordion label="Specialties">
              <div className="ml-4 border-l-2 border-[#591e60]/20 pl-3 space-y-0.5">
                <Link
                  href="/therapy-specialties"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded py-2 px-2 text-sm text-[#591e60] hover:text-[#d95959] hover:bg-gray-50 transition-colors"
                >
                  Therapy Specialties
                </Link>
                {SPECIALTY_BILLING_PAGES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 py-1.5 px-2 text-sm text-[#591e60] hover:text-[#d95959] hover:bg-gray-50 rounded transition-colors ${pathname === item.href ? "bg-gray-50" : ""}`}
                  >
                    {SERVICE_ICON_IMAGES[item.href] ? (
                      <img
                        src={SERVICE_ICON_IMAGES[item.href]}
                        alt={altFromSrc(SERVICE_ICON_IMAGES[item.href])}
                        width={24}
                        height={24}
                        decoding="async"
                        className="h-6 w-6 shrink-0 object-contain drop-shadow-[0_2px_3px_rgba(89,30,96,0.3)]"
                      />
                    ) : (
                      <MobileServiceIcon paths={item.iconPaths} />
                    )}
                    {item.label}
                  </Link>
                ))}
              </div>
            </MobileAccordion>

            <MobileAccordion label="Who We Serve">
              <div className="ml-4 border-l-2 border-[#591e60]/20 pl-3 space-y-0.5">
                <Link
                  href="/group-practices"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded py-2 px-2 text-sm text-[#591e60] hover:text-[#d95959] hover:bg-gray-50 transition-colors"
                >
                  Group Practices
                </Link>
              </div>
            </MobileAccordion>

            <Link
              href={PRACTICE_STARTUP_HREF}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 border-b border-gray-100 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              Practice Startup
            </Link>

            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 border-b border-gray-100 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              Pricing
            </Link>

            <Link
              href="/marketing-for-therapists"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 border-b border-gray-100 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              Marketing
            </Link>

            <Link
              href="/about-us"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 border-b border-gray-100 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              About Us
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 border-b border-gray-100 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              Blog
            </Link>

            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 text-[#591e60] font-semibold hover:text-[#d95959] hover:bg-gray-50 transition-colors rounded"
            >
              Contact Us
            </Link>
          </nav>
        </div>

        {/* Drawer footer CTA */}
        <div className="p-5 border-t border-gray-100 flex-shrink-0">
          <Link
            href="/contact-us"
            onClick={() => setMobileOpen(false)}
            className="btn-hover block w-full text-center bg-[#591e60] text-white px-4 py-3 rounded font-bold shadow-lg active:scale-95 transition-all hover:bg-[#45134b]"
          >
            Get a Free Consultation
          </Link>
        </div>
      </div>

    </div>
  );
}
