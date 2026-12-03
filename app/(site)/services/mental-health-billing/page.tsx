import Hero from "@/components/services/mental-health-billing/Hero";
import type { CtaStat } from "@/components/FinalCtaCard";
import Stats from "@/components/services/mental-health-billing/Stats";
import Services from "@/components/services/mental-health-billing/Services";
import WhyPrime from "@/components/services/mental-health-billing/WhyPrime";
import Pricing from "@/components/services/mental-health-billing/Pricing";
import PayerRules from "@/components/services/mental-health-billing/PayerRules";
import LicenseTypes from "@/components/services/mental-health-billing/LicenseTypes";
import CptCodes from "@/components/services/mental-health-billing/CptCodes";
import SwitchingOver from "@/components/services/mental-health-billing/SwitchingOver";
import EhrSystems from "@/components/services/mental-health-billing/EhrSystems";
import FAQ from "@/components/services/mental-health-billing/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

// Title 52 characters (the price lives here), description 151 (the full keyword, every license, and the whole service).
// The rate comes from config/pricing.ts; per the pricing rule it reads "from" the lowest rate.
const PAGE = {
  title: `Affordable Mental Health Billing Services From ${formatPct(BILLING_RATE_MIN)}`,
  description:
    "End-to-end mental health billing services for LCSWs, LPCs, LMFTs, psychologists, and PMHNPs: eligibility, coding, claims, prior auths, denials, and AR.",
  path: "/specialities/mental-health-billing-services",
};

export const metadata = pageMetadata(PAGE);

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================
// Closing CTA stats (same text as the correct-content site)
const CLOSING_STATS: CtaStat[] = [
  { value: "Carve-Outs", label: "Claims sent to the company that pays", icon: "/icons/cta/therapy-practices.webp" },
  { value: "POS 10", label: "Medicare home sessions at the higher rate", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "Parity Appeals", label: "When therapy gets a stricter standard", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Notes Private", label: "Payers get progress notes only", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function PtHeroAndServices() {
  return (
    <div className="therapy-fonts">
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "Mental Health Billing Services", path: PAGE.path }]}
        extra={[
          serviceSchema({
            name: "Mental Health Billing Services",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "Behavioral health billing",
            offerDescription: `From ${formatPct(BILLING_RATE_MIN)} of monthly collections, with no setup fee`,
          }),
        ]}
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Google+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" precedence="default" />
      <style>{`
        /* Same families as the home page: Google Sans for body text, Montserrat for headings */
        .therapy-fonts,
        .font-body {
          font-family: 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        .font-heading {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: HERO SECTION
          ===================================================================== */}
      <Hero />

      {/* =====================================================================
          SECTION 2: STATS & TRACK RECORD SECTION
          ===================================================================== */}
      <Stats />

      {/* =====================================================================
          SECTION 3: END-TO-END SERVICES GRID
          ===================================================================== */}
      <Services />

      {/* =====================================================================
          SECTION 4: WHY MENTAL HEALTH PRACTICES CHOOSE PRIME THERAPY BILLING
          ===================================================================== */}
      <WhyPrime />

      {/* =========================================================================
          SECTION 4B: MENTAL HEALTH PRICING
          ========================================================================= */}
      <Pricing />

      {/* =====================================================================
          SECTION 5: HOW MENTAL HEALTH BILLING WORKS ACROSS PAYERS
          ===================================================================== */}
      <PayerRules />

      {/* =====================================================================
          SECTION 6: MENTAL HEALTH BILLING SERVICES ACROSS SIX LICENSE TYPES
          ===================================================================== */}
      <LicenseTypes />

      {/* =====================================================================
          SECTION 7: MENTAL HEALTH CPT CODES & BILLING RULES
          ===================================================================== */}
      <CptCodes />

      {/* =========================================================================
          SECTION 8: SWITCHING OVER
          ========================================================================= */}
      <SwitchingOver />

      {/* =========================================================================
          SECTION 8B: EHR AND EMR SYSTEMS
          ========================================================================= */}
      <EhrSystems />

      {/* =========================================================================
          SECTION 10: COMMON QUESTIONS
          ========================================================================= */}
      <FAQ />

      {/* =========================================================================
          SECTION 11: FINAL CTA (the homepage's quote banner, with this page's copy)
          ========================================================================= */}
      <FinalCTA stats={CLOSING_STATS}
        eyebrow="Your Practice Rate"
        heading={
          <>
            Hand Off the Claims and <span className="text-[#d95959]">Keep Your Sessions Clinical</span>
          </>
        }
        description={
          <>
            Tell us your license type and monthly collections, and a mental health billing specialist answers with the exact
            rate your practice would pay. Rates begin at {formatPct(BILLING_RATE_MIN)} of what you collect, setup costs nothing, and your previous
            biller&apos;s unpaid claims get worked under the same rate.
          </>
        }
        source="Mental Health Billing Final CTA"
        buttonLabel="Get My Billing Rate"
        trustPoints={["Rates from " + formatPct(BILLING_RATE_MIN), "Carve-out claims routed right", "Works in SimplePractice and TherapyNotes", "Client records protected by a BAA"]}
      />
    </div>
  );
}
