"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BUSINESS_PHONE } from "@/config/contact";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// Pricing rule: "from" the lowest rate; figures come from config/pricing.ts and config/stats.ts
const FROM_RATE = formatPct(BILLING_RATE_MIN);
const SETUP = formatUsd(BILLING_TERMS.setupFee);
const CRED_FROM = formatUsd(CREDENTIALING.commercial);
const PRACTICES = COMPANY_STATS.practices.replace("+", "");
const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

type Faq = {
  id: string;
  text: string;
  // Plain text: what search engines read in the FAQ structured data
  answer: string;
  // Optional on-page version of the answer with links; it must say the same thing as `answer`
  rich?: ReactNode;
};

// Commercial, buyer-stage questions from a PT clinic owner's point of view (no informational ones). Positioning asked
// for by Hamza: affordable pricing with specialized, expert PT billing. Confirmed facts only: from-rate, $0 setup,
// verification and prior auths included, old AR at the same rate, 24-hour credentialing filing, $95 commercial
// credentialing. The 4% to 8% range is published competitor PT billing pricing (research, 2026-11-25). No $150, no
// timeframes. CQ: PTA furnishes more than 10% of a service.
const FAQS: Faq[] = [
  {
    id: "01",
    text: "How affordable is Prime Therapy Billing's physical therapy billing?",
    answer: `Prime Therapy Billing offers affordable PT billing from ${FROM_RATE} of monthly collections, with ${SETUP} setup. Benefit checks and prior authorizations carry no separate charge, so verifying each new episode adds nothing to your bill. Every tier is listed on the pricing page.`,
    rich: (
      <>
        Prime Therapy Billing offers affordable PT billing from {FROM_RATE} of monthly collections, with {SETUP} setup. Benefit checks and prior authorizations carry no separate charge, so verifying each new episode adds nothing to your bill. Every tier is listed on the{" "}
        <Link href="/pricing" className={LINK_CLASS}>pricing page</Link>.
      </>
    ),
  },
  {
    id: "02",
    text: "Why do PT clinics choose Prime Therapy Billing over other billing companies?",
    answer: `Prime Therapy Billing pairs affordable pricing with specialized PT billing expertise. The rate starts from ${FROM_RATE} of collections, below the 4% to 8% many PT billers charge. Its billers work therapy claims exclusively, so they already know how 8-minute units and Medicare modifiers get paid. Those specialists support more than ${PRACTICES} therapy practices.`,
  },
  {
    id: "03",
    text: "Can outsourcing my PT billing collect more than my in‑house biller?",
    answer:
      "Common PT revenue leaks include units billed below the documented minutes and missing KX or CQ modifiers. Prime Therapy Billing's PT billing experts check both on every claim. Your monthly report shows collections by payer, so you can compare results with your in-house numbers.",
  },
  {
    id: "04",
    text: "Do you handle Medicare PT claims, including KX, CQ, and PTA visits?",
    answer:
      "Yes. Prime Therapy Billing's PT specialists track each Medicare patient's combined PT and speech therapy total and add KX once the annual threshold is passed. PTA minutes get checked against every note, and CQ goes on lines where a PTA furnished more than 10% of the service.",
  },
  {
    id: "05",
    text: "Do you bill workers' comp and auto injury PT claims?",
    answer:
      "Yes. Workers' comp claims follow each state's fee schedule and filing deadline, and auto claims follow no-fault rules. Prime Therapy Billing tracks every claim against its own deadline so none ages out.",
  },
  {
    id: "06",
    text: "Will you track visit limits and authorizations for my PT patients?",
    answer:
      "Yes, at no extra charge. Prime Therapy Billing confirms visit limits and authorization rules before the first appointment, then counts visits against each plan of care. Extensions get requested before approved visits run out.",
  },
  {
    id: "07",
    text: "Do I have to leave WebPT, Prompt, or Raintree?",
    answer: `No. Prime Therapy Billing bills from inside the EMR your PTs already use and supports ${COMPANY_STATS.ehrSystems} platforms, including WebPT, Prompt, Raintree, and Net Health. Compatibility gets confirmed on your first call.`,
  },
  {
    id: "08",
    text: "How does switching from my current PT billing company work?",
    answer:
      "Prime Therapy Billing reviews your payer mix and open claims first. Each Medicare patient's KX threshold total then carries over, and a setup audit runs before new claims go out. Claims your previous biller left unpaid get worked at the same rate.",
  },
  {
    id: "09",
    text: "Can you credential the PTs I hire?",
    answer: `Yes. Prime Therapy Billing credentials new PTs with commercial payers from ${CRED_FROM} per payer, filing within 24 hours once their documents are complete. Your clinic's Medicare enrollment is handled too, so new hires can bill sooner.`,
    rich: (
      <>
        Yes. Prime Therapy Billing{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>credentials new PTs</Link> with commercial payers from {CRED_FROM} per payer, filing within 24 hours once their documents are complete. Your clinic&apos;s Medicare enrollment is handled too, so new hires can bill sooner.
      </>
    ),
  },
  {
    id: "10",
    text: "What do you need from me to quote my PT practice?",
    answer: `Send your PT and PTA headcount, monthly collections, main payers, and EMR through the form on this page, or call ${BUSINESS_PHONE.display}. A Prime Therapy Billing specialist replies within one business day with a rate for your practice.`,
    rich: (
      <>
        Send your PT and PTA headcount, monthly collections, main payers, and EMR through the form on this page, or call{" "}
        <a href={BUSINESS_PHONE.href} className={`${LINK_CLASS} whitespace-nowrap`}>{BUSINESS_PHONE.display}</a>. A Prime Therapy Billing specialist replies within one business day with a rate for your practice.
      </>
    ),
  },
];

// SECTION 10: FAQS (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      {/* Search engines read every question and answer, on both pages */}
      <FaqSchema items={FAQS.map((item) => ({ question: item.text, answer: item.answer }))} />
      <FaqAccordion
        idPrefix="pt-faq"
        eyebrow="PT Billing Questions"
        heading={
          <>
            Straight Answers on Affordable, Expert{" "}
            <span className="text-[#d95959]">Physical Therapy <span className="whitespace-nowrap">Billing</span></span>
          </>
        }
        intro={<>Answers for PT practice owners comparing billing partners, from what Prime Therapy Billing charges to how switching&nbsp;works.</>}
        cta={
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Talk to a PT Billing Expert
          </Link>
        }
        items={FAQS.map((item) => ({ question: item.text, answer: item.rich ?? item.answer }))}
        imageAlt="Physical therapy practice owners discussing billing questions"
      />
    </>
  );
}
