import NumberedFeatureCards, { type NumberedFeature } from "@/components/services/NumberedFeatureCards";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

const WHY_ICONS = "/icons/mental-health-billing-page/why%20prime/";
const SERVICE_ICONS = "/icons/mental-health-billing-page/services/";

// Six USPs chosen by Hamza on 2026-11-25 after a review of 16 competitor pages. The ones competitors rarely claim
// lead: a published rate, eligibility and prior auths included, therapy-only billing, a BAA before access.
// Competitors aren't named. Pricing rule: "from" the lowest rate only.
const WHY_PRIME_CARDS: NumberedFeature[] = [
  {
    id: 1,
    icon: `${WHY_ICONS}One%20Rate,%20Everything%20Included.webp`,
    title: "Affordable Rates,\nPublished Up Front",
    description: `Your billing rate begins at ${formatPct(BILLING_RATE_MIN)} of what you collect each month, and setup costs nothing. Credentialing prices sit on the same page, from ${formatUsd(CREDENTIALING.commercial)} per payer. Many billing companies only share a rate after a sales call, so you can compare Prime Therapy Billing before you ever pick up the phone.`,
  },
  {
    id: 2,
    icon: `${SERVICE_ICONS}1%20Eligibility%20and%20Benefits%20Verification.webp`,
    title: "Eligibility Checks and Prior\nAuthorizations Included",
    description:
      "Some billing companies charge for every benefits check or bill prior authorizations as an add-on. Both come included in Prime Therapy Billing's rate, so a client with frequent sessions never adds per‑check fees to your invoice.",
  },
  {
    id: 3,
    icon: `${WHY_ICONS}Six%20Licenses,%20One%20Team.webp`,
    title: "Exclusively\nTherapy Billing",
    description:
      "Prime Therapy Billing bills therapy claims and nothing else, so mental health coding gets full-time attention. Its billers already know the 90837 time rule and the carve‑out companies behind major plans before your first claim goes out.",
  },
  {
    id: 4,
    icon: `${SERVICE_ICONS}3%20Claim%20Submission%20and%20Scrubbing.webp`,
    title: `A ${COMPANY_STATS.cleanClaimRate} Clean\nClaim Rate`,
    description: `Across Prime Therapy Billing accounts, ${COMPANY_STATS.cleanClaimRate} of claims clear on the first submission. For a mental health practice, that means fewer session claims returned over a code or payer mismatch, and steadier deposits from week to week.`,
  },
  {
    id: 5,
    icon: "/icons/medical-billing-therapist-page/why%20prime/A%20Named%20Account%20Manager.webp",
    title: "A Dedicated Account Manager\nWho Knows Your Practice",
    description:
      "Every practice gets one account manager who knows its payers and its clinicians. Questions about a denied claim or a slow payer go to one person, and each month's report comes from the same contact.",
  },
  {
    id: 6,
    icon: `${SERVICE_ICONS}Patient%20Billing%20and%20Statements.webp`,
    title: "HIPAA‑Compliant Billing,\nWith a BAA Signed First",
    description:
      "Every claim is handled under HIPAA, and Prime Therapy Billing signs a business associate agreement with your practice before opening a single client record. Only the details a payer requires ever leave your EHR, which matters to clients trusting you with their mental health history.",
  },
];

// SECTION 4: WHY MENTAL HEALTH PRACTICES CHOOSE PRIME THERAPY BILLING
export default function WhyPrime() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Why Prime
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-balance">
            Why Mental Health Practices Choose <span className="whitespace-nowrap text-[#d95959]">Prime Therapy Billing</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Most mental health billing companies keep their rates private and charge extra for eligibility checks. Prime
            Therapy Billing publishes every price, includes the work others bill separately, and bills therapy claims only.
            These six reasons come up most when practices decide to switch.
          </p>
        </div>

        <NumberedFeatureCards
          cards={WHY_PRIME_CARDS}
          whiteCards
          barInside
          iconClassName="h-14 w-14 shrink-0 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)] sm:h-16 sm:w-16"
        />
      </div>
    </section>
  );
}
