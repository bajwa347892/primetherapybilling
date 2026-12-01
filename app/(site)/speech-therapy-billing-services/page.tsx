import type { Metadata } from "next";
import Hero from "@/components/services/speech-therapy/Hero";
import TrustStrip from "@/components/services/speech-therapy/TrustStrip";
import Services from "@/components/services/speech-therapy/Services";
import WhoWeServe from "@/components/services/speech-therapy/WhoWeServe";
import ApprovalToPayment from "@/components/services/speech-therapy/ApprovalToPayment";
import SlpRules from "@/components/services/speech-therapy/SlpRules";
import CodeTransition from "@/components/services/speech-therapy/CodeTransition";
import CptCodes from "@/components/services/speech-therapy/CptCodes";
import MedicareRules from "@/components/services/speech-therapy/MedicareRules";
import WhyChooseUs from "@/components/services/speech-therapy/WhyChooseUs";
import Pricing from "@/components/services/speech-therapy/Pricing";
import Onboarding from "@/components/services/speech-therapy/Onboarding";
import FAQ from "@/components/services/speech-therapy/FAQ";
import ClosingCta from "@/components/services/speech-therapy/ClosingCta";
import MobileStickyBar from "@/components/services/speech-therapy/MobileStickyBar";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

const PAGE = {
  title: "2027-Ready Speech Therapy Billing Services From 2.99%",
  description:
    "Speech therapy billing services from 2.99% that maximize SLP reimbursement: 2027 code transition, GN and KX handled, 98.7% clean claims, no setup fee.",
  path: "/speech-therapy-billing-services",
};

const OG = {
  title: "2027-Ready Speech Therapy Billing Services",
  description: "Collect what every SLP session earns. From 2.99% of collections, no setup fee, and live claims in 5 to 7 business days.",
};

const baseMetadata = pageMetadata(PAGE);

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and this
// Service with its offers. FAQPage comes from the FAQ section. No Review or AggregateRating markup.
const SERVICE_NAME = "Speech Therapy Billing Services";

const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: SERVICE_NAME,
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Speech therapy billing",
  }),
  alternateName: ["SLP Billing Services", "Speech Pathology Billing", "Speech Therapy Billing Outsourcing"],
  category: "Medical billing and revenue cycle management",
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Speech-language pathologists (SLPs), SLP private and group practices, pediatric speech and feeding clinics, adult neuro rehab practices, teletherapy practices, school-based SLP services, and multi-discipline rehab clinics",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "SLP Billing Services",
    itemListElement: [
      "Insurance Verification",
      "2027-Ready Coding",
      "Clean Claim Submission",
      "Medicare Billing",
      "Denial Management",
      "Pediatric and Dysphagia Billing",
      "AR Recovery",
      "Monthly Revenue Reports",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  offers: [
    {
      "@type": "Offer",
      name: "Monthly collections under $10,000",
      description: "$399 flat per month",
      price: "399",
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: "399", priceCurrency: "USD", unitText: "MONTH" },
    },
    { "@type": "Offer", name: "Monthly collections $10,000 to $50,000", description: "3.99% of collections" },
    { "@type": "Offer", name: "Monthly collections $50,000 to $150,000", description: "3.49% of collections" },
    { "@type": "Offer", name: "Monthly collections over $150,000", description: "2.99% of collections" },
  ],
};

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

export default function SpeechTherapyBillingServicesPage() {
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

      {/* SECTION 2: TRUST STRIP */}
      <TrustStrip />

      {/* SECTION 3: SERVICES, then its CTA banner */}
      <Services />
      <BoxedCtaBanner highlight="collect the maximum"
        soft
        statement="Hand your SLP billing to specialists who know GN and the 2027 codes, "
        accent="and collect the maximum your sessions earn."
        button="Maximize My Reimbursement"
      />

      {/* SECTION 4: WHO WE SERVE, then its CTA banner */}
      <WhoWeServe />
      <BoxedCtaBanner highlight="we&apos;d bill it"
        statement="Don't see your setup? "
        accent="Tell us how your practice runs, and we'll show you how we'd bill it."
        button="Talk to an SLP Billing Specialist"
      />

      {/* SECTION 5: APPROVAL TO PAYMENT */}
      <ApprovalToPayment />

      {/* SECTION 6: SLP BILLING RULES */}
      <SlpRules />

      {/* SECTION 7: 2027 CODE TRANSITION, then its CTA banner */}
      <CodeTransition />
      <BoxedCtaBanner highlight="2027 code map" statement="Get your 2027 code map before January 1, " accent="built from your own session data." button="Get My 2027 Code Plan" />

      {/* SECTION 8: CPT CODES */}
      <CptCodes />

      {/* SECTION 9: MEDICARE AND ICD-10, then its CTA banner */}
      <MedicareRules />
      <BoxedCtaBanner highlight="no claim stalls"
        statement="Let our team track every Medicare certification and KX threshold, "
        accent="so no claim stalls on a missing date."
        button="Maximize My Medicare Reimbursement"
      />

      {/* SECTION 10: WHY CHOOSE US */}
      <WhyChooseUs />

      {/* SECTION 11: PRICING, then its CTA banner */}
      <Pricing />
      <BoxedCtaBanner highlight="reimbursement you&apos;re missing"
        statement="Tell us your monthly collections, "
        accent="and we'll show your rate and the reimbursement you're missing today."
        button="Get My SLP Billing Quote"
      />

      {/* SECTION 12: ONBOARDING, then its CTA banner */}
      <Onboarding />
      <BoxedCtaBanner highlight="your first week" soft statement="Tell us your EHR and payers, " accent="and we'll map your first week before you commit." button="Map My First Week" />

      {/* SECTION 13: FAQ */}
      <FAQ />

      {/* SECTION 15: CLOSING CTA */}
      <ClosingCta />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
