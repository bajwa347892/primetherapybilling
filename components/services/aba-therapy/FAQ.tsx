"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BUSINESS_PHONE } from "@/config/contact";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// Pricing rule: "from" the lowest rate, plus the ABA prior auth fair-use limit; both from config/pricing.ts
const FROM_RATE = formatPct(BILLING_RATE_MIN);
const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

type Faq = {
  id: string;
  text: string;
  // Plain text: what search engines read in the FAQ structured data
  answer: string;
  // Optional on-page version of the answer with links; it must say the same thing as `answer`
  rich?: ReactNode;
};

// Commercial, buyer-stage questions for BCBA owners only (no informational ones), so each answer moves a reader toward
// a quote. None repeats the homepage, medical billing, credentialing, or mental health FAQs. Every answer names Prime
// Therapy Billing and stands on its own. Old AR under the same rate: confirmed by Hamza on 2026-11-25.
const FAQS: Faq[] = [
  {
    id: "01",
    text: "How much do ABA therapy billing services cost at Prime Therapy Billing?",
    answer: `Prime Therapy Billing's ABA billing opens at ${FROM_RATE} of the practice's monthly collections, with free setup. Each BCBA gets ${perBcbaPerMonth} free prior authorizations a month, and any beyond that cost ${formatUsd(overageEach)} apiece. The pricing page lists every tier.`,
    rich: (
      <>
        Prime Therapy Billing&apos;s ABA billing opens at {FROM_RATE} of the practice&apos;s monthly collections, with free setup. Each BCBA gets {perBcbaPerMonth} free prior authorizations a month, and any beyond that cost {formatUsd(overageEach)} apiece. The{" "}
        <Link href="/pricing" className={LINK_CLASS}>pricing page</Link> lists every tier.
      </>
    ),
  },
  {
    id: "02",
    text: "Do you bill state Medicaid and Medicaid MCOs for ABA?",
    answer:
      "Yes. Prime Therapy Billing bills state Medicaid programs and the managed care plans that run ABA benefits in each state. Every MCO's rules and filing deadline get tracked on their own, and visits are matched to EVV records wherever a state requires them.",
  },
  {
    id: "03",
    text: "Can you work inside CentralReach, Rethink, or Motivity?",
    answer: `Yes. Prime Therapy Billing supports ${COMPANY_STATS.ehrSystems} practice platforms, CentralReach, Rethink, and Motivity among them. Your BCBAs keep scheduling and documenting where they already do, and billing runs from that same data.`,
  },
  {
    id: "04",
    text: "How do you handle ABA authorizations and renewals?",
    answer: `Prime Therapy Billing tracks every client's authorized units as sessions bill and files each renewal while units remain on the approval. Each BCBA's first ${perBcbaPerMonth} authorizations in a month cost nothing extra, so routine renewals don't add a fee.`,
  },
  {
    id: "05",
    text: "Can you bill every code my BCBAs and RBTs use?",
    answer:
      "Yes. Prime Therapy Billing bills the full ABA code set from 97151 through 97158, including assessments, technician-delivered treatment, protocol modification, and family guidance. Each unit carries the credential modifier its payer asks for.",
  },
  {
    id: "06",
    text: "What happens to my unpaid ABA claims when I switch?",
    answer:
      "Claims your previous biller left unpaid get worked by Prime Therapy Billing under the same billing rate. The ones nearest their filing deadline go first, and nothing gets written off until you approve it.",
  },
  {
    id: "07",
    text: "Can you keep up with a growing roster of RBTs and BCBAs?",
    answer:
      "Yes. Prime Therapy Billing updates your roster as clinicians join or leave and checks each person's supervision setup against how their units bill. That works the same for one center or several locations across a state.",
  },
  {
    id: "08",
    text: "Do you bill in-home and school-based ABA sessions?",
    answer:
      "Yes. Prime Therapy Billing codes home sessions with POS 12 and pairs each one with its EVV record where required. School sessions carry POS 03, and coverage for school-based ABA gets confirmed with the payer before those sessions bill.",
  },
  {
    id: "09",
    text: "Can you credential new BCBAs with payers?",
    answer: `Yes. Prime Therapy Billing credentials BCBAs with commercial and Medicaid payers, so new clinicians can bill under your contracts. Credentialing starts at ${formatUsd(CREDENTIALING.commercial)} per payer.`,
    rich: (
      <>
        Yes. Prime Therapy Billing credentials BCBAs with commercial and Medicaid payers, so new clinicians can bill under your contracts.{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>Credentialing</Link> starts at {formatUsd(CREDENTIALING.commercial)} per payer.
      </>
    ),
  },
  {
    id: "10",
    text: "How do I get an ABA billing quote?",
    answer: `Call ${BUSINESS_PHONE.display} or send your number of BCBAs and monthly collections through the form on this page. An ABA billing specialist replies within one business day with a written rate, starting at ${FROM_RATE} of collections.`,
    rich: (
      <>
        Call <a href={BUSINESS_PHONE.href} className={`${LINK_CLASS} whitespace-nowrap`}>{BUSINESS_PHONE.display}</a> or send your number of BCBAs and monthly collections through the form on this page. An ABA billing specialist replies within one business day with a written rate, starting at {FROM_RATE} of collections.
      </>
    ),
  },
];

// FAQS (same design as the other service pages' FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer, on both pages */}
      <FaqSchema items={FAQS.map((item) => ({ question: item.text, answer: item.answer }))} />
      <FaqAccordion
        idPrefix="aba-faq"
        eyebrow="Before You Switch"
        heading={
          <>
            Questions BCBA Owners Ask Before Hiring an <span className="text-[#d95959]">ABA Billing Company</span>
          </>
        }
        intro={<>Answers on rates, authorizations, and Medicaid for BCBA practice owners comparing ABA billing companies.</>}
        items={FAQS.map((item) => ({ question: item.text, answer: item.rich ?? item.answer }))}
        imageAlt="BCBA practice owners discussing ABA billing questions"
      />
    </>
  );
}
