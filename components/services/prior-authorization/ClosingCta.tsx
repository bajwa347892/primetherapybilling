import FinalCtaCard from "@/components/FinalCtaCard";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the button scrolls to the hero form)
export default function ClosingCta() {
  return (
    <FinalCtaCard
      eyebrow="Getting Started"
      heading={
        <>
          Find Out Which Authorizations <span className="text-[#d95959]">End This Month</span>
        </>
      }
      description="The free review shows which approvals run out first and which payers are sitting on requests. Our prior authorization services can start within a week of onboarding, with no setup fee and no long-term contract."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
    />
  );
}
