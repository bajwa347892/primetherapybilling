// Shared by server and client sections of the Therapy Practice Startup Services page
// (kept out of Hero.tsx, since plain values exported from a "use client" file can't be read on the server)

// Section 6's anchor, linked from the hero's secondary link
export const DISCIPLINE_LAUNCH_ID = "discipline-launch";

// Section 7's anchor, linked from the FAQ
export const BEFORE_APPROVAL_ID = "before-approval";

// Lead source for the hero form; listed in /api/contact as a source that may leave the phone blank
export const STARTUP_FORM_SOURCE = "Practice Startup Hero";

// Every CTA button on the page
export const CTA_LABEL = "Plan My Practice Launch";

// Practice marketing page (Section 8, block 02). Paste its link here once that page is live; until then the
// "See Practice Marketing" link stays hidden.
export const PRACTICE_MARKETING_URL = "";
