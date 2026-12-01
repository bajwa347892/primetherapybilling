import Hero from "@/components/pricing/Hero";
import Services from "@/components/pricing/Services";
import PricingPlans from "@/components/pricing/PricingPlans";
import CredentialingPricing from "@/components/pricing/CredentialingPricing";
import StandalonePricing from "@/components/pricing/StandalonePricing";
import ExcludedCharges from "@/components/pricing/ExcludedCharges";
import QuoteForm from "@/components/pricing/QuoteForm";
import FAQ from "@/components/pricing/FAQ";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";
import { BILLING_RATE_MIN, BILLING_TIERS, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// ============================================================================
// 3. MAIN COMPONENT
// ============================================================================
// The page answers "how much does therapy billing cost": the title asks it, the description answers from the lowest rate.
// Title 59 characters, description 147.
const PAGE = {
  title: "How Much Does Therapy Billing Cost? | Prime Therapy Billing",
  description: `How much does therapy billing cost? From ${formatPct(BILLING_RATE_MIN)} of monthly collections at Prime Therapy Billing, with $0 setup and credentialing from ${formatUsd(CREDENTIALING.commercial)} per payer.`,
  path: "/pricing",
};

export const metadata = pageMetadata(PAGE);

// The billing tiers from config/pricing.ts, so the structured data always matches the page
const PLANS = BILLING_TIERS.map((tier) => ({
  name: tier.name,
  description: `${tier.range.replace("/mo", " a month")} in collections. ${formatPct(tier.ratePct)} of collections${"monthlyMinimum" in tier ? `, with a ${formatUsd(tier.monthlyMinimum)} monthly minimum` : ""}.`,
  minimum: "monthlyMinimum" in tier ? tier.monthlyMinimum : undefined,
}));

export default function PricingAndCredentialingPage() {
  return (
    <div className="pricing-page w-full bg-white font-sans antialiased selection:bg-[#521C58] selection:text-white">
      <PageSchema
        {...PAGE}
        crumbs={[{ name: "Home", path: "/" }, { name: "Pricing", path: PAGE.path }]}
        extra={[{
          ...serviceSchema({ name: "Therapy Billing Services", description: PAGE.description, path: PAGE.path, serviceType: "Medical billing and revenue cycle management" }),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Therapy billing plans",
            itemListElement: PLANS.map((plan) => ({
              "@type": "Offer",
              name: `${plan.name} plan`,
              description: plan.description,
              ...(plan.minimum ? { priceSpecification: { "@type": "UnitPriceSpecification", minPrice: plan.minimum, priceCurrency: "USD", unitText: "MONTH" } } : {}),
            })),
          },
        }]}
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Google+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" precedence="default" />
      <style>{`
        .pricing-page .font-heading {
          font-family: 'Montserrat', sans-serif !important;
        }
        .pricing-page .font-body {
          font-family: 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
        }
      `}</style>
      {/* ======================================================================
          SECTION 1: HERO / TOP SECTION
          ====================================================================== */}
      <Hero />

      {/* ======================================================================
          SECTION 2: THERAPY BILLING COST BY MONTHLY COLLECTIONS
          ====================================================================== */}
      <PricingPlans />

      {/* ======================================================================
          SECTION 3: END-TO-END SERVICES GRID
          ====================================================================== */}
      <Services />

      {/* ======================================================================
          SECTION 4: CREDENTIALING PRICED PER PAYER
          ====================================================================== */}
      <CredentialingPricing />

      {/* ======================================================================
          SECTION 5: WHAT STANDALONE BILLING SERVICES COST
          ====================================================================== */}
      <StandalonePricing />

      {/* ======================================================================
          SECTION 6: FEES THAT NEVER APPEAR ON YOUR INVOICE
          ====================================================================== */}
      <ExcludedCharges />

      {/* ======================================================================
          SECTION 7: REQUEST A WRITTEN QUOTE
          ====================================================================== */}
      <QuoteForm />

      {/* ======================================================================
          SECTION 8: WHAT PRACTICES ASK ABOUT THERAPY BILLING COSTS
          (no final CTA on this page, per Hamza 2026-11-28: the quote form above is the page's call to action)
          ====================================================================== */}
      <FAQ />
    </div>
  );
}
