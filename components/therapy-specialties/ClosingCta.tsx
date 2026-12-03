import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";

// SECTION 4: CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; this page has no form, so the button
// goes to the contact page)
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "7 Specialties", label: "From PT to PMHNP", icon: "/icons/cta/therapy-practices.webp" },
  { value: "One Team", label: "Across every discipline you bill", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "Per Specialty", label: "Codes and payer rules handled separately", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "HIPAA", label: "BAA signed before access", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function ClosingCta() {
  return (
    <FinalCtaCard stats={STATS} illustration="man"
      eyebrow="Your Specialty Mix"
      heading={
        <>
          Get an Expert Billing Team <span className="text-[#d95959]">That Knows Your Specialty</span>
        </>
      }
      description="Start with a free specialty billing assessment. Tell us what you bill and who your top payers are, and a therapy billing specialist replies within one business day. No setup fee, no long-term contract."
      ctaLabel="Get My Free Specialty Billing Assessment"
      ctaHref="/contact-us"
    />
  );
}
