import type { Metadata } from "next";
import Hero from "@/components/services/psychology/Hero";
import { ProofStats, ProblemsWeSolve, Services, Payers, PracticesWeServe, WhyPrime, Onboarding, Pricing } from "@/components/services/psychology/Sections";
import FAQ from "@/components/services/psychology/FAQ";
import ClosingCta from "@/components/services/psychology/ClosingCta";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

const PAGE = {
  title: "Outsourced Psychology Billing Services, Handled End to End",
  description:
    "Expert medical billing for psychologists. One team bills your testing and therapy and tracks every authorization, so more of your work turns into revenue.",
  path: "/psychology-billing-services",
};

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and this
// Service with its offers. FAQPage comes from the FAQ section. No Review or AggregateRating markup.
const SERVICE_NAME = "Psychology Billing Services";

const percentOffer = (name: string, rate: number, minPrice: number, maxPrice?: number) => ({
  "@type": "Offer",
  name,
  description: `${rate}% of collections. No setup fee and no long-term contract.`,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: rate,
    unitCode: "P1",
    unitText: "percent of monthly collections",
    eligibleTransactionVolume: { "@type": "PriceSpecification", minPrice, ...(maxPrice ? { maxPrice } : {}), priceCurrency: "USD" },
  },
});

const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: SERVICE_NAME,
    description:
      "Testing and therapy billing for PhD and PsyD psychologists, covering CPT 96130 to 96139 testing claims, therapy and intake claims, testing prior authorization, claim submission, payment posting, denial appeals, AR follow-up, and patient statements, with one account manager per practice.",
    path: PAGE.path,
    serviceType: "Medical billing and revenue cycle management for psychologists",
  }),
  alternateName: ["Medical Billing for Psychologists", "Psychologist Billing Services"],
  audience: {
    "@type": "Audience",
    audienceType: "PhD and PsyD psychologists, neuropsychologists, and psychology group practices",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Psychology billing services",
    itemListElement: [
      "Testing evaluation billing (CPT 96130 and 96131)",
      "Neuropsychological evaluation billing (CPT 96132, 96133, 96116, and 96121)",
      "Psychologist test administration billing (CPT 96136 and 96137)",
      "Technician test administration billing (CPT 96138 and 96139)",
      "Therapy and intake billing (CPT 90791, 90832, 90834, 90837, 90846, 90847, 90853)",
      "Testing prior authorization",
      "Psychologist credentialing",
      "Monthly testing and therapy billing reports",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  offers: [
    {
      "@type": "Offer",
      name: "Free Psychology Billing Assessment",
      description: "A specialist reviews your denial reports and payer totals at no charge and with no obligation.",
      price: 0,
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Monthly collections under $10,000",
      description: "$399 flat per month. No setup fee and no long-term contract.",
      price: 399,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: 399,
        priceCurrency: "USD",
        unitCode: "MON",
        unitText: "per month",
        eligibleTransactionVolume: { "@type": "PriceSpecification", maxPrice: 10000, priceCurrency: "USD" },
      },
    },
    percentOffer("Monthly collections $10,000 to $50,000", 3.99, 10000, 50000),
    percentOffer("Monthly collections $50,000 to $150,000", 3.49, 50000, 150000),
    percentOffer("Monthly collections over $150,000", 2.99, 150000),
  ],
};

export const metadata: Metadata = pageMetadata(PAGE);

export default function PsychologyBillingServicesPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: SERVICE_NAME, path: PAGE.path },
        ]}
        extra={[SERVICE_SCHEMA]}
      />
      {/* Site fonts: Montserrat for headings (.font-heading), Google Sans for body text (.font-body) */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Google+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
        precedence="default"
      />
      <style>{`
        .font-body {
          font-family: 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        .font-heading {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>

      {/* SECTION 1: HERO */}
      <Hero />

      {/* SECTION 2: PROOF STATS */}
      <ProofStats />

      {/* SECTION 3: PROBLEMS WE SOLVE */}
      <ProblemsWeSolve />

      {/* SECTION 4: SERVICES */}
      <Services />

      {/* SECTION 5: PAYERS */}
      <Payers />

      {/* SECTION 6: PRACTICES WE SERVE */}
      <PracticesWeServe />

      {/* SECTION 7: WHY PRIME */}
      <WhyPrime />

      {/* SECTION 8: ONBOARDING */}
      <Onboarding />

      {/* SECTION 9: PRICING */}
      <Pricing />

      {/* SECTION 10: FAQ */}
      <FAQ />

      {/* SECTION 11: CLOSING CTA */}
      <ClosingCta />
    </>
  );
}
