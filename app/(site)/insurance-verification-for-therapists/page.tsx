import type { Metadata } from "next";
import Hero from "@/components/services/insurance-verification/Hero";
import TrustStrip from "@/components/services/insurance-verification/TrustStrip";
import Services from "@/components/services/insurance-verification/Services";
import VobProcess from "@/components/services/insurance-verification/VobProcess";
import DisciplineChecks from "@/components/services/insurance-verification/DisciplineChecks";
import ReVerification from "@/components/services/insurance-verification/ReVerification";
import WhyOutsource from "@/components/services/insurance-verification/WhyOutsource";
import FAQ from "@/components/services/insurance-verification/FAQ";
import AboutUsFinalCTA from "@/components/about-us/FinalCTA";
import MobileStickyBar from "@/components/services/insurance-verification/MobileStickyBar";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";
import { STANDALONE, formatUsd } from "@/config/pricing";
import { COMPANY_STATS } from "@/config/stats";

const PAGE = {
  title: "Affordable Insurance Verification Services for Therapists",
  description: `Expert insurance verification from ${formatUsd(STANDALONE.eligibilityCheck)} a check, pay-per-check with no long-term contract. Visit limits, auths, KX balances, and carve-outs confirmed.`,
  path: "/insurance-verification-for-therapists",
};

const OG = {
  title: "Affordable Insurance Verification Services for Therapists",
  description: "Every benefit a therapy claim depends on, checked before the session, for PT, OT, SLP, ABA, and mental health practices.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-12-02";

const baseMetadata = pageMetadata(PAGE);

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and this
// Service. FAQPage comes from the FAQ section. No Offer or price markup, and no Review or AggregateRating markup.
const SERVICE_NAME = "Insurance Verification for Therapists";

const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: SERVICE_NAME,
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Insurance verification services",
  }),
  alternateName: [
    "Insurance Verification Services for Therapists",
    "Verification of Benefits for Therapists",
    "Therapy Insurance Verification",
    "Therapy VOB Services",
  ],
  category: "Medical billing and revenue cycle management",
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Physical therapy, occupational therapy, speech therapy, ABA, and mental health practices, including solo therapists, group practices, multi-discipline clinics, and ABA agencies",
  },
};

// Adds dateModified to the WebPage node PageSchema builds (same @id, so the two merge)
const WEBPAGE_DATE = { "@id": `${absoluteUrl(PAGE.path)}#webpage`, dateModified: DATE_MODIFIED };

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

export default function InsuranceVerificationForTherapistsPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: SERVICE_NAME, path: PAGE.path },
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
      <BoxedCtaBanner highlight="these nine checks"
        soft
        eyebrow="Free Payer Check"
        statement="Tell us your payers, "
        accent="and we'll show you which of these nine checks your front desk skips today."
        button="Check My Payers"
      />

      {/* SECTION 4: VOB PROCESS */}
      <VobProcess />

      {/* SECTION 5: DISCIPLINE AND PAYER CHECKS, then its CTA banner */}
      <DisciplineChecks />
      <BoxedCtaBanner highlight="what we&apos;d verify"
        soft
        statement="Tell us your payer mix and disciplines, "
        accent="and a specialist will show you what we'd verify for your patients."
        button="Find My Verification Gaps"
      />

      {/* SECTION 6: RE-VERIFICATION */}
      <ReVerification />

      {/* SECTION 7: WHY OUTSOURCE, then its CTA banner on the same light lilac background */}
      <WhyOutsource />
      <BoxedCtaBanner highlight="the staff hours"
        soft
        statement="Tell us your weekly visits, "
        accent="and we'll show you the staff hours a VOB takes off your front desk."
        button="Find My Verification Gaps"
      />

      {/* SECTION 8: REVIEWS — built but hidden until three real, named client quotes exist, each with written
          permission (no composite or invented quotes; FTC rule, 16 CFR Part 465). */}

      {/* SECTION 9: FAQ */}
      <FAQ />

      {/* SECTION 10: CLOSING CTA (the shared final CTA used on the other service pages) */}
      <AboutUsFinalCTA
        stats={[
          { value: COMPANY_STATS.payers, label: "Payers verified", icon: "/icons/cta/therapy-practices.webp" },
          { value: "Auth Flags", label: "Raised before the session", icon: "/icons/cta/first-pass-rate.webp" },
          { value: `From ${formatUsd(STANDALONE.eligibilityCheck)}`, label: "Per eligibility check", icon: "/icons/cta/days-to-first-claim.webp" },
          { value: "HIPAA", label: "Compliant, BAA first", icon: "/icons/cta/hipaa-baa.webp" },
        ]}
        leftCtaLabel="Get My Free VOB Assessment"
        variant="about"
        eyebrow="Next Step"
        headingBefore="Verify Every Patient "
        headingAccent="Before Every Session"
        headingAfter=""
        description="Start with a free therapy VOB assessment. Tell us your disciplines and top payers, and a specialist will show you what your current checks miss. No setup fee, no long-term contract."
      />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
