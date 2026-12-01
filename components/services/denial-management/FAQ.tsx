"use client";

import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { FaqSchema } from "@/libs/seo";

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const faqItems = [
  {
    question: "What do denial management services for therapists include?",
    answer: (
      <>
        Denial management services for therapists cover everything after a claim comes back unpaid. At Prime Therapy Billing,
        that means reading CARC and RARC codes, fixing coding errors, appealing authorization and medical necessity denials,
        disputing late filing, and preparing external review requests. Each cause goes back to the team that can fix it, and you
        get the results in a monthly report.
      </>
    ),
  },
  {
    question: "What makes Prime Therapy Billing different from a general billing company?",
    answer: (
      <>
        Prime Therapy Billing works only with therapy practices, so therapy denials are the whole job for our team. That covers
        PT, OT, speech, ABA, and mental health, from Medicare KX threshold appeals to ABA authorization disputes and parity
        criteria requests. Each practice also gets a dedicated specialist who knows its payers.
      </>
    ),
  },
  {
    question: "Why do physical therapy claims get denied?",
    answer: (
      <>
        Physical therapy claims usually deny over visit limits, authorizations, missing GP modifiers, or Medicare&apos;s KX
        threshold. In Prime Therapy Billing&apos;s{" "}
        <Link href="/physical-therapy-billing" className={LINK_CLASS}>
          physical therapy denial management
        </Link>
        , a missing modifier gets a corrected claim, and a missing KX on a Medicare claim gets a reopening or redetermination. We
        also flag the cause before the patient&apos;s next visit.
      </>
    ),
  },
  {
    question: "Why do occupational therapy claims get denied?",
    answer: (
      <>
        <Link href="/occupational-therapy-billing-services" className={LINK_CLASS}>
          Occupational therapy claims
        </Link>{" "}
        often deny over a missing GO modifier, the separate OT threshold, CO modifiers not paired with GO, or habilitative visits
        billed under the rehab benefit. Prime Therapy Billing fixes the modifier pairing and tracks each patient&apos;s OT
        threshold apart from PT and speech. Benefit mix-ups go to appeal with the plan&apos;s own wording.
      </>
    ),
  },
  {
    question: "Why do speech therapy claims get denied?",
    answer: (
      <>
        <Link href="/speech-therapy-billing-services" className={LINK_CLASS}>
          Speech therapy denials
        </Link>{" "}
        tend to come from a missing GN modifier or thin documentation for dysphagia care. Some plans also exclude developmental
        delays, and Medicare patients share one KX threshold across speech and PT. Prime Therapy Billing checks the plan&apos;s
        habilitative coverage before appealing and builds dysphagia appeals around the swallow study and clinical findings.
      </>
    ),
  },
  {
    question: "How do you handle ABA claim denials?",
    answer: (
      <>
        Prime Therapy Billing&apos;s{" "}
        <Link href="/aba-therapy-billing" className={LINK_CLASS}>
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
        <Link href="/mental-health-billing-services" className={LINK_CLASS}>
          mental health claim denials
        </Link>{" "}
        with the clinician&apos;s notes matched to the plan&apos;s medical necessity criteria. If the plan&apos;s limits look
        stricter than its medical benefits, we request those criteria, which plans under federal parity law must share on
        request. Before appealing, we also check telehealth place of service codes and whether a behavioral health carve-out
        should have received the claim.
      </>
    ),
  },
  {
    question: "Do you handle Medicare therapy denials for PT, OT, and speech?",
    answer: (
      <>
        Yes. Prime Therapy Billing works Original Medicare and Medicare Advantage therapy denials. The KX threshold is $2,480 in
        2026 and $2,540 in 2027 for PT and speech combined, and OT has its own threshold at the same amount. We file
        redeterminations within 120 days and take upheld denials to reconsideration. With Medicare Advantage, we hold the plan to
        Original Medicare&apos;s coverage criteria, which it must generally follow.
      </>
    ),
  },
  {
    question: "Can you work our denials if our billing stays in-house?",
    answer: (
      <>
        Yes. You can keep submitting claims in-house and send us only the denials. We work from your remittances and payer
        portals and file the corrections and appeals for you. If you later want us to handle billing from start to finish, the
        same team can take that on.
      </>
    ),
  },
  {
    question: "Can you work our older denials, and how fast do you start?",
    answer: (
      <>
        Yes, as long as the payer&apos;s window is still open. We start within a week of onboarding, beginning with the denials
        nearest their deadlines. Medicare allows a reopening within a year of the initial determination, and commercial windows
        depend on your contract. Claims past every deadline usually can&apos;t be recovered, so we document them and fix the
        cause. Unpaid claims that never got a denial go to our{" "}
        <Link href="/ar-follow-up" className={LINK_CLASS}>
          AR follow-up team
        </Link>
        .
      </>
    ),
  },
  {
    question: "Do you work inside our EHR?",
    answer: (
      <>
        Yes. We work in SimplePractice, TherapyNotes, WebPT, CentralReach, TheraNest, Prompt, Tebra, and Fusion, plus more than
        40 other systems. Denial notes and appeal status stay where your team already looks, so nobody has to check a second
        system. Tell us which one you use, and we&apos;ll confirm access during onboarding.
      </>
    ),
  },
  {
    question: "How do you protect patient data?",
    answer: (
      <>
        We sign a business associate agreement (BAA) before we see any patient information, remittances included. Our team then
        works inside your systems and payer portals under the access you grant. The audit form on this page asks for practice
        details only, so nothing sensitive changes hands before the BAA.
      </>
    ),
  },
  {
    question: "What is denial management in medical billing?",
    answer: (
      <>
        Denial management in medical billing is the work of finding why a payer denied a claim and correcting or appealing it
        before the deadline. It also covers fixing the cause so fewer claims deny the same way. For therapists, Prime Therapy
        Billing&apos;s denial management covers therapy rules, such as Medicare&apos;s KX threshold, the 8-minute rule, the GP,
        GN, and GO modifiers, and ABA authorization units.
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
        idPrefix="denial-faq"
        eyebrow="Questions We Get"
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
