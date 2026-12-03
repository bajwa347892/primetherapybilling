"use client";

import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BILLING_TIERS, formatPct, formatUsd } from "@/config/pricing";

const [STARTER, GROWTH, SCALE] = BILLING_TIERS;

const faqItems = [
  {
    question: "Is Outsourcing Medical Billing for Psychologists Worth It?",
    answer: (
      <>
        Usually, yes. Outsourcing psychology medical billing services trades a biller&apos;s salary and software for a
        collections-based fee. Prime&apos;s billers work testing and therapy claims daily, with a 98.7% clean claim rate across Prime
        accounts, and you get report-writing hours back.
      </>
    ),
  },
  {
    question: "What Does a Psychology Billing Service Include?",
    answer: (
      <>
        Psychology billing services handle insurance work for testing and therapy: coding, testing prior authorization,
        credentialing, claim submission, payment posting, denial appeals, AR follow-up, and patient statements. Prime adds one
        account manager and a monthly report splitting testing from therapy claims.
      </>
    ),
  },
  {
    question: "How Much Does Outsourced Psychology Billing Cost?",
    answer: (
      <>
        Prime charges a percentage of what your practice collects: {formatPct(STARTER.ratePct)} under {formatUsd(STARTER.maxCollections)} a
        month, {formatPct(GROWTH.ratePct)} up to {formatUsd(GROWTH.maxCollections)}, and {formatPct(SCALE.ratePct)} above that. Below{" "}
        {formatUsd(STARTER.maxCollections)}, a {formatUsd(STARTER.monthlyMinimum)} monthly minimum applies. There&apos;s no setup fee or
        long-term contract.
      </>
    ),
  },
  {
    question: "How Soon Can Prime Start Billing for My Practice?",
    answer: (
      <>
        Claims start going out once onboarding is complete, on a start date you pick. Onboarding covers a signed BAA, EHR access, and
        a review of each psychologist&apos;s enrollment and open testing authorizations, with your account manager handling every step
        of it.
      </>
    ),
  },
  {
    question: "Will Switching Billing Companies Disrupt My Cash Flow?",
    answer: (
      <>
        No. Claims keep going out during the handoff, and Prime lists every open testing authorization with its remaining hours, so
        batteries underway finish inside their approval. Your previous biller keeps the claims it already submitted unless you hand
        them over.
      </>
    ),
  },
  {
    question: "Do You Bill Psychological and Neuropsychological Testing?",
    answer: (
      <>
        Yes. Prime&apos;s psychological testing billing services cover 96130 to 96133 for evaluation, 96136 to 96139 for
        administration, 96146 for one automated test, and 96116 or 96121 for neurobehavioral status exams. See our psychological
        testing CPT codes guide for time rules.
      </>
    ),
  },
  {
    question: "Do You Handle Testing Prior Authorizations?",
    answer: (
      <>
        Yes. Prime files each testing request with required clinical details and tracks hours against every approval. Under
        CMS-0057-F, Medicare Advantage and Medicaid plans must decide most standard requests within seven calendar days.
        Traditional Medicare needs no prior authorization for testing.
      </>
    ),
  },
  {
    question: "Can Prime's Psychologist Billing Services Cover Testing and Therapy?",
    answer: (
      <>
        Yes. Prime&apos;s psychologist billing services run testing and therapy on one account, with both authorizations tracked side
        by side for each patient and payer. Your monthly report shows the two claim types separately, and a single account manager
        covers both.
      </>
    ),
  },
  {
    question: "How Do You Handle Patient Balances for Testing?",
    answer: (
      <>
        Prime&apos;s eligibility and benefits check shows each patient&apos;s deductible, coinsurance, copay, and benefit limits before
        the first session, and patient statements follow payer payment. Uninsured and self-pay patients must get a written Good Faith
        Estimate under the No Surprises Act.
      </>
    ),
  },
  {
    question: "Do You Handle Credentialing for New Psychologists?",
    answer: (
      <>
        Yes. Prime files PECOS enrollment, commercial panel applications, and CAQH ProView updates for each new psychologist, then
        matches the NPPES taxonomy, like 103TC0700X or 103G00000X, to the license. Medicare billing usually reaches back only 30 days
        before the effective date.
      </>
    ),
  },
  {
    question: "Do You Bill Medicare, Medicaid, and Commercial Plans?",
    answer: (
      <>
        Yes, nationwide. Prime bills Medicare, Medicaid managed care, Medicare Advantage, and commercial plans for psychologists.
        Medicare covers psychological testing when results will shape diagnosis or treatment, so Prime checks each record against
        your MAC&apos;s LCD before the claim goes out.
      </>
    ),
  },
  {
    question: "Can Prime Bill Telehealth Testing and Therapy?",
    answer: (
      <>
        Yes. Medicare lists 96130 to 96139 and therapy codes as telehealth services, and Congress extended Medicare&apos;s telehealth
        flexibilities through December 31, 2027. Commercial and Medicaid plans set rules for each test, so Prime applies each
        payer&apos;s POS code and modifier.
      </>
    ),
  },
  {
    question: "Which EHRs Does Prime Work With?",
    answer: (
      <>
        Prime works inside whatever EHR you use, including SimplePractice, TherapyNotes, Valant, and TheraNest. We connect only after
        we sign a BAA. Your staff keeps its current workflow and software, with no migration or change to how your clinicians write
        notes.
      </>
    ),
  },
  {
    question: "How Does Prime Protect My Patient Data?",
    answer: (
      <>
        Prime signs a Business Associate Agreement before anyone opens a record, and access stays limited to the people working your
        account. Psychotherapy notes stay in your EHR, and billers pull only the minimum information each claim needs from your
        records.
      </>
    ),
  },
  {
    question: "How Do I Compare Psychology Medical Billing Companies?",
    answer: (
      <>
        Ask each company how it splits evaluation and administration minutes, applies same-day modifiers, tracks testing hour caps,
        and calculates its first-pass and denial rates. Then confirm it signs a BAA before access and publishes its pricing tiers, as
        Prime does.
      </>
    ),
  },
  {
    question: "What Makes Prime Different From Another Psychology Billing Company?",
    answer: (
      <>
        Prime Therapy Billing is a psychology billing company backed by a therapy-only team, so testing codes are daily work for your
        billers. You get one account manager and a 98.7% clean claim rate across Prime accounts, with pricing tiers published.
      </>
    ),
  },
];

// SECTION 10: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer of this FAQ (all pages of it) */}
      <FaqSchema items={faqItems} />
      <FaqAccordion
        idPrefix="psychology-faq"
        eyebrow="FAQ"
        heading={
          <>
            Common Questions About <span className="text-[#d95959]">Medical Billing for Psychologists</span>
          </>
        }
        items={faqItems}
        imageAlt="Psychology practice owners discussing billing questions"
      />
    </>
  );
}
