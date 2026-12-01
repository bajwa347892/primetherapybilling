import Link from "next/link";
import { Container, FluidSection } from "@/components/FluidLayout";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, CREDENTIALING, STANDALONE, formatPct, formatUsd } from "@/config/pricing";

const [STARTER, GROWTH, SCALE] = BILLING_TIERS;
const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// One line under each tier's rate
const TIER_NOTES: Record<string, string> = {
  starter: `${formatUsd(STARTER.monthlyMinimum)} monthly minimum`,
  growth: `${formatPct(STARTER.ratePct - GROWTH.ratePct)} below Starter`,
  scale: "Lowest published rate",
};

// SECTION 7: PRICING
// The intro answers "how much does it cost" on its own (prices, thresholds, minimum, inclusions), so search
// engines and AI answers can quote it without the cards. Every number comes from config/pricing.ts.
export default function Pricing() {
  const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

  return (
    <FluidSection className="bg-[#fbf6fa] overflow-hidden">
      <Container className="flex flex-col items-center text-center">
        {/* Eyebrow: 14px Desktop / 12px Mobile */}
        <Reveal preset="blurUp" className="mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Transparent Pricing
          </span>
        </Reveal>

        <RevealGroup stagger={0.1} delay={0.1} amount={0.3} className="flex flex-col items-center max-w-full">
          {/* Section Heading H2: Desktop 42px, Mobile 30-34px; two lines from laptop width up */}
          <RevealItem as="h2" preset="blurUp" className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold text-[#591e60] tracking-tight leading-[1.15]">
            Affordable Therapy Billing Services,<br className="hidden lg:block" />{" "}
            <span className="text-[#d95959]">Priced by Collections</span>
          </RevealItem>

          <RevealItem as="p" preset="blurUp" className="font-body text-[18px] leading-relaxed max-w-3xl lg:max-w-[1000px] lg:text-balance mt-[15px] mb-[30px] font-normal" style={BODY_COLOR}>
            Prime Therapy Billing charges {formatPct(BILLING_RATE_MIN)} to {formatPct(BILLING_RATE_MAX)} of monthly collections, with no setup fee.
            Practices collecting under {formatUsd(STARTER.maxCollections)} a month pay {formatPct(STARTER.ratePct)} with a {formatUsd(STARTER.monthlyMinimum)} minimum.
            Practices collecting {formatUsd(GROWTH.minCollections)} to {formatUsd(GROWTH.maxCollections)} pay {formatPct(GROWTH.ratePct)}, and those above {formatUsd(SCALE.minCollections)} pay {formatPct(SCALE.ratePct)}.
            Eligibility checks and prior authorizations come included.
          </RevealItem>
        </RevealGroup>

        {/* Tier cards: stacked on phones, three across from tablet up */}
        <ul className="[perspective:1400px] grid w-full max-w-[1040px] list-none grid-cols-1 gap-6 p-0 m-0 mb-8 md:grid-cols-3">
          {BILLING_TIERS.map((tier, index) => (
            <Reveal as="li" key={tier.id} preset="flipUp" index={index} columns={[[768, 3]]} className="h-full">
              <div className="relative flex h-full flex-col items-center overflow-hidden rounded-[12px] border border-[#591e60] bg-white px-6 pt-7 pb-6 text-center shadow-[0_12px_10px_-8px_rgba(0,0,0,0.42)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_14px_-8px_rgba(0,0,0,0.5)]">
                <div className="absolute top-0 left-0 right-0 h-2.5 bg-[#591e60]" />
                <h3 className="font-heading text-[22px] font-extrabold leading-tight text-[#591e60]">{tier.name}</h3>
                {/* Tablet: the Growth range takes two lines, so every card keeps room for two and the rates stay level */}
                <p className="font-body mt-1 text-[15px] font-semibold md:max-lg:min-h-[3em] lg:whitespace-nowrap" style={BODY_COLOR}>
                  {tier.range.replace("/mo", " a month")}
                </p>
                <p className="font-heading mt-4 text-[44px] font-extrabold leading-none text-[#d95959]">{formatPct(tier.ratePct)}</p>
                <p className="font-body mt-2 text-[15px]" style={BODY_COLOR}>of monthly collections</p>
                <p className="font-body mt-4 w-full border-t border-[#591e60]/15 pt-4 text-[15px] font-semibold text-[#591e60]">
                  {TIER_NOTES[tier.id]}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Included with every plan: the purple banner zooms in softly, then its points pop in one after another */}
        <Reveal preset="zoomIn" duration={0.9} amount={0.35} className="relative isolate w-full max-w-[1040px] overflow-hidden bg-[#591e60] text-white rounded-[16px] px-8 md:px-14 py-9 md:py-11 shadow-lg">
          {/* Corner circles. From md: the two SVG groups below. On phones: separate dots kept inside the side padding */}
          {[
            "left-[-6px] top-[7%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "left-[16px] top-[30%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "left-[7px] top-[58%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "left-[-3px] top-[84%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
            "right-[-6px] top-[9%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "right-[14px] top-[36%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "right-[6px] top-[64%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "right-[-3px] top-[88%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
          ].map((dot) => (
            <span key={dot} aria-hidden="true" className={`pointer-events-none absolute -translate-y-1/2 rounded-full md:hidden ${dot}`} />
          ))}
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-24 md:block">
            <circle cx="14" cy="22" r="14" fill="#d95959" opacity=".85" />
            <circle cx="54" cy="42" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="24" cy="104" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="10" cy="169" r="11" fill="#c79bcc" opacity=".75" />
          </svg>
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-24 md:block">
            <circle cx="82" cy="26" r="14" fill="#d95959" opacity=".85" />
            <circle cx="44" cy="64" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="72" cy="126" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="86" cy="171" r="11" fill="#c79bcc" opacity=".75" />
          </svg>

          <div className="relative z-10 flex flex-col items-center text-center">
            <h3 className="font-heading text-[20px] font-bold leading-[1.3] text-white mb-5">
              Included With <span className="whitespace-nowrap text-[#f5a5a5]">Every Billing Plan</span>
            </h3>
            <RevealGroup as="ul" stagger={0.12} delay={0.45} amount={0.5} className="w-full list-none m-0 p-0 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              {["No setup fee", "Eligibility checks", "Prior authorizations"].map((label) => (
                <RevealItem
                  as="li"
                  preset="pop"
                  duration={0.6}
                  key={label}
                  className="font-body inline-flex items-center gap-2.5 text-white text-[15px] md:text-[16px] font-semibold leading-none"
                >
                  <span aria-hidden="true" className="w-3 h-3 rounded-full bg-[#d95959] shrink-0" />
                  {label}
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="font-body mt-5 text-[14px] leading-relaxed text-white/80 max-w-[620px] text-balance">
              ABA plans cover {perBcbaPerMonth} prior authorizations per BCBA each month, then {formatUsd(overageEach)} for each one after that.
            </p>
          </div>
        </Reveal>

        {/* Prices outside the billing plans */}
        <Reveal preset="fadeUp" className="mt-7 flex flex-col items-center gap-6">
          <p className="font-body text-[16px] leading-relaxed" style={BODY_COLOR}>
            <Link href="/insurance-credentialing-for-therapists" className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">Credentialing</Link>{" "}
            starts at {formatUsd(CREDENTIALING.commercial)} per payer. Standalone eligibility checks start at {formatUsd(STANDALONE.eligibilityCheck)} each.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/pricing" className="btn-hover inline-flex items-center justify-center min-h-[46px] font-body bg-[#591e60] text-white text-[16px] font-semibold leading-none px-5 py-[10px] rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer">
              See All Prices
            </Link>
            <Link href="/contact-us" className="btn-hover inline-flex items-center justify-center min-h-[46px] font-body border-2 border-[#591e60] bg-white text-[#591e60] text-[16px] font-semibold leading-none px-5 py-[10px] rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer">
              Get My Billing Quote
            </Link>
          </div>
        </Reveal>
      </Container>
    </FluidSection>
  );
}
