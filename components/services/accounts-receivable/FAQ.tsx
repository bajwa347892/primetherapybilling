"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "What's included in accounts receivable management services for therapists?",
    answer: (
      <>
        Accounts receivable management services for therapists handle the money a practice hasn&apos;t collected yet: unbilled
        sessions, rejected or unanswered claims, aged AR, and patient balances. Prime Therapy Billing works that AR on a set
        routine of daily rejection checks, a weekly aging review, a day 60 filing-limit check, and a monthly report. Denials are
        worked by our{" "}
        <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
          denial team
        </Link>
        . Practices can bring us in for ongoing AR or a one-time backlog cleanup.
      </>
    ),
  },
  {
    question: "How do you clean up a therapy billing backlog?",
    answer: (
      <>
        We sort the backlog by deadline before working a single claim. Prime Therapy Billing starts by listing every unpaid claim
        and unbilled session across your systems. Each falls into one of four groups: unbilled, unanswered, older than 120 days,
        or denied. Filing and appeal deadlines set the order of work, and anything past every deadline is logged with its cause
        for your write-off decision.
      </>
    ),
  },
  {
    question: "Can I still bill insurance for therapy sessions from months ago?",
    answer: (
      <>
        Often, yes, if the session is still inside the payer&apos;s filing limit. Medicare gives you 12 months after the date of
        service, and Medicaid fee-for-service programs can&apos;t allow more than 12 months. Managed care and commercial plans set
        limits in your contract, and 90 days is common for in-network practices. Prime Therapy Billing bills those sessions in
        deadline order once each note is signed.
      </>
    ),
  },
  {
    question: "Can we hire you only for the backlog and keep our billing in-house?",
    answer: (
      <>
        Yes. Your in-house biller or current billing company keeps submitting new claims while Prime Therapy Billing works the
        backlog. Before we start, we agree on a cutoff date, so each claim has one owner. Once the cleanup ends, you can keep
        your setup as it is or move ongoing AR follow-up to us.
      </>
    ),
  },
  {
    question: "Will a backlog cleanup slow down our current claims?",
    answer: (
      <>
        It shouldn&apos;t. Old and new claims sit in separate work queues, so new claims keep their daily rejection checks and
        weekly aging review. The backlog gets worked in deadline order alongside them. When the same payer problem shows up in
        both, like an outdated member ID, Prime Therapy Billing fixes it once for old and new claims alike.
      </>
    ),
  },
  {
    question: "Why do our therapy claims sit in Submitted status for weeks?",
    answer: (
      <>
        Often the payer never accepted them. A claim rejected for a mismatched member ID or a missing NPI lands on the 277CA or
        your clearinghouse&apos;s rejection report, never on the ERA. Your EHR may still show it as Submitted. Prime Therapy
        Billing reads those reports daily and resubmits fixed claims inside the filing limit, while accepted claims get a
        276/277 status check after 30 days.
      </>
    ),
  },
  {
    question: "Can you take over AR from our old billing company?",
    answer: (
      <>
        Yes, and timing matters. Before your old company&apos;s access ends, we save the 277CA acceptance report for each open
        claim. Many payers treat it as proof the claim was filed on time. UnitedHealthcare, for example, asks for proof the
        claim was received and accepted. A 999 only confirms the file&apos;s format was readable. After that, Prime Therapy
        Billing sorts the inherited AR by deadline and works it like any backlog.
      </>
    ),
  },
  {
    question: "How long does a backlog cleanup take?",
    answer: (
      <>
        It depends on the size of the backlog and on which payers hold it. Prime Therapy Billing gives you a plan after the free
        backlog review, and work starts with the claims closest to a filing or appeal deadline. Payers answer at their own pace,
        so some claims close quickly and others need an appeal. Your monthly report keeps a running count of what&apos;s left.
      </>
    ),
  },
  {
    question: "Do you clean up ABA billing backlogs?",
    answer: (
      <>
        Yes. ABA backlogs often include sessions that ran over the authorized units or past the auth&apos;s end date. Prime
        Therapy Billing checks every session against its authorization before refiling. Our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization
        </Link>{" "}
        specialists take the overages and request retro-authorization from plans that allow it. Where your state applies EVV to
        ABA, each claim&apos;s EVV record gets matched too.
      </>
    ),
  },
  {
    question: "Can you help a mental health practice that's behind on billing?",
    answer: (
      <>
        Yes. Solo clinicians often fall behind because sessions come first and billing waits for the evening. Prime Therapy
        Billing works inside your current system, such as SimplePractice or TherapyNotes. Sessions waiting on a note get listed
        for you, and the rest go out in deadline order. If a client&apos;s plan sends{" "}
        <Link href="/mental-health-billing-services" className={LINK_CLASS}>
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
        <Link href="/physical-therapy-billing" className={LINK_CLASS}>
          Physical therapy AR
        </Link>{" "}
        over 90 days tends to mix comp and auto cases, visits past a plan&apos;s limit, Medicare claims, and open denials. Prime
        Therapy Billing gives each type its own route. A processed Medicare claim can be reopened for one year from the initial
        determination, or appealed by redetermination within 120 days of the notice. Claims Medicare never accepted carry no
        appeal rights and must be filed within one year of the date of service.
      </>
    ),
  },
  {
    question: "How will six-month Medicaid renewals in 2027 affect therapy AR?",
    answer: (
      <>
        They&apos;re likely to cause more coverage gaps in the middle of treatment. Starting with renewals on or after January 1,
        2027, most adults covered through Medicaid expansion move from yearly to six-month renewals. Retroactive coverage also
        shrinks that year, to one month for expansion adults and two months for most other enrollees. Prime Therapy Billing
        confirms coverage around each renewal date and rebills a lapsed month if retroactive coverage applies.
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
        eyebrow="Before You Call"
        heading={
          <>
            Questions Therapists Ask About <span className="text-[#d95959]">AR and Billing Backlogs</span>
          </>
        }
        items={faqItems}
        imageAlt="Therapy practice owners discussing accounts receivable questions"
      />
    </>
  );
}
