import Hero from "@/components/services/insurance-credentialing-therapists/Hero";
import type { CtaStat } from "@/components/FinalCtaCard";
import { STATS as CREDENTIALING_STATS } from "@/components/services/insurance-credentialing-therapists/Stats";
import Stats from "@/components/services/insurance-credentialing-therapists/Stats";
import Services from "@/components/services/insurance-credentialing-therapists/Services";
import SwitchingOver from "@/components/services/insurance-credentialing-therapists/SwitchingOver";
import WhyPrime from "@/components/services/insurance-credentialing-therapists/WhyPrime";
import Pricing from "@/components/services/insurance-credentialing-therapists/Pricing";
import Disciplines from "@/components/services/insurance-credentialing-therapists/Disciplines";
import GovernmentEnrollment from "@/components/services/insurance-credentialing-therapists/GovernmentEnrollment";
import PayerRouting from "@/components/services/insurance-credentialing-therapists/PayerRouting";
import PracticeSizes from "@/components/services/insurance-credentialing-therapists/PracticeSizes";
import StateLines from "@/components/services/insurance-credentialing-therapists/StateLines";
import PayerContracting from "@/components/services/insurance-credentialing-therapists/PayerContracting";
import FourWays from "@/components/services/insurance-credentialing-therapists/FourWays";
import FAQ from "@/components/services/insurance-credentialing-therapists/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { CREDENTIALING, formatUsd } from "@/config/pricing";
import { COMPANY_STATS } from "@/config/stats";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

// Title 56 characters, description 160. The price and payer count come from config/pricing.ts and config/stats.ts.
const PAGE = {
  title: "Fast Insurance Credentialing & Enrollment for Therapists",
  description: `Affordable insurance credentialing and enrollment for therapists from ${formatUsd(CREDENTIALING.commercial)} per payer, filed within 24 hours across ${COMPANY_STATS.payers} Medicare, Medicaid, and commercial plans.`,
  path: "/insurance-credentialing-for-therapists",
};

export const metadata = pageMetadata(PAGE);

// ============================================================================
// MAIN COMPONENT
// ============================================================================
// Closing CTA stats (same text as the correct-content site)
const CTA_ICONS = [
  "/icons/insurance-credentialing-page/state%20lines/Practices%20Credentialing%2010%20or%20More%20States.webp",
  "/icons/insurance-credentialing-page/why%20prime/5%20Approved%20First,%20Billed%20After.webp",
  "/icons/medical-billing-therapist-page/why%20prime/A%20Named%20Account%20Manager.webp",
  "/icons/insurance-credentialing-page/why%20prime/1%20Therapy-Only,%20Every%20License.webp",
];
const CTA_STATS: CtaStat[] = CREDENTIALING_STATS.map((item, i) => ({ value: item.stat, label: item.label, icon: CTA_ICONS[i] }));

export default function PtHeroAndServices() {
  return (
    <div className="therapy-fonts">
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "Insurance Credentialing for Therapists", path: PAGE.path }]}
        extra={[
          serviceSchema({
            name: "Insurance Credentialing for Therapists",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "Provider credentialing and payer enrollment",
            offerDescription: `From ${formatUsd(CREDENTIALING.commercial)} per commercial payer`,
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

      {/* =========================================================================
          SECTION 4: SWITCHING OVER
          ========================================================================= */}
      <SwitchingOver />

      {/* =====================================================================
          SECTION 5: WHY PRIME
          ===================================================================== */}
      <WhyPrime />

      {/* =====================================================================
          SECTION 5B: PRICING
          ===================================================================== */}
      <Pricing />

      {/* =====================================================================
          SECTION 6: BY DISCIPLINE - INSURANCE CREDENTIALING FOR SIX DISCIPLINES
          ===================================================================== */}
      <Disciplines />

      {/* =====================================================================
          SECTION 7: MEDICARE AND MEDICAID - GOVERNMENT ENROLLMENT
          ===================================================================== */}
      <GovernmentEnrollment />

      {/* =====================================================================
          SECTION 8: PAYER BY LICENSE - HOW BEHAVIORAL HEALTH CREDENTIALING GETS ROUTED
          ===================================================================== */}
      <PayerRouting />

      {/* =====================================================================
          SECTION 8B: WHO WE SERVE - PRACTICE SIZES
          ===================================================================== */}
      <PracticeSizes />

      {/* =====================================================================
          SECTION 9: ACROSS STATE LINES - CREDENTIALING REQUIREMENTS
          ===================================================================== */}
      <StateLines />

      {/* =====================================================================
          SECTION 10: PAYER CONTRACTING, FEE SCHEDULES, AND CLOSED PANEL STRATEGY
          ===================================================================== */}
      <PayerContracting />

      {/* =====================================================================
          SECTION 11: FOUR WAYS TO GET ON PANELS
          ===================================================================== */}
      <FourWays />

      {/* =====================================================================
          SECTION 12: FAQS
          ===================================================================== */}
      <FAQ />

      {/* =====================================================================
          SECTION 13: FINAL CTA (the homepage's quote banner, with this page's copy)
          ===================================================================== */}
      <FinalCTA stats={CTA_STATS} illustration="man"
        eyebrow="Next Step"
        heading={
          <>
            Get <span className="whitespace-nowrap text-[#d95959]">In{"‑"}Network Sooner</span>, Under Your Own NPI
          </>
        }
        description={
          <>
            Tell us your license type and the payers you want to join. A credentialing specialist replies within one business
            day with your payer list and price, starting at {formatUsd(CREDENTIALING.commercial)} per commercial payer. Every
            application goes out within 24 hours once your documents are complete.
          </>
        }
        source="Insurance Credentialing Final CTA"
        buttonLabel="Start My Credentialing"
        variant="credentialing"
      />
    </div>
  );
}
