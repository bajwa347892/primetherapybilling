import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import type { CtaStat } from "@/components/FinalCtaCard";

// SECTION 11: CLOSING CTA (same design, stat cards and form as the other service pages' final CTA, with this page's copy)
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "Testing Codes", label: "Minutes matched to each code's unit rules", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Testing Hours", label: "More time requested before the cap", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "PECOS", label: "Filed early for your first eligible date", icon: "/icons/cta/therapy-practices.webp" },
  { value: "Cash Flow", label: "Claims keep going out during the switch", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function ClosingCta() {
  return (
    <AboutUsFinalCTA stats={STATS}
      variant="about"
      eyebrow="Before You Switch"
      headingBefore="Get a Free Review of Your "
      headingAccent="Testing and Therapy Claims"
      headingAfter=""
      description="After Prime Therapy Billing signs a BAA, send a month of testing and therapy claims, and a specialist reviews them at no charge. You'll see where testing minutes and authorizations are costing you before you decide anything."
      leftCtaLabel="Request My Claims Review"
      ctaNote="A therapy billing specialist replies within one business day."
      ctaInPlaceOfPhone
      formId="psychology-review-form"
    />
  );
}
