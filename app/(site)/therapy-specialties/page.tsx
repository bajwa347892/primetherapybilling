import type { Metadata } from "next";
import Hero from "@/components/therapy-specialties/Hero";
import SpecialtyCards from "@/components/therapy-specialties/SpecialtyCards";
import MultiSpecialty from "@/components/therapy-specialties/MultiSpecialty";
import ClosingCta from "@/components/therapy-specialties/ClosingCta";
import { PageSchema, absoluteUrl, pageMetadata } from "@/libs/seo";

const PAGE = {
  title: "Expert Therapy Billing Services by Specialty | Prime",
  description:
    "Expert therapy billing services for PT, OT, speech, ABA, mental health, psychology, and PMHNP practices. Choose your specialty to see what's included.",
  path: "/therapy-specialties",
};

const OG = {
  title: "Expert Therapy Billing Services by Specialty",
  description: "Billing built for each therapy specialty: PT, OT, speech, ABA, mental health, psychology, and PMHNP.",
};

// Update when the page content changes (WebPage dateModified)
const DATE_MODIFIED = "2026-11-19";

const baseMetadata = pageMetadata(PAGE);

// Structured data: Organization (site-wide, from app/layout.tsx), WebPage + BreadcrumbList (PageSchema) with dateModified.
// No Service, FAQPage, Review, or AggregateRating markup on this hub page.
const WEBPAGE_DATE = { "@id": `${absoluteUrl(PAGE.path)}#webpage`, dateModified: DATE_MODIFIED };

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, ...OG },
  twitter: { ...baseMetadata.twitter, ...OG },
};

export default function TherapySpecialtiesPage() {
  return (
    <>
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Specialties", path: PAGE.path },
        ]}
        extra={[WEBPAGE_DATE]}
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

      {/* SECTION 2: SPECIALTY CARDS */}
      <SpecialtyCards />

      {/* SECTION 3: MULTI-SPECIALTY PRACTICES */}
      <MultiSpecialty />

      {/* SECTION 4: CLOSING CTA */}
      <ClosingCta />
    </>
  );
}
