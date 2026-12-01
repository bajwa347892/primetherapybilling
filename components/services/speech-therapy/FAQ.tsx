"use client";

import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { SLP_CPT_GUIDE_URL } from "./CptCodes";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "How much do speech therapy billing services cost?",
    answer: (
      <>
        Prime Therapy Billing&apos;s speech therapy billing services cost $399 a month for practices collecting under $10,000,
        then 3.99%, 3.49%, or 2.99% of collections as volume grows. You pay on what&apos;s collected. Every tier covers
        verification, prior authorizations, claims, denials, AR follow-up, patient statements, and reporting, with no setup
        fee.{" "}
        <Link href="/pricing" className={LINK_CLASS}>
          View Full Pricing →
        </Link>
      </>
    ),
  },
  {
    question: "Should I outsource speech therapy billing or keep it in-house?",
    answer: (
      <>
        Outsourcing makes sense once denials or AR start growing, or when one person carries all your billing. An in-house
        biller costs salary, benefits, software, and clearinghouse fees whether claims pay or not, and has to learn the 2027
        timed codes alone. Our fee comes from collections, and you can cancel with 30 days&apos; notice.
      </>
    ),
  },
  {
    question: "Why are my speech therapy claims getting denied?",
    answer: (
      <>
        Four claim errors cause the SLP denials we see most: a missing GN modifier, extra units on 92507, a diagnosis that
        doesn&apos;t support the service, and an expired plan of care. Pediatric claims add one more, when payers call therapy
        educational. We correct and appeal each denial, then fix the setup that caused it.
      </>
    ),
  },
  {
    question: "How do I switch speech therapy billing companies without losing old claims?",
    answer: (
      <>
        Most practices submit live claims with us within 5 to 7 business days of signing. Your old AR stays in play: we audit
        it on day one and work claims still inside timely filing first, since Medicare allows 12 months from the date of
        service. Nothing writes off without your sign-off.
      </>
    ),
  },
  {
    question: "Can you handle SLP credentialing too?",
    answer: (
      <>
        Yes. Our credentialing team enrolls each SLP with every payer, and billing starts the day approval lands, with held
        sessions billed back to the effective date. Your dedicated specialist covers both, so nothing falls between two
        teams.{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
          Insurance credentialing for therapists →
        </Link>
      </>
    ),
  },
  {
    question: "Does Medicare cover speech therapy?",
    answer: (
      <>
        Yes. Medicare Part B covers speech therapy when a licensed SLP delivers it under a certified plan of care. Since 2025,
        a signed order or referral, plus proof the plan went to that practitioner, counts as the initial certification.
        Medicare covers skilled maintenance therapy under the Jimmo settlement, and Medicare Advantage plans cover the same
        services, though many require prior authorization.
      </>
    ),
  },
  {
    question: "What is the GN modifier for speech therapy?",
    answer: (
      <>
        The GN modifier tells a payer that a service falls under an SLP plan of care. Medicare requires it on every SLP claim
        line, and many Medicaid programs and commercial plans ask for it too. GP belongs to physical therapy and GO to
        occupational therapy, so neither works on a speech claim.
      </>
    ),
  },
  {
    question: "Do you bill dysphagia and pediatric feeding therapy?",
    answer: (
      <>
        Yes. Swallowing care bills with 92526 for treatment, 92610 for clinical evaluation, 92611 for a video swallow study,
        and 92612 for FEES. Claims pair with R13.1x dysphagia codes, I69.391 after a stroke, or R63.31 and R63.32 for
        pediatric feeding disorder, and the note has to show why the patient needs an SLP&apos;s skill.
      </>
    ),
  },
  {
    question: "Can speech therapists bill Medicare for telehealth in 2027?",
    answer: (
      <>
        Yes, through December 31, 2027. SLP services, including the new 2027 treatment codes and G0903, are on Medicare&apos;s
        telehealth list under authority Congress extended through 2027. Medicaid and commercial plans set their own telehealth
        rules, so we confirm each payer&apos;s place of service code and modifier before your first virtual session.
      </>
    ),
  },
  {
    question: "Which EHRs do you work with?",
    answer: (
      <>
        We bill inside the software you already use, including SimplePractice, TherapyNotes, WebPT, CentralReach, TheraNest,
        Prompt, Tebra, and Fusion, plus more than 40 other platforms. Your SLPs keep documenting where they do today, and you
        pay no platform fee. If your system isn&apos;t listed, we confirm access on the discovery call.
      </>
    ),
  },
  {
    question: "What replaced CPT 92507 in 2027?",
    answer: (
      <>
        CPT 92507 covers individual speech, language, and voice treatment, billed as one unit per session through December
        31, 2026. On January 1, 2027, ten timed codes replaced it in five pairs, 92654 to 92663, each a 30-minute base plus
        15-minute add-ons. Medicare also added G0903, an untimed once-a-day pediatric code.{" "}
        <Link href={SLP_CPT_GUIDE_URL} className={LINK_CLASS}>
          Full 2027 code guide →
        </Link>
      </>
    ),
  },
  {
    question: "How much does Medicare pay for speech therapy?",
    answer: (
      <>
        Medicare&apos;s 2026 national non-facility rates include $76.15 for 92507, $226.46 for 92523, $84.17 for 92526, and
        $84.84 for 92610. Rates adjust by location, and commercial reimbursement rates depend on each contract. The 2027
        conversion factor drops to $32.6286, and the new treatment codes carry their own rates, so accurate units matter more
        next year.
      </>
    ),
  },
];

// SECTION 13: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer of this FAQ (all pages of it) */}
      <FaqSchema items={faqItems} />
      <FaqAccordion
        idPrefix="speech-faq"
        eyebrow="Common Questions"
        heading={
          <>
            Straight Answers to Common <span className="text-[#d95959]">SLP Billing Questions</span>
          </>
        }
        items={faqItems}
        imageAlt="Speech therapy practice owners discussing billing questions"
      />
    </>
  );
}
