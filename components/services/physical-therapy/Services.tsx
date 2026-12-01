"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";
import HoverRevealCards from "@/components/services/HoverRevealCards";

// ── Scroll-in animation (same as the homepage services grid) ────
// Heading: eyebrow, title and intro rise out of a soft blur one after another.
// Cards: each starts tilted back and lower, then swings upright; cards in a row follow left to right.
const EASE = [0.22, 1, 0.36, 1] as const;

const headingGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const headingItem: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 64, rotateX: 22, scale: 0.94 },
  show: (delay: number) => ({
    opacity: 1, y: 0, rotateX: 0, scale: 1,
    transition: { duration: 1, ease: EASE, delay },
  }),
};
// Cards per row at the grid's breakpoints, so the left-to-right delay restarts on each row.
const ROW_BREAKPOINTS: [string, number][] = [
  ["(min-width: 1280px)", 4],
  ["(min-width: 640px)", 2],
];
function useCardsPerRow() {
  const [perRow, setPerRow] = useState(1);
  useEffect(() => {
    const lists = ROW_BREAKPOINTS.map(([query]) => window.matchMedia(query));
    const update = () => setPerRow(ROW_BREAKPOINTS[lists.findIndex((list) => list.matches)]?.[1] ?? 1);
    update();
    lists.forEach((list) => list.addEventListener("change", update));
    return () => lists.forEach((list) => list.removeEventListener("change", update));
  }, []);
  return perRow;
}

type ServiceCard = {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  // The service's own page; without one the button goes to Contact Us
  href?: string;
};

// Written for PT practices only (8-minute units, KX/CQ, GP modifier, PTA supervision, workers' comp and auto deadlines), so
// the cards don't repeat the other service pages. Button labels are unique to this page.
// Facts: taxonomy 225100000X physical therapist; KX threshold is combined PT and SLP; CQ applies when a PTA furnishes a
// service in whole or in part, and Medicare pays those services at 85%.
const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 1,
    title: "Insurance Verification and Authorization",
    description:
      "Many plans cap PT visits per year, and some carry a separate therapy deductible. Visit limits, authorization rules, and network tier get confirmed before the first appointment, so a patient's tenth visit doesn't surprise anyone.",
    buttonText: "Check My Patients' PT Benefits",
    href: "/insurance-verification-for-therapists",
  },
  {
    id: 2,
    title: "CPT Coding and Unit Calculation",
    description:
      "Total timed minutes across the session set how many units bill under the 8-minute rule, and untimed codes like evaluations bill once per visit. Each note's minutes get matched to the units claimed, so treatment time your PTs spent ends up billed.",
    buttonText: "Audit My PT Unit Counts",
  },
  {
    id: 3,
    title: "Claim Submission and Scrubbing",
    description:
      "Before transmission, each claim gets its PT taxonomy code 225100000X, rendering provider, and GP modifier checked. ICD-10 codes get matched to the plan of care, and the claim goes out once everything lines up.",
    buttonText: "Scrub My PT Claims",
    href: "/services/claim-submission",
  },
  {
    id: 4,
    title: "Medicare Modifier Compliance",
    description:
      "Once a patient's combined PT and speech therapy charges pass Medicare's annual threshold, claims need the KX modifier and supporting documentation. CQ marks services a PTA furnished in whole or in part, which Medicare pays at 85%. Both get applied claim by claim.",
    buttonText: "Protect My Medicare Claims",
  },
  {
    id: 5,
    title: "Denial Management and Appeals",
    description:
      "Common PT denials trace back to a unit count, a missing KX or CQ, or thin medical necessity documentation. Each cause gets a matching fix, and payers that deny repeatedly show up in your monthly report.",
    buttonText: "Appeal My PT Denials",
    href: "/denial-management-for-therapists",
  },
  {
    id: 6,
    title: "PTA Billing and Supervision",
    description:
      "When a PT and a PTA share a session, the PTA's minutes decide whether CQ applies. Supervision rules for PTAs also differ by state and by payer, so each split visit gets checked against the note before it bills.",
    buttonText: "Bill My PTA Visits Correctly",
  },
  {
    id: 7,
    title: "AR Follow-Up on PT Claims",
    description:
      "PT clinics juggle three filing clocks: commercial timely filing, workers' comp deadlines that vary by state, and auto no-fault windows. Unpaid claims get worked by whichever clock runs out first.",
    buttonText: "Collect My Unpaid PT Claims",
    href: "/therapy-accounts-receivable-management",
  },
  {
    id: 8,
    title: "Monthly PT Billing Report",
    description:
      "The report breaks out collections by payer, which codes and modifiers draw denials, and units billed against documented minutes. Medicare patients also get a running KX threshold balance, so you know who's close to the cap.",
    buttonText: "Show Me My PT Numbers",
  },
];

// SECTION 3: WHAT'S INCLUDED (same card layout as the homepage services grid)
export default function Services() {
  const perRow = useCardsPerRow();

  return (
    <section className="w-full bg-white pt-[60px] pb-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          variants={headingGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="flex flex-col items-center text-center mb-[19px] sm:mb-[30px] max-w-6xl mx-auto px-4"
        >
          <motion.span variants={headingItem} className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            What Is Included
          </motion.span>
          <motion.h2 variants={headingItem} className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[1000px] text-balance text-[#591e60]">
            What Our <span className="text-[#d95959]">Physical Therapy Billing Services</span> Handle So Your PTs Don&apos;t Have To
          </motion.h2>
          <motion.p variants={headingItem} className="text-[18px] font-normal leading-relaxed max-w-[950px] lg:text-balance mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Every PT visit leaves a unit count to calculate and a payer clock to beat. Prime Therapy Billing&apos;s physical therapy
            billing services cover all eight steps for one percentage of collections, including the workers&apos; comp and auto
            claims PT clinics see.
          </motion.p>
        </motion.div>

        <HoverRevealCards
          label="Physical therapy billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.id,
            title: card.title,
            label: card.title,
            description: card.description,
            href: card.href,
            buttonLabel: card.buttonText,
            // Card image: public/cards imgs/physical-therapy-billing/service cards/<card title>.webp
            image: `/cards%20imgs/physical-therapy-billing/service%20cards/${encodeURIComponent(card.title)}.webp`,
          }))}
          wrap={(node, index) => (
            <motion.div
              variants={cardIn}
              custom={(index % perRow) * 0.1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              style={{ originY: 1 }}
              className="h-full"
            >
              {node}
            </motion.div>
          )}
        />
      </div>
    </section>
  );
}
