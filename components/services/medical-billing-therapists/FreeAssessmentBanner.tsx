import Link from "next/link";
import CtaBanner, { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// SECTION 7: FREE ASSESSMENT BANNER
// The site's mid-page CTA banner (dark purple box, eyebrow, statement on the left, button on the right), sitting on
// the lilac band of the Switching Over section above it
export default function FreeAssessmentBanner() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <CtaBanner
        centered
        description="Send us 30 days of claims data. We'll show you the denials that were preventable and the revenue still sitting in your AR."
        button={
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Get My Free Billing Assessment
          </Link>
        }
      >
        Find out what your <span className="text-[#d95959]">current billing is missing</span>
      </CtaBanner>
    </section>
  );
}
