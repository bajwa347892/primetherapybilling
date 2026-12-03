import Hero from "@/components/services/physical-therapy/Hero";
import type { CtaStat } from "@/components/FinalCtaCard";
import Stats from "@/components/services/physical-therapy/Stats";
import Services from "@/components/services/physical-therapy/Services";
import SpecialistCase from "@/components/services/physical-therapy/SpecialistCase";
import PracticeTypes from "@/components/services/physical-therapy/PracticeTypes";
import PracticeSizes from "@/components/services/physical-therapy/PracticeSizes";
import Pricing from "@/components/services/physical-therapy/Pricing";
import BillingDifference from "@/components/services/physical-therapy/BillingDifference";
import CptCodes from "@/components/services/physical-therapy/CptCodes";
import SwitchingOver from "@/components/services/physical-therapy/SwitchingOver";
import PlatformIntegrations from "@/components/services/physical-therapy/PlatformIntegrations";
import FAQ from "@/components/services/physical-therapy/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

// Title 54 characters ("Precise" matches the H1; the "| From" shape differs from the mental health and ABA titles),
// description 155 (opens on the final CTA's promise, then the full keyword, the rate, and the PT specifics).
// The rate comes from config/pricing.ts; per the pricing rule it reads "from" the lowest rate.
const PAGE = {
  title: `Precise Physical Therapy Billing Services | From ${formatPct(BILLING_RATE_MIN)}`,
  description: `Get paid for every unit your PTs document. Affordable physical therapy billing services from ${formatPct(BILLING_RATE_MIN)}, with 8-minute units and KX/CQ modifiers run by experts.`,
  path: "/specialities/physical-therapy-billing",
};

export const metadata = pageMetadata(PAGE);

// Closing CTA stats (same text as the correct-content site)
const CLOSING_STATS: CtaStat[] = [
  { value: "8-Minute Rule", label: "Every timed unit counted", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "KX Balance", label: "Tracked for each Medicare patient", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "CQ Checked", label: "On every PT and PTA split visit", icon: "/icons/cta/hipaa-baa.webp" },
  { value: "24 Hours", label: "To file a new PT once paperwork is complete", icon: "/icons/cta/therapy-practices.webp" },
];

export default function PtHeroAndServices() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "Physical Therapy Billing", path: PAGE.path }]}
        extra={[
          serviceSchema({
            name: "Physical Therapy Billing Services",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "Physical therapy billing",
            offerDescription: `From ${formatPct(BILLING_RATE_MIN)} of monthly collections, with no setup fee`,
          }),
        ]}
      />
      {/* Site fonts for the sections restyled so far: Montserrat for headings (.font-heading), Google Sans for body text (.font-body) */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Google+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" precedence="default" />
      <style>{`
        .font-body {
          font-family: 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        .font-heading {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>

      {/* =========================================================================
          SECTION 1: HERO SECTION
          ========================================================================= */}
      <Hero />

      {/* =========================================================================
          SECTION 2: STATS & TRACK RECORD SECTION (COMPACT PADDING)
          ========================================================================= */}
      <Stats />

      {/* =========================================================================
          SECTION 3: END-TO-END SERVICES GRID
          ========================================================================= */}
      <Services />

      {/* =========================================================================
          SECTION 4: THE SPECIALIST CASE
          ========================================================================= */}
      <SpecialistCase />

      {/* =========================================================================
          SECTION 5: PRACTICE TYPES
          ========================================================================= */}
      <PracticeTypes />

      {/* =========================================================================
          SECTION 5B: PRACTICE SIZE
          ========================================================================= */}
      <PracticeSizes />

      {/* =========================================================================
          SECTION 5C: PT PRICING
          ========================================================================= */}
      <Pricing />

      {/* =========================================================================
          SECTION 6: THE PT BILLING DIFFERENCE (8-MINUTE RULE & MEDICARE MODIFIERS)
          ========================================================================= */}
      <BillingDifference />

      {/* =========================================================================
          SECTION 7: PT CPT CODES: TIMED, UNTIMED, AND EVALUATION CODES
          ========================================================================= */}
      <CptCodes />

      {/* =========================================================================
          SECTION 8: SWITCHING OVER TIMELINE
          ========================================================================= */}
      <SwitchingOver />

      {/* =========================================================================
          SECTION 9: PT DOCUMENTATION SYSTEMS
          ========================================================================= */}
      <PlatformIntegrations />

      {/* FAQs are the final physical therapy page section, before the shared footer. */}
      <FAQ />
      {/* Final CTA: homepage form CTA. Heading closes on the H1's promise; shape differs from the mental health and ABA
          "Hand Off the ___" headings. Rate from config/pricing.ts */}
      <FinalCTA stats={CLOSING_STATS} illustration="man"
        eyebrow="Clinic Quote"
        heading={
          <>
            Get Paid for <span className="text-[#f08585]">Every Unit Your PTs Document</span>
          </>
        }
        description={
          <>
            Share your PT and PTA headcount and what the clinic collects each month. You&apos;ll hear back from a PT billing expert
            within one business day, and your rate starts from {formatPct(BILLING_RATE_MIN)} of collections. Every benefit check and
            prior authorization is part of that&nbsp;rate.
          </>
        }
        source="Physical Therapy Billing Final CTA"
        buttonLabel="Get My PT Billing Rate"
        trustPoints={[
          `From ${formatPct(BILLING_RATE_MIN)} of collections`,
          `${formatUsd(BILLING_TERMS.setupFee)} setup fee`,
          "Works inside WebPT and Prompt",
          "KX and CQ tracked per patient",
        ]}
      />
    </>
  );
}
