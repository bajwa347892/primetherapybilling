// Shared by server and client sections of the Insurance Verification for Therapists page
// (kept out of Hero.tsx, since plain values exported from a "use client" file can't be read on the server)

// Section 5's anchor, linked from the hero's secondary button
export const DISCIPLINE_CHECKS_ID = "discipline-checks";

// Lead source for the hero form; listed in /api/contact as a source that may leave the phone blank
export const VOB_FORM_SOURCE = "Insurance Verification Hero";

// Paste the external source links here; until then the cited words show as plain text
export const CAQH_BRIEF_URL =
  "https://www.caqh.org/hubfs/CAQH%20Insights_2023%20Index%20Report_Provider%20Specialty%20Issue%20Brief_Final.pdf";
export const DENIALS_INDEX_URL = "";
