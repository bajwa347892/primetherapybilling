"use client";

import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, STANDALONE, formatPct, formatUsd } from "@/config/pricing";

const [STARTER, GROWTH, SCALE] = BILLING_TIERS;
const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
// Worked examples, calculated from the Starter rate so they follow any price change
const feeAt = (collections: number) => formatUsd(Math.round((collections * STARTER.ratePct) / 100));

// Pricing rule: only the cost answers (01, 02, 04) give the full tiers and the minimum; every other answer
// says "from" the lowest rate.
// Buyer-intent questions. Each answer names Prime Therapy Billing and stands on its own, so search engines and
// AI answers can quote it. Every price comes from config/pricing.ts.
const stepsData = [
  {
    id: "01",
    text: "How much do therapy billing services cost?",
    answer: `Prime Therapy Billing charges ${formatPct(BILLING_RATE_MIN)} to ${formatPct(BILLING_RATE_MAX)} of monthly collections for therapy billing services, with no setup fee. Practices collecting under ${formatUsd(STARTER.maxCollections)} a month pay ${formatPct(STARTER.ratePct)} with a ${formatUsd(STARTER.monthlyMinimum)} minimum. Practices collecting ${formatUsd(GROWTH.minCollections)} to ${formatUsd(GROWTH.maxCollections)} pay ${formatPct(GROWTH.ratePct)}, and those above ${formatUsd(SCALE.minCollections)} pay ${formatPct(SCALE.ratePct)}.`,
  },
  {
    id: "02",
    text: "How much does it cost to outsource billing for a small therapy practice?",
    answer: `A small therapy practice collecting under ${formatUsd(STARTER.maxCollections)} a month pays Prime Therapy Billing ${formatPct(STARTER.ratePct)} of collections, with a ${formatUsd(STARTER.monthlyMinimum)} monthly minimum. At ${formatUsd(20_000)} in collections, that works out to ${feeAt(20_000)} a month. Eligibility checks and prior authorizations come included, with no setup fee.`,
  },
  {
    id: "03",
    text: "Do therapy billing companies charge on collections or billed charges?",
    answer:
      "Prime Therapy Billing charges a percentage of the money your practice collects. A claim that pays nothing carries no fee. Before signing with any biller, ask whether its rate applies to collections or billed charges, since the same percentage on charges costs more.",
  },
  {
    id: "04",
    text: "Are there setup fees or hidden costs with therapy billing services?",
    answer: `Prime Therapy Billing charges no setup fee for therapy billing services. The Starter tier carries a ${formatUsd(STARTER.monthlyMinimum)} monthly minimum. ABA plans cover ${perBcbaPerMonth} prior authorizations per BCBA a month, then ${formatUsd(overageEach)} each. Eligibility checks and all other prior authorizations come with billing at no extra charge.`,
  },
  {
    id: "05",
    text: "Is it cheaper to outsource therapy billing or hire an in-house biller?",
    answer: `An in-house biller brings salary, benefits, software, and training costs, plus gaps when that person is out. Prime Therapy Billing charges from ${formatPct(BILLING_RATE_MIN)} of monthly collections, set by your volume, with eligibility checks and prior authorizations included and no setup fee.`,
  },
  {
    // PENDING: confirm ABA practices pay the same tiers as every other specialty
    id: "06",
    text: "How much does ABA therapy billing cost?",
    answer: `ABA practices pay the same Prime Therapy Billing rates as every other specialty, starting at ${formatPct(BILLING_RATE_MIN)} of monthly collections. Each plan covers ${perBcbaPerMonth} prior authorizations per BCBA a month, then ${formatUsd(overageEach)} for each one after that. Standalone ABA authorizations cost ${formatUsd(STANDALONE.priorAuthAba)} each.`,
  },
  {
    id: "07",
    text: "Do PT, OT, speech, and mental health practices pay the same billing rate?",
    answer: `Yes. PT, OT, speech, ABA, and mental health practices all pay the same Prime Therapy Billing rates, set by monthly collections and starting at ${formatPct(BILLING_RATE_MIN)}. Only ABA adds a fair-use limit on prior authorizations. Each practice gets its exact rate in a written quote before signing.`,
  },
  {
    id: "08",
    text: "What should I look for in a therapy billing company?",
    answer: `Look for a company that bills only therapy, publishes its rates, files credentialing under your own NPI, and signs a BAA before any access. Prime Therapy Billing does all four, with billing from ${formatPct(BILLING_RATE_MIN)} of monthly collections.`,
  },
];

// SECTION 12: FAQS (same design as the service pages' FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer, on both pages */}
      <FaqSchema items={stepsData.map((item) => ({ question: item.text, answer: item.answer }))} />
      <FaqAccordion
        idPrefix="home-faq"
        eyebrow="Common Questions"
        heading={
          <>
            Questions to Ask Before Hiring a <span className="text-[#d95959]">Therapy Billing Company</span>
          </>
        }
        intro="Answers on what therapy billing costs and how to compare billing companies before you sign."
        items={stepsData.map((item) => ({ question: item.text, answer: item.answer }))}
        imageAlt="Therapy practice owners discussing billing questions"
      />
    </>
  );
}
