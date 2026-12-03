"use client";

import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BEFORE_APPROVAL_ID } from "./constants";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "How long does it take to get a new therapy practice in network?",
    answer: (
      <>
        It depends on the payer and your state. Medicare and Medicaid usually follow set processing timelines. Commercial plans can
        take several months, and longer when a panel is deciding whether it needs more providers in your area. Your launch plan
        gives a realistic timeline for each payer, so you can pick an opening date that matches when you can actually bill.
      </>
    ),
  },
  {
    question: "What do I need before I can apply to insurance panels?",
    answer: (
      <>
        Start with an active state license, a malpractice policy, an NPI, and a practice address. Most payers also ask for an
        attested CAQH profile, which needs re-attesting every 120 days (180 in Illinois), plus a bank letter for direct deposit.
        PMHNPs need a DEA registration too. Prime collects it all through one short document list.
      </>
    ),
  },
  {
    question: "Do I need an LLC and a Type 2 NPI to start a therapy practice?",
    answer: (
      <>
        Not always. A solo therapist billing as a sole proprietor can contract under an individual Type 1 NPI. Once you form an LLC
        or corporation and bill as that entity, the practice needs its own Type 2 NPI, and payers usually contract with the
        entity. Your accountant or attorney should advise on the entity itself. Prime handles the NPI and payer setup that follows.
      </>
    ),
  },
  {
    question: "Can I see clients before I'm credentialed?",
    answer: (
      <>
        Yes, in most cases, as long as there&apos;s a plan for how each session gets billed. Medicare can usually pay for services
        up to 30 days before your effective date. Commercial sessions before a contract starts are typically billed as self-pay or
        out-of-network, with a Good Faith Estimate for self-pay clients.{" "}
        <a href={`#${BEFORE_APPROVAL_ID}`} className={LINK_CLASS}>
          See how Prime handles the gap →
        </a>
      </>
    ),
  },
  {
    question: "How much do Prime's therapy practice startup services cost?",
    answer: (
      <>
        Credentialing is {formatUsd(CREDENTIALING.commercial)} per commercial payer application and{" "}
        {formatUsd(CREDENTIALING.government)} per government payer application, quoted in your launch plan before anything is filed.
        For example, a solo therapist joining Medicare, Medicaid, and four commercial plans would pay{" "}
        {formatUsd(2 * CREDENTIALING.government + 4 * CREDENTIALING.commercial)} in credentialing fees. Billing setup carries no extra fee. Ongoing billing rates are on the{" "}
        <Link href="/pricing" className={LINK_CLASS}>
          pricing page →
        </Link>
      </>
    ),
  },
  {
    question: "Which insurance plans should a new practice join first?",
    answer: (
      <>
        Start with the plans your future clients carry and whose panels are open for your license. Prime checks panel status in
        your area before filing anything and sets the order around the client mix you expect. PT, OT, and SLP practices that see
        many older adults often put Medicare early in that order.
      </>
    ),
  },
  {
    question: "Can LPCs and LMFTs enroll in Medicare?",
    answer: (
      <>
        Yes. Since January 1, 2024, Medicare has enrolled licensed marriage and family therapists as MFTs and licensed professional
        counselors as mental health counselors. You&apos;ll need a state license and you&apos;ll need to meet CMS&apos;s education
        and supervised-experience requirements. Prime files your enrollment in PECOS under the right specialty and taxonomy code,
        then sets up your claims to match.
      </>
    ),
  },
  {
    question: "Should I join a credentialing platform instead of contracting with payers directly?",
    answer: (
      <>
        That depends on how much control you want over your practice. Some platforms credential therapists under their own group
        contracts, so the payer relationship and rates sit with the platform, and leaving can mean credentialing again from
        scratch. Prime credentials you under your own NPI and practice, so every contract you sign stays yours.
      </>
    ),
  },
  {
    question: "Does Prime handle billing after my practice launches?",
    answer: (
      <>
        Yes. As each payer goes live, your claims move into Prime&apos;s therapy billing service, worked by the same team that set
        up your payers. Claims and denials stay with people who already know your contracts. If you&apos;d rather keep billing
        in-house, Prime hands a complete payer setup to your team instead. Billing comes with no long-term contract.
      </>
    ),
  },
];

// SECTION 9: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer of this FAQ (all pages of it) */}
      <FaqSchema items={faqItems} />
      <FaqAccordion
        idPrefix="startup-faq"
        eyebrow="Startup FAQ"
        heading={
          <>
            <span className="text-[#d95959]">Therapy Practice Startup</span> Questions, Answered
          </>
        }
        items={faqItems}
        imageAlt="Therapists discussing questions about starting a therapy practice"
      />
    </>
  );
}
