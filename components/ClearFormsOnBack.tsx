"use client";

import { useEffect } from "react";
import { FORM_SUBMITTED_KEY, THANK_YOU_PATH } from "@/utils/thankYou";

// After a form is submitted the visitor goes to the thank-you page. Pressing Back restores the form page from the
// browser's back/forward cache with everything still typed in. When that happens, the page is reloaded so every
// form starts empty. Mounted once in app/layout.tsx.
function takeSubmittedFlag() {
  try {
    if (window.location.pathname === THANK_YOU_PATH) return false;
    const submitted = sessionStorage.getItem(FORM_SUBMITTED_KEY) !== null;
    if (submitted) sessionStorage.removeItem(FORM_SUBMITTED_KEY);
    return submitted;
  } catch {
    return false;
  }
}

export default function ClearFormsOnBack() {
  useEffect(() => {
    // A fresh page load already has empty forms; just clear the flag
    takeSubmittedFlag();

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && takeSubmittedFlag()) window.location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return null;
}
