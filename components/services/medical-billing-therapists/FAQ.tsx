"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BUSINESS_PHONE } from "@/config/contact";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// Pricing rule: say "from" the lowest rate; the full tiers and the minimum live on /pricing
const FROM_RATE = formatPct(BILLING_RATE_MIN);
const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

type Faq = {
  id: string;
  text: string;
  // Plain text: what search engines read in the FAQ structured data
  answer: string;
  // Optional on-page version of the answer with links; it must say the same thing as `answer`
  rich?: ReactNode;
};

// Commercial, buyer-stage questions. Cost questions stay on the homepage FAQ so the two pages don't compete.
// Every answer names Prime Therapy Billing and stands on its own. Prices and figures come from the config files.
const FAQS: Faq[] = [
  {
    id: "01",
    text: "What's included in Prime Therapy Billing's medical billing services for therapists?",
    answer: `Prime Therapy Billing covers eligibility checks, prior authorizations, coding, claim submission, payment posting, denial management, AR follow-up, and patient statements. All eight run under one percentage of collections, starting at ${FROM_RATE}, with no setup fee. Credentialing is available separately from ${formatUsd(CREDENTIALING.commercial)} per payer.`,
    rich: (
      <>
        Prime Therapy Billing covers eligibility checks, prior authorizations, coding, claim submission, payment posting, denial management, AR follow-up, and patient statements. All eight run under one percentage of collections, starting at {FROM_RATE}, with no setup fee.{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>Credentialing</Link> is available separately from {formatUsd(CREDENTIALING.commercial)} per payer.
      </>
    ),
  },
  {
    id: "02",
    text: "Can Prime Therapy Billing bill for my therapy specialty?",
    answer:
      "Yes. Prime Therapy Billing bills PT, OT, speech, ABA, and mental health claims, and a practice that offers several disciplines keeps one billing team. Each claim gets the codes and modifiers its discipline needs, from timed PT units to ABA provider modifiers.",
  },
  {
    id: "03",
    text: "Do you work with solo therapists or only group practices?",
    answer: `Prime Therapy Billing works with both, from solo therapists billing under an individual NPI to multi-location groups across several states. Rates start at ${FROM_RATE} of monthly collections and are set by volume, with every rate published on the pricing page.`,
    rich: (
      <>
        Prime Therapy Billing works with both, from solo therapists billing under an individual NPI to multi-location groups across several states. Rates start at {FROM_RATE} of monthly collections and are set by volume, with every rate published on the{" "}
        <Link href="/pricing" className={LINK_CLASS}>pricing page</Link>.
      </>
    ),
  },
  {
    id: "04",
    text: "How do I switch my medical billing to Prime Therapy Billing?",
    answer:
      "Switching starts with a discovery call to review your payer mix and open AR. Prime Therapy Billing then confirms payer enrollments and audits your EHR setup before the first claims go out. Aged claims from your old biller get worked by filing deadline.",
  },
  {
    id: "05",
    text: "Will I have to change my EHR or clearinghouse?",
    answer: `No. Prime Therapy Billing works inside ${COMPANY_STATS.ehrSystems} EHR and practice management systems, including SimplePractice, TherapyNotes, WebPT, and CentralReach. Your clinicians keep documenting the same way, and no data has to move. If your system isn't listed, access gets confirmed on the first call, before you sign.`,
  },
  {
    // PENDING: ops to confirm denials on claims Prime submits carry no fee beyond the billing rate
    id: "06",
    text: "Are denials and appeals included, or do they cost extra?",
    answer:
      "Denials on claims Prime Therapy Billing submits are worked inside your billing rate, with no separate fee. Each one gets traced to its cause, then corrected and resubmitted or appealed. The fix goes into your setup, so the same error doesn't deny the next claim.",
  },
  {
    id: "07",
    text: "Do you bill Medicare, Medicaid, and commercial insurance?",
    answer: `Yes. Prime Therapy Billing bills ${COMPANY_STATS.payers} payers across all 50 states, including Medicare, state Medicaid programs, Medicaid managed care plans, and commercial insurers. Each payer's rules get set up before your first claim, so modifiers and authorizations match what that plan expects.`,
  },
  {
    id: "08",
    text: "Can Prime Therapy Billing credential new clinicians too?",
    answer: `Yes. Prime Therapy Billing files credentialing applications under each clinician's own NPI, starting at ${formatUsd(CREDENTIALING.commercial)} per commercial payer and ${formatUsd(CREDENTIALING.government)} for Medicare and Medicaid. Commercial applications are charged only after approval. Credentialing runs alongside billing, so a new hire can bill each payer once it approves.`,
    rich: (
      <>
        Yes. Prime Therapy Billing files{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>credentialing applications</Link> under each clinician&apos;s own NPI, starting at {formatUsd(CREDENTIALING.commercial)} per commercial payer and {formatUsd(CREDENTIALING.government)} for Medicare and Medicaid. Commercial applications are charged only after approval. Credentialing runs alongside billing, so a new hire can bill each payer once it approves.
      </>
    ),
  },
  {
    id: "09",
    text: "Is Prime Therapy Billing HIPAA compliant?",
    answer:
      "Yes. Prime Therapy Billing signs a business associate agreement before anyone on the team opens a patient record, as HIPAA requires. Billers work inside your own EHR, so patient records stay in your system and under your control, with nothing exported to an outside platform.",
  },
  {
    id: "10",
    text: "How do I get a medical billing quote for my practice?",
    answer: `Share your specialty and monthly collections through the form on this page or call ${BUSINESS_PHONE.display}. A therapy billing specialist replies within one business day with your written rate, which starts at ${FROM_RATE} of collections with no setup fee.`,
    rich: (
      <>
        Share your specialty and monthly collections through the form on this page or call{" "}
        <a href={BUSINESS_PHONE.href} className={`${LINK_CLASS} whitespace-nowrap`}>{BUSINESS_PHONE.display}</a>. A therapy billing specialist replies within one business day with your written rate, which starts at {FROM_RATE} of collections with no setup fee.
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
        idPrefix="mb-faq"
        eyebrow="Before You Switch"
        heading={
          <>
            Questions Therapists Ask Before <span className="text-[#d95959]">Outsourcing Their Medical Billing</span>
          </>
        }
        intro={<>Straight answers for therapy practices comparing medical billing services, from what&apos;s included to how switching works.</>}
        items={FAQS.map((item) => ({ question: item.text, answer: item.rich ?? item.answer }))}
        imageAlt="Therapy practice owners discussing medical billing questions"
      />
    </>
  );
}
