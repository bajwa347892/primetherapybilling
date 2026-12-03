import Hero from "@/components/services/aba-therapy/Hero";
import type { CtaStat } from "@/components/FinalCtaCard";
import Stats from "@/components/services/aba-therapy/Stats";
import Services from "@/components/services/aba-therapy/Services";
import PrimeDifference from "@/components/services/aba-therapy/PrimeDifference";
import PracticeSizes from "@/components/services/aba-therapy/PracticeSizes";
import Pricing from "@/components/services/aba-therapy/Pricing";
import PayerRules from "@/components/services/aba-therapy/PayerRules";
import SwitchingOver from "@/components/services/aba-therapy/SwitchingOver";
import PlatformIntegrations from "@/components/services/aba-therapy/PlatformIntegrations";
import FAQ from "@/components/services/aba-therapy/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct } from "@/config/pricing";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

const { perBcbaPerMonth } = BILLING_TERMS.abaPriorAuthFairUse;

// Title 50 characters (the price), description 155 (the full keyword, the ABA angle, and the free-authorization offer).
// The description is built differently from the mental health page's (no keyword-colon-list pattern).
// The rate and the fair-use number come from config/pricing.ts.
const PAGE = {
  title: `Affordable ABA Therapy Billing Services From ${formatPct(BILLING_RATE_MIN)}`,
  description: `Expert ABA therapy billing services built around units and authorizations. BCBA and RBT time coded right, Medicaid EVV matched, and ${perBcbaPerMonth} free auths per BCBA.`,
  path: "/specialities/aba-therapy-billing",
};

export const metadata = pageMetadata(PAGE);

// Closing CTA stats (same text as the correct-content site)
const CLOSING_STATS: CtaStat[] = [
  { value: "EVV Match", label: "Visit records matched before claims go out", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "Lost Units", label: "Hours scheduled checked against units billed", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "Each MCO", label: "Its own filing deadline tracked", icon: "/icons/cta/therapy-practices.webp" },
  { value: "Old Claims", label: "Worked at your same rate", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function AbaHeroSection() {
  return (
    <div className="therapy-fonts">
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "ABA Therapy Billing", path: PAGE.path }]}
        extra={[
          serviceSchema({
            name: "ABA Therapy Billing Services",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "ABA therapy billing",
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

      {/* =========================================================================
          SECTION 1: HERO SECTION
          ========================================================================= */}
      <Hero />

      {/* =========================================================================
          SECTION 2: STATS & TRACK RECORD SECTION
          ========================================================================= */}
      <Stats />

      {/* =========================================================================
          SECTION 3: END-TO-END SERVICES GRID
          ========================================================================= */}
      <Services />

      {/* =========================================================================
          SECTION 4: WHAT PRIME DOES DIFFERENTLY
          ========================================================================= */}
      <PrimeDifference />

      {/* =========================================================================
          SECTION 5: EVERY PRACTICE SIZE
          ========================================================================= */}
      <PracticeSizes />

      {/* =========================================================================
          SECTION 5B: ABA PRICING
          ========================================================================= */}
      <Pricing />

      {/* =========================================================================
          SECTION 6: HOW ABA BILLING WORKS ACROSS MEDICAID, MCOS, AND COMMERCIAL PAYERS
          ========================================================================= */}
      <PayerRules />

      {/* =========================================================================
          SECTION 7: SWITCHING OVER (UPDATED: FIXED HEADER OVERLAP & TEXT MERGING)
          ========================================================================= */}
      <SwitchingOver />

      {/* =========================================================================
          SECTION 8: WE BILL INSIDE THE PLATFORM YOUR CLINIC ALREADY RUNS
          ========================================================================= */}
      <PlatformIntegrations />

      {/* =========================================================================
          SECTION 9: ABA BILLING FAQS
          ========================================================================= */}
      <FAQ />
      {/* Final CTA: the homepage's quote banner, with this page's copy and bullets */}
      <FinalCTA stats={CLOSING_STATS}
        eyebrow="Your ABA Rate"
        heading={
          <>
            Hand Off the Units and <span className="text-[#d95959]">Keep Your BCBAs on the Floor</span>
          </>
        }
        description={
          <>
            Tell us how many BCBAs you have and what the practice collects each month. An ABA billing specialist sends back
            a written rate from {formatPct(BILLING_RATE_MIN)} of collections, with {perBcbaPerMonth} prior authorizations per BCBA
            each month included in it.
          </>
        }
        source="ABA Therapy Billing Final CTA"
        buttonLabel="Get My ABA Billing Rate"
        trustPoints={[
          `Rates from ${formatPct(BILLING_RATE_MIN)}`,
          `${perBcbaPerMonth} free prior auths per BCBA`,
          "Works in CentralReach and Rethink",
          "Medicaid EVV handled",
        ]}
      />
    </div>
  );
}
