import type { Metadata } from "next";
import Hero from "@/components/services/accounts-receivable/Hero";
import TrustStrip from "@/components/services/accounts-receivable/TrustStrip";
import Services from "@/components/services/accounts-receivable/Services";
import BacklogCleanup from "@/components/services/accounts-receivable/BacklogCleanup";
import AgingFollowUp from "@/components/services/accounts-receivable/AgingFollowUp";
import PatientBalances from "@/components/services/accounts-receivable/PatientBalances";
import DisciplineAR from "@/components/services/accounts-receivable/DisciplineAR";
import MonthlyReport from "@/components/services/accounts-receivable/MonthlyReport";
import WhyOutsource from "@/components/services/accounts-receivable/WhyOutsource";
import FAQ from "@/components/services/accounts-receivable/FAQ";
import ClosingCta from "@/components/services/accounts-receivable/ClosingCta";
import MobileStickyBar from "@/components/services/accounts-receivable/MobileStickyBar";
import { BoxedCtaBanner } from "@/components/services/occupational-therapy/ui";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";

const PAGE = {
  title: "Accounts Receivable Management for Therapists | Backlog Experts",
  description:
    "Accounts receivable management services for therapists behind on billing: backlog cleanup and AR follow-up for PT, OT, SLP, ABA, and mental health.",
  path: "/therapy-accounts-receivable-management",
};

const OG = {
  title: "Accounts Receivable Management for Therapists | Backlog Experts",
  description: "Backlog cleanup, catch-up billing, and ongoing AR follow-up for PT, OT, SLP, ABA, and mental health practices.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-12-03";

const baseMetadata = pageMetadata(PAGE);

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) and this
// Service. FAQPage comes from the FAQ section. No Offer or price markup, and no Review or AggregateRating markup.
const SERVICE_SCHEMA = {
  ...serviceSchema({
    name: "Accounts Receivable Management Services for Therapists",
    description: PAGE.description,
    path: PAGE.path,
    serviceType: "Accounts receivable management services",
  }),
  alternateName: "Therapy billing backlog cleanup",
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

export default function TherapyAccountsReceivableManagementPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Therapy Accounts Receivable Management", path: PAGE.path },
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
      <BoxedCtaBanner highlight="where we&apos;d start"
        soft
        statement="If any of these eight has no owner at your practice today, "
        accent="that's where we'd start."
        button="Map My AR Follow-Up"
      />

      {/* SECTION 4: BACKLOG CLEANUP, then its CTA banner */}
      <BacklogCleanup />
      <BoxedCtaBanner highlight="biller's access ends"
        statement="Switching billers soon? Talk to us before your current biller's access ends."
        button="Plan My Billing Handover"
      />

      {/* SECTION 5: ONGOING FOLLOW-UP BY AGING BUCKET */}
      <AgingFollowUp />

      {/* SECTION 6: PATIENT BALANCES */}
      <PatientBalances />

      {/* SECTION 7: AR BY DISCIPLINE AND PAYER, then its CTA banner */}
      <DisciplineAR />
      <BoxedCtaBanner highlight="free backlog review"
        soft
        statement="If one of these rows sounds like your aging report, "
        accent="bring it to your free backlog review."
        button="Review My Aging Report"
      />

      {/* SECTION 8: MONTHLY AR REPORT */}
      <MonthlyReport />

      {/* SECTION 9: WHY OUTSOURCE, then its CTA banner on the same light background */}
      <WhyOutsource />
      <BoxedCtaBanner highlight="Start with the backlog"
        soft
        eyebrow="Cleanup First"
        statement="Not ready to hand over everything? "
        accent="Start with the backlog and decide on the rest later."
        line="Weekly AR follow-up can wait until you've seen the cleanup."
        button="Book My Backlog Cleanup"
      />

      {/* SECTION 10: REVIEWS — hidden until three real, named client quotes exist, each with written permission. */}

      {/* SECTION 11: FAQ */}
      <FAQ />

      {/* CLOSING CTA */}
      <ClosingCta />

      {/* Phones: call / form bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </>
  );
}
