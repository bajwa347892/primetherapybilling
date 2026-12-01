"use client";

import Link from "next/link";

import { useState, type MouseEvent, type ReactNode } from "react";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { CAQH_BRIEF_URL, DENIALS_INDEX_URL } from "./constants";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#d95959]";

// Cited words link to their external source once the link is pasted into constants.ts
function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  ) : (
    <>{children}</>
  );
}

// Each card's image link goes in `image`; until then the card shows a dashed placeholder
const COLUMNS: { image: string; title: string; text: ReactNode }[] = [
  {
    image: "",
    title: "Your Front Desk Gets Its Hours Back",
    text: (
      <>
        Forty patients seen weekly means about 173 visits a month. A monthly manual check per patient takes about 24 minutes
        for specialty and behavioral providers, per <SourceLink href={CAQH_BRIEF_URL}>CAQH</SourceLink>, and an electronic
        check per visit takes 4 to 5. That adds up to roughly 28 to 30 staff hours, by our illustrative estimate. Outsourcing
        insurance verification moves those hours to our team.
      </>
    ),
  },
  {
    image: "",
    title: "Every Plan Change Gets Re-Checked",
    text: "Payers can change visit limits, deductibles, auth rules, and covered services at each renewal, and employers can switch carriers mid-year. Last year's verification puts last year's rules on the claim, so we re-verify whenever a plan resets or changes.",
  },
  {
    image: "",
    title: "Avoidable Denials Get Caught at Intake",
    text: (
      <>
        Registration and eligibility errors caused about 1 in 4 denials in a 2020{" "}
        <SourceLink href={DENIALS_INDEX_URL}>national index</SourceLink> of 102 million hospital claims, which rated 86% of
        denials potentially avoidable. Some can&apos;t be recovered, like a claim dated after coverage ended. Manual checks also
        cost more: $14.32 against $2.37 electronic for behavioral providers (CAQH).
      </>
    ),
  },
];

// Column card, with two looks stacked in the same space so the card is always the height of the taller one and never
// changes size between them:
// - Resting look: image on top fading into a lilac gradient body, purple title and the text clipped to three lines.
// - Open look (hovering the card on devices with a pointer, or tapping the card on touch screens): a deep purple
//   gradient card, a shorter purple-tinted image fading into it, a coral title and the full text in white.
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

  return (
    <article
      onClick={toggleOnTouch}
      className="group relative grid h-full w-full overflow-hidden rounded-[12px] shadow-[0_12px_28px_-10px_rgba(89,30,96,0.45)]"
    >
      {/* Resting look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-gradient-to-b from-[#f4eef6] to-[#c4a6d0] transition-opacity duration-300 ${
          open ? "opacity-0" : "opacity-100 group-hover:opacity-0"
        }`}
      >
        <div className="relative">
          <SectionImage src={image} shape="aspect-[16/9]" className="rounded-none!" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-[#ddcce3]"
          />
        </div>
        {/* Bottom padding leaves room for the button (28px below it + 40px button + 24px above it) */}
        <div aria-hidden="true" inert className="flex flex-1 flex-col px-7 pt-5 pb-[92px] text-left">
          {/* Same title and text as the open look, so screen readers and keyboards only meet it once */}
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{title}</h3>
          <p className="mt-4 line-clamp-3 text-[16px] leading-[1.6] text-[#591e60]">{text}</p>
        </div>
      </div>

      {/* Open look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-gradient-to-b from-[#3d1a4a] to-[#6a2382] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <div className="relative">
          <SectionImage src={image} shape="aspect-[3/1]" className="rounded-none!" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#4d1e5e]/25 via-[#4d1e5e]/45 to-[#3d1a4a]"
          />
        </div>
        <div className="flex flex-1 flex-col px-7 pt-5 pb-[92px] text-left">
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{title}</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white">{text}</p>
        </div>
      </div>

      {/* One button for both looks, fixed at the foot of the card */}
      <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center px-7">
        <Link href="/contact-us"
          className="btn-hover inline-flex min-h-[40px] w-full max-w-[200px] items-center justify-between gap-3 rounded-lg border-2 border-[#591e60] bg-white text-[#591e60] [--btn-hover-fill:#d95959]! [--btn-hover-ink:#ffffff]! px-4 text-[14px] font-medium shadow-sm transition-colors"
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

// SECTION 7: WHY OUTSOURCE
// Light section with the header centred over three image cards in one aligned row on desktop (same height, top and
// bottom level). Stacked (capped width) on phones and tablets.
export default function WhyOutsource() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="The Outsource Case"
          heading={
            <>
              Why <Accent>Therapists Outsource</Accent> Insurance Verification to Prime
            </>
          }
          intro="Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide. Therapists and group practices outsource insurance verification services to us when benefit checks outgrow the front desk."
        />

        <div className="mx-auto grid max-w-[420px] grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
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
