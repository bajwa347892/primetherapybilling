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

// Written for mental health practices only (session codes by minute, carve-outs, parity, psychotherapy notes), so the
// cards don't repeat the medical billing page. Button labels differ from that page's too.
// Psychotherapy time thresholds per CPT: 90832 16-37 min, 90834 38-52 min, 90837 53+ min.
// CMS-0057-F decision deadlines apply to Medicare Advantage, Medicaid, CHIP, and Marketplace plans, not to Prime.
const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 1,
    title: "Eligibility and Benefits Verification",
    description:
      "Many plans carry a separate mental health deductible and a yearly session limit. Coverage gets checked before the first appointment, including whether a carve-out company manages the benefit. Your client knows their copay before session one.",
    buttonText: "Verify My Clients' Coverage",
    href: "/insurance-verification-for-therapists",
  },
  {
    id: 2,
    title: "CPT Coding and Charge Entry",
    description:
      "Psychotherapy codes follow documented time: 90832 from 16 minutes, 90834 from 38, and 90837 from 53. Intakes bill as 90791, family sessions as 90846 or 90847, and group as 90853. Add-ons such as 90785 and telehealth modifier 95 get checked on every claim.",
    buttonText: "Get My Sessions Coded Right",
  },
  {
    id: 3,
    title: "Claim Submission and Scrubbing",
    description:
      "Every claim gets its NPI, payer ID, and ICD-10 code checked before it leaves for the clearinghouse. Telehealth sessions carry POS 02 or 10 to match where your client sat. Carve-out claims go to that company's payer ID, so they reach the one that pays.",
    buttonText: "Send My Claims Out Clean",
    href: "/services/claim-submission",
  },
  {
    id: 4,
    title: "Prior Authorization Management",
    description:
      "Intensive outpatient programs and psychological testing often need approval first, and so do sessions past a plan's visit limit. Each authorization gets tracked against sessions used and renewed before it runs out. Medicare Advantage, Medicaid, and Marketplace plans now face federal decision deadlines under CMS-0057-F.",
    buttonText: "Track My Authorizations",
    href: "/therapy-prior-authorization",
  },
  {
    id: 5,
    title: "Denial Management and Appeals",
    description:
      "Each denial gets sorted by cause, from a missing authorization to a code pairing error. Fixable ones get corrected and resubmitted. Parity denials, where a plan limits mental health care more than medical care, get a formal MHPAEA appeal backed by the plan's own medical rules.",
    buttonText: "Appeal My Denied Claims",
    href: "/denial-management-for-therapists",
  },
  {
    id: 6,
    title: "AR Follow-Up on Mental Health Claims",
    description:
      "Unpaid claims get worked oldest first, with each payer's timely filing deadline in view. Small session claims are easy to let slide, so each one stays on the list until it's paid or appealed.",
    buttonText: "Recover My Unpaid Claims",
    href: "/therapy-accounts-receivable-management",
  },
  {
    id: 7,
    title: "Patient Billing and Statements",
    description:
      "Copays, coinsurance, and deductible balances go out on statements that match your billing cycle. Self-pay clients get Good Faith Estimates under the No Surprises Act. Billing access stays limited to what a claim needs, since HIPAA protects psychotherapy notes separately.",
    buttonText: "Send My Client Statements",
  },
  {
    id: 8,
    title: "Monthly Behavioral Health Billing Report",
    description:
      "Each month shows collections by payer, denials by CPT code, AR aging, and authorizations approved. You see which payers pay 90837 slowest and which codes get denied most, so rate and scheduling decisions rest on real numbers.",
    buttonText: "See My Practice's Numbers",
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
            What Our <span className="text-[#d95959]">End{"‑"}to{"‑"}End Mental Health Billing Services</span> Cover, From Intake to Payment
          </motion.h2>
          <motion.p variants={headingItem} className="text-[18px] font-normal leading-relaxed max-w-[950px] lg:text-balance mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing&apos;s mental health billing services cover every step between a finished session and a posted
            payment. All eight below come under one percentage of collections. Each follows the rules that only apply to
            behavioral health, from time-based psychotherapy codes to parity appeals.
          </motion.p>
        </motion.div>

        <HoverRevealCards
          label="Mental health billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.id,
            title: card.title,
            label: card.title,
            description: card.description,
            href: card.href,
            buttonLabel: card.buttonText,
            // Card image: public/cards imgs/mental-health-billing-services/service cards/<card title>.webp
            image: `/cards%20imgs/mental-health-billing-services/service%20cards/${encodeURIComponent(card.title)}.webp`,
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
