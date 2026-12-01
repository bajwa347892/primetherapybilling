import AboutUsFinalCTA from "@/components/about-us/FinalCTA";

// SECTION 11: CLOSING CTA (same design, stat cards and form as the other service pages' final CTA, with this page's copy)
export default function ClosingCta() {
  return (
    <AboutUsFinalCTA
      variant="about"
      eyebrow="Next Step"
      headingBefore="Get a Free Review of Your "
      headingAccent="Testing and Therapy Claims"
      headingAfter=""
      description="After Prime Therapy Billing signs a BAA, send us a month of testing and therapy claims, and a specialist reviews them at no charge. Psychology billing services can start within 5 to 7 business days of completed onboarding."
      leftCtaLabel="Request My Claims Review"
      ctaNote="No setup fee or long-term contract, and a reply within one business day."
      ctaInPlaceOfPhone
      formId="psychology-review-form"
    />
  );
}
