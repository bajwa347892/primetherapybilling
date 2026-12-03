"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, CREDENTIALING, billingFee, formatPct, formatUsd } from "@/config/pricing";

const [STARTER] = BILLING_TIERS;
// Worked example in answer 1, calculated from config/pricing.ts so it follows any price change
const EXAMPLE_COLLECTIONS = 25_000;
const EXAMPLE = billingFee(EXAMPLE_COLLECTIONS);

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "How much do your occupational therapy billing services cost?",
    answer: (
      <>
        OT billing with Prime Therapy Billing costs a percentage of what your clinic collects, from {formatPct(BILLING_RATE_MAX)} down
        to {formatPct(BILLING_RATE_MIN)} as monthly collections grow. A clinic collecting {formatUsd(EXAMPLE_COLLECTIONS)} a month pays{" "}
        {formatPct(EXAMPLE.tier.ratePct)}, or {formatUsd(EXAMPLE.fee)}, and a {formatUsd(STARTER.monthlyMinimum)} minimum applies on the {STARTER.name} tier.
        Eligibility checks, prior authorizations, denials and AR follow-up come included.{" "}
        <Link href="/pricing" className={LINK_CLASS}>
          See All Prices →
        </Link>
      </>
    ),
  },
  {
    question: "Is there a setup fee for OT billing?",
    answer: (
      <>
        No. Setting up OT billing with Prime Therapy Billing costs {formatUsd(BILLING_TERMS.setupFee)}, including connecting your EHR and
        building GO and CO rules into your charge templates. The only charge is the percentage of collections, starting at{" "}
        {formatPct(BILLING_RATE_MIN)}.
      </>
    ),
  },
  {
    question: "Should we outsource occupational therapy billing or keep it in-house?",
    answer: (
      <>
        Outsourcing usually makes sense when denials or AR are growing, or when one person is carrying all of your billing.
        In-house billing means a salary, software, and training on OT rules like GO, CO, and KX, whether claims pay or not.
        With Prime Therapy Billing, the cost is a percentage of what&apos;s collected ({formatPct(BILLING_RATE_MIN)} at the lowest
        tier), and setup is free.
      </>
    ),
  },
  {
    question: "How quickly can you start billing our OT claims?",
    answer: (
      <>
        Billing starts as soon as your EHR is connected and each OT&apos;s payer enrollment is confirmed active. Before the first
        claim goes out, GO and CO rules get set in your charge templates.
      </>
    ),
  },
  {
    question: "What happens to our existing AR when we switch?",
    answer: (
      <>
        Prime Therapy Billing pulls an aging report and works claims still inside filing windows first. Medicare allows 12 months from the date
        of service; commercial limits vary by payer and contract, and are often shorter.
      </>
    ),
  },
  {
    question: "Can you bill for our OTAs?",
    answer: (
      <>
        Yes. Once an OTA delivers over 10% of a service, CO goes on with GO, and Medicare pays that line 15% below the full
        fee schedule amount. Claims bill under the supervising OT, since OTAs can&apos;t bill Medicare directly.
      </>
    ),
  },
  {
    question: "Do commercial payers require the GO modifier?",
    answer: (
      <>
        Many do. Medicare requires GO on every OT line, and many commercial and Medicare Advantage plans ask for it too. Each
        payer&apos;s policy gets checked, and GO goes on wherever it&apos;s required.
      </>
    ),
  },
  {
    question: "Can we bill OT through telehealth?",
    answer: (
      <>
        For Medicare, yes. OTs can bill telehealth through December 31, 2027, under the current extension. Commercial and
        Medicaid rules vary, so we verify coverage before the visit.
      </>
    ),
  },
  {
    question: "How does Medicare reimburse OT billing codes?",
    answer: (
      <>
        From the Physician Fee Schedule, which varies by location and changes every January. When a patient gets more than
        one therapy unit in a day, Medicare cuts the practice-expense part of the later units by 50%, a rule called the
        multiple procedure payment reduction (MPPR). Every payment gets checked against the expected amount, and
        underpayments get flagged.
      </>
    ),
  },
  {
    question: "Do you bill Medicaid and pediatric OT?",
    answer: (
      <>
        Yes. Medicaid OT rules change by state, especially for pediatric and school-based services. Commercial
        policies on sensory integration (97533) get checked too, since Aetna, Cigna, and UnitedHealthcare treat it as unproven.
      </>
    ),
  },
  {
    question: "Do you handle OT billing and credentialing together?",
    answer: (
      <>
        Yes. Credentialing runs as a separate service with the same account manager. Commercial payers start at{" "}
        {formatUsd(CREDENTIALING.commercial)} per payer, and CAQH setup and re-credentialing come included.{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
          Explore OT Credentialing →
        </Link>
      </>
    ),
  },
];

// SECTION 11: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer of this FAQ (all pages of it) */}
      <FaqSchema items={faqItems} />
      <FaqAccordion
        idPrefix="ot-faq"
        eyebrow="OT Billing FAQs"
        heading={
          <>
            Common Questions About Our <span className="text-[#d95959]">Occupational Therapy Billing Services</span>
          </>
        }
        items={faqItems}
        imageAlt="Occupational therapy practice owners discussing billing questions"
      />
    </>
  );
}
