import type { Metadata } from "next";
import type { CtaStat } from "@/components/FinalCtaCard";
import Hero from "@/components/services/denial-management/Hero";
import TrustStrip from "@/components/services/denial-management/TrustStrip";
import Services from "@/components/services/denial-management/Services";
import DenialProcess from "@/components/services/denial-management/DenialProcess";
import DisciplineDenials from "@/components/services/denial-management/DisciplineDenials";
import Prevention from "@/components/services/denial-management/Prevention";
import WhyOutsource from "@/components/services/denial-management/WhyOutsource";
import FAQ from "@/components/services/denial-management/FAQ";
import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import MobileStickyBar from "@/components/services/denial-management/MobileStickyBar";
import { CTA_LABEL } from "@/components/services/denial-management/constants";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";
import { STANDALONE } from "@/config/pricing";

const PAGE = {
  title: "Results-Based Denial Management Services for Therapists",
  description: `Expert therapy denial management at ${STANDALONE.denialManagementPctOfRecovered}% of recovered payments, contract-free. PT, OT, SLP, ABA, and mental health denials worked by appeal deadline.`,
  path: "/denial-management-for-therapists",
};

const OG = {
  title: "Results-Based Denial Management Services for Therapists",
  description: "Therapy billing experts handling denial management for PT, OT, SLP, ABA, and mental health practices.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-12-02";

const baseMetadata = pageMetadata(PAGE);

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and this
// Service. FAQPage comes from the FAQ section. No Offer or price markup, and no Review or AggregateRating markup.
const SERVICE_NAME = "Denial Management Services for Therapists";

const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: SERVICE_NAME,
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Denial management services",
  }),
  category: "Medical billing and revenue cycle management",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Physical therapy, occupational therapy, speech therapy, ABA, and mental health practices",
  },
};

// Adds dateModified to the WebPage node PageSchema builds (same @id, so the two merge)
const WEBPAGE_DATE = { "@id": `${absoluteUrl(PAGE.path)}#webpage`, dateModified: DATE_MODIFIED };

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

// Closing CTA stats (same text as the correct-content site)
const CLOSING_STATS: CtaStat[] = [
  { value: "Therapy Only", label: "Denials across 5 disciplines", icon: "/icons/cta/therapy-practices.webp" },
  { value: "80.7%", label: "Of appealed MA auth denials overturned", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "120 Days", label: "Medicare appeal window", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "HIPAA", label: "BAA signed before any remittance", icon: "/icons/cta/hipaa-baa.webp" },
];

export default function DenialManagementForTherapistsPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Denial Management for Therapists", path: PAGE.path },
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
      <BoxedCtaBanner
        soft
        statement="Find out which of your open denials need a corrected claim and which need a formal appeal."
        button="Sort My Open Denials"
      />

      {/* SECTION 4: PROCESS */}
      <DenialProcess />

      {/* SECTION 5: DENIALS BY DISCIPLINE, then its CTA banner */}
      <DisciplineDenials />
      <BoxedCtaBanner
        soft
        eyebrow="Mixed Caseloads"
        highlight="its own payer rules"
        statement="Billing two or more therapy disciplines? We check each one's denials against its own payer rules."
        button="Check My Discipline Denials"
      />

      {/* SECTION 6: PREVENTION AND MONTHLY REPORT */}
      <Prevention />

      {/* SECTION 7: WHY OUTSOURCE, then its CTA banner on the same light background, below the cards */}
      <WhyOutsource />
      <BoxedCtaBanner highlight="outsourcing would change"
        soft
        statement="Tell us who works your denials today, "
        accent="and we'll show you what outsourcing would change for your team."
        button={CTA_LABEL}
      />

      {/* SECTION 8: REVIEWS — built but hidden until three real, named client quotes exist, each with written
          permission (no composite or invented quotes; FTC rule, 16 CFR Part 465). */}

      {/* SECTION 9: FAQ */}
      <FAQ />

      {/* CLOSING CTA (the shared final CTA used on the other service pages) */}
      <AboutUsFinalCTA stats={CLOSING_STATS} illustration="man"
        leftCtaLabel="Get My Free Denial Audit"
        variant="about"
        eyebrow="Next Step"
        headingBefore="Send Us Your Denials "
        headingAccent="Before the Window Closes"
        headingAfter=""
        description="The free therapy denial audit lists your open denials by deadline, so the ones closest to expiring get worked first. Once a payer's appeal window closes, that money is usually gone for good."
      />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
