import type { ReactNode } from "react";
import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

type FinalCTAProps = {
  eyebrow?: string;
  heading?: ReactNode;
  description?: ReactNode;
  // Main button text; the homepage and medical billing page keep the default
  buttonLabel?: string;
  // Kept so the pages' existing props still fit; the card has no form, so these are not shown
  source?: string;
  variant?: "billing" | "credentialing";
  trustPoints?: string[];
  // Dark purple card (the default); false gives the old white card
  dark?: boolean;
  // Illustration on the right of the card: the woman (default) or the man
  illustration?: "woman" | "man";
  // The page's own stats in place of the card's default set
  stats?: CtaStat[];
};

const DEFAULT_HEADING = (
  <>
    Get Your <span className="text-[#d95959]">Therapy Billing Quote</span> in Writing
  </>
);
const DEFAULT_DESCRIPTION = (
  <>
    Share your specialty and monthly collections, and a therapy billing specialist sends back your written rate within one business day.
    Billing starts at {formatPct(BILLING_RATE_MIN)} of collections with no setup fee, and you can ask questions before you commit to anything.
  </>
);

// SECTION 13: FINAL CTA
// Same closing card as every other page (components/FinalCtaCard.tsx): heading, stats and buttons on the left,
// the illustration on the right. The main button goes to the Contact Us page.
// The defaults are the homepage copy; other pages (such as the medical billing service page) pass their own.
export default function FinalCTA({
  eyebrow = "Get Your Quote",
  heading = DEFAULT_HEADING,
  description = DEFAULT_DESCRIPTION,
  buttonLabel = "Get My Billing Quote",
  dark = true,
  illustration,
  stats,
}: FinalCTAProps = {}) {
  return <FinalCtaCard eyebrow={eyebrow} heading={heading} description={description} ctaLabel={buttonLabel} dark={dark} illustration={illustration} stats={stats} />;
}
