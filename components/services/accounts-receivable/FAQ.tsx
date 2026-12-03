"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, STANDALONE, formatPct, formatUsd } from "@/config/pricing";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const PCT = `${STANDALONE.oldArRecoveryPctOfRecovered}%`;
const MINIMUM = formatUsd(STANDALONE.oldArProjectMinimum);
// Recoveries up to this amount are covered by the project minimum ($150 / 4% = $3,750)
const MINIMUM_COVERS = formatUsd(STANDALONE.oldArProjectMinimum / (STANDALONE.oldArRecoveryPctOfRecovered / 100));

// Cost and claim-age questions lead (the commercial questions, on the first page of four). Each answer opens with the
// direct answer and stays within 50 words, so AI tools can quote it whole. Prices come from config/pricing.ts.
const faqItems = [
  {
    question: "What does it cost to clean up a therapy billing backlog?",
    answer: (
      <>
        A backlog cleanup costs {PCT} of each payment Prime Therapy Billing recovers, with a {MINIMUM} project minimum that covers
        recoveries up to {MINIMUM_COVERS}. There&apos;s no setup fee. On full therapy RCM at {formatPct(BILLING_RATE_MIN)} to{" "}
        {formatPct(BILLING_RATE_MAX)} of collections, old AR is worked at that same rate.
      </>
    ),
  },
  {
    question: `Does the ${PCT} rate go up for claims over 120 days old?`,
    answer: (
      <>
        No. Prime Therapy Billing charges the same {PCT} on a payment from a 45-day-old claim as on one from an 11-month-old claim.
        Age changes the odds of recovery instead, because each payer&apos;s filing limit and appeal window keeps running.
      </>
    ),
  },
  {
    question: "Can we hire you only for the backlog and keep our billing in-house?",
    answer: (
      <>
        Yes. Your in-house biller or current billing company keeps submitting new claims while Prime Therapy Billing works the
        backlog. A cutoff date agreed up front gives each claim one owner. When the cleanup ends, you can keep your setup or move
        ongoing AR follow-up to us.
      </>
    ),
  },
  {
    question: "Can you take over AR from our old billing company?",
    answer: (
      <>
        Yes, and timing matters. Before your old company&apos;s access ends, we save the 277CA acceptance report for each open
        claim. Many payers, UnitedHealthcare among them, ask for that kind of proof of timely filing. On full therapy RCM,
        inherited AR is then worked at your regular billing rate.
      </>
    ),
  },
  {
    question: "What's included in accounts receivable management services for therapists?",
    answer: (
      <>
        Accounts receivable management services for therapists handle the money a practice hasn&apos;t collected: unbilled
        sessions, rejected or unanswered claims, aged AR, and patient balances. Prime Therapy Billing checks rejections daily and
        reviews aging weekly. Denials go to our{" "}
        <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
          denial team
        </Link>
        . Hire us for ongoing AR or a one-time cleanup.
      </>
    ),
  },
  {
    question: "How do you clean up a therapy billing backlog?",
    answer: (
      <>
        Sorting comes first. Prime Therapy Billing lists every unpaid claim and unbilled session. Each falls into one of four
        groups: unbilled, unanswered, older than 120 days, or denied. Filing and appeal deadlines set the order, and anything past
        every deadline is logged with its cause for your write-off decision.
      </>
    ),
  },
  {
    question: "Can I still bill insurance for therapy sessions from months ago?",
    answer: (
      <>
        Often, yes, if the session is still inside the payer&apos;s filing limit. Medicare allows 12 months from the date of
        service, and Medicaid fee-for-service caps it at 12 months. Commercial and managed care contracts often allow 90 days.
        Prime Therapy Billing bills each session once its note is signed.
      </>
    ),
  },
  {
    question: "Will a backlog cleanup slow down our current claims?",
    answer: (
      <>
        It shouldn&apos;t. Old and new claims sit in separate work queues, so new claims keep their daily rejection checks and
        weekly aging review. When the same payer problem shows up in both, like an outdated member ID, Prime Therapy Billing fixes
        it once for every claim it touches.
      </>
    ),
  },
  {
    question: "Why do our therapy claims sit in Submitted status for weeks?",
    answer: (
      <>
        Often the payer never accepted them. A claim rejected for a wrong member ID or missing NPI lands on the 277CA or rejection
        report, never the ERA. Your EHR may still say Submitted. Prime Therapy Billing reads those reports daily and resubmits each
        fixed claim inside the filing limit.
      </>
    ),
  },
  {
    question: "How long does a backlog cleanup take?",
    answer: (
      <>
        It depends on the backlog&apos;s size and the payers holding it. The free backlog review ends with a plan, and work starts
        with claims closest to a filing or appeal deadline. Payers answer at their own pace, and your monthly report keeps a
        running count of what&apos;s left.
      </>
    ),
  },
  {
    question: "Do you clean up ABA billing backlogs?",
    answer: (
      <>
        Yes. ABA backlogs often hold sessions past the authorized units or end date, so each one gets checked against its
        authorization first. Our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization
        </Link>{" "}
        specialists request retro-authorization for overages where the plan allows it. In states that apply EVV to ABA, each
        claim&apos;s EVV record gets matched too.
      </>
    ),
  },
  {
    question: "Can you help a mental health practice that's behind on billing?",
    answer: (
      <>
        Yes. Solo clinicians often fall behind because sessions come before billing. Prime Therapy
        Billing works inside your current system, such as SimplePractice or TherapyNotes, and lists sessions still waiting on a
        note. If a plan sends{" "}
        <Link href="/specialities/mental-health-billing-services" className={LINK_CLASS}>
          mental health claims
        </Link>{" "}
        to a separate company, we bill that company directly.
      </>
    ),
  },
  {
    question: "How do you work physical therapy AR over 90 days, including Medicare?",
    answer: (
      <>
        <Link href="/specialities/physical-therapy-billing" className={LINK_CLASS}>
          Physical therapy AR
        </Link>{" "}
        over 90 days usually mixes comp and auto cases, visits over plan limits, Medicare claims, and open denials. A
        processed Medicare claim can be reopened within a year of the initial determination or appealed within 120 days of
        it. Claims Medicare never accepted have no appeal rights.
      </>
    ),
  },
  {
    question: "How will six-month Medicaid renewals in 2027 affect therapy AR?",
    answer: (
      <>
        Expect more mid-treatment coverage gaps. Starting in 2027, most Medicaid expansion adults move from yearly to six-month
        renewals. Retroactive coverage shrinks too, to one month for expansion adults and two for most others. Prime Therapy
        Billing checks coverage at each renewal and rebills any month retroactive coverage reaches.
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
        idPrefix="ar-faq"
        eyebrow="Money Still Owed"
        heading={
          <>
            <span className="text-[#d95959]">Therapy AR and Backlog</span> Questions, From Cost to Claim Age
          </>
        }
        items={faqItems}
        imageAlt="Therapy practice owners discussing accounts receivable questions"
      />
    </>
  );
}
