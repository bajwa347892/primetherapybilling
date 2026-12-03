import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import type { CtaStat } from "@/components/FinalCtaCard";

// SECTION 9: CLOSING CTA
// Same final CTA as the other service pages: heading, stat cards and phone button on the left, free review form on the right
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "Per Clinician", label: "AR days and denials in your report", icon: "/icons/cta/therapy-practices.webp" },
  { value: "Roster Updates", label: "Filed when clinicians join or leave", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "Every Office", label: "Address and NPI mapped per payer", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Old AR", label: "Same rate, deadline order first", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function ClosingCTA() {
  return (
    <AboutUsFinalCTA stats={STATS} illustration="man"
      variant="about"
      eyebrow="Group Billing Review"
      headingBefore="Your Group Keeps Growing. "
      headingAccent="Your Billing Should Keep Up."
      headingAfter=""
      description="Send us your clinician list and last month's AR report. Within one business day, you'll get a written rate for group practice billing services and the first fixes we'd make, at no cost."
      leftCtaLabel="Price My Group's Billing"
      formId="group-practices-review-form"
    />
  );
}
