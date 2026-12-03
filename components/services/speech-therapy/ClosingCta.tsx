import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

// SECTION 15: CLOSING CTA (same design and form as the other service pages' final CTA)
export default function ClosingCta() {
  return (
    <AboutUsFinalCTA
      stats={[
        { value: COMPANY_STATS.payers, label: "Payers billed", icon: "/icons/cta/therapy-practices.webp" },
        { value: COMPANY_STATS.cleanClaimRate, label: "Clean claim rate", icon: "/icons/cta/first-pass-rate.webp" },
        { value: `From ${formatPct(BILLING_RATE_MIN)}`, label: "Of monthly collections", icon: "/icons/cta/days-to-first-claim.webp" },
        { value: "HIPAA", label: "Compliant, BAA first", icon: "/icons/cta/hipaa-baa.webp" },
      ]}
      variant="about"
      eyebrow="Next Step"
      headingBefore="Collect What "
      headingAccent="Every SLP Session Earns"
      headingAfter=""
      description="Start with a free reimbursement review. Claims keep going out through the switch, with no setup fee and no long-term contract."
      formId="speech-therapy-review-form"
    />
  );
}
