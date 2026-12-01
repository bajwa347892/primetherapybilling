"use client";

import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { EXPERIAN_REPORT_URL, KFF_ANALYSIS_URL } from "./constants";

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
    image: "/imgs/denial-management/Why%20Outsource/Therapy-Only%20Expertise%20(16x9).webp",
    title: "Therapy-Only Expertise",
    text: "Many billing companies spread their teams across dozens of specialties. Ours bills therapy only, so a KX denial or an ABA unit denial is routine work for us. We know which payers accept retro-authorization and which rarely do.",
  },
  {
    image: "/imgs/denial-management/Why%20Outsource/Every%20Discipline%20Covered%20(16x9).webp",
    title: "Every Discipline Covered",
    text: "Adding ABA or mental health to a PT clinic brings new payer rules and its own authorization requirements. Our team already works all five disciplines, so a new service line doesn't mean training your biller from scratch.",
  },
  {
    image: "/imgs/denial-management/Why%20Outsource/Coverage%20Beyond%20One%20Biller%20(16x9).webp",
    title: "Coverage Beyond One Biller",
    text: "In many practices, denials sit with one biller who also posts payments and answers patient calls. When that person is out for a week, appeal windows keep running. Our team works your denials together, so the work keeps moving when someone's out.",
  },
  {
    image: "/imgs/denial-management/Why%20Outsource/More%20Denials%20Get%20Appealed%20(16x9).webp",
    title: "More Denials Get Appealed",
    text: (
      <>
        Denials aren&apos;t rare: in <SourceLink href={EXPERIAN_REPORT_URL}>Experian Health&apos;s 2026 survey</SourceLink>, 40%
        of providers said 10% or more of their claims get denied. Appeals are worth filing. In 2024, Medicare Advantage plans
        fully or partially overturned 80.7% of appealed prior authorization denials, but only 11.5% were appealed (
        <SourceLink href={KFF_ANALYSIS_URL}>KFF</SourceLink>).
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

// SECTION 7: WHY OUTSOURCE
// Same design as the Insurance Verification "Why Outsource" section: light section with the header centred over the
// image cards (same height, top and bottom level). One row of four from 1280px, 2 x 2 on tablets, stacked (capped
// width) on phones.
export default function WhyOutsource() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Why Outsource"
          heading={
            <>
              Why Therapists <Accent>Outsource Denial Management</Accent> to Prime
            </>
          }
          intro="Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide. Therapy practices outsource denial management services to us when denials come in faster than their team can work them."
        />

        <div className="mx-auto grid max-w-[420px] grid-cols-1 gap-6 md:max-w-none md:grid-cols-2 xl:grid-cols-4">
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
