"use client";

import { useState } from "react";
import CardIcon from "@/components/about-us/CardIcon";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Card icons: public/cards imgs/Speech Therapy Billing/Who We Serve/<card title>.webp (see PracticeCard)
const CARDS = [
  {
    title: "SLP Private Practices",
    text: "If you treat all day and bill at night, hand the billing to us. Practices collecting under $10,000 a month pay a flat $399, so your smallest months don't carry percentage fees.",
  },
  {
    title: "Group SLP Practices",
    text: "Every new SLP adds an NPI to enroll and a caseload to bill, and one missed enrollment can hold a clinician's claims for months. Prime enrolls each SLP under your group and bills every clinician through one team.",
  },
  {
    title: "Pediatric Speech and Feeding Clinics",
    text: "Pediatric speech therapy draws a denial adult claims seldom get: the payer calls it educational. We appeal those denials with medical necessity evidence and bill Medicaid under EPSDT, which covers medically necessary therapy for children under 21.",
  },
  {
    title: "Adult Neuro Rehab Practices",
    text: "Stroke, brain injury, Parkinson's, and head and neck cancer caseloads run on Medicare and Medicare Advantage rules. We code post-stroke aphasia and dysphagia with the sequela codes payers expect and request authorizations before the first session.",
  },
  {
    title: "Teletherapy Practices",
    text: "One payer wants modifier 95 on a telehealth claim, and another wants place of service 10 instead. Our team sets each payer's rules once and applies them to every virtual session. Medicare covers SLP telehealth through December 31, 2027.",
  },
  {
    title: "School-Based SLP Services",
    text: "A school Medicaid claim needs a match to the student's IEP and signed parental consent before it pays. We check both before submission and track your state's filing window.",
  },
  {
    title: "Multi-Discipline Rehab Clinics",
    text: "PT and SLP share one Medicare KX threshold for the same patient, while OT has its own. We track the combined total across disciplines, so KX lands on the right lines and your SLP claims keep the GN modifier.",
  },
];

type Card = (typeof CARDS)[number];

// One practice card: a light lilac card with a coloured frame (purple or coral) inside its outline, running along
// the bottom and up the lower sides; the frame's top edge slants, so the left side starts a little higher. Front: icon beside the title, soft circles, "Read More..." and an arrow button.
// On hover (desktop) a circle grows from the top right corner and fills the card in the tray colour, the front
// fades away and the title and description show in white. Phones and tablets show the description all the time.
function PracticeCard({ card, coral, className, iconSize = "lg:h-28 lg:w-28", wide = false }: { card: Card; coral: boolean; className: string; iconSize?: string; wide?: boolean }) {
  const tone = coral ? "#d95959" : "#591e60";
  // Screens with a mouse: hovering the arrow circle flips the card to its description side; leaving the card flips it back
  const [open, setOpen] = useState(false);
  return (
    <li className={`relative flex flex-col w-full ${wide ? "" : "sm:w-[calc((100%-24px)/2)]"} ${className}`}>
      {/* Leaving the card flips it back to the front */}
      <div onMouseLeave={() => setOpen(false)} className="relative flex flex-1 min-h-[280px] flex-col overflow-hidden rounded-[12px] bg-[#f3ebf3] p-6 shadow-[0_10px_24px_-14px_rgba(89,30,96,0.45)] lg:min-h-0">
        {/* Fill that grows over the card when it flips to its description side */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-4 -top-4 z-0 h-8 w-8 scale-0 rounded-full transition-transform duration-500 ease-out ${open ? "mouse:scale-[40]" : ""}`}
          style={{ backgroundColor: tone }}
        />

        {/* Front */}
        <div className={`@container relative z-10 flex flex-1 flex-col transition-opacity duration-300 ${open ? "mouse:opacity-0" : ""}`}>
          <div className="flex flex-col items-start gap-3 @[210px]:flex-row @[210px]:items-center @[210px]:gap-4">
            <CardIcon src={`/cards%20imgs/Speech%20Therapy%20Billing/Who%20We%20Serve/${encodeURIComponent(card.title)}.webp`} alt={card.title} className={`h-24 w-24 shrink-0 drop-shadow-[0_6px_8px_rgba(89,30,96,0.3)] ${iconSize}`} />
            <h3 className="min-w-0 hyphens-auto font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{card.title}</h3>
          </div>

          {/* Phones, tablets and other touch screens: the description is always shown */}
          <p className="mt-4 text-[16px] leading-[1.6] text-[#333333] mouse:hidden">{card.text}</p>

          {/* Soft circles */}
          <span aria-hidden="true" className={`pointer-events-none absolute -bottom-24 -left-16 hidden h-52 w-52 rounded-full mouse:block ${coral ? "bg-[#591e60]/15" : "bg-[#d95959]/25"}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-6 left-[34%] hidden h-14 w-14 rounded-full mouse:block ${coral ? "bg-[#591e60]/15" : "bg-[#d95959]/25"}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-[76px] right-2 hidden h-9 w-9 rounded-full mouse:block ${coral ? "bg-[#591e60]/20" : "bg-[#d95959]/30"}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-[60px] right-6 hidden h-4 w-4 rounded-full mouse:block ${coral ? "bg-[#591e60]/20" : "bg-[#d95959]/30"}`} />

          <div className="relative mt-auto hidden items-end justify-between pt-6 mouse:flex">
            {/* Clicking "Read More..." also flips the card to its description */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className="no-btn-effect cursor-pointer text-[14px] font-medium text-[#591e60]"
            >
              Read More...
            </button>
            {/* Keeps the arrow's space; the arrow itself sits above both sides (below) */}
            <span aria-hidden="true" className="h-11 w-11" />
          </div>
        </div>

        {/* Back (screens with a mouse, after clicking the arrow): title and description in white */}
        <div className={`pointer-events-none absolute inset-0 z-10 hidden flex-col justify-center p-6 pb-[72px] opacity-0 transition-opacity duration-300 mouse:flex ${open ? "mouse:opacity-100 mouse:delay-150" : ""}`}>
          <h3 aria-hidden="true" className="font-heading text-[20px] font-extrabold leading-[1.25] tracking-tight text-white">{card.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-white/95">{card.text}</p>
        </div>

        {/* Arrow circle: same place on both sides; hovering it flips the card to the description (a click still toggles it) */}
        <button
          type="button"
          onMouseEnter={() => setOpen(true)}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? `Hide details for ${card.title}` : `Show details for ${card.title}`}
          className="no-btn-effect !absolute bottom-6 right-6 z-30 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#591e60] bg-white/60 text-[#591e60] mouse:flex"
        >
          <svg className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </button>
      </div>
      {/* Coloured frame inside the card's outline: 15px along the bottom and up the lower sides; each end is cut on a diagonal (outer edge higher) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[45%] z-20 rounded-b-[24px] border-[15px] border-t-0 [clip-path:polygon(0_0,15px_20px,calc(100%_-_15px)_calc(22%_+_20px),100%_22%,100%_100%,0_100%)]"
        style={{ borderColor: tone }}
      />
    </li>
  );
}

// SECTION 4: WHO WE SERVE
// Seven practice cards in coloured trays, three on the first row and four on the second; hovering a card
// fills it and shows its description (see PracticeCard).
export default function WhoWeServe() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Who We Serve"
          heading={
            <>
              Specialized <Accent>SLP Billing</Accent> for Private Practices, Pediatric Clinics, Schools, and Rehab Teams
            </>
          }
          intro="Prime Therapy Billing builds its speech therapy billing services around your caseload. A pediatric feeding clinic and an adult neuro rehab practice face different payers and different denials, so each one gets a setup that fits."
        />

        {/* Three cards on the first row, four on the second (desktop); two per row on tablets, with the third card
            spanning the full row so no card sits alone; one per row on phones.
            Tray colours alternate purple and coral. */}
        <ul className="flex flex-wrap justify-center gap-6">
          {CARDS.slice(0, 3).map((card, index) => (
            <PracticeCard key={card.title} card={card} coral={index % 2 === 1} wide={index === 2} className="lg:min-h-[340px] lg:w-[calc((100%-48px)/3)] xl:w-[360px]" />
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap justify-center gap-6">
          {CARDS.slice(3).map((card, index) => (
            <PracticeCard key={card.title} card={card} coral={index % 2 === 0} className="lg:min-h-[320px] lg:w-[calc((100%-24px)/2)] mouse:lg:w-[calc((100%-72px)/4)] xl:w-[calc((100%-72px)/4)]" iconSize="lg:h-20 lg:w-20" />
          ))}
        </ul>
      </div>
    </section>
  );
}
