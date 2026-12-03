"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BUSINESS_PHONE } from "@/config/contact";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// Pricing rule: "from" the lowest rate only; full tiers and the minimum live on /pricing
const FROM_RATE = formatPct(BILLING_RATE_MIN);
const SESSION_COST = formatUsd(Math.round(150 * BILLING_RATE_MIN) / 100);
const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

type Faq = {
  id: string;
  text: string;
  // Plain text: what search engines read in the FAQ structured data
  answer: string;
  // Optional on-page version of the answer with links; it must say the same thing as `answer`
  rich?: ReactNode;
};

// Commercial, buyer-stage questions for mental health practices only (no informational ones), so each answer moves a
// reader toward a quote. None repeats the homepage, medical billing, or credentialing FAQs. Every answer names
// Prime Therapy Billing and stands on its own; prices and figures come from the config files.
// Old AR under the same rate: confirmed by Hamza on 2026-11-25.
const FAQS: Faq[] = [
  {
    id: "01",
    text: "How much do mental health billing services cost at Prime Therapy Billing?",
    answer: `For mental health billing, Prime Therapy Billing's rate begins at ${FROM_RATE} of what your practice collects each month, roughly ${SESSION_COST} on a $150 session, and setup costs nothing. Benefits checks and prior authorization requests are part of that rate, so frequent sessions never add per-check charges. All rates appear on the pricing page.`,
    rich: (
      <>
        For mental health billing, Prime Therapy Billing&apos;s rate begins at {FROM_RATE} of what your practice collects each month, roughly {SESSION_COST} on a $150 session, and setup costs nothing. Benefits checks and prior authorization requests are part of that rate, so frequent sessions never add per&#8209;check charges. All rates appear on the{" "}
        <Link href="/pricing" className={LINK_CLASS}>pricing page</Link>.
      </>
    ),
  },
  {
    id: "02",
    text: "Can Prime Therapy Billing bill for my license type?",
    answer:
      "Yes. Prime Therapy Billing bills for LCSWs, LPCs, LMFTs, LMHCs, psychologists, and PMHNPs, each under its own code and Medicare rules. LMFTs and counselors can bill Medicare since January 2024, and psychologists have a dedicated psychology billing service.",
    rich: (
      <>
        Yes. Prime Therapy Billing bills for LCSWs, LPCs, LMFTs, LMHCs, psychologists, and PMHNPs, each under its own code and Medicare rules. LMFTs and counselors can bill Medicare since January 2024, and psychologists have a dedicated{" "}
        <Link href="/specialities/psychology-billing-services" className={LINK_CLASS}>psychology billing service</Link>.
      </>
    ),
  },
  {
    id: "03",
    text: "Do you bill insurance for telehealth therapy sessions?",
    answer:
      "Yes. Prime Therapy Billing codes video sessions as POS 02 or POS 10 and adds modifier 95 where a payer asks for it. Each payer's current telehealth rule gets applied claim by claim, so a remote session is billed as correctly as an office visit.",
  },
  {
    id: "04",
    text: "Can you bill carve-out plans like Optum, Evernorth, and Carelon?",
    answer:
      "Yes. Prime Therapy Billing finds the carve-out during the eligibility check, before the first session is billed. Each claim then goes to the behavioral health company that actually manages the benefit, under that company's own payer ID.",
  },
  {
    id: "05",
    text: "What happens to my unpaid claims when I switch to Prime Therapy Billing?",
    answer:
      "Prime Therapy Billing works the unpaid claims left by your previous biller under the same billing rate. They get sorted by each payer's timely filing deadline, so the ones closest to expiring go first, and you approve every write-off.",
  },
  {
    id: "06",
    text: "Do I have to change EHRs, like SimplePractice or TherapyNotes?",
    answer: `No. Prime Therapy Billing supports ${COMPANY_STATS.ehrSystems} EHR and EMR systems, including SimplePractice, TherapyNotes, and Valant. Your clinicians keep charting and scheduling the same way, and billing runs from the system you already use.`,
  },
  {
    id: "07",
    text: "How does Prime Therapy Billing appeal mental health parity denials?",
    answer:
      "Prime Therapy Billing files a formal appeal under the Mental Health Parity and Addiction Equity Act, comparing the plan's mental health rules with its medical rules. Repeated denials from one payer get flagged as a possible parity pattern for a stronger appeal.",
  },
  {
    id: "08",
    text: "How is my clients' mental health information kept private?",
    answer:
      "Prime Therapy Billing signs a business associate agreement before opening any client record and handles every claim under HIPAA. Psychotherapy notes stay in your chart, and payers receive only the progress documentation a claim requires.",
  },
  {
    id: "09",
    text: "Can you credential my LPCs and LMFTs with Medicare?",
    answer: `Yes. LPCs and LMFTs became eligible for Medicare in January 2024, and Prime Therapy Billing handles their PECOS enrollment along with commercial payer credentialing. Credentialing starts at ${formatUsd(CREDENTIALING.commercial)} per payer.`,
    rich: (
      <>
        Yes. LPCs and LMFTs became eligible for Medicare in January 2024, and Prime Therapy Billing handles their PECOS enrollment along with commercial payer{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>credentialing</Link>. Credentialing starts at {formatUsd(CREDENTIALING.commercial)} per payer.
      </>
    ),
  },
  {
    id: "10",
    text: "How do I get a mental health billing quote?",
    answer: `Call ${BUSINESS_PHONE.display} or send your license type and monthly collections through the form on this page. A mental health billing specialist replies within one business day with your written rate, starting at ${FROM_RATE} of collections.`,
    rich: (
      <>
        Call <a href={BUSINESS_PHONE.href} className={`${LINK_CLASS} whitespace-nowrap`}>{BUSINESS_PHONE.display}</a> or send your license type and monthly collections through the form on this page. A mental health billing specialist replies within one business day with your written rate, starting at {FROM_RATE} of collections.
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
        idPrefix="mh-faq"
        eyebrow="Common Questions"
        heading={
          <>
            Questions Therapists Ask Before Hiring a <span className="text-[#d95959]">Mental Health Billing Company</span>
          </>
        }
        intro={<>Answers on price, payers, and privacy for therapists and counselors deciding who should handle their claims.</>}
        items={FAQS.map((item) => ({ question: item.text, answer: item.rich ?? item.answer }))}
        imageAlt="Therapists discussing mental health billing questions"
      />
    </>
  );
}
