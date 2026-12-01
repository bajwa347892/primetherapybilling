"use client";

import FaqAccordion from "@/components/FaqAccordion";
import { FaqSchema } from "@/libs/seo";

const QA: { question: string; answer: string }[] = [
  {
    question: "What's included in your marketing services for therapists?",
    answer: "Our services cover SEO, web design and development, Google Business Profile management, insurance directory listings, Google Ads, Meta ads, and AI search. You can buy any one on its own, and targeting starts with your payer list.",
  },
  {
    question: "How fast can we start?",
    answer: "Work starts within a week of onboarding. The discovery call and audit come first, and nothing launches until you approve the plan. Paid ads can run as soon as the plan is approved, while SEO builds over several months.",
  },
  {
    question: "Will you sign a business associate agreement?",
    answer: "Yes. We sign a business associate agreement before we see any protected health information. HIPAA requires one with every vendor that handles PHI for your practice.",
  },
  {
    question: "Does a therapist website need to be HIPAA compliant?",
    answer: "Parts of it do. Pages that collect or show patient information, like intake forms, online booking, and patient portals, need vendors that sign a BAA. HHS guidance also warns that third-party trackers on those pages can disclose PHI.",
  },
  {
    question: "Can therapists legally use client testimonials?",
    answer: "Yes, but only with the patient's signed HIPAA authorization and within your ethics code. APA, ACA, and AAMFT codes bar soliciting testimonials from current clients, and BACB extends that to parents and caregivers. ASHA guidance calls for explicit permission and no pressure.",
  },
  {
    question: "What are some effective marketing ideas for therapists?",
    answer: "Start by naming the niche you serve best, like post-surgical knees or toddlers with speech delays. Next, build the channels closest to a booked visit: a complete Google Business Profile, accurate insurance directory listings, and a page for each service. Referral partner outreach and paid search for the conditions you treat come after that.",
  },
  {
    question: "How can a private practice increase referrals?",
    answer: "Make referring easy and specific. Give physicians, schools, and case managers a page that lists what you treat, the plans you accept, and how to send a referral. Never pay for referrals: offering anything of value for Medicare or Medicaid referrals can violate the Anti-Kickback Statute.",
  },
  {
    question: "How do ABA companies get clients?",
    answer: "ABA clinics usually get new families through pediatricians and diagnosing clinicians, plus Google Ads and parent-facing Meta ads. The step that turns an inquiry into a start is intake: verify coverage, check self-funded plan rules, and request prior authorization before the first session.",
  },
  {
    question: "What is marketing for therapists?",
    answer: "Marketing for therapists is the work that gets a therapy practice found by the right patients and referral sources and turns that interest into booked first visits. It covers websites, SEO, Google Business Profile, directories, ads, and AI search, and for insurance-based practices it has to match the plans the practice accepts.",
  },
];

// SECTION 8: FAQ (same design as the home page FAQ, see components/FaqAccordion.tsx)
export default function FAQ() {
  return (
    <>
      <FaqSchema items={QA} />
      {/* Keeps #faq links landing on this section */}
      <span id="faq" className="block scroll-mt-[110px]" aria-hidden="true" />
      <FaqAccordion
        idPrefix="marketing-faq"
        eyebrow="FAQ"
        heading={
          <>
            Straight Answers for Therapists <span className="text-[#d95959]">About Marketing</span>
          </>
        }
        items={QA}
        imageAlt="Therapy practice owner reviewing marketing questions"
      />
    </>
  );
}
