import type { Metadata } from "next";
import Hero from "@/components/services/prior-authorization/Hero";
import TrustStrip from "@/components/services/prior-authorization/TrustStrip";
import Services from "@/components/services/prior-authorization/Services";
import Lifecycle from "@/components/services/prior-authorization/Lifecycle";
import DecisionDeadlines from "@/components/services/prior-authorization/DecisionDeadlines";
import DisciplineRules from "@/components/services/prior-authorization/DisciplineRules";
import DeniedRequests from "@/components/services/prior-authorization/DeniedRequests";
import WhyOutsource from "@/components/services/prior-authorization/WhyOutsource";
import MonthlyReport from "@/components/services/prior-authorization/MonthlyReport";
import FAQ from "@/components/services/prior-authorization/FAQ";
import ClosingCta from "@/components/services/prior-authorization/ClosingCta";
import MobileStickyBar from "@/components/services/prior-authorization/MobileStickyBar";
import { CTA_LABEL } from "@/components/services/prior-authorization/constants";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";
import { STANDALONE, formatUsd } from "@/config/pricing";

const PAGE = {
  title: "Flat-Rate Prior Authorization Services for Therapists",
  description: `Expert prior authorization for therapists at a flat ${formatUsd(STANDALONE.priorAuth)} per auth, ${formatUsd(STANDALONE.priorAuthAba)} for ABA. Every auth tracked by visits and end date, with transparent pricing.`,
  path: "/therapy-prior-authorization",
};

const OG = {
  title: "Prior Authorization for Therapists, From First Auth to Reauth",
  description: "Every therapy authorization tracked by visits and end date, with the reauth filed before it runs out.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-12-02";

const baseMetadata = pageMetadata(PAGE);

// Structured data: WebSite and Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and
// this Service. FAQPage comes from the FAQ section. No Offer or price markup, and no Review or AggregateRating markup.
const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: "Prior Authorization Services for Therapists",
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Prior authorization services",
  }),
  alternateName: "Therapy prior authorization",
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

export default function TherapyPriorAuthorizationPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Therapy Prior Authorization", path: PAGE.path },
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
      <BoxedCtaBanner highlight="who reviews it"
        soft
        statement="Your payer list is enough to start. "
        accent="We'll mark which plans want authorization for each of your disciplines, and who reviews it."
        button={CTA_LABEL}
      />

      {/* SECTION 4: AUTHORIZATION LIFECYCLE */}
      <Lifecycle />

      {/* SECTION 5: 2026 DECISION DEADLINES */}
      <DecisionDeadlines />

      {/* SECTION 6: PRIOR AUTHORIZATION BY DISCIPLINE, then its CTA banner */}
      <DisciplineRules />
      <BoxedCtaBanner highlight="most authorization trouble"
        statement="The free review starts with whichever discipline "
        accent="gives your team the most authorization trouble."
        button={CTA_LABEL}
      />

      {/* SECTION 7: DENIED AUTHORIZATION REQUESTS */}
      <DeniedRequests />

      {/* SECTION 8: WHY OUTSOURCE, then its CTA banner on the same white background */}
      <WhyOutsource />
      <BoxedCtaBanner highlight="the ones ending soonest"
        statement="The first authorizations we take on are the ones ending soonest, "
        accent="and the rest of your payers follow from there."
        button={CTA_LABEL}
      />

      {/* SECTION 9: MONTHLY REPORT AND GOLD-CARD EXEMPTIONS */}
      <MonthlyReport />

      {/* SECTION 10: REVIEWS — built but hidden until three real, named client quotes exist, each with written
          permission (no composite or invented quotes; FTC rule, 16 CFR Part 465). */}

      {/* SECTION 11: FAQ */}
      <FAQ />

      {/* CLOSING CTA */}
      <ClosingCta />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
