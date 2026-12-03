import type { Metadata } from "next";
import Hero from "@/components/services/practice-startup/Hero";
import TrustStrip from "@/components/services/practice-startup/TrustStrip";
import Services from "@/components/services/practice-startup/Services";
import Process from "@/components/services/practice-startup/Process";
import Pricing from "@/components/services/practice-startup/Pricing";
import DisciplineTable from "@/components/services/practice-startup/DisciplineTable";
import BeforeApproval from "@/components/services/practice-startup/BeforeApproval";
import WhyPrime from "@/components/services/practice-startup/WhyPrime";
import PhoneCtaBanner from "@/components/services/practice-startup/PhoneCtaBanner";
import FAQ from "@/components/services/practice-startup/FAQ";
import ClosingCta from "@/components/services/practice-startup/ClosingCta";
import MobileStickyBar from "@/components/services/practice-startup/MobileStickyBar";
import { CTA_LABEL } from "@/components/services/practice-startup/constants";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

const PAGE = {
  title: "Therapy Practice Startup Services for Therapists | Prime",
  description:
    `Hassle-free therapy practice startup services for PT, OT, SLP, ABA, and mental health: entity, NPI, CAQH, credentialing from ${formatUsd(CREDENTIALING.commercial)}, and billing setup.`,
  path: "/therapy-practice-startup-services",
};

const OG = {
  title: "Hassle-Free Therapy Practice Startup Services",
  description: `From entity setup to your first insurance claim. Credentialing from ${formatUsd(CREDENTIALING.commercial)} per application, with no billing setup fee.`,
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-12-03";

const baseMetadata = pageMetadata(PAGE);

// Structured data: WebSite and Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and
// this Service with its two credentialing offers. FAQPage comes from the FAQ section. No HowTo, Review, or
// AggregateRating markup.
const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: "Therapy Practice Startup Services",
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Therapy practice startup services",
  }),
  category: "Medical billing and credentialing",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "New physical therapy, occupational therapy, speech therapy, ABA, and mental health practices",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Commercial payer credentialing application",
      price: String(CREDENTIALING.commercial),
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: String(CREDENTIALING.commercial), priceCurrency: "USD", unitText: "per commercial payer application" },
    },
    {
      "@type": "Offer",
      name: "Government payer enrollment application",
      price: String(CREDENTIALING.government),
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: String(CREDENTIALING.government), priceCurrency: "USD", unitText: "per government payer application" },
    },
  ],
};

// Adds dateModified to the WebPage node PageSchema builds (same @id, so the two merge)
const WEBPAGE_DATE = { "@id": `${absoluteUrl(PAGE.path)}#webpage`, dateModified: DATE_MODIFIED };

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

export default function TherapyPracticeStartupServicesPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Therapy Practice Startup Services", path: PAGE.path },
        ]}
        extra={[SERVICE_SCHEMA, WEBPAGE_DATE]}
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
      <BoxedCtaBanner call highlight="these nine steps"
        statement="Tell us your license and target payers, "
        accent="and we'll map which of these nine steps your launch needs first."
        button={CTA_LABEL}
      />

      {/* SECTION 4: PROCESS, then its CTA banner (both light, so the section's own bottom padding is the gap) */}
      <Process />
      <BoxedCtaBanner call highlight="the filing order" soft statement="Tell us your opening date, " accent="and we'll build the filing order around it." button={CTA_LABEL} />

      {/* SECTION 5: CREDENTIALING PRICING */}
      <Pricing />

      {/* SECTION 6: DISCIPLINE TABLE */}
      <DisciplineTable />

      {/* SECTION 7: BEFORE APPROVAL */}
      <BeforeApproval />

      {/* SECTION 8: WHY OUTSOURCE, then its CTA banner with the call link */}
      <WhyPrime />
      <PhoneCtaBanner
        statement="Spend your pre-launch weeks on clients and your space, "
        accent="and leave the payer paperwork to Prime."
        highlight="leave the payer paperwork"
      />

      {/* SECTION 9: FAQ */}
      <FAQ />

      {/* SECTION 10: CLOSING CTA */}
      <ClosingCta />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
