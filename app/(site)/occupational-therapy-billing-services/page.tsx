import type { Metadata } from "next";
import Hero from "@/components/services/occupational-therapy/Hero";
import Stats from "@/components/services/occupational-therapy/Stats";
import Services from "@/components/services/occupational-therapy/Services";
import HowWeWork from "@/components/services/occupational-therapy/HowWeWork";
import OtRules from "@/components/services/occupational-therapy/OtRules";
import CptCodes from "@/components/services/occupational-therapy/CptCodes";
import PayerRules from "@/components/services/occupational-therapy/PayerRules";
import DiagnosisCoding from "@/components/services/occupational-therapy/DiagnosisCoding";
import WhoWeWorkWith from "@/components/services/occupational-therapy/WhoWeWorkWith";
import Pricing from "@/components/services/occupational-therapy/Pricing";
import FAQ from "@/components/services/occupational-therapy/FAQ";
import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";

const PAGE = {
  title: "Expert Occupational Therapy Billing Services From 2.99%",
  description:
    "Occupational therapy billing services from 2.99%: GO, CO, and KX checked on every claim, 98.7% clean claims, no setup fee. Get a free OT billing assessment.",
  path: "/occupational-therapy-billing-services",
};

const OG = {
  title: "Occupational Therapy Billing Services | Prime Therapy Billing",
  description: "OT billing built around GO, CO, unit, and KX rules. 98.7% clean claims, rates from 2.99%, and no setup fee.",
};

const baseMetadata = pageMetadata(PAGE);

// Structured data for this page, built from the page content: Organization (site-wide, from app/layout.tsx),
// WebPage + BreadcrumbList (PageSchema) and this Service. FAQPage comes from the FAQ section.
// No Review or AggregateRating markup.
const SERVICE_NAME = "Occupational Therapy Billing Services";

const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: SERVICE_NAME,
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Occupational therapy billing",
  }),
  alternateName: [
    "OT Billing Services",
    "Occupational Therapy Medical Billing",
    "Occupational Therapy Billing and Coding Services",
    "OT Revenue Cycle Management",
  ],
  category: "Medical billing and revenue cycle management",
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Occupational therapists (OTs), occupational therapy assistants (OTAs), private practices, pediatric clinics, hand therapy programs, and outpatient rehab teams",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "OT Billing Services",
    itemListElement: [
      "Eligibility and Benefits Verification",
      "OT Coding and Charge Entry",
      "Claim Scrubbing and Submission",
      "Medicare Compliance",
      "OTA Billing",
      "Denial Management and Appeals",
      "AR Follow-Up and Patient Statements",
      "Monthly OT Reporting",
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

export default function OccupationalTherapyBillingServicesPage() {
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

      {/* SECTION 2: PROOF STRIP */}
      <Stats />

      {/* SECTION 3: SERVICES, then its CTA banner */}
      <Services />
      <BoxedCtaBanner highlight="OT Claims Stand?"
        statement="Not Sure Where Your "
        accent="OT Claims Stand?"
        line="We'll check your recent claims for GO, CO, unit, and KX errors and show you what's fixable. Free, with no contract."
        button="Check My OT Claims"
      />

      {/* SECTION 4: HOW WE WORK */}
      <HowWeWork />

      {/* SECTION 5: OT RULES WE GET RIGHT */}
      <OtRules />

      {/* SECTION 6: OT CODE QUICK REFERENCE */}
      <CptCodes />

      {/* SECTION 7: MEDICARE, MEDICAID, AND COMMERCIAL RULES, then its CTA banner */}
      <PayerRules />
      <BoxedCtaBanner highlight="under one roof?" soft statement="Billing Medicare and commercial OT " accent="under one roof?" button="Talk to an OT Billing Specialist" />

      {/* SECTION 8: DIAGNOSIS CODING */}
      <DiagnosisCoding />

      {/* SECTION 9: WHO WE WORK WITH */}
      <WhoWeWorkWith />

      {/* SECTION 10: PRICING AND SWITCHING, then its CTA banner */}
      <Pricing />
      <BoxedCtaBanner highlight="rate in writing" statement="Get your OT billing rate " accent="in writing within one business day." button="Get My OT Billing Rate" />

      {/* SECTION 11: FAQ */}
      <FAQ />

      {/* SECTION 12: CLOSING CTA */}
      <AboutUsFinalCTA
        variant="about"
        eyebrow="Occupational Therapy Billing Specialists"
        headingBefore="Dependable OT Billing Starts With "
        headingAccent="One Free Assessment"
        headingAfter=""
        description="We'll check your OT claims for GO, CO, unit, and KX errors. Our occupational therapy billing services go live in 5 to 7 business days."
      />
    </>
  );
}
