import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the button scrolls to the hero form)
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "4 Piles", label: "Every backlog item sorted by deadline", icon: "/icons/cta/therapy-practices.webp" },
  { value: "277CA", label: "Timely filing proof saved at handover", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Weekly", label: "Aging review once the backlog clears", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "HIPAA", label: "BAA signed before EHR access", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function ClosingCta() {
  return (
    <FinalCtaCard stats={STATS} illustration="man"
      eyebrow="When You're Ready"
      heading={
        <>
          Find Out What Your Backlog <span className="text-[#d95959]">Is Still Worth</span>
        </>
      }
      description="The free backlog review goes through your EHR and aging report and marks every session and claim that can still be filed or appealed. You see what's recoverable before choosing cleanup only or full therapy RCM."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
      note="Prefer to talk? Call and ask for the AR team."
    />
  );
}
