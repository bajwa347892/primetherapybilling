"use client";

import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, STANDALONE, formatPct, formatUsd } from "@/config/pricing";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "What do your prior authorization services cover for therapy practices?",
    answer: (
      <>
        They cover an authorization from the plan check through every renewal, for PT, OT, SLP, ABA, and mental health practices.
        At Prime Therapy Billing, our prior authorization services confirm the plan&apos;s rule, file the request with the right
        reviewer, count visits and units, and send the reauthorization. If a plan denies the request, we set up the peer-to-peer
        and file the appeal.
      </>
    ),
  },
  {
    question: "How much does outsourced prior authorization cost?",
    answer: (
      <>
        Prime Therapy Billing charges {formatUsd(STANDALONE.priorAuth)} per prior authorization and{" "}
        {formatUsd(STANDALONE.priorAuthAba)} per ABA authorization when billing stays in-house, with a{" "}
        {formatUsd(STANDALONE.monthlyMinimum)} monthly minimum. On full therapy RCM at {formatPct(BILLING_RATE_MIN)} to{" "}
        {formatPct(BILLING_RATE_MAX)} of collections, authorizations are included, with ABA covered up to {perBcbaPerMonth} per
        BCBA a month, then {formatUsd(overageEach)} each.
      </>
    ),
  },
  {
    question: "Does Medicare require prior authorization for physical therapy, and do you handle it?",
    answer: (
      <>
        Yes, we handle it wherever the plan requires it. Traditional Medicare doesn&apos;t use prior authorization for outpatient
        therapy, and its WISeR model leaves therapy out. Medicare Advantage is where the work is, since many plans review therapy,
        including UnitedHealthcare&apos;s and Humana&apos;s. Prime Therapy Billing confirms each patient&apos;s Medicare
        type before the first visit and files only where the plan needs a request.
      </>
    ),
  },
  {
    question: "Can you handle UnitedHealthcare Medicare Advantage prior authorization for therapy?",
    answer: (
      <>
        Yes. UnitedHealthcare Medicare Advantage reviews outpatient therapy through its provider portal, managed in
        Optum&apos;s systems, and Prime Therapy Billing files those requests after the initial evaluation. For a new patient, the
        first six visits within eight weeks skip clinical review, but the request is still due within 14 calendar days of
        starting care. We check each plan&apos;s exceptions, since Dual Complete and some others are excluded.
      </>
    ),
  },
  {
    question: "How long does prior authorization take when you handle it?",
    answer: (
      <>
        That depends on the plan&apos;s clock, and we track each one. Medicare Advantage plans and Medicaid and CHIP programs must
        decide standard requests within 7 calendar days and expedited ones within 72 hours, with possible extensions. For employer
        plans, federal claim rules usually give the plan 15 days on a non-urgent request. Some states, such as Washington, set
        shorter clocks for fully insured plans. Prime Therapy Billing logs every request against its plan&apos;s due date.
      </>
    ),
  },
  {
    question: "How do you handle ABA authorizations and reauthorizations?",
    answer: (
      <>
        Prime Therapy Billing starts with the assessment, which many plans, TRICARE included, approve separately. Treatment units
        come next, tracked per code, and many plans approve them in six-month periods. Each renewal goes in with a revised
        treatment plan inside the payer&apos;s window. Every state has taken some action to require autism coverage in
        state-regulated plans, though self-funded employer plans aren&apos;t bound by those rules. More on our{" "}
        <Link href="/specialities/aba-therapy-billing" className={LINK_CLASS}>
          ABA billing services
        </Link>
        .
      </>
    ),
  },
  {
    question: "Do you handle prior authorization for mental health practices?",
    answer: (
      <>
        Yes, wherever a client&apos;s plan requires it. Some plans review outpatient mental health after a set visit count, and
        some states route Medicaid behavioral health to a separate plan. Prime Therapy Billing reviews every client&apos;s plan
        before the first session and files with the right one. If a plan seems to limit mental health care more than comparable
        medical care, we request its medical necessity criteria, which parity law lets in-network providers ask for. More on our{" "}
        <Link href="/specialities/mental-health-billing-services" className={LINK_CLASS}>
          mental health billing services
        </Link>
        .
      </>
    ),
  },
  {
    question: "What do you do when a patient's authorization expires or the visits run out?",
    answer: (
      <>
        We flag each patient before the last approved visit, so the reauthorization goes in first. Sessions past the approved
        number or end date usually come back denied unless the plan approves them after the fact, and many plans won&apos;t. On
        UnitedHealthcare Medicare Advantage, a claim denied for a late request can&apos;t be billed to the patient. If sessions
        already went past an approval, Prime Therapy Billing&apos;s denial team works those claims.
      </>
    ),
  },
  {
    question: "Can you appeal a denied prior authorization?",
    answer: (
      <>
        Yes, and Prime Therapy Billing files it as the patient&apos;s representative, with your clinician on any peer-to-peer
        call. In Medicare Advantage, the patient has 60 days from receiving the notice to ask for reconsideration. The plan then
        has 30 days to decide, or 72 hours if expedited. If it upholds the denial, the case moves to an independent review entity
        automatically. Commercial appeals follow the member&apos;s 180-day window or your contract&apos;s. Claim denials go to{" "}
        <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
          denial management
        </Link>
        .
      </>
    ),
  },
  {
    question: "Can you handle authorizations if our billing stays in-house?",
    answer: (
      <>
        Yes. Prime Therapy Billing offers prior authorization outsourcing on its own while your team or another company keeps
        billing. It starts with a signed BAA, then we work in your EHR, such as WebPT, CentralReach, SimplePractice, or
        TherapyNotes, and in the payer portals under your practice&apos;s account. Rehab groups with several locations get one
        tracker across every clinic, the same way our{" "}
        <Link href="/group-practices" className={LINK_CLASS}>
          group practice billing
        </Link>{" "}
        works.
      </>
    ),
  },
  {
    question: "Which payer portals and reviewers do you submit through?",
    answer: (
      <>
        Whichever one the patient&apos;s plan names. That includes the UnitedHealthcare Provider Portal for Optum&apos;s
        therapy reviews, Cohere Health for Humana Medicare Advantage therapy, RadMD for Evolent programs, and state Medicaid
        portals. Prime Therapy Billing submits on your practice&apos;s behalf and isn&apos;t affiliated with any reviewer. Our{" "}
        <Link href="/insurance-verification-for-therapists" className={LINK_CLASS}>
          insurance verification
        </Link>{" "}
        team confirms the reviewer before the first visit.
      </>
    ),
  },
  {
    question: "Can you tell if our practice qualifies for a gold card exemption?",
    answer: (
      <>
        We can show how close you are, and the plan makes the call. Prime Therapy Billing&apos;s monthly report shows your approval
        rate by payer and service. Texas exempts a provider, therapists included, from prior authorization on a specific service
        with state-regulated plans. The bar is at least five requests for that service, with 90% or more approved over a 12-month
        evaluation. Wyoming&apos;s program also reaches any licensed provider, and most self-funded employer plans fall outside
        both.
      </>
    ),
  },
  {
    question: "What is prior authorization in medical billing?",
    answer: (
      <>
        Prior authorization is a health plan&apos;s approval, given before care, that a service is medically necessary and
        covered. Payers also call it preauthorization or precertification. In revenue cycle management (RCM), it sits after
        insurance verification and before the claim, and the approval number usually goes on the claim. Prime Therapy Billing
        handles it alongside billing for therapy practices, so the approval number on the claim matches the one on file.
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
        idPrefix="prior-auth-faq"
        eyebrow="Before You Decide"
        heading={
          <>
            What Therapists Ask Before Handing Off <span className="text-[#d95959]">Prior Authorization</span>
          </>
        }
        items={faqItems}
        imageAlt="Therapy practice owners discussing prior authorization questions"
      />
    </>
  );
}
