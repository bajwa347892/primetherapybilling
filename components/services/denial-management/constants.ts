// Shared by server and client sections of the Denial Management for Therapists page
// (kept out of Hero.tsx, since plain values exported from a "use client" file can't be read on the server)

// Section 5's anchor, linked from the hero's secondary button
export const DISCIPLINE_DENIALS_ID = "discipline-denials";

// Lead source for the hero form; listed in /api/contact as a source that may leave the phone blank
export const DENIAL_FORM_SOURCE = "Denial Management Hero";

// Every CTA button on the page
export const CTA_LABEL = "Get My Free Denial Audit";

// Paste the external source links here; until then the cited words show as plain text
export const EXPERIAN_REPORT_URL = "https://www.experian.com/blogs/healthcare/state-of-claims-2026-why-denials-remain-an-uphill-climb/";
export const KFF_ANALYSIS_URL =
  "https://www.kff.org/medicare/medicare-advantage-insurers-made-nearly-53-million-prior-authorization-determinations-in-2024/";
