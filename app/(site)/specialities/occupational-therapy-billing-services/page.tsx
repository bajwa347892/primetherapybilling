import type { Metadata } from "next";
import type { CtaStat } from "@/components/FinalCtaCard";
import { STATS as OT_STATS } from "@/components/services/occupational-therapy/Stats";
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
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

const PAGE = {
  title: `Occupational Therapy Billing Services Starting at ${formatPct(BILLING_RATE_MIN)}`,
  description: `Reliable occupational therapy billing services at affordable pricing from ${formatPct(BILLING_RATE_MIN)} of monthly collections, with GO, CO and KX modifiers checked on every claim.`,
  path: "/specialities/occupational-therapy-billing-services",
};

const OG = {
  title: "Occupational Therapy Billing Services | Prime Therapy Billing",
  description: `OT billing built around GO, CO, unit and KX rules, from ${formatPct(BILLING_RATE_MIN)} of monthly collections with ${formatUsd(BILLING_TERMS.setupFee)} setup.`,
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
    offerDescription: `From ${formatPct(BILLING_RATE_MIN)} of monthly collections, with no setup fee`,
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
};

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

// Closing CTA stats (same text as the correct-content site)
const OT_ICONS = "/cards%20imgs/Occupational%20Therapy%20Billing/";
const CTA_ICONS = [
  `${OT_ICONS}OT%20Billing%20Pricing/Never%20on%20Your%20Invoice.webp`,
  `${OT_ICONS}OT%20Billing%20Pricing/Included%20at%20Every%20Tier.webp`,
  `${OT_ICONS}How%20Onboarding%20Works/First%20Clean%20Claims.webp`,
  `${OT_ICONS}How%20Onboarding%20Works/Setup%20and%20Onboarding.webp`,
];
const CTA_STATS: CtaStat[] = OT_STATS.map((item, i) => ({ value: item.stat, label: item.label, icon: CTA_ICONS[i] }));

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
        line="A free review of your recent claims shows which GO, CO, unit and KX errors can still be fixed."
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
      <BoxedCtaBanner highlight="Every OT Payer?"
        statement="Juggling Different Rules for "
        accent="Every OT Payer?"
        line="Prime Therapy Billing applies each payer's own rules to every OT claim, from Medicare's KX threshold to your state's Medicaid limits."
        button="Check My OT Payer Rules"
      />

      {/* SECTION 8: DIAGNOSIS CODING */}
      <DiagnosisCoding />

      {/* SECTION 9: WHO WE WORK WITH */}
      <WhoWeWorkWith />

      {/* SECTION 10: PRICING AND SWITCHING, then its CTA banner */}
      <Pricing />
      <BoxedCtaBanner highlight="in Writing" soft statement="Get Your OT Billing Rate " accent="in Writing" line="A therapy billing specialist replies within one business day." button="Get My OT Billing Rate" />

      {/* SECTION 11: FAQ */}
      <FAQ />

      {/* SECTION 12: CLOSING CTA */}
      <AboutUsFinalCTA stats={CTA_STATS}
        variant="about"
        eyebrow="Occupational Therapy Billing Specialists"
        headingBefore="Dependable OT Billing Starts With "
        headingAccent="One Free Assessment"
        headingAfter=""
        description={`Share your recent OT claims, and they get checked for GO, CO, unit and KX errors at no cost. A therapy billing specialist replies within one business day, and billing starts at ${formatPct(BILLING_RATE_MIN)} of monthly collections.`}
        leftCtaLabel="Get My Free OT Assessment"
      />
    </>
  );
}
