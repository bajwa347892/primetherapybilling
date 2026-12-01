import AboutUsFinalCTA from "@/components/about-us/FinalCTA";

// SECTION 9: CLOSING CTA
// Same final CTA as the other service pages: heading, stat cards and phone button on the left, free review form on the right
export default function ClosingCTA() {
  return (
    <AboutUsFinalCTA
      variant="about"
      eyebrow="Ready when you are"
      headingBefore="Your Group Keeps Growing. "
      headingAccent="Your Billing Should Keep Up."
      headingAfter=""
      description="Send us your clinician list and last month's AR report. Within one business day, you'll get a written rate for group practice billing services and the first fixes we'd make, at no cost."
      formId="group-practices-review-form"
    />
  );
}
