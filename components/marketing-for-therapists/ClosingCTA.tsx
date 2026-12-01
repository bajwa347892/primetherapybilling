import FinalCtaCard from "@/components/FinalCtaCard";
import { CONSULT_ANCHOR } from "./shared";

// SECTION 9: CLOSING CTA (the shared closing card the other service pages use, components/FinalCtaCard.tsx, with this
// page's copy; the main button scrolls to the hero consult form)
export default function ClosingCTA() {
  return (
    <FinalCtaCard
      eyebrow="Get Started"
      heading={
        <>
          Get <span className="text-[#d95959]">Billing-Backed Marketing</span> for Your Therapy Practice
        </>
      }
      description="Tell us your discipline, payer list, and which service you need first. A specialist will review your current setup and show where marketing for therapists fits your caseload and payers."
      ctaLabel="Book My Marketing Consult"
      ctaHref={CONSULT_ANCHOR}
      padTop
      note="No setup fee, no long-term contract. A therapy billing specialist replies within one business day."
    />
  );
}
