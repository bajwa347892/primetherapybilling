"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import Link from "next/link";
import { CAQH_INDEX_URL } from "./constants";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#d95959]";

// Each card's image link goes in `image`; until then the card shows a dashed placeholder
const COLUMNS: { image: string; title: string; text: ReactNode }[] = [
  {
    image: "",
    title: "Therapy Claims Only",
    text: "Every claim we work is a therapy claim. The rules that stall PT, OT, speech, ABA, and mental health AR are what our team handles all day. Your backlog doesn't come with a learning curve.",
  },
  {
    image: "",
    title: "The Fastest Channel",
    text: (
      <>
        We check status the fastest way each payer allows: the MAC portal for your Medicare jurisdiction, Availity, the
        UnitedHealthcare Provider Portal, or a 276/277 inquiry. Manual follow-up is the expensive path. In the{" "}
        <a href={CAQH_INDEX_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          2024 CAQH Index
        </a>
        , a manual claim status inquiry cost medical providers $13.80, against $3.64 electronic, and a phone inquiry took about
        25 minutes.
      </>
    ),
  },
  {
    image: "",
    title: "Fixes at the Source",
    text: (
      <>
        When a claim stalls upstream, our AR team hands the cause to the Prime team that owns it. That&apos;s{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
          credentialing
        </Link>{" "}
        for a clinician not yet enrolled,{" "}
        <Link href="/insurance-verification-for-therapists" className={LINK_CLASS}>
          insurance verification
        </Link>{" "}
        for a coverage mismatch,{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization
        </Link>{" "}
        for units past the auth, and{" "}
        <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
          denial management
        </Link>{" "}
        for anything denied.
      </>
    ),
  },
  {
    image: "",
    title: "Your EHR Stays Put",
    text: "Our team logs into your current EHR and clearinghouse, whether that's WebPT, CentralReach, SimplePractice, TherapyNotes, or another system. A business associate agreement is signed before we open a single claim, and none of your data has to move.",
  },
  {
    image: "",
    title: "Every Touch on Record",
    text: "Each payer answer and refile goes into the claim notes in your own system, with the date and any call reference. If you ever move on from us, the full history stays with you.",
  },
];

// Column card (same card as the Denial Management "Why Outsource" section), with two looks stacked in the same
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
      className="group relative grid h-full w-full overflow-hidden rounded-[12px] shadow-[0_16px_30px_-8px_rgba(89,30,96,0.32)]"
    >
      {/* Resting look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-white transition-opacity duration-300 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative">
          <SectionImage src={image} shape="aspect-[5/2]" className="rounded-none!" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-white"
          />
        </div>
        {/* Bottom padding leaves room for the button (24px below it + 34px button + 20px above it) */}
        <div aria-hidden="true" inert className="flex flex-1 flex-col px-7 pt-5 pb-[78px] text-left">
          {/* Same title and text as the open look, so screen readers and keyboards only meet it once */}
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{title}</h3>
          <p className="mt-4 line-clamp-3 text-[16px] leading-[1.6]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>{text}</p>
        </div>
      </div>

      {/* Open look */}
      <div
        className={`col-start-1 row-start-1 flex flex-col bg-[#591e60] transition-opacity duration-300 ${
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

// SECTION 9: WHY OUTSOURCE
// Light section with the header centred over five image cards (same height): 3 + 2 centred from 1280px, 2 + 2 + 1 on
// tablets, stacked (capped width) on phones.
export default function WhyOutsource() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          wideIntro
          eyebrow="Why Prime"
          heading={
            <>
              <Accent>Outsourcing Accounts Receivable Management</Accent> to a Team That Only Bills Therapy
            </>
          }
          intro="Practices bring us their AR once follow-up stops fitting around everything else on the billing desk, and our accounts receivable management services pick it up from there. Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide."
        />

        <div className="mx-auto flex max-w-[400px] flex-wrap justify-center gap-10 md:max-w-[1120px]">
          {COLUMNS.map((column) => (
            <div key={column.title} className="flex w-full md:w-[calc(50%-20px)] xl:w-[calc(33.333%-27px)]">
              <ColumnCard image={column.image} title={column.title} text={column.text} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
