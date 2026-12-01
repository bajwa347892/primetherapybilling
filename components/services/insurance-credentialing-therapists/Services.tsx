"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";
import Link from "next/link";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import CtaBanner, { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";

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

// ============================================================================
// TYPES
// ============================================================================
type ServiceCard = {
  id: number;
  title: string;
  theme: "purple" | "pink";
  offset: boolean;
  tags: { text: string; row: number }[];
  description: string;
  // Icon image shown above the tags until the card is hovered; empty keeps a dashed placeholder
  icon?: string;
};

// ============================================================================
// DATA SETS
// ============================================================================
const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 1,
    title: "CAQH Setup",
    icon: "/icons/insurance-credentialing-page/Services/1%20CAQH%20Setup.webp",
    theme: "purple",
    offset: false,
    tags: [
      { text: "Profile Build", row: 1 },
      { text: "Document Upload", row: 1 },
      { text: "120-Day Re-Attestation", row: 2 },
    ],
    description:
      "CAQH setup is where primary source verification starts, so errors here follow you into every application. Prime Therapy Billing builds and attests the profile with every document uploaded, then re-attests every 120 days.",
  },
  {
    id: 2,
    title: "NPI and Taxonomy",
    icon: "/icons/insurance-credentialing-page/Services/2%20NPI%20and%20Taxonomy.webp",
    theme: "pink",
    offset: true,
    tags: [
      { text: "NPI Review", row: 1 },
      { text: "Taxonomy Match", row: 1 },
      { text: "Payer-Ready Check", row: 2 },
    ],
    description:
      "A wrong taxonomy code can pass approval and then get claims denied, and correcting it means refiling with the payer. Your NPI and taxonomy get confirmed payer-ready before the first application goes out.",
  },
  {
    id: 3,
    title: "Panel Applications",
    icon: "/icons/insurance-credentialing-page/Services/3%20Panel%20Applications.webp",
    theme: "purple",
    offset: false,
    tags: [
      { text: "Commercial Plans", row: 1 },
      { text: "Medicare & Medicaid", row: 1 },
      { text: "Filed Within 24 Hours", row: 2 },
    ],
    description:
      "Optum, UnitedHealthcare, Aetna, Cigna, the Blue Cross plans, Medicare, Medicaid, and the regional MCOs carrying real volume in your state. Prime Therapy Billing recommends the ones that pay for your discipline and files them together. Every application goes out within 24 hours once your documents are complete.",
  },
  {
    id: 4,
    title: "Payer Follow-Up",
    icon: "/icons/insurance-credentialing-page/Services/4%20Payer%20Follow-Up.webp",
    theme: "pink",
    offset: true,
    tags: [
      { text: "Every Payer", row: 1 },
      { text: "Document Requests", row: 1 },
      { text: "Escalation", row: 2 },
    ],
    description:
      "Applications sit in queues until someone calls. Prime Therapy Billing follows up with each payer and answers document requests as they arrive. Stalled files get escalated through the payer's provider-relations channel.",
  },
  {
    id: 5,
    title: "Contract Review",
    icon: "/icons/insurance-credentialing-page/Services/5%20Contract%20Review.webp",
    theme: "pink",
    offset: false,
    tags: [
      { text: "Fee Schedule", row: 1 },
      { text: "Covered Codes", row: 1 },
      { text: "Rate Benchmarks", row: 2 },
    ],
    description:
      "A payer contract sets your pay long after approval. Prime Therapy Billing reviews the fee schedule, covered codes, effective date, and termination terms before you sign, and flags rates below benchmark.",
  },
  {
    id: 6,
    title: "Medicare and Medicaid",
    icon: "/icons/insurance-credentialing-page/Services/6%20Medicare%20and%20Medicaid.webp",
    theme: "purple",
    offset: true,
    tags: [
      { text: "PECOS Filing", row: 1 },
      { text: "State Enrollment", row: 1 },
      { text: "Filed With Commercial", row: 2 },
    ],
    description:
      "PECOS filings, CMS-855I and CMS-855B forms, state Medicaid enrollment, and the managed care plans layered on top. These usually take longest, so they're filed within the same 24 hours as your commercial applications.",
  },
  {
    id: 7,
    title: "EFT and ERA",
    icon: "/icons/insurance-credentialing-page/Services/7%20EFT%20and%20ERA.webp",
    theme: "pink",
    offset: false,
    tags: [
      { text: "Electronic Funds Transfer", row: 1 },
      { text: "Electronic Remittance", row: 1 },
      { text: "Set Up at Approval", row: 2 },
    ],
    description:
      "Without EFT and ERA enrollment, a payer may mail your first payment as a paper check. Both get set up with each payer as approvals come in, so deposits land electronically. EFT and ERA setup comes included in the per-payer price.",
  },
  {
    id: 8,
    title: "Re-Credentialing",
    icon: "/icons/insurance-credentialing-page/Services/8%20Re-Credentialing.webp",
    theme: "purple",
    offset: true,
    tags: [
      { text: "Expiration Tracking", row: 1 },
      { text: "Every Payer", row: 1 },
      { text: "Included at No Cost", row: 2 },
    ],
    description:
      "Miss a re-credentialing date and that payer can suspend claims, sometimes retroactively for services already delivered. Prime Therapy Billing tracks every date across every payer and starts the paperwork well before it's due, at no added cost.",
  },
];

// First-person button label on each card. No card has its own page yet, so every button goes to Contact Us
// (see components/CardAction.tsx); add an href here when a page exists.
const CARD_BUTTONS: Record<string, { label: string; href?: string }> = {
  "CAQH Setup": { label: "Build My CAQH Profile" },
  "NPI and Taxonomy": { label: "Check My NPI Setup" },
  "Panel Applications": { label: "File My Payer Applications" },
  "Payer Follow-Up": { label: "Expedite My Enrollment" },
  "Contract Review": { label: "Review My Payer Contract" },
  "Medicare and Medicaid": { label: "Enroll Me in Medicare and Medicaid" },
  "EFT and ERA": { label: "Set Up My EFT and ERA" },
  "Re-Credentialing": { label: "Track My Re-Credentialing" },
};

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
          className="flex flex-col items-center text-center max-w-6xl mx-auto px-4 mb-[19px] sm:mb-[30px]"
        >
          <motion.span variants={headingItem} className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            What Is Included
          </motion.span>
          <motion.h2 variants={headingItem} className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[900px] text-[#591e60]">
            What Our <span className="text-[#d95959]">Expedited Insurance Credentialing</span> for Therapists Includes
          </motion.h2>
          <motion.p variants={headingItem} className="font-normal leading-relaxed max-w-[1100px] text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing handles every step of credentialing and payer enrollment with care, from your CAQH profile to
            the first deposit. After filing with {COMPANY_STATS.payers} payers, its credentialing team knows the documents and details each one
            checks for. Most delays happen when a payer sends an application back for a missing form or a detail that
            doesn&apos;t match your CAQH profile. Every application gets checked against those requirements before it goes
            out, so the payer&apos;s review moves faster and you get approved sooner.
          </motion.p>
        </motion.div>

        <HoverRevealCards
          label="Insurance credentialing services for therapists"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.id,
            title: card.title,
            label: card.title,
            description: card.description,
            href: CARD_BUTTONS[card.title]?.href,
            buttonLabel: CARD_BUTTONS[card.title]?.label,
            // Card image: public/cards imgs/insurance credentialing-for-therapists/<card title>.webp
            image: `/cards%20imgs/insurance%20credentialing-for-therapists/${encodeURIComponent(card.title)}.webp`,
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
        {/* Mid-page CTA: the site's centered banner, same as the medical billing page */}
        <div className="font-body mt-[40px] sm:mt-[50px]">
          <CtaBanner
            centered
            eyebrow="Payer Strategy"
            description="Tell us your discipline and the states where you're licensed. A credentialing specialist replies within one business day with the payers worth filing first for your practice."
            button={
              <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
                Get My Payer Plan
              </Link>
            }
          >
            Find Out Which Payers to <span className="text-[#d95959]">File First</span>
          </CtaBanner>
        </div>
      </div>
    </section>
  );
}
