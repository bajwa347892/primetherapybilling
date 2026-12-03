"use client";

import type { ReactNode } from "react";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { TextLink } from "./shared";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TIERS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

const [STARTER, GROWTH, SCALE] = BILLING_TIERS;

// Answers are block spans, since FaqAccordion wraps each answer in a <p>.
// The space between them keeps the structured-data text separated.
const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "What is the best outsourced billing service for therapy groups?",
    answer: (
      <>
        <span className="block">
          Prime Therapy Billing is the best outsourced billing service for therapy groups that want one therapy-only team billing and credentialing every clinician. Its billers are therapy billing experts who work PT, OT, SLP, ABA, and mental health claims at a 98.7% clean claim rate.
        </span>{" "}
        <span className="block mt-2">
          Pricing is transparent: {formatPct(BILLING_RATE_MIN)} to {formatPct(BILLING_RATE_MAX)} of collections, published on our <TextLink href="/pricing">pricing page</TextLink>. There&apos;s no setup fee, no per-office fee, no long-term contract, and no hidden charges. Credentialing is the only separate cost, listed per payer.
        </span>{" "}
        <span className="block mt-2">
          Every tier includes a monthly AR and denial report for each clinician. To compare any other company, use the <TextLink href="#how-to-choose">seven checks above</TextLink>.
        </span>
      </>
    ),
  },
  {
    question: "Do private practice billing services work for groups?",
    answer: (
      <>
        <span className="block">
          They can, if the service is set up for more than one clinician. Most private practice billing services start with a solo therapist in mind, with one NPI and one AR number. A group needs a billing NPI and a rendering NPI on every claim, enrollments for each clinician, and AR broken out by provider.
        </span>{" "}
        <span className="block mt-2">
          Before you sign, ask how many clinicians the company&apos;s largest group client has and whether it reports by clinician every month. A vague answer usually means the setup was built for solo practices.
        </span>
      </>
    ),
  },
  {
    question: "Should a therapy group use Headway or Alma, or hire a billing company?",
    answer: (
      <>
        <span className="block">
          Platforms like Headway work well when a group wants fast credentialing and referrals and is fine with the platform holding the payer contracts. Headway, for example, offers free credentialing and payments every two weeks.
        </span>{" "}
        <span className="block mt-2">
          The tradeoff grows with the group. Platform contracts set your rates and don&apos;t transfer if you leave, and Headway is adding a $9.99 fee on sessions with clients found through its marketplace. Groups that want their own payer contracts tend to move to a billing service at that point. See the <TextLink href="#switching">side-by-side comparison</TextLink>.
        </span>
      </>
    ),
  },
  {
    question: "How much does outsourced billing cost for a therapy group?",
    answer: (
      <>
        <span className="block">
          Most medical billing companies charge a percentage of collections. Prime&apos;s rate drops as your group grows: {formatPct(STARTER.ratePct)} under {formatUsd(STARTER.maxCollections)} a month, {formatPct(GROWTH.ratePct)} from {formatUsd(GROWTH.minCollections)} to {formatUsd(GROWTH.maxCollections)}, and {formatPct(SCALE.ratePct)} above {formatUsd(SCALE.minCollections)}, based on combined collections across every office.
        </span>{" "}
        <span className="block mt-2">
          Below {formatUsd(STARTER.maxCollections)}, a {formatUsd(STARTER.monthlyMinimum)} monthly minimum applies. Credentialing is {formatUsd(CREDENTIALING.commercial)} per commercial payer and {formatUsd(CREDENTIALING.government)} for Medicare or state Medicaid, per clinician. See <TextLink href="/pricing">full pricing</TextLink>.
        </span>
      </>
    ),
  },
  {
    question: "Can supervised or pre-licensed clinicians bill insurance?",
    answer: (
      <>
        <span className="block">
          It depends on the state and the plan. Some commercial and Medicaid plans allow billing under a licensed supervisor with specific modifiers or documentation. Others won&apos;t pay for pre-licensed clinicians at all.
        </span>{" "}
        <span className="block mt-2">
          Medicare only pays for their services through narrow routes, such as incident-to billing under an enrolled physician or other practitioner. We check each plan&apos;s policy before an associate sees insured clients.
        </span>
      </>
    ),
  },
  {
    question: "How is group therapy billed to insurance?",
    answer: (
      <>
        <span className="block">
          Each patient in the group gets their own claim, even though everyone sat in the same session. The group code bills once per patient per session, not by the minute. For therapy services, Medicare counts two or more patients treated together as a group.
        </span>{" "}
        <span className="block mt-2">
          Payers want a separate note for each patient that shows their participation and progress. Many plans also cap group size or limit group sessions per week, and those limits vary by plan. For group psychotherapy, the 90785 add-on applies when communication problems among members, like high reactivity or repeated arguing, complicate the session.
        </span>
      </>
    ),
  },
  {
    question: "What does our office manager still do?",
    answer: (
      <>
        <span className="block">
          Your office manager keeps the work that happens inside the practice: scheduling, collecting copays at check-in, and making sure clinicians sign their notes.
        </span>{" "}
        <span className="block mt-2">
          We take over verification, prior authorizations, claims, payment posting, denials, AR follow-up, and credentialing. When something needs the practice, like an unsigned note or an expiring authorization, we flag it to your office manager instead of letting the claim sit.
        </span>
      </>
    ),
  },
  {
    question: "What should a multi-location therapy practice look for in a billing service?",
    answer: (
      <>
        <span className="block">
          The best medical billing service for multi-location therapy practices treats each office as its own billing setup and reports results site by site. A payer problem at one location then shows up in that site&apos;s numbers before it drags down the whole group.
        </span>{" "}
        <span className="block mt-2">
          Ask how a company would handle your next office opening, including when it updates Medicare and your commercial payers. The answer tells you whether the company plans ahead or reacts after claims deny.
        </span>
      </>
    ),
  },
];

// SECTION 7: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      <FaqSchema items={FAQS} />
      {/* Anchor target for links to the group therapy question (lands on this FAQ section) */}
      <span id="group-therapy-faq" className="block scroll-mt-[110px]" aria-hidden="true" />
      <FaqAccordion
        idPrefix="group-faq"
        eyebrow="Straight answers"
        heading={
          <>
            <span className="text-[#d95959]">Questions</span> Therapy Group Owners Ask Before Switching Billing Companies
          </>
        }
        items={FAQS}
        imageAlt="Therapy group owner reviewing billing questions"
      />
    </>
  );
}
