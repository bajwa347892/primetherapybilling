"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "What's included in your VOB service?",
    answer: (
      <>
        Our insurance verification services include nine checks for every scheduled patient: active coverage and payer order,
        visit limits by discipline, patient cost-share, authorization triggers, network and telehealth status, real-time
        eligibility with payer follow-up, Medicare KX threshold use, Medicaid plan and carve-out routing, and out-of-network
        benefits. Your front desk gets a benefits summary before each visit.
      </>
    ),
  },
  {
    question: "How fast do you verify benefits?",
    answer: (
      <>
        Our standard target is 48 hours from scheduling. For patients booked sooner, we run the electronic check right away and
        call the payer the same day. We also re-check coverage before every scheduled visit, so a change after intake still gets
        caught.
      </>
    ),
  },
  {
    question: "Do you work inside our EHR?",
    answer: (
      <>
        Yes. We work inside the system you already use, including SimplePractice, TherapyNotes, WebPT, CentralReach, TheraNest,
        Prompt, Tebra, and Fusion, plus more than 40 other platforms. Your team keeps scheduling where it does today, and your
        front desk sees each benefits summary before the visit.
      </>
    ),
  },
  {
    question: "Do you verify insurance for solo therapists and group practices?",
    answer: (
      <>
        Yes. We verify benefits for solo therapists, group practices, multi-discipline clinics, and ABA agencies, across physical
        therapy, occupational therapy, speech therapy, ABA, and mental health. That includes counselors, LCSWs, LMFTs, and
        psychologists. Each discipline gets its own check, since one patient&apos;s PT and mental health benefits can sit with
        different companies.
      </>
    ),
  },
  {
    question: "Does a real-time eligibility check show a patient's remaining therapy visits?",
    answer: (
      <>
        Usually not. Real-time insurance eligibility verification confirms coverage and plan-level cost-share, but visit counts
        and auth rules often come back blank. We fill those gaps by portal or phone and log the call reference number, so your
        front desk knows the visits left before the session.
      </>
    ),
  },
  {
    question: "Can you handle VOB and prior authorization together?",
    answer: (
      <>
        Yes. When VOB shows a payer needs authorization for a discipline, diagnosis, or visit count, our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization team
        </Link>{" "}
        submits the request, tracks it, and handles renewals. Both run under one account manager, so insurance verification and
        authorization don&apos;t sit with two different teams.
      </>
    ),
  },
  {
    question: "Do you check out-of-network benefits for therapy clients?",
    answer: (
      <>
        Yes. For out-of-network mental health clients, we confirm the deductible, coinsurance, allowed amount, and superbill
        reimbursement. We also flag when a client is owed a Good Faith Estimate under the No Surprises Act, including uninsured
        clients and those who don&apos;t use their coverage.
      </>
    ),
  },
  {
    question: "How do you protect patient data?",
    answer: (
      <>
        We sign a business associate agreement (BAA) before we access any patient data, and our team works inside your EHR and
        payer portals under your access controls. Our assessment form asks for practice details only, so no patient information
        changes hands before the BAA is in place.
      </>
    ),
  },
  {
    question: "What is VOB in medical billing?",
    answer: (
      <>
        VOB (verification of benefits) confirms a patient&apos;s coverage, benefits, cost-share, authorization rules, and network
        status before care starts. For therapists, Prime&apos;s VOB also confirms visits left per discipline and, for Medicare
        patients, therapy dollars used toward the KX threshold.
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
        idPrefix="iv-faq"
        eyebrow="Common Questions"
        heading={
          <>
            Straight Answers for Therapists About <span className="text-[#d95959]">Insurance Verification</span>
          </>
        }
        items={faqItems}
        imageAlt="Therapy practice owners discussing insurance verification questions"
      />
    </>
  );
}
