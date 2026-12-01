"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { SLP_CPT_GUIDE_URL } from "./CptCodes";

const EXTERNAL_LINK = "font-semibold text-[#591e60] underline underline-offset-2 decoration-[#d95959]/60 hover:text-[#d95959]";

// Each card leads with the figure it turns on (taken from its own text), shown large in the purple head
// Paste each card's icon image link into `icon`; until then a dashed slot holds its place
const CARDS: { icon: string; figure: ReactNode; figureNote: string; title: string; text: ReactNode }[] = [
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/Medicare%20and%20ICD-10/Plan%20of%20Care%20Certification.webp",
    figure: "30 / 90",
    figureNote: "days",
    title: "Plan of Care Certification",
    text: "A physician or nonphysician practitioner signs the SLP plan within 30 days of the first treatment day, then at least every 90 days. We track every signature and recertification date.",
  },
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/Medicare%20and%20ICD-10/KX%20Threshold.webp",
    figure: "$2,480",
    figureNote: "in 2026",
    title: "KX Threshold",
    text: (
      <>
        PT and SLP share one yearly{" "}
        <a href="https://www.cms.gov/medicare/coding-billing/therapy-services" target="_blank" rel="noopener noreferrer" className={EXTERNAL_LINK}>
          Medicare KX threshold
        </a>
        : $2,480 in 2026 and $2,540 in 2027. We add KX the day a patient crosses it.
      </>
    ),
  },
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/Medicare%20and%20ICD-10/Targeted%20Medical%20Review.webp",
    figure: "$3,000",
    figureNote: "a year",
    title: "Targeted Medical Review",
    text: "Claims above $3,000 a year can be pulled for review. We flag patients nearing $3,000 before they cross it.",
  },
  {
    icon: "/cards%20imgs/Speech%20Therapy%20Billing/Medicare%20and%20ICD-10/Maintenance%20Therapy.webp",
    figure: "Jimmo",
    figureNote: "v. Sebelius",
    title: "Maintenance Therapy",
    text: (
      <>
        The{" "}
        <a
          href="https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/jimmo-factsheet.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={EXTERNAL_LINK}
        >
          Jimmo v. Sebelius settlement
        </a>{" "}
        allows skilled maintenance therapy without expected improvement. We bill it when notes show skilled need.
      </>
    ),
  },
];

// Medicare rule card: white card with soft lilac circles top left, a four-step progress line (the filled dot marks
// this card's place in the row), the icon, coral title, the key figure as an outlined pill, the rule text, and a
// purple swoosh rising up the bottom-right corner with a white arrow circle on it.
// Hovering or clicking the arrow (desktop) makes a purple circle grow from the top right corner and fill the card, the
// front fades away and the title and description show in white; the arrow stays on top and turns to point back.
// Leaving the card flips it back (same effect as the Who We Serve cards). Phones and tablets show the
// description on the front all the time.
function MedicareCard({ card, step }: { card: (typeof CARDS)[number]; step: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      onMouseLeave={() => setOpen(false)}
      className={`relative flex flex-col overflow-hidden rounded-[6px] bg-white md:min-h-[330px] shadow-[0_10px_28px_-14px_rgba(89,30,96,0.35)] ${
        step % 2 === 1 ? "xl:translate-y-24" : ""
      }`}
    >
      {/* Soft circles */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-[18%] -top-[12%] aspect-square w-[58%] rounded-full bg-[#591e60]/[0.12]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-[9%] top-[30%] aspect-square w-[14%] rounded-full bg-[#591e60]/[0.12]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-[3%] top-[40%] aspect-square w-[6%] rounded-full bg-[#591e60]/[0.12]" />
      <span aria-hidden="true" className="pointer-events-none absolute right-[3%] top-[22%] aspect-square w-[20%] rounded-full bg-[#591e60]/[0.12]" />
      <span aria-hidden="true" className="pointer-events-none absolute right-[4%] top-[15%] aspect-square w-[6%] rounded-full bg-[#591e60]/[0.12]" />

      {/* Purple swoosh: a band along the bottom that curves up the right edge */}
      <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[84px] mouse:h-[42%] w-full" viewBox="0 0 240 200" preserveAspectRatio="none">
        <path d="M14 200 C14 158 40 140 84 136 C150 130 192 116 210 82 C226 52 234 26 240 0 L240 200 Z" fill="#591e60" />
      </svg>

      {/* Hover fill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 -top-4 z-20 h-8 w-8 scale-0 rounded-full bg-[#591e60] transition-transform duration-500 ease-out ${open ? "mouse:scale-[40]" : ""}`}
      />

      {/* Front */}
      <div className={`relative flex flex-1 flex-col items-center px-6 pt-6 pb-24 mouse:pb-16 text-center transition-opacity duration-300 ${open ? "mouse:opacity-0" : ""}`}>
        {/* Progress line: four dots, this card's dot filled */}
        <div aria-hidden="true" className="flex w-[78%] items-center">
          {[0, 1, 2, 3].map((dot) => (
            <span key={dot} className={`flex items-center ${dot < 3 ? "flex-1" : ""}`}>
              <span className={`h-3 w-3 shrink-0 rounded-full border-[1.5px] border-[#591e60] ${dot === step ? "bg-[#591e60]" : "bg-white"}`} />
              {dot < 3 && <span className="h-px flex-1 bg-[#591e60]" />}
            </span>
          ))}
        </div>

        <CardIcon src={card.icon} alt={card.title} className="mt-2 -mb-4 h-24 w-24" />

        <h3 className="font-heading mt-4 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959] text-balance">{card.title}</h3>

        <span className="font-heading mt-4 inline-flex items-baseline gap-1.5 rounded-full border border-[#591e60] bg-white px-4 py-1 text-[16px] font-extrabold text-[#591e60]">
          {card.figure}
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#d95959]">{card.figureNote}</span>
        </span>

        {/* Phones, tablets and other touch screens: the description is always shown (the swoosh keeps a fixed
            height there, so it never runs up into the text) */}
        <p className="mt-4 pr-[12%] text-[16px] leading-[1.6] text-[#333333] mouse:hidden">{card.text}</p>
      </div>

      {/* Arrow circle on the swoosh: hovering it (or clicking it) flips the card; it stays above the purple fill and
          turns to point back while the description shows */}
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? `Hide details for ${card.title}` : `Show details for ${card.title}`}
        className="no-btn-effect !absolute bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#591e60] bg-white text-[#591e60]"
      >
        <svg className={`h-5 w-5 transition-transform duration-300 ${open ? "mouse:rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </button>

      {/* Back (screens with a mouse, once the arrow is hovered or clicked): title and description in white; links turn white so they read on purple */}
      <div className={`pointer-events-none absolute inset-0 z-30 hidden flex-col justify-center p-7 opacity-0 transition-opacity duration-300 mouse:flex [&_a]:text-white [&_a]:decoration-white/60 [&_a:hover]:text-[#f2b1b1] ${open ? "mouse:pointer-events-auto mouse:opacity-100 mouse:delay-150" : ""}`}>
        <h3 aria-hidden="true" className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-white">{card.title}</h3>
        <p className="mt-3 text-[16px] leading-[1.6] text-white/95">{card.text}</p>
      </div>
    </article>
  );
}

// SECTION 9: MEDICARE AND ICD-10
// Four cards, each with a purple head holding its key figure and a white body with the rule, then the ICD-10 line
// in a lilac strip with the two example codes picked out.
export default function MedicareRules() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Medicare and ICD-10"
          heading={
            <>
              Accurate <Accent>Medicare Billing Services</Accent> for Speech Therapy Practices
            </>
          }
          intro="Prime Therapy Billing tracks the Medicare dates and dollar limits that decide whether an SLP claim pays, then codes each diagnosis to the treatment it supports."
        />

        {/* Four across and staggered from 1280px: cards 2 and 4 sit lower than 1 and 3 (the extra bottom padding keeps the ICD-10 strip clear) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:pb-24">
          {CARDS.map((card, index) => (
            <MedicareCard key={card.title} card={card} step={index} />
          ))}
        </div>

        {/* ICD-10 line */}
        <div className="mt-6 flex flex-col items-start gap-5 rounded-[12px] bg-[#fbf6fa] p-7 sm:flex-row sm:items-center sm:p-8">
          <span className="font-heading shrink-0 rounded-xl bg-[#d95959] px-4 py-2 text-[16px] font-extrabold tracking-wide text-white" aria-hidden="true">
            ICD-10
          </span>
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#333333]">
            We pair each treatment with the diagnosis payers expect, from{" "}
            <strong className="font-heading font-extrabold text-[#591e60]">F80.1</strong> for expressive language disorder to{" "}
            <strong className="font-heading font-extrabold text-[#591e60]">I69.320</strong> for aphasia after a stroke. See the full{" "}
            <Link href={SLP_CPT_GUIDE_URL} className={EXTERNAL_LINK}>
              SLP ICD-10 list
            </Link>{" "}
            in our CPT code guide.
          </p>
        </div>
      </div>
    </section>
  );
}
