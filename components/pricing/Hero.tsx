import Link from "next/link";
import { HeroActions } from "@/components/HeroActions";
import { BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, formatPct, formatUsd } from "@/config/pricing";

const [STARTER] = BILLING_TIERS;

// SECTION 1: HERO / TOP SECTION
export default function Hero() {
  return (
    <section className="hero-section w-full bg-white pt-[130px] pb-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
        <div className="hero-content lg:col-span-7 flex flex-col items-start z-10">
          <div className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Simple Pricing
          </div>

          {/* The H1 asks the search question; the paragraph under it answers it in the first sentence */}
          <h1 className="font-heading text-[#591e60] text-[clamp(36px,4vw,48px)] font-extrabold tracking-tight leading-[1.15] text-balance">
            How Much Does <span className="text-[#d95959]">Therapy Billing</span> Cost?
          </h1>

          <p className="text-[18px] font-body text-gray-700 leading-relaxed max-w-xl mb-4 mt-[15px] font-normal">
            Prime Therapy Billing&apos;s therapy billing services cost from {formatPct(BILLING_RATE_MIN)} of your practice&apos;s
            monthly collections. A practice collecting less than {formatUsd(STARTER.maxCollections)} a month pays{" "}
            {formatPct(STARTER.ratePct)}, with {formatUsd(STARTER.monthlyMinimum)} as the lowest monthly fee.{" "}
            <span className="whitespace-nowrap">Setup costs {formatUsd(BILLING_TERMS.setupFee)}.</span>
          </p>

          <p className="text-[16px] md:text-[17px] font-body text-[#431B49] mb-5 sm:mb-6 font-normal">
            Credentialing and standalone services have their own prices further down this&nbsp;page.
          </p>

          <div className="w-full max-w-xl">
            <HeroActions>
              <Link href="/contact-us"
                className="btn-hover bg-[#591e60] hover:bg-[#3d1442] text-white font-medium text-sm sm:text-base px-6 py-3 rounded-[8px] transition-all shadow-sm cursor-pointer active:scale-95"
              >
                Get My Custom Quote
              </Link>
            </HeroActions>
          </div>

          <p className="font-body text-[12px] italic text-[#591e60] tracking-tight font-normal mt-3">
            A therapy billing specialist replies within one business day.
          </p>
        </div>

        {/* The illustration's ground shadow and backdrop run to the bottom of the artwork, so it stands on the
            hero's bottom edge (the negative margin cancels the section's bottom padding) and its last 10% fades
            out, so the artwork ends softly instead of on a hard line */}
        <div className="hero-media lg:col-span-5 relative hidden lg:flex self-end justify-center lg:-mb-[clamp(48px,7vw,60px)]">
          {/* The shadow sits on a wrapper: on the image itself the fade mask would trim it */}
          <div className="w-full max-w-[420px] xl:max-w-[460px] drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)]">
            <img
              src="/imgs/pricing-page/hero%20img%20v2.webp"
              alt="Therapy billing specialist presenting the pricing"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto object-contain select-none pointer-events-none mask-[linear-gradient(to_bottom,black_90%,transparent)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
