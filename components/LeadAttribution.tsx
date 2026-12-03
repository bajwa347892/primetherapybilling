"use client";

import { useEffect } from "react";

// Saves where a visitor first landed (page, referrer, UTM tags) in a session cookie, once per visit.
// app/api/contact/route.ts reads it with every form sent (and InquiryForm passes it too),
// so each lead email shows where the lead came from. Mounted once in app/layout.tsx.
const ATTRIBUTION_COOKIE = "ptb_lead_attribution";

export default function LeadAttribution() {
  useEffect(() => {
    const hasAttribution = document.cookie
      .split(";")
      .some((cookie) => cookie.trim().startsWith(`${ATTRIBUTION_COOKIE}=`));
    if (hasAttribution) return;

    const landingUrl = new URL(window.location.href);
    const attribution = {
      // Path with its query string (e.g. ?utm_source=...), as the visitor first opened it
      landingPage: landingUrl.pathname + landingUrl.search,
      referrer: document.referrer,
      utmSource: landingUrl.searchParams.get("utm_source") || "",
      utmMedium: landingUrl.searchParams.get("utm_medium") || "",
      utmCampaign: landingUrl.searchParams.get("utm_campaign") || "",
      utmTerm: landingUrl.searchParams.get("utm_term") || "",
      utmContent: landingUrl.searchParams.get("utm_content") || "",
    };
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${ATTRIBUTION_COOKIE}=${encodeURIComponent(
      JSON.stringify(attribution)
    )}; Path=/; SameSite=Lax${secure}`;
  }, []);

  return null;
}
