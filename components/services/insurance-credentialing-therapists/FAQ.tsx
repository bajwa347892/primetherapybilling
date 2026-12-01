"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";
import { BUSINESS_PHONE } from "@/config/contact";
import { COMPANY_STATS } from "@/config/stats";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

const COMMERCIAL = formatUsd(CREDENTIALING.commercial);
// Pricing rule: the $150 government price appears only on the Pricing section's card
const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

type Faq = {
  id: string;
  text: string;
  // Plain text: what search engines read in the FAQ structured data
  answer: string;
  // Optional on-page version of the answer with links; it must say the same thing as `answer`
  rich?: ReactNode;
};

// Commercial, buyer-stage questions only. Informational topics (how long credentialing takes, what CAQH is) belong
// in blog posts that link here. Every answer names Prime Therapy Billing and stands on its own; prices and figures
// come from the config files.
// Confirmed by Hamza on 2026-11-25: the refund guarantee wording in Q04 (terms live in the client agreement) and that
// Prime files network-adequacy appeals (Q09).
const FAQS: Faq[] = [
  {
    id: "01",
    text: "How much does Prime Therapy Billing charge for insurance credentialing for therapists?",
    answer: `Commercial credentialing starts at ${COMMERCIAL} per payer, and Medicare and Medicaid enrollment is priced per payer too. Every rate is published on the pricing page. CAQH upkeep and re-credentialing come included, and the payer list and total cost get confirmed with you before any application goes out.`,
    rich: (
      <>
        Commercial credentialing starts at {COMMERCIAL} per payer, and Medicare and Medicaid enrollment is priced per payer too. Every rate is published on the{" "}
        <Link href="/pricing" className={LINK_CLASS}>pricing page</Link>. CAQH upkeep and re-credentialing come included, and the payer list and total cost get confirmed with you before any application goes out.
      </>
    ),
  },
  {
    id: "02",
    text: "How fast does Prime Therapy Billing file my credentialing applications?",
    answer:
      "Every payer application goes out within 24 hours once your documents are complete, with all payers filed at the same time. A dedicated account manager then follows up with each payer until a decision comes back. Each payer sets its own review time, and you get an update as each decision comes back.",
  },
  {
    id: "03",
    text: "What's included in your credentialing services for therapists?",
    answer:
      "Prime Therapy Billing handles CAQH setup and attestation, NPI and taxonomy checks, payer applications, follow-up, contract review, Medicare and Medicaid enrollment, and EFT and ERA setup. CAQH upkeep and re-credentialing come included at no added cost, so your panels stay active after approval.",
  },
  {
    id: "04",
    text: "Do you offer a refund guarantee on credentialing?",
    answer:
      "Yes. A refund guarantee backs every credentialing application with Prime Therapy Billing. The exact terms are written into your agreement before any work starts, and they're explained on your first call.",
  },
  {
    id: "05",
    text: "Which payers and states can you credential me with?",
    answer: `Prime Therapy Billing has filed with ${COMPANY_STATS.payers} payers and credentials therapists in all 50 states. That covers national commercial plans, Medicare, each state's Medicaid program, and the behavioral health networks some plans use, such as Optum, Evernorth, and Carelon.`,
  },
  {
    id: "06",
    text: "Can you credential my whole group practice, including new hires?",
    answer:
      "Yes. Prime Therapy Billing credentials every clinician with every payer and links each one to your group's NPI and contracts. Your dedicated account manager adds new hires as they join and keeps the roster current, so new clinicians can bill in network from their effective date.",
    rich: (
      <>
        Yes. Prime Therapy Billing credentials every clinician with every payer and links each one to your{" "}
        <Link href="/group-practices" className={LINK_CLASS}>group&apos;s</Link> NPI and contracts. Your dedicated account manager adds new hires as they join and keeps the roster current, so new clinicians can bill in network from their effective date.
      </>
    ),
  },
  {
    id: "07",
    text: "Will I be credentialed under my own NPI?",
    answer:
      "Yes. Prime Therapy Billing files every application under your individual or group NPI, so the contracts and negotiated rates belong to your practice. Therapists leaving a network platform can switch to their own contracts without giving up a share of each session.",
  },
  {
    id: "08",
    text: "Do you handle Medicare credentialing for therapists?",
    answer: `Yes. Prime Therapy Billing files Medicare enrollment through PECOS using CMS-855I for individual clinicians and CMS-855B for groups. Since January 2024, marriage and family therapists and mental health counselors can enroll in Medicare too.`,
  },
  {
    id: "09",
    text: "Can you help if a payer's panel is closed?",
    answer:
      "Yes. Prime Therapy Billing checks whether a network-adequacy appeal fits your situation and files it when it does. Your other applications keep moving while the appeal runs, and you get a list of payers in your area still accepting your license type.",
  },
  {
    id: "10",
    text: "How do I start credentialing with Prime Therapy Billing?",
    answer: `Call ${BUSINESS_PHONE.display} or send the form at the top of this page. A credentialing specialist replies within one business day with your payer list and price. Once your documents are in, every application goes out within 24 hours.`,
    rich: (
      <>
        Call <a href={BUSINESS_PHONE.href} className={`${LINK_CLASS} whitespace-nowrap`}>{BUSINESS_PHONE.display}</a> or send the form at the top of this page. A credentialing specialist replies within one business day with your payer list and price. Once your documents are in, every application goes out within 24 hours.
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
        idPrefix="cr-faq"
        eyebrow="Before You Start"
        heading={
          <>
            Questions Therapists Ask Before <span className="text-[#d95959]">Outsourcing Their Credentialing</span>
          </>
        }
        intro={<>Straight answers on price, speed, and what Prime Therapy Billing handles, so you know exactly what you&apos;re signing up for.</>}
        items={FAQS.map((item) => ({ question: item.text, answer: item.rich ?? item.answer }))}
        imageAlt="Therapists discussing credentialing questions"
      />
    </>
  );
}
