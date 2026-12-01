import FinalCtaCard from "@/components/FinalCtaCard";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the button scrolls to the hero form)
export default function ClosingCta() {
  return (
    <FinalCtaCard
      eyebrow="When You're Ready"
      heading={
        <>
          Start With the Claims That Have <span className="text-[#d95959]">the Least Time Left</span>
        </>
      }
      description="The free backlog review tells you, claim by claim, what still has time on the clock. Our accounts receivable management services start from that list, with no setup fee and no long-term contract."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
      note="Prefer to talk? Call and ask for the AR team."
    />
  );
}
