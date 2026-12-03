import Hero from "@/components/services/medical-billing-therapists/Hero";
import type { CtaStat } from "@/components/FinalCtaCard";
import Stats from "@/components/services/medical-billing-therapists/Stats";
import Services from "@/components/services/medical-billing-therapists/Services";
import WhoWeWorkWith from "@/components/services/medical-billing-therapists/WhoWeWorkWith";
import WhyPrime from "@/components/services/medical-billing-therapists/WhyPrime";
import Pricing from "@/components/services/medical-billing-therapists/Pricing";
import SwitchingOver from "@/components/services/medical-billing-therapists/SwitchingOver";
import FreeAssessmentBanner from "@/components/services/medical-billing-therapists/FreeAssessmentBanner";
import Specialties from "@/components/services/medical-billing-therapists/Specialties";
import SecurityCompliance from "@/components/services/medical-billing-therapists/SecurityCompliance";
import FAQ from "@/components/services/medical-billing-therapists/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

// Title 65 characters (Google may trim "Billing"; the site name shows above the title anyway), description 150.
// The rate comes from config/pricing.ts ("from" the lowest rate, per the pricing rule).
const PAGE = {
  title: "Affordable Medical Billing for Therapists | Prime Therapy Billing",
  description: `Specialized medical billing for therapists at affordable rates from ${formatPct(BILLING_RATE_MIN)}. Every billing service for PT, OT, SLP, ABA, and mental health. Get a quote.`,
  path: "/services/medical-billing-therapists",
};

export const metadata = pageMetadata(PAGE);

// ============================================================================
// MAIN COMPONENT
// ============================================================================
// Closing CTA stats (same text as the correct-content site)
const CLOSING_STATS: CtaStat[] = [
  { value: "Short Pays", label: "Flagged against your contracted rate", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Auth Renewals", label: "Filed before visits run out", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "Appeals Included", label: "Every denial traced and worked", icon: "/icons/cta/hipaa-baa.webp" },
  { value: "Old AR", label: "Closest to deadline worked first", icon: "/icons/cta/therapy-practices.webp" },
];

export default function PtHeroAndServices() {
  return (
    <div className="therapy-fonts">
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "Medical Billing for Therapists", path: PAGE.path }]}
        extra={[
          serviceSchema({
            name: "Medical Billing for Therapists",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "Medical billing and revenue cycle management",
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
          SECTION 1: HERO
          ===================================================================== */}
      <Hero />

      {/* =====================================================================
          SECTION 2: STATS
          ===================================================================== */}
      <Stats />

      {/* =====================================================================
          SECTION 3: END-TO-END SERVICES GRID
          ===================================================================== */}
      <Services />

      {/* =====================================================================
          SECTION 4: WHO WE WORK WITH
          ===================================================================== */}
      <WhoWeWorkWith />

      {/* =====================================================================
          SECTION 5: WHY PRIME
          ===================================================================== */}
      <WhyPrime />

      {/* =========================================================================
          SECTION 5B: FEE CALCULATOR
          ========================================================================= */}
      <Pricing />

      {/* =====================================================================
          SECTION 6: SWITCHING OVER
          ===================================================================== */}
      <SwitchingOver />

      {/* =====================================================================
          SECTION 7: FREE ASSESSMENT BANNER
          ===================================================================== */}
      <FreeAssessmentBanner />

      {/* =====================================================================
          SECTION 8: FIVE SPECIALTIES
          ===================================================================== */}
      <Specialties />

      {/* =====================================================================
          SECTION 9: SECURITY AND COMPLIANCE
          ===================================================================== */}
      <SecurityCompliance />

      {/* =====================================================================
          FAQS
          ===================================================================== */}
      <FAQ />

      {/* =====================================================================
          SECTION 11: FINAL CTA (the homepage's quote banner, with this page's copy)
          ===================================================================== */}
      <FinalCTA stats={CLOSING_STATS} illustration="man"
        eyebrow="Your Written Rate"
        heading={
          <>
            Hand Off the <span className="text-[#d95959]">Billing</span> and Keep Your Clinical Hours
          </>
        }
        description={
          <>
            Tell us your specialty and monthly collections. A therapy billing specialist replies within one business day with your written rate for medical billing, starting at {formatPct(BILLING_RATE_MIN)} of collections with no setup fee. Questions about switching get answered before you commit to anything.
          </>
        }
        source="Medical Billing Therapists Final CTA"
        buttonLabel="Get My Therapy Billing Rate"
      />
    </div>
  );
}
