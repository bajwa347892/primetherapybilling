// Shared by server and client sections of the Accounts Receivable Management for Therapists page
// (kept out of Hero.tsx, since plain values exported from a "use client" file can't be read on the server)

// Section 4's anchor, linked from the hero's secondary button
export const BACKLOG_CLEANUP_ID = "backlog-cleanup";

// Section 7's anchor
export const DISCIPLINE_AR_ID = "discipline-ar";

// Lead source for the hero form; listed in /api/contact as a source that may leave the phone blank
export const AR_FORM_SOURCE = "Accounts Receivable Hero";

// Every CTA button on the page
export const CTA_LABEL = "Find My Unanswered Claims";

// External source cited in the Why Outsource section
export const CAQH_INDEX_URL = "https://www.caqh.org/hubfs/Index/2024%20Index%20Report/CAQH_IndexReport_2024_FINAL.pdf";
