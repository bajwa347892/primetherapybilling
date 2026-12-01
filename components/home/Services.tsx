"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";
import { CREDENTIALING, formatUsd } from "@/config/pricing";
import HoverRevealCards from "@/components/services/HoverRevealCards";

// ── Scroll-in animation ─────────────────────────────────────────
// Heading: eyebrow, title and intro rise out of a soft blur one after another.
// Cards: each starts tilted back and lower, then swings upright toward the viewer;
// cards in the same row follow left to right (`custom` is the card's delay), and
// The 3D depth comes from the grid's perspective, so a landed card has no transform left (sharp text).
// Only elements without hover transitions are animated, so the hover effects stay as they were.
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

type HomeServiceCard = {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  // Card background image (public/cards imgs)
  image: string;
  // The service's own page; without one the button goes to Contact Us
  href?: string;
};

const serviceCards: HomeServiceCard[] = [
  {
    id: 1,
    image: "/cards%20imgs/home%20page%20services%20imgs/insurance%20verification.webp",
    title: "Insurance Verification",
    description:
      "Before the first visit, your billing team confirms coverage, deductibles, visit limits, and network status. Therapy benefits often cap apart from the medical benefit, so the therapy number is the one that gets checked.",
    buttonText: "Verify My Patients' Benefits",
    href: "/insurance-verification-for-therapists",
  },
  {
    id: 2,
    image: "/cards%20imgs/home%20page%20services%20imgs/Coding%20and%20Charge%20Entry.webp",
    title: "Coding and Charge Entry",
    description:
      "Each specialty bills on its own code set. PT counts timed units under the 8-minute rule, while ABA bills in 15-minute units with payer-specific provider modifiers.",
    buttonText: "Get My Coding Checked",
    href: "/services/medical-billing-therapists",
  },
  {
    id: 3,
    image: "/cards%20imgs/home%20page%20services%20imgs/Claim%20Submission.webp",
    title: "Claim Submission",
    description:
      "Every claim gets scrubbed for NPI, taxonomy, place of service, and diagnosis pairing before it transmits. Payer-specific edits catch the errors that would otherwise come back as rejections weeks later.",
    buttonText: "Get My Claims Out Faster",
    href: "/services/claim-submission",
  },
  {
    id: 4,
    image: "/cards%20imgs/home%20page%20services%20imgs/Prior%20Authorization.webp",
    title: "Prior Authorization",
    description:
      "ABA and behavioral health carry the heaviest authorization load in therapy. Your billing team tracks remaining units per client and starts each renewal before the balance runs out.",
    buttonText: "Hand Off My Authorizations",
    href: "/therapy-prior-authorization",
  },
  {
    id: 5,
    image: "/cards%20imgs/home%20page%20services%20imgs/Denial%20Management.webp",
    title: "Denial Management",
    description:
      "Denials get sorted by cause and corrected at the source before any appeal goes out. Your monthly report shows which payers deny most often and which codes set them off.",
    buttonText: "Fix My Denials",
    href: "/denial-management-for-therapists",
  },
  {
    id: 6,
    image: "/cards%20imgs/home%20page%20services%20imgs/AR%20Follow-Up.webp",
    title: "AR Follow-Up",
    description:
      "Unpaid claims get worked on a schedule, with escalation when a payer stalls. Workers' comp and Medicaid MCOs run on separate filing clocks, so each claim is tracked against its own deadline.",
    buttonText: "Recover My Unpaid Claims",
    href: "/therapy-accounts-receivable-management",
  },
  {
    id: 7,
    image: "/cards%20imgs/home%20page%20services%20imgs/Credentialing.webp",
    title: "Credentialing",
    description: `Commercial applications start at ${formatUsd(CREDENTIALING.commercial)} per payer, and every payer gets filed in parallel under your own NPI. The contracts and negotiated rates stay with your practice.`,
    buttonText: "Start My Credentialing",
    href: "/insurance-credentialing-for-therapists",
  },
  {
    id: 8,
    image: "/cards%20imgs/home%20page%20services%20imgs/Monthly%20Reporting.webp",
    title: "Monthly Reporting",
    description:
      "Your report breaks out collection rate by payer, denial rate by code, AR aging, and clean claim rate. On a scheduled call each month, your account manager walks through it with you.",
    buttonText: "Get My Monthly Report",
  },
];

// SECTION 3: END-TO-END SERVICES GRID (plus the drawer a service card opens)
export default function Services() {
  const perRow = useCardsPerRow();

  return (
    <>
      {/* Bottom padding: the site's standard section padding on phones; 110px from sm up, which also leaves room
          for the cards that drop 48px on wide screens */}
      <section className="w-full bg-[#fbf6fa] pt-[60px] pb-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
        <div className="max-w-[1320px] mx-auto">
          <motion.div
            variants={headingGroup}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="flex flex-col items-center text-center mb-[19px] sm:mb-[30px] max-w-6xl mx-auto px-4"
          >
            <motion.span variants={headingItem} className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Full-Cycle Billing
            </motion.span>
            {/* Two lines from tablet up: "Every Therapy Billing Service" / "Your Practice Needs, Under One Team" */}
            <motion.h2 variants={headingItem} className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[900px]">
              <span className="text-[#591e60]">Every </span>
              <span className="text-[#d95959]">Therapy Billing Service</span>
              <br className="hidden md:block" />
              <span className="text-[#591e60]"> Your Practice Needs, Under </span>
              <span className="text-[#d95959] whitespace-nowrap">One Team</span>
            </motion.h2>
            {/* Desktop: wide enough to sit in two balanced rows under the heading */}
            <motion.p variants={headingItem} className="text-[18px] font-normal leading-relaxed max-w-[950px] lg:max-w-[1040px] lg:text-balance mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
              Prime Therapy Billing runs the whole revenue cycle for therapy practices, from the first benefits check to the monthly report. Eligibility checks, prior authorizations, denial work, and AR follow-up all come with billing. Credentialing sits alongside it, priced per payer.
            </motion.p>
          </motion.div>

          <HoverRevealCards
            label="Therapy billing services"
            cards={serviceCards.map((card) => ({
              key: card.id,
              title: card.title,
              label: card.title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
              description: card.description,
              href: card.href,
              buttonLabel: card.buttonText,
              image: card.image,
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
    </>
  );
}
