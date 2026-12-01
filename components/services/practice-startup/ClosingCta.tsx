import FinalCtaCard from "@/components/FinalCtaCard";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// SECTION 10: CLOSING CTA (the shared closing card, components/FinalCtaCard.tsx; the main button scrolls to the hero form)
export default function ClosingCta() {
  return (
    <FinalCtaCard
      eyebrow="Ready to Open"
      heading={
        <>
          Open Your Therapy Practice <span className="text-[#d95959]">Without the Paperwork Hassle</span>
        </>
      }
      description="Therapy practice startup services work best when they start early, well before your opening date. Tell Prime your license and target opening date, and a specialist will send back your payer order with a credentialing quote for each plan."
      ctaLabel={CTA_LABEL}
      ctaHref={`#${ASSESSMENT_FORM_ID}`}
      note="Your launch plan is free, and a specialist replies within one business day. No patient information needed."
    />
  );
}
