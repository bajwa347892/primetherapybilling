"use client";

import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";

const questions = [
  {
    text: "What specialties does Prime Therapy Billing serve?",
    answer:
      "PT, OT, SLP, ABA, and mental health, including psychology and PMHNP practices. That's the complete scope, not a starting point.",
  },
  {
    text: "Where is Prime based?",
    answer:
      "Fulshear, Texas. Prime works with practices nationwide, in all 50 states, regardless of where a practice itself is located.",
  },
  {
    text: "What's included in a Prime account?",
    answer:
      "Billing, credentialing, insurance verification, prior authorization, AR follow-up, and marketing, all under one account instead of six separate vendors.",
  },
  {
    text: "Does Prime work with solo practices?",
    answer:
      "Yes. Solo and part-time practices get the same six services as a multi-location group, priced under a flat rate below a monthly collections threshold.",
  },
  {
    text: "Can a practice use credentialing without billing, or billing without credentialing?",
    answer:
      "Yes to both. A practice can start with either service and add the other later, and both run under the same account manager once combined.",
  },
  {
    text: "How much does Prime charge?",
    answer:
      "Pricing is a percentage of what a practice collects, with credentialing priced per payer. Full tiers are on the pricing page.",
  },
];

// FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function AboutFAQ() {
  const items = questions.map((item) => ({ question: item.text, answer: item.answer }));

  return (
    <>
      {/* Search engines read every question and answer of this FAQ (all pages of it) */}
      <FaqSchema items={items} />
      <FaqAccordion
        idPrefix="about-faq"
        soft
        variant="simple"
        eyebrow="Common Questions"
        heading={
          <>
            <span className="text-[#d95959]">Questions About </span>
            <span className="text-[#591e60]">the Company</span>
          </>
        }
        items={items}
        imageAlt="Therapists discussing questions about Prime Therapy Billing"
      />
    </>
  );
}
