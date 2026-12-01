"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import { BILLING_TERMS, formatUsd } from "@/config/pricing";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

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

// Written for ABA practices only (units, credential modifiers, taxonomy codes, EVV, MCOs, authorization balances), so
// the cards don't repeat the medical billing or mental health pages. Button labels differ from those pages too.
// Facts: taxonomy 103K00000X behavior analyst, 106S00000X behavior technician; 97151 assessment, 97153 technician
// treatment, 97155 BCBA protocol modification. Fair-use limit from config/pricing.ts.
const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 1,
    title: "Prior Authorization Management",
    description: `The initial request goes in with the BCBA's 97151 assessment results and treatment goals. Each client's unit balance gets tracked as sessions bill, and renewals are filed while units remain. Every BCBA gets ${perBcbaPerMonth} free authorizations a month, then ${formatUsd(overageEach)} apiece.`,
    buttonText: "Track My ABA Authorizations",
    href: "/therapy-prior-authorization",
  },
  {
    id: 2,
    title: "ABA CPT Coding and Charge Entry",
    description:
      "Each unit is coded to the person who provided it: 97153 for technician‑delivered treatment, 97155 for BCBA protocol modification, and 97151 for assessment. Unit counts are checked against session time in 15-minute increments, with the credential modifier each payer expects.",
    buttonText: "Get My Units Coded Right",
  },
  {
    id: 3,
    title: "Claim Submission and Scrubbing",
    description:
      "Before a claim transmits, the rendering and supervising providers get checked against their taxonomy codes, 103K00000X for a BCBA and 106S00000X for a behavior technician. Location codes and ICD-10 pairing get checked too, so a credential mismatch never reaches the payer.",
    buttonText: "Send My ABA Claims Out Clean",
    href: "/services/claim-submission",
  },
  {
    id: 4,
    title: "Medicaid EVV Verification",
    description:
      "In states that require electronic visit verification for ABA, each visit record gets matched to its claim before submission. A claim without a matching EVV record gets denied, so mismatches get fixed while the session details are still fresh.",
    buttonText: "Match My EVV Records",
  },
  {
    id: 5,
    title: "Denial Management and Appeals",
    description:
      "ABA denials get sorted by cause, such as an exhausted authorization, a modifier that doesn't match the credential, or an EVV mismatch. Each cause gets its own correction. Each month you see the payers and codes behind most of your ABA denials, so repeat problems stop.",
    buttonText: "Appeal My ABA Denials",
    href: "/denial-management-for-therapists",
  },
  {
    id: 6,
    title: "BCBA and RBT Roster Billing",
    description:
      "A BCBA, a BCaBA, and several RBTs can all bill under one client's plan. Each clinician's credential and supervision setup gets checked against how their units are billed, and the roster gets updated as staff join or leave.",
    buttonText: "Keep My Roster Billable",
  },
  {
    id: 7,
    title: "AR Follow-Up on ABA Claims",
    description:
      "The oldest unpaid ABA claims come first, and each Medicaid MCO's filing deadline gets tracked separately. Unit-level balances add up across a caseload, so every claim remains in follow-up until the payer settles it.",
    buttonText: "Recover My Unpaid ABA Claims",
    href: "/therapy-accounts-receivable-management",
  },
  {
    id: 8,
    title: "Scheduled, Delivered, and Billed",
    description:
      "Each month, the report lines up hours scheduled, hours delivered, and units billed for every client. Gaps between the three show lost revenue fast. Collection rate, denials by code and modifier, and AR aging sit alongside them.",
    buttonText: "See My ABA Numbers",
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
            <span className="text-[#d95959]">End‑to‑End ABA Therapy Billing Services</span>, From First Authorization to Final Payment
          </motion.h2>
          <motion.p variants={headingItem} className="text-[18px] font-normal leading-relaxed max-w-[950px] lg:text-balance mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing&apos;s ABA therapy billing services run from an approved authorization through to the deposit,
            all for a single percentage of collections. Each of the eight is built around how ABA bills, with 15-minute units
            and authorization balances that run down session by session.
          </motion.p>
        </motion.div>

        <HoverRevealCards
          label="ABA therapy billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.id,
            title: card.title,
            label: card.title,
            description: card.description,
            href: card.href,
            buttonLabel: card.buttonText,
            // Card image: public/cards imgs/aba-therapy-billing/SERVICES/<card title>.webp
            image: `/cards%20imgs/aba-therapy-billing/SERVICES/${encodeURIComponent(card.title)}.webp`,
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
