"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, STANDALONE, formatPct, formatUsd } from "@/config/pricing";
import { COMPANY_STATS } from "@/config/stats";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

// Prices come from config/pricing.ts, so these answers and the FAQPage schema follow any price change
const PCT = `${STANDALONE.denialManagementPctOfRecovered}%`;
const MINIMUM = formatUsd(STANDALONE.monthlyMinimum);
// Recoveries below this bill at the monthly minimum, since the percentage fee would fall under it
const MINIMUM_BREAKEVEN = formatUsd(Math.round((STANDALONE.monthlyMinimum * 100) / STANDALONE.denialManagementPctOfRecovered));

// Order matters: FaqAccordion shows four questions before a click, so the four buying questions come first.
// Each answer opens with the company name and the figure, so it reads correctly when quoted on its own.
const faqItems = [
  {
    question: "How much do denial management services for therapists cost?",
    answer: (
      <>
        Prime Therapy Billing charges {PCT} of recovered payments for standalone denial management, with a {MINIMUM} monthly
        minimum and no setup fee. On a full billing plan at {formatPct(BILLING_RATE_MIN)} to {formatPct(BILLING_RATE_MAX)} of
        collections, denial work costs nothing extra, including denials a previous biller left open.
      </>
    ),
  },
  {
    question: "What do denial management services for therapists include?",
    answer: (
      <>
        Prime Therapy Billing&apos;s denial management covers every therapy claim that comes back unpaid. That means reading CARC
        and RARC codes, correcting coding errors, appealing authorization and medical necessity denials, and requesting external
        review. Each cause gets fixed at its source, and a monthly report shows what was recovered.
      </>
    ),
  },
  {
    question: "Can you work our denials if our billing stays in-house?",
    answer: (
      <>
        Yes. Prime Therapy Billing&apos;s standalone denial management lets you keep submitting claims in-house and send us only
        the denials, at {PCT} of what we recover. Our team works from your remittances and payer portals. If you later move full
        billing to us, the same team takes it on.
      </>
    ),
  },
  {
    question: "Is there a long-term contract or a termination fee?",
    answer: (
      <>
        No. Prime Therapy Billing&apos;s denial management runs month to month, and you can cancel with 30 days&apos; notice and
        no termination fee. Each month you get a report of dollars recovered and appeals pending, plus a call with your dedicated
        specialist to review it.
      </>
    ),
  },
  {
    question: "Do you charge to work denials our previous billing company left behind?",
    answer: (
      <>
        Not on a full billing plan. Prime Therapy Billing works denials a previous biller left open at no extra fee, as long as
        the payer&apos;s appeal or reopening window is still open. Practices that only outsource denials pay {PCT} of what we
        recover.
      </>
    ),
  },
  {
    question: "Do I pay if a denied claim is never recovered?",
    answer: (
      <>
        No percentage fee applies to a denial that stays unpaid, because Prime Therapy Billing&apos;s {PCT} comes only from
        money the payer pays. Standalone accounts still carry the {MINIMUM} monthly minimum, so a month that recovers less than{" "}
        {MINIMUM_BREAKEVEN} bills at {MINIMUM}.
      </>
    ),
  },
  {
    question: "What makes Prime Therapy Billing different from a general billing company?",
    answer: (
      <>
        Prime Therapy Billing works only with therapy practices, so therapy denials are the whole job for our team. That covers
        PT, OT, speech, ABA, and mental health, from Medicare KX threshold appeals to ABA authorization disputes. Each practice
        also gets a dedicated specialist who knows its payers.
      </>
    ),
  },
  {
    question: "Can you work our older denials?",
    answer: (
      <>
        Yes. Prime Therapy Billing works older therapy denials while the payer&apos;s window is still open, starting with those
        nearest their deadlines. Medicare allows a reopening within one year of the initial determination, and commercial windows
        vary by contract. Unpaid claims with no denial go to our{" "}
        <Link href="/therapy-accounts-receivable-management" className={LINK_CLASS}>
          AR follow-up team
        </Link>
        .
      </>
    ),
  },
  {
    question: "Do you handle Medicare therapy denials?",
    answer: (
      <>
        Yes. Prime Therapy Billing appeals Medicare and Medicare Advantage denials. The KX threshold is $2,480 in 2026
        for PT and speech combined, with a separate $2,480 for OT. Redeterminations go in within 120 days, and upheld denials go
        to reconsideration. Medicare Advantage plans must generally follow Original Medicare&apos;s coverage criteria.
      </>
    ),
  },
  {
    question: "Why do physical therapy claims get denied?",
    answer: (
      <>
        Physical therapy claims usually deny over visit limits, authorizations, missing GP modifiers, or Medicare&apos;s KX
        threshold. In Prime Therapy Billing&apos;s{" "}
        <Link href="/specialities/physical-therapy-billing" className={LINK_CLASS}>
          physical therapy denial management
        </Link>
        , a missing modifier gets a corrected claim, and a missing KX on a Medicare claim gets a reopening or redetermination.
      </>
    ),
  },
  {
    question: "Why do occupational therapy claims get denied?",
    answer: (
      <>
        <Link href="/specialities/occupational-therapy-billing-services" className={LINK_CLASS}>
          Occupational therapy claims
        </Link>{" "}
        often deny over a missing GO modifier, the separate OT threshold, CO modifiers not paired with GO, or habilitative visits
        billed under the rehab benefit. Prime Therapy Billing fixes the modifier pairing and tracks each patient&apos;s OT
        threshold apart from PT and speech.
      </>
    ),
  },
  {
    question: "Why do speech therapy claims get denied?",
    answer: (
      <>
        <Link href="/specialities/speech-therapy-billing-services" className={LINK_CLASS}>
          Speech therapy denials
        </Link>{" "}
        tend to come from a missing GN modifier or thin documentation for dysphagia care. Some plans also exclude developmental
        delays, and Medicare patients share one KX threshold across speech and PT. Prime Therapy Billing checks habilitative
        coverage before appealing and builds dysphagia appeals around the swallow study.
      </>
    ),
  },
  {
    question: "How do you handle ABA claim denials?",
    answer: (
      <>
        Prime Therapy Billing&apos;s{" "}
        <Link href="/specialities/aba-therapy-billing" className={LINK_CLASS}>
          ABA denial management
        </Link>{" "}
        starts by matching the claim to the authorization&apos;s units and dates. Credential modifiers and RBT rendering rules
        change by payer, so we correct each claim to that plan&apos;s policy. When an auth lapsed before the session, we request
        retro-authorization if the plan accepts one.
      </>
    ),
  },
  {
    question: "How do you appeal denied mental health claims?",
    answer: (
      <>
        Prime Therapy Billing appeals{" "}
        <Link href="/specialities/mental-health-billing-services" className={LINK_CLASS}>
          mental health claim denials
        </Link>{" "}
        by matching the clinician&apos;s notes to the plan&apos;s medical necessity criteria. Federal parity law requires plans
        to share those criteria on request. Before appealing, we check telehealth place of service codes and whether a behavioral
        health carve-out should have received the claim.
      </>
    ),
  },
  {
    question: "Do you work inside our EHR?",
    answer: (
      <>
        Yes. Prime Therapy Billing works in {COMPANY_STATS.ehrSystems} EHR systems, including SimplePractice, TherapyNotes, WebPT,
        CentralReach, TheraNest, Prompt, Tebra, and Fusion. Denial notes and appeal status stay where your team already looks.
        Tell us which system you use, and we&apos;ll confirm access during onboarding.
      </>
    ),
  },
  {
    question: "How do you protect patient data?",
    answer: (
      <>
        Prime Therapy Billing signs a business associate agreement (BAA) before seeing any patient information. Our team then
        works inside your systems and payer portals under the access you grant. The audit form on this page asks for practice
        details only, so nothing sensitive changes hands before the BAA.
      </>
    ),
  },
  {
    question: "What is denial management in medical billing?",
    answer: (
      <>
        Denial management in medical billing means finding why a payer denied a claim, then correcting or appealing it before the
        deadline and fixing the cause. In therapy billing, that includes Medicare&apos;s KX threshold, the 8-minute rule, the GP,
        GN, and GO modifiers, and ABA authorization units.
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
        idPrefix="denial-faq"
        eyebrow="Before You Sign"
        heading={
          <>
            <span className="text-[#d95959]">Denial Management</span> Questions From Therapy Practices
          </>
        }
        items={faqItems}
        imageAlt="Therapy practice owners discussing denial management questions"
      />
    </>
  );
}
