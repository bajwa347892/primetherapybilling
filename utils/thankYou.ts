import { markLeadSubmitted } from "@/utils/leadSubmitted";

export const THANK_YOU_PATH = "/thank-you";

// Set when a form sends the visitor to the thank-you page; read by components/ClearFormsOnBack.tsx
export const FORM_SUBMITTED_KEY = "ptb_form_submitted";

// Sends the visitor to the thank-you page after a form is submitted.
// A full page load (not a client-side route change) so any open popup or modal closes with it;
// the page they came from stays in the browser history, so Back returns them to it, with its forms emptied.
export function goToThankYou() {
  markLeadSubmitted();
  try {
    sessionStorage.setItem(FORM_SUBMITTED_KEY, "1");
  } catch {
    // Storage blocked: the thank-you page still opens
  }
  window.location.assign(THANK_YOU_PATH);
}
