"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "How much do your occupational therapy billing services cost?",
    answer: (
      <>
        $399 a month for practices collecting under $10,000, then 3.99%, 3.49%, or 2.99% of collections as volume grows.
        Every tier includes verification, prior authorizations, claims, denials, AR follow-up, patient statements, and
        reporting. Credentialing is priced separately.{" "}
        <Link href="/pricing" className={LINK_CLASS}>
          View Full Pricing →
        </Link>
      </>
    ),
  },
  {
    question: "Is there a setup fee or long-term contract?",
    answer: <>No. Onboarding is free, and you can cancel with 30 days&apos; notice. Your billing data comes with you.</>,
  },
  {
    question: "Should we outsource occupational therapy billing or keep it in-house?",
    answer: (
      <>
        Outsourcing usually makes sense when denials or AR are growing, or when one person is carrying all of your billing.
        In-house billing means a salary, software, and training on OT rules like GO, CO, and KX, whether claims pay or not.
        With us, you pay a percentage of what&apos;s collected, with no setup fee or long-term contract.
      </>
    ),
  },
  {
    question: "How quickly can you start billing our OT claims?",
    answer: (
      <>
        Most practices submit live claims within 5 to 7 business days of signing. Before the first claim goes out, we
        confirm each OT&apos;s payer enrollment and set GO and CO rules in your charge templates.
      </>
    ),
  },
  {
    question: "What happens to our existing AR when we switch?",
    answer: (
      <>
        We pull an aging report and work claims still inside filing windows first. Medicare allows 12 months from the date
        of service; commercial limits vary by payer and contract, and are often shorter.
      </>
    ),
  },
  {
    question: "Can you bill for our OTAs?",
    answer: (
      <>
        Yes. When an OTA furnishes more than 10% of a service, we add CO with GO, and Medicare pays that line at 85% of the
        fee schedule. Claims go under the supervising OT, since OTAs can&apos;t bill Medicare directly.
      </>
    ),
  },
  {
    question: "Do commercial payers require the GO modifier?",
    answer: (
      <>
        Many do. Medicare requires GO on every OT line, and many commercial and Medicare Advantage plans ask for it too. We
        check each payer&apos;s policy and apply GO wherever it&apos;s required.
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
        multiple procedure payment reduction (MPPR). We check every payment against the expected amount and flag
        underpayments.
      </>
    ),
  },
  {
    question: "Do you bill Medicaid and pediatric OT?",
    answer: (
      <>
        Yes. Medicaid OT rules change by state, especially for pediatric and school-based services. We also check
        commercial policies on sensory integration (97533), since Aetna, Cigna, and UnitedHealthcare treat it as unproven.
      </>
    ),
  },
  {
    question: "Do you handle OT billing and credentialing together?",
    answer: (
      <>
        Yes. Credentialing runs as a separate service with the same account manager. Commercial payers are $149 per payer
        per provider, Medicare or Medicaid $249, and CAQH setup is free with any billing plan.{" "}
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
