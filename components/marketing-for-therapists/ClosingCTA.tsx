import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";
import { CONSULT_ANCHOR } from "./shared";

// SECTION 9: CLOSING CTA (the shared closing card the other service pages use, components/FinalCtaCard.tsx, with this
// page's copy; the main button scrolls to the hero consult form). No top padding: the FAQ's 60px bottom padding is the gap
// Closing CTA stats (same text as the correct-content site)
const STATS: CtaStat[] = [
  { value: "BAA First", label: "Signed before any patient data", icon: "/icons/cta/hipaa-baa.webp" },
  { value: "Tracker Check", label: "Booking and intake pages audited", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Your Sign-Off", label: "Before any campaign launches", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "One Team", label: "Marketing and billing under one roof", icon: "/icons/cta/therapy-practices.webp" },
];

export default function ClosingCTA() {
  return (
    <FinalCtaCard stats={STATS} illustration="man"
      eyebrow="Fill Your Caseload"
      heading={
        <>
          Fill Open Slots With <span className="text-[#d95959]">Patients You Can Bill</span>
        </>
      }
      description="Bring your payer list and the service you'd start with. A specialist reviews your current setup and shows where each campaign would aim, so new callers carry plans you're credentialed with."
      ctaLabel="Book My Marketing Consult"
      ctaHref={CONSULT_ANCHOR}
      note="A therapy billing specialist replies within one business day."
    />
  );
}
