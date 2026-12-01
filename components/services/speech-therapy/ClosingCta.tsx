import AboutUsFinalCTA from "@/components/about-us/FinalCTA";

// SECTION 15: CLOSING CTA (same design and form as the other service pages' final CTA)
export default function ClosingCta() {
  return (
    <AboutUsFinalCTA
      variant="about"
      eyebrow="Next Step"
      headingBefore="Collect What "
      headingAccent="Every SLP Session Earns"
      headingAfter=""
      description="Start with a free reimbursement review. Our speech therapy billing services go live in 5 to 7 business days, with no setup fee and no long-term contract."
      formId="speech-therapy-review-form"
    />
  );
}
