import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// SECTION 10: CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the main button scrolls to the hero form)
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "30-Day Window", label: "Filing timed so early sessions count", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "5 Denials", label: "Checked for before your first claim", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "ERA and EFT", label: "Payments land in your account", icon: "/icons/cta/hipaa-baa.webp" },
  { value: "One Specialist", label: "From intake call to first paid claim", icon: "/icons/cta/therapy-practices.webp" },
];

export default function ClosingCta() {
  return (
    <FinalCtaCard stats={STATS} illustration="man"
      eyebrow="Before Day One"
      heading={
        <>
          Open Your Therapy Practice <span className="text-[#d95959]">Without the Paperwork Hassle</span>
        </>
      }
      description="Therapy practice startup services work best when they start early, well before your opening date. Tell Prime your license and target opening date, and a specialist will send back your payer order with a credentialing quote for each plan."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
      note="Your launch plan is free. A therapy billing specialist replies within one business day."
    />
  );
}
