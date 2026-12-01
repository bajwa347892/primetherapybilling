import HoverRevealCards from "@/components/services/HoverRevealCards";
import { BILLING_TERMS, formatUsd } from "@/config/pricing";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

// ============================================================================
// 1. TYPES
// ============================================================================
type ServiceCard = {
  id: number;
  title: string;
  theme: 'purple' | 'pink';
  offset: boolean;
  tags: { text: string }[];
  description: string;
  // Icon image shown above the tags until the card is hovered; empty keeps a dashed placeholder
  icon?: string;
};

const serviceCards: ServiceCard[] = [
  {
    id: 1,
    title: 'Insurance Verification',
    icon: "/icons/pricing-page/services/Insurance%20Verification.webp",
    theme: 'purple',
    offset: false,
    tags: [
      { text: 'Coverage' },
      { text: 'Deductibles' },
      { text: 'Visit Limits' },
    ],
    description:
      'Coverage, deductibles, copays, and visit limits get confirmed before the first session, with no perâ€‘check charge.',
  },
  {
    id: 2,
    title: 'Prior Authorization',
    icon: "/icons/pricing-page/services/Prior%20Authorization.webp",
    theme: 'pink',
    offset: true,
    tags: [
      { text: 'Requests' },
      { text: 'Renewals' },
      { text: 'ABA Allowance' },
    ],
    description:
      `Requests get filed and tracked until approval, then renewed before they lapse. ABA practices get ${perBcbaPerMonth} per BCBA monthly, with ${formatUsd(overageEach)} for any beyond that.`,
  },
  {
    id: 3,
    title: 'Claim Submission',
    icon: "/icons/pricing-page/services/Claim%20Submission.webp",
    theme: 'purple',
    offset: false,
    tags: [
      { text: 'NPI & Modifiers' },
      { text: 'Place of Service' },
      { text: 'Payer Rules' },
    ],
    description:
      'Each claim gets scrubbed for NPI, modifiers, place of service, and payer rules before it goes to the payer.',
  },
  {
    id: 4,
    title: 'Payment Posting',
    icon: "/icons/pricing-page/services/Payment%20Posting.webp",
    theme: 'pink',
    offset: true,
    tags: [
      { text: 'Every ERA' },
      { text: 'Contract Rates' },
      { text: 'Underpayments' },
    ],
    description:
      'Every ERA gets posted and checked against your contracted rate, so underpayments get flagged for followâ€‘up.',
  },
  {
    id: 5,
    title: 'Denial Management',
    icon: "/icons/pricing-page/services/Denial%20Management.webp",
    theme: 'pink',
    offset: false,
    tags: [
      { text: 'Root Cause' },
      { text: 'Corrections' },
      { text: 'Appeals' },
    ],
    // PENDING: ops to confirm denials on claims Prime submits carry no fee beyond the billing rate (kept per Hamza, 2026-11-26)
    description:
      'Each denial gets traced to its root cause, and the claim is corrected or appealed.',
  },
  {
    id: 6,
    title: 'AR Follow-Up',
    icon: "/icons/pricing-page/services/AR%20Follow-Up.webp",
    theme: 'purple',
    offset: true,
    tags: [
      { text: 'Aging Claims' },
      { text: 'Payer Contact' },
      { text: 'Old AR' },
    ],
    description:
      'Every unpaid claim is chased in order of age, and each payer contact is logged. Claims your previous biller left open are covered by the same rate.',
  },
  {
    id: 7,
    title: 'Patient Statements',
    icon: "/icons/pricing-page/services/Patient%20Statements.webp",
    theme: 'pink',
    offset: false,
    tags: [
      { text: 'Patient Balances' },
      { text: 'Secondary Claims' },
      { text: 'Statements' },
    ],
    description:
      'Balances left after insurance go out on your billing cycle, and secondary claims get filed with the primary EOB.',
  },
  {
    id: 8,
    title: 'Monthly Reporting',
    icon: "/icons/pricing-page/services/Monthly%20Reporting.webp",
    theme: 'purple',
    offset: true,
    tags: [
      { text: 'By Payer' },
      { text: 'Denials by CPT' },
      { text: 'Review Call' },
    ],
    description:
      "Each month's report sorts collections by payer and denials by CPT code, then gets reviewed with you on a call.",
  },
];

// Where each card's Explore button goes: the related page on the site, or (titles not listed)
// the Contact Us page. See components/CardAction.tsx
const MEDICAL_BILLING_PAGE = "/services/medical-billing-therapists";
const CLAIM_SUBMISSION_PAGE = "/services/claim-submission";
const CARD_LINKS: Record<string, string | undefined> = {
  "Insurance Verification": MEDICAL_BILLING_PAGE,
  "Prior Authorization": MEDICAL_BILLING_PAGE,
  "Claim Submission": CLAIM_SUBMISSION_PAGE,
  "Payment Posting": MEDICAL_BILLING_PAGE,
  "Denial Management": MEDICAL_BILLING_PAGE,
  "AR Follow-Up": MEDICAL_BILLING_PAGE,
  "Patient Statements": MEDICAL_BILLING_PAGE,
  "Monthly Reporting": MEDICAL_BILLING_PAGE,
};

// SECTION 3: WHAT YOUR BILLING PERCENTAGE PAYS FOR
export default function Services() {
  return (
    <section className="w-full bg-white pt-[clamp(48px,7vw,60px)] pb-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-6xl mx-auto px-4 mb-[19px] sm:mb-[30px]">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Included at Every Tier
          </span>
          <h2 className="font-heading text-[#591e60] text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[900px] text-balance">
            What Your <span className="text-[#d95959]">Billing Percentage</span> Pays For
          </h2>
          <p className="font-body font-normal leading-relaxed max-w-[950px] text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Every claim passes through these eight steps, and the same percentage pays for each&nbsp;one.
          </p>
        </div>

        <HoverRevealCards
          label="Services included in pricing"
          cards={serviceCards.map((card) => ({
            key: card.id,
            title: <span dangerouslySetInnerHTML={{ __html: card.title }} />,
            label: card.title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
            description: card.description,
            icon: card.icon,
            href: CARD_LINKS[card.title],
            // Card image: public/cards imgs/PRICING/services/<card title>.webp
            image: `/cards%20imgs/PRICING/services/${encodeURIComponent(card.title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())}.webp`,
          }))}
        />
      </div>
    </section>
  );
}
