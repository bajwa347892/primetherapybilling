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

// Eight parts of the claim, in the order a claim moves through them. Button labels differ from the homepage cards.
const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 1,
    title: "Insurance Verification",
    description:
      "Coverage gets checked before the first visit: active plan, deductible, copay, and therapy visit limits. Your front desk receives the benefits summary ahead of the appointment. A patient with no therapy coverage gets flagged early, so the session isn't billed to a plan that won't pay.",
    buttonText: "Verify My Patients' Coverage",
    href: "/insurance-verification-for-therapists",
  },
  {
    id: 2,
    title: "Prior Authorizations",
    description: `Many plans require approval before therapy starts, and again when the approved visits run out. Prime Therapy Billing requests each authorization and tracks visits used against it, so the renewal goes in before the approval lapses. ABA plans include ${perBcbaPerMonth} authorizations per BCBA each month, then ${formatUsd(overageEach)} each.`,
    buttonText: "Start My Authorizations",
    href: "/therapy-prior-authorization",
  },
  {
    id: 3,
    title: "Therapy Coding and Charge Entry",
    // ‑ is a non-breaking hyphen, so "8-minute" never splits across lines
    description:
      "Each visit gets the CPT and ICD-10 codes its discipline requires, with the modifiers each payer expects. PT and OT timed codes are counted under each payer's unit rule, such as Medicare's 8‑minute rule. SLP treatment bills per session. Psychotherapy codes follow session length, and ABA claims carry provider-level modifiers.",
    buttonText: "Get My Coding Reviewed",
  },
  {
    id: 4,
    title: "Claim Scrubbing and Submission",
    description:
      "Every claim is checked against payer rules before it transmits: NPI, taxonomy, place of service, and modifier pairings. Clean claims go to the payer as electronic 837P files through the clearinghouse. Clearinghouse rejections get corrected and resent before they count against timely filing.",
    buttonText: "Clean Up My Claims",
    href: "/services/claim-submission",
  },
  {
    id: 5,
    title: "Payment Posting",
    description:
      "Each ERA posts against the visit it pays, and every payment is checked against your contracted rate. Short payments get flagged and disputed with the payer. Patient responsibility moves to the patient balance, so your ledger matches what each insurer actually paid.",
    buttonText: "Check My Payments",
  },
  {
    id: 6,
    title: "Denial Management",
    description:
      "Each denial is sorted by reason code and traced to its cause in coding or documentation. The claim gets corrected and resubmitted, or appealed with the records the payer needs. Your monthly report shows which payers deny most and why.",
    buttonText: "Work My Denials",
    href: "/denial-management-for-therapists",
  },
  {
    id: 7,
    title: "AR Follow-Up",
    description:
      "Unpaid claims get worked by age and by each payer's timely filing limit, so the oldest risks get called first. Billers follow up by phone and payer portal, with every attempt noted on the claim. Nothing gets written off without your approval.",
    buttonText: "Chase My Unpaid Claims",
    href: "/therapy-accounts-receivable-management",
  },
  {
    id: 8,
    title: "Patient Billing and Secondary Claims",
    description:
      "After each insurer pays, the remaining patient balance goes out on a statement that matches your billing cycle. Secondary insurance gets billed with the primary payer's EOB attached. Coordination of benefits gets sorted before the secondary claim goes out, so the second payer doesn't deny it.",
    buttonText: "Hand Off My Patient Billing",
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
            What&apos;s Included
          </motion.span>
          <motion.h2 variants={headingItem} className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[900px] text-[#591e60]">
            What Our <span className="text-[#d95959]">Medical Billing Services</span>{" "}
            <span className="whitespace-nowrap">for Therapists</span> Include
          </motion.h2>
          <motion.p variants={headingItem} className="text-[18px] font-normal leading-relaxed max-w-[950px] lg:max-w-[1040px] lg:text-balance mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing&apos;s medical billing services for therapists cover eight parts of the claim, from the first coverage check to the patient statement. All eight run under one percentage of collections. Eligibility checks and prior authorizations come included, with an ABA fair-use limit of {perBcbaPerMonth} authorizations per BCBA a month.
          </motion.p>
        </motion.div>

        <HoverRevealCards
          label="Medical billing services for therapists"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.id,
            title: card.title,
            label: card.title,
            description: card.description,
            href: card.href,
            buttonLabel: card.buttonText,
            // Card image: public/cards imgs/service cards/<card title>.webp
            image: `/cards%20imgs/service%20cards/${encodeURIComponent(card.title)}.webp`,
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
