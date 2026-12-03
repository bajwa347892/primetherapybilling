"use client";

import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TIERS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";
import { SLP_CPT_GUIDE_URL, SLP_CPT_GUIDE_READY } from "./CptCodes";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  // ---- Page 1: buyer intent, the four the accordion shows by default ----
  {
    question: "How much do speech therapy billing services cost?",
    answer: (
      <>
        {`Prime Therapy Billing's speech therapy billing services cost a percentage of monthly collections, from ${formatPct(BILLING_RATE_MAX)} under $40,000 a month down to ${formatPct(BILLING_RATE_MIN)} above $150,000, with a ${formatUsd(BILLING_TIERS[0].monthlyMinimum)} monthly minimum on the Starter tier. You pay on what's collected. Every tier covers verification, prior authorizations, claims, denials, AR follow-up, patient statements, and reporting, with no setup fee. `}
        <Link href="/pricing" className={LINK_CLASS}>
          View Full Pricing &rarr;
        </Link>
      </>
    ),
  },
  {
    question: "What is included in speech therapy billing services?",
    answer: (
      <>
        {`Speech therapy billing services from Prime Therapy Billing cover the full claim cycle: eligibility checks and prior authorizations, charge entry with GN and the 2027 timed codes, claim scrubbing, ERA posting, denial appeals, AR follow-up, patient statements, and monthly reporting. One dedicated specialist owns your account, and credentialing is priced separately from ${formatUsd(CREDENTIALING.commercial)} per payer.`}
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
    question: "How do I switch speech therapy billing companies without losing old claims?",
    answer: (
      <>
        Your old AR stays in play. Prime Therapy Billing audits the backlog at kickoff and works claims still inside timely
        filing first, since Medicare allows 12 months from the date of service. Claims keep going out during the handover, so
        there is no month with nothing billed, and nothing writes off without your sign-off.
      </>
    ),
  },

  // ---- Page 2: qualification questions, still commercial ----
  {
    question: "Can you handle SLP credentialing too?",
    answer: (
      <>
        Yes. Our credentialing team enrolls each SLP with every payer, and billing begins as soon as approval lands, with held
        sessions billed back to the effective date. Your dedicated specialist covers both, so nothing falls between two
        teams.{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
          Insurance credentialing for therapists &rarr;
        </Link>
      </>
    ),
  },
  {
    question: "Which EHRs do you work with?",
    answer: (
      <>
        Billing runs inside the software you already use, including SimplePractice, TherapyNotes, WebPT, CentralReach,
        TheraNest, Prompt, Tebra, and Fusion, plus more than 40 other platforms. Your SLPs keep documenting where they do
        today, and you pay no platform fee. If your system isn&apos;t listed, we confirm access on the discovery call.
      </>
    ),
  },
  {
    question: "Do you bill dysphagia and pediatric feeding therapy?",
    answer: (
      <>
        Yes. Swallowing care bills with 92526 for treatment, 92610 for clinical evaluation, 92611 for a video swallow study,
        and 92612 for FEES. Claims pair with R13.11 to R13.14 dysphagia codes, I69.391 after a stroke, or R63.31 and R63.32
        for pediatric feeding disorder, and the note has to show why the patient needs an SLP&apos;s skill.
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

  // ---- Page 3: the informational answers most likely to be quoted by AI search ----
  {
    question: "What replaces CPT 92507 in 2027?",
    answer: (
      <>
        Ten timed codes, 92654 to 92663, replace CPT 92507 on January 1, 2027, in five pairs of a 30-minute base code plus
        15-minute add-ons. 92507 stays billable as one unit per session through December 31, 2026. Medicare is also adding
        G0903, an untimed once-a-day pediatric code.{" "}
        {SLP_CPT_GUIDE_READY && (
          <Link href={SLP_CPT_GUIDE_URL} className={LINK_CLASS}>
            Full 2027 code guide &rarr;
          </Link>
        )}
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
    question: "Can speech therapists bill Medicare for telehealth in 2027?",
    answer: (
      <>
        Yes, through December 31, 2027. CMS added the ten new SLP treatment codes and G0903 to the permanent Medicare
        telehealth list, while SLPs&apos; authority to bill as distant site practitioners runs under the extension Congress
        set through 2027. Medicaid and commercial plans set their own rules, so Prime Therapy Billing confirms each
        payer&apos;s place of service code and modifier first.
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
