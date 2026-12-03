import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";
import { COMPANY_STATS } from "@/config/stats";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the button scrolls to the hero form)
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: COMPANY_STATS.practices, label: "Therapy practices", icon: "/icons/cta/therapy-practices.webp" },
  { value: COMPANY_STATS.cleanClaimRate, label: "Clean claim rate", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "7-Day Rule", label: "Deadline watched", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "HIPAA", label: "Compliant, BAA first", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function ClosingCta() {
  return (
    <FinalCtaCard stats={STATS}
      eyebrow="Getting Started"
      heading={
        <>
          Find Out Which Authorizations <span className="text-[#d95959]">End This Month</span>
        </>
      }
      description="The free review shows which approvals run out first and which payers are sitting on requests. You get each one with its visits or units left and its end date. No setup fee, no long-term contract."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
    />
  );
}
