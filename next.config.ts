import type { NextConfig } from "next";

// Files in public/ are served with `max-age=0` by default, so every page view re-checks every icon and
// image with the server. In production they are cached for a day (and may be reused for a further week
// while the browser re-checks them in the background). Development keeps the default, so a swapped
// image shows up straight away while working on the site.
const PUBLIC_ASSET_CACHE = "public, max-age=86400, stale-while-revalidate=604800";

// Old addresses → the redesign's canonical URLs. Permanent (308), so visitors, bookmarks and search
// engines all land on the new page and its rankings carry over.
const MOVED: [from: string, to: string][] = [
  // Redesign project: page files kept under /services, canonical URL at the top level
  ["/services/insurance-credentialing-therapists", "/insurance-credentialing-for-therapists"],
  ["/services/mental-health-billing", "/specialities/mental-health-billing-services"],
  ["/services/aba-therapy", "/specialities/aba-therapy-billing"],
  ["/services/physical-therapy", "/specialities/physical-therapy-billing"],

  // Specialty billing pages moved under /specialities
  ["/mental-health-billing-services", "/specialities/mental-health-billing-services"],
  ["/psychology-billing-services", "/specialities/psychology-billing-services"],
  ["/aba-therapy-billing", "/specialities/aba-therapy-billing"],
  ["/physical-therapy-billing", "/specialities/physical-therapy-billing"],
  ["/occupational-therapy-billing-services", "/specialities/occupational-therapy-billing-services"],
  ["/speech-therapy-billing-services", "/specialities/speech-therapy-billing-services"],
  ["/specialities", "/therapy-specialties"],

  // Pages of the previous site, replaced by the redesign
  ["/services", "/services/medical-billing-therapists"],
  ["/services/medical-billing", "/services/medical-billing-therapists"],
  ["/services/revenue-cycle-management", "/services/medical-billing-therapists"],
  ["/services/credentialing", "/insurance-credentialing-for-therapists"],
  ["/services/denial-management", "/denial-management-for-therapists"],
  ["/services/ar-follow-up", "/therapy-accounts-receivable-management"],
  ["/specialties", "/therapy-specialties"],

  // Addresses the previous sitemap listed (some never had a page of their own)
  ["/services/medical-billing-services", "/services/medical-billing-therapists"],
  ["/services/medical-coding", "/services/medical-billing-therapists"],
  ["/services/credentialing-contracting", "/insurance-credentialing-for-therapists"],
  ["/services/denial-management-services", "/denial-management-for-therapists"],
  ["/services/ar-follow-up-services", "/therapy-accounts-receivable-management"],
  ["/services/payment-posting", "/therapy-accounts-receivable-management"],
  ["/services/payment-posting-reconciliation", "/therapy-accounts-receivable-management"],
  ["/services/eligibility-verification", "/insurance-verification-for-therapists"],
  ["/services/prior-authorization-services", "/therapy-prior-authorization"],
  ["/specialties/addiction-counseling", "/specialties/substance-abuse-counselor"],
  ["/specialties/applied-behavior-analysis", "/specialties/aba-therapist"],
  ["/specialties/behavioral-health", "/specialties/mental-health-therapist"],
  ["/specialties/marriage-family-therapy", "/specialties/marriage-family-therapist"],
  ["/specialties/mental-health-counseling", "/specialties/licensed-counselor"],
  ["/specialties/neuropsychology", "/specialties/neuropsychologist"],
  ["/specialties/occupational-therapy", "/specialties/occupational-therapist"],
  ["/specialties/physical-therapy", "/specialties/physical-therapist"],
  ["/specialties/psychiatry", "/specialties/psychiatrist"],
  ["/specialties/psychology", "/specialties/psychologist"],
  ["/specialties/social-work", "/specialties/social-worker"],
  ["/specialties/speech-therapy", "/specialties/speech-language-pathologist"],
];

const nextConfig: NextConfig = {
  // Lets other devices on the local network open the dev server by this PC's IP address.
  allowedDevOrigins: ["192.168.1.183"],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return ["/icons/:path*", "/imgs/:path*", "/logos/:path*", "/flags/:path*"].map(
      (source) => ({
        source,
        headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }],
      })
    );
  },
};

export default nextConfig;
