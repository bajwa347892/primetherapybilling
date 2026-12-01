import type { Metadata } from "next";
import Hero from "@/components/marketing-for-therapists/Hero";
import Services from "@/components/marketing-for-therapists/Services";
import HowItWorks from "@/components/marketing-for-therapists/HowItWorks";
import Disciplines from "@/components/marketing-for-therapists/Disciplines";
import Compliance from "@/components/marketing-for-therapists/Compliance";
import BeforeYouHire from "@/components/marketing-for-therapists/BeforeYouHire";
import WhyPrime from "@/components/marketing-for-therapists/WhyPrime";
import FAQ from "@/components/marketing-for-therapists/FAQ";
import ClosingCTA from "@/components/marketing-for-therapists/ClosingCTA";
import MobileStickyBar from "@/components/marketing-for-therapists/MobileStickyBar";
import { PageSchema, absoluteUrl, pageMetadata, serviceSchema } from "@/libs/seo";

const PAGE = {
  title: "Expert Marketing for Therapists by a Therapy Billing Team",
  description:
    "Marketing for therapists aimed at booked sessions you can bill: SEO, ads, websites, and AI search for PT, OT, SLP, ABA, and mental health practices.",
  path: "/marketing-for-therapists",
};

const OG = {
  title: "Billing-Backed Marketing for Therapists",
  description:
    "SEO, websites, Google Business Profile, ads, and AI search for therapy practices, built around the payers you're credentialed with. Buy one service at a time.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-11-23";

const baseMetadata = pageMetadata(PAGE);

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

// Structured data: Organization and WebSite (site-wide), WebPage + BreadcrumbList (PageSchema), this Service (no Offer)
// and FAQPage (from the FAQ section). No Review or AggregateRating markup.
const SERVICE_NAME = "Marketing for Therapists";
const SERVICE_SCHEMA = serviceSchema({
  name: SERVICE_NAME,
  description: PAGE.description,
  path: PAGE.path,
  serviceType: "Healthcare marketing for therapy practices",
});
const WEBPAGE_DATE = { "@id": `${absoluteUrl(PAGE.path)}#webpage`, dateModified: DATE_MODIFIED };

export default function MarketingForTherapistsPage() {
  return (
    <div className="font-body">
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
        html { scroll-behavior: smooth; }
      `}</style>

      {/* SECTION 1: HERO + CONSULT FORM */}
      <Hero />

      {/* SECTION 2: SERVICES, then its CTA banner */}
      <Services />

      {/* SECTION 3: HOW IT WORKS */}
      <HowItWorks />

      {/* SECTION 4: BY DISCIPLINE */}
      <Disciplines />

      {/* SECTION 5: COMPLIANCE */}
      <Compliance />

      {/* SECTION 6: BEFORE YOU HIRE */}
      <BeforeYouHire />

      {/* SECTION 7: WHY PRIME THERAPY BILLING */}
      <WhyPrime />

      {/* Reviews: kept off the page until three real, written, permissioned client quotes exist */}

      {/* SECTION 8: FAQ (FAQPage schema) */}
      <FAQ />

      {/* SECTION 9: CLOSING CTA */}
      <ClosingCTA />

      {/* Phones: call / book bar fixed to the bottom of the screen */}
      <MobileStickyBar />
    </div>
  );
}
