import FinalCtaCard, { type CtaStat } from "@/components/FinalCtaCard";

// Button label when a page doesn't set its own (the old form's heading was "Get Your Free Review")
const DEFAULT_CTA_LABEL = "Get My Free Review";

type FinalCTAProps = {
  // Kept so existing pages keep compiling; the new card has one design
  variant?: "default" | "about";
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  headingAfter?: string;
  headingColor?: "white" | "purple";
  accentReviewHeading?: boolean;
  headingBreakBeforeAccent?: boolean;
  description?: string;
  leftCtaLabel?: string;
  // Optional small line under the buttons
  ctaNote?: string;
  ctaInPlaceOfPhone?: boolean;
  phoneCtaAlign?: "center" | "left";
  formId?: string;
  // Band behind the card: none (white, the default), deep purple, or the light #fbf6fa
  background?: "purple" | "light" | "none";
  // 60px of space above the card (white band only); off by default
  padTop?: boolean;
  // Illustration on the right of the card: the woman (default) or the man
  illustration?: "woman" | "man";
  // The page's own four stats in place of the card's default set
  stats?: CtaStat[];
};

// Closing call-to-action shared by About Us and most service pages. Each page passes its own eyebrow, heading,
// description and button label; the design is the shared white card on the purple band (components/FinalCtaCard.tsx).
// There is no form: the main button links to the Contact Us page.
export default function AboutUsFinalCTA({
  eyebrow = "Next Step",
  headingBefore = "One Team, Five Specialties, ",
  headingAccent = "Everything a",
  headingAfter = " Practice Needs",
  headingBreakBeforeAccent = false,
  description = "Send us last month's claims. We'll show you what a therapy-only account would look like for your practice.",
  leftCtaLabel,
  ctaNote,
  background,
  padTop = false,
  illustration,
  stats,
}: FinalCTAProps) {
  return (
    <FinalCtaCard
      eyebrow={eyebrow}
      heading={
        <>
          {headingBefore}
          {headingBreakBeforeAccent && <br className="hidden sm:block" />}
          <span className="text-[#d95959]">{headingAccent}</span>
          {headingAfter}
        </>
      }
      description={description}
      ctaLabel={leftCtaLabel ?? DEFAULT_CTA_LABEL}
      note={ctaNote}
      background={background}
      padTop={padTop}
      illustration={illustration}
      stats={stats}
    />
  );
}
