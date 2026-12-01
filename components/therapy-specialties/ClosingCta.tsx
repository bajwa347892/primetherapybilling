import FinalCtaCard from "@/components/FinalCtaCard";

// SECTION 4: CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; this page has no form, so the button
// goes to the contact page)
export default function ClosingCta() {
  return (
    <FinalCtaCard
      eyebrow="Next Step"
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
