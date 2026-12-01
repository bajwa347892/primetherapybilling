"use client";

import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BILLING_TERMS, BILLING_TIERS, CREDENTIALING, STANDALONE, billingFee, formatPct, formatUsd } from "@/config/pricing";

const [starter, , scale] = BILLING_TIERS;
const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
// Worked examples, all computed from the tiers so they follow any price change
const SOLO = 12_000;
const MONTH_A = 35_000;
const MONTH_B = 45_000;
const MULTI = 180_000;
const at = (collections: number) => billingFee(collections);

// Cost questions a practice asks before signing. The $150 government credentialing price stays in the
// credentialing price cards (section 4) only, so answer 6 points there instead of naming it.
// No per-location fee: confirmed by Hamza on 2026-11-28.
const faqItems = [
  {
    question: "How much does billing cost for a solo therapist?",
    answer: `A solo therapist whose monthly collections stay below ${formatUsd(starter.maxCollections)} pays Prime Therapy Billing ${formatPct(starter.ratePct)}, and the monthly fee never drops below ${formatUsd(starter.monthlyMinimum)}. At ${formatUsd(SOLO)} collected, ${formatPct(starter.ratePct)} is ${formatUsd(Math.round((SOLO * starter.ratePct) / 100))}, so that month's bill is the ${formatUsd(at(SOLO).fee)} minimum.`,
  },
  {
    question: "Do ABA practices pay a higher rate?",
    answer: `No. ABA practices pay Prime Therapy Billing on the same three tiers as PT, OT, speech and mental health practices. The one ABA-specific charge covers prior authorizations: each BCBA gets ${perBcbaPerMonth} free a month, and extras cost ${formatUsd(overageEach)} apiece.`,
  },
  {
    question: "Is there a setup fee?",
    answer: `No. Prime Therapy Billing charges ${formatUsd(BILLING_TERMS.setupFee)} to set up your practice, and your first bill is a percentage of that first month's collections.`,
  },
  {
    question: "What does it cost to switch from my current billing company?",
    answer: `Switching to Prime Therapy Billing costs ${formatUsd(BILLING_TERMS.setupFee)} in setup. Claims your previous biller left unpaid are worked under your regular billing percentage, with no separate recovery charge for old AR.`,
  },
  {
    question: "How is my fee figured when collections change month to month?",
    answer: `Prime Therapy Billing bills each month on that month's collections, at the rate for the band they fall in. A ${formatUsd(MONTH_A)} month costs ${formatUsd(at(MONTH_A).fee)} at ${formatPct(at(MONTH_A).tier.ratePct)}, and a ${formatUsd(MONTH_B)} month after it costs ${formatUsd(at(MONTH_B).fee)} at ${formatPct(at(MONTH_B).tier.ratePct)}.`,
  },
  {
    question: "Does credentialing cost extra?",
    answer: `Yes. Prime Therapy Billing prices credentialing per payer application, separate from the billing percentage: ${formatUsd(CREDENTIALING.commercial)} for a commercial payer and ${formatUsd(CREDENTIALING.medicaidManagedCare)} for each Medicaid managed care plan. Medicare and Medicaid prices are in the credentialing price cards on this page, and CAQH upkeep and recredentialing are included.`,
  },
  {
    question: "How much do multi-location practices pay?",
    answer: `Prime Therapy Billing sets one rate from the combined collections of all your locations, with no per-location fee. Three locations collecting ${formatUsd(MULTI)} together pay ${formatPct(scale.ratePct)}, which comes to ${formatUsd(at(MULTI).fee)} that month.`,
  },
  {
    question: "What does a standalone eligibility check cost?",
    answer: `Prime Therapy Billing charges ${formatUsd(STANDALONE.eligibilityCheck)} for a standalone eligibility check and ${formatUsd(STANDALONE.fullVob)} for a full verification of benefits, with a ${formatUsd(STANDALONE.monthlyMinimum)} monthly minimum on standalone accounts. Practices on a billing plan get eligibility checks inside their percentage.`,
  },
];

// SECTION 8: WHAT PRACTICES ASK ABOUT THERAPY BILLING COSTS (same design as the homepage FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer, on both pages */}
      <FaqSchema items={faqItems} />
      <FaqAccordion
        idPrefix="pricing-faq"
        eyebrow="Cost Questions"
        heading={
          <>
            What Practices Ask About <span className="text-[#d95959]">Therapy Billing&nbsp;Costs</span>
          </>
        }
        intro="Each answer works the fee out in dollars, using the same rates shown on this page."
        items={faqItems}
        imageAlt="Practice owners discussing therapy billing pricing"
      />
    </>
  );
}
