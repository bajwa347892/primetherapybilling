// Remembers, in this browser, that the visitor has sent a form, so the Christmas offer popup
// (components/christmas-popup.tsx) stops appearing for them.
export const LEAD_SUBMITTED_KEY = "ptb_lead_submitted";

export function markLeadSubmitted() {
  try {
    localStorage.setItem(LEAD_SUBMITTED_KEY, "1");
  } catch {
    // Storage blocked: the popup just keeps its normal schedule
  }
}

export function hasSubmittedLead() {
  try {
    return localStorage.getItem(LEAD_SUBMITTED_KEY) !== null;
  } catch {
    return false;
  }
}
