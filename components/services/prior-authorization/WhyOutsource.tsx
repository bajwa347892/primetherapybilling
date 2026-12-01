"use client";

import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import SourceLink from "./SourceLink";
import { AMA_SURVEY_URL, CAQH_INDEX_URL } from "./constants";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#d95959]";

// Each card's image link goes in `image`; until then the card shows a dashed placeholder
const COLUMNS: { image: string; title: string; text: ReactNode }[] = [
  {
    image: "/cards%20imgs/prior-authorization/Handing%20It%20Off/Many%20Portals%2C%20One%20Team%20(16x9).webp",
    title: "Many Portals, One Team",
    text: "The same PT plan of care can go through a different reviewer and portal for each Medicare Advantage plan on your schedule. Our team works in those portals every day and keeps each plan's current code list on file.",
  },
  {
    image: "/cards%20imgs/prior-authorization/Handing%20It%20Off/Renewals%20on%20a%20Calendar%20(16x9).webp",
    title: "Renewals on a Calendar",
    text: "Each approval's end date and remaining visits go on a calendar our team works every weekday. A renewal doesn't depend on someone remembering it between sessions. ABA renewals run on each payer's own lead time, and mental health renewals follow the session counts each plan sets.",
  },
  {
    image: "/cards%20imgs/prior-authorization/Handing%20It%20Off/The%20Time%20It%20Takes%20(16x9).webp",
    title: "The Time It Takes",
    text: (
      <>
        Prior authorization eats hours across health care. In the{" "}
        <SourceLink href={AMA_SURVEY_URL} className={LINK_CLASS}>
          AMA&apos;s 2025 survey
        </SourceLink>
        , physicians reported an average of 40 prior authorizations a week, taking 13 hours of physician and staff time.{" "}
        <SourceLink href={CAQH_INDEX_URL} className={LINK_CLASS}>
          CAQH&apos;s 2024 Index
        </SourceLink>{" "}
        puts a manual request at about 24 minutes and a portal request at 16. Neither figure comes from therapy practices.
      </>
    ),
  },
];

// Column card (same card as the Insurance Verification "Why Outsource" section), with two looks stacked in the same
// space so the card is always the height of the taller one and never changes size between them:
// - Resting look: image on top fading into a lilac gradient body, purple title and the text clipped to three lines.
// - Open look (hovering or focusing the "Explore more" button on devices with a pointer, or tapping the card on touch
//   screens): a deep purple gradient card with a coral title and the full text in white.
// The "Explore more" button sits in one fixed spot at the foot of the card in both looks and links to the
// Contact Us page.
// Images show a dashed placeholder until their link is filled in.
function ColumnCard({ image, title, text }: { image: string; title: string; text: ReactNode }) {
  const [open, setOpen] = useState(false);

  // Touch screens can't hover, so a tap on the card (not on the button) switches between the two looks
  const toggleOnTouch = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) return;
    if (window.matchMedia("(hover: none)").matches) setOpen((value) => !value);
  };

  // On devices with a pointer, hovering the "Explore more" button shows the full content
  const showOnPointer = (value: boolean) => () => {
    if (window.matchMedia("(hover: hover)").matches) setOpen(value);
  };

  return (
    <article
      onClick={toggleOnTouch}
      className="group relative grid h-full w-full overflow-hidden rounded-[12px] shadow-[0_12px_28px_-10px_rgba(89,30,96,0.45)]"
    >
      {/* Resting look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-gradient-to-b from-[#f4eef6] to-[#c4a6d0] transition-opacity duration-300 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative">
          {/* 16:9 copies of the images (originals kept), so each fills the card width edge to edge */}
          <SectionImage src={image} shape="aspect-[16/9]" className="rounded-none!" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-[#ddcce3]"
          />
        </div>
        {/* Bottom padding leaves room for the button (24px below it + 34px button + 20px above it) */}
        <div aria-hidden="true" inert className="flex flex-1 flex-col px-7 pt-5 pb-[78px] text-left">
          {/* Same title and text as the open look, so screen readers and keyboards only meet it once */}
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{title}</h3>
          <p className="mt-4 line-clamp-3 text-[16px] leading-[1.6] text-[#591e60]">{text}</p>
        </div>
      </div>

      {/* Open look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-gradient-to-b from-[#3d1a4a] to-[#6a2382] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* No image in the open look, so the full text fits in a shorter card */}
        <div className="flex flex-1 flex-col px-7 pt-7 pb-[78px] text-left">
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{title}</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white">{text}</p>
        </div>
      </div>

      {/* One button for both looks, fixed at the foot of the card */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center px-7">
        <Link href="/contact-us"
          onMouseEnter={showOnPointer(true)}
          onMouseLeave={showOnPointer(false)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          className="btn-hover inline-flex min-h-[34px] w-full max-w-[200px] items-center justify-between gap-3 rounded-lg bg-[#591e60] px-4 text-[14px] font-medium text-white shadow-sm transition-colors"
        >
          Explore more
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 3l19 9-19 9 5-9z" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

// SECTION 8: WHY OUTSOURCE
// Same card design as the Denial Management "Why Outsource" section: light section with the header centred over the
// image cards (same height, top and bottom level). One row of three from 1024px, stacked (capped width) below that.
export default function WhyOutsource() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Handing It Off"
          heading={
            <>
              What Changes for Therapists Who <Accent>Outsource Prior Authorization</Accent>
            </>
          }
          intro="In many therapy practices, authorizations get done by whoever has a free minute between sessions. Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide. Our prior authorization services make that work one team's full-time job."
        />

        <div className="mx-auto grid max-w-[420px] grid-cols-1 gap-6 lg:max-w-[1128px] lg:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.title} className="flex">
              <ColumnCard image={column.image} title={column.title} text={column.text} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
