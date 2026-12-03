// Shared by server and client sections of the Therapy Prior Authorization page
// (kept out of Hero.tsx, since plain values exported from a "use client" file can't be read on the server)

// Section 6's anchor, linked from the hero's secondary button
export const DISCIPLINE_RULES_ID = "authorizations-by-discipline";

// Lead source for the hero form; listed in /api/contact as a source that may leave the phone blank
export const PA_FORM_SOURCE = "Prior Authorization Hero";

// Every CTA button on the page
export const CTA_LABEL = "Check My Expiring Authorizations";

// External sources cited on the page. Paste a link where one is empty; until then the cited words show as plain text.
export const CMS_0057F_URL =
  "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f";
export const KFF_ANALYSIS_URL =
  "https://www.kff.org/patient-consumer-protections/prior-authorization-metrics-provide-new-insights-into-insurer-practices-but-gaps-remain/";
export const AMA_SURVEY_URL =
  "https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians";
export const CAQH_INDEX_URL = "https://www.caqh.org/hubfs/Index/2024%20Index%20Report/CAQH_IndexReport_2024_FINAL.pdf";
