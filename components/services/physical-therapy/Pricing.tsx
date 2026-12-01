import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TERMS, BILLING_TIERS, CREDENTIALING, billingFee, formatPct, formatUsd } from "@/config/pricing";

const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };
const [STARTER] = BILLING_TIERS;

// PT-only layout (a rate ladder beside a coverage panel), so it doesn't repeat the homepage, credentialing, ABA,
// mental health, or medical billing pricing sections. Example fees are worked out by billingFee() from config/pricing.ts.
const EXAMPLE_COLLECTIONS = [30_000, 90_000, 200_000];

const STEP_NOTES: Record<string, string> = {
  starter: `${formatUsd(STARTER.monthlyMinimum)} monthly minimum.`,
  growth: "",
  scale: "Lowest published rate.",
};

// Every item was approved earlier on this page (FAQ, Billing Difference, Specialist Case)
const COVERED = [
  "Benefit checks for each new episode of care",
  "Visit‑limit and authorization tracking",
  "Plan‑of‑care extension requests",
  "KX threshold and CQ checks on Medicare claims",
  "Denial appeals and AR follow‑up",
  "A dedicated account manager with a monthly payer report",
];

// SECTION 5C: PT PRICING (after Practice Size, so the rate steps read as the next question after clinic size)
export default function Pricing() {
  return (
    <section className="font-body w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-[30px] max-w-6xl mx-auto px-2">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              PT Billing Costs
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[1000px] text-balance">
            Transparent <span className="text-[#d95959]">Physical Therapy Billing Rates</span> That Drop as Your Clinic Collects&nbsp;More
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] mx-auto text-[18px] mt-[15px] text-balance" style={BODY_COLOR}>
            Your PT billing fee is a percentage of what payers and patients actually pay your clinic. The rate steps down as
            monthly collections grow, from {formatPct(BILLING_RATE_MAX)} to {formatPct(BILLING_RATE_MIN)}, and setup costs{" "}
            {formatUsd(BILLING_TERMS.setupFee)}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-[1160px] mx-auto">
          {/* Rate ladder: each step sits further left on desktop, so the three rows read as a staircase */}
          <ol className="lg:col-span-7 list-none m-0 p-0 flex flex-col gap-4">
            {BILLING_TIERS.map((tier, index) => {
              const example = EXAMPLE_COLLECTIONS[index];
              const { fee } = billingFee(example);
              const offset = ["lg:ml-[16%]", "lg:ml-[8%]", "lg:ml-0"][index];

              return (
                <li
                  key={tier.id}
                  className={`flex items-center gap-4 sm:gap-5 rounded-[12px] border border-[#591e60]/15 bg-white px-4 py-4 sm:px-6 sm:py-5 shadow-[0_10px_24px_-10px_rgba(89,30,96,0.35)] transition-transform duration-300 hover:-translate-y-1 ${offset}`}
                >
                  {/* Step graphic: one, two, or three filled bars as collections grow */}
                  <div aria-hidden="true" className="flex h-9 shrink-0 items-end gap-[3px]">
                    {[0, 1, 2].map((bar) => (
                      <span
                        key={bar}
                        className={`w-[7px] rounded-sm ${bar <= index ? "bg-[#d95959]" : "bg-[#591e60]/15"}`}
                        style={{ height: `${12 + bar * 12}px` }}
                      />
                    ))}
                  </div>

                  <div className="min-w-0 flex-1 text-left">
                    <h3 className="font-heading text-[18px] sm:text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
                      {tier.range.replace("/mo", " a month")}
                    </h3>
                    <p className="mt-1 text-[14px] sm:text-[15px] leading-[1.5]" style={BODY_COLOR}>
                      {STEP_NOTES[tier.id] ? `${STEP_NOTES[tier.id]} ` : ""}At {formatUsd(example)} collected, the fee is{" "}
                      <span className="font-semibold text-[#591e60]">{formatUsd(fee)}</span>.
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-heading text-[30px] sm:text-[38px] font-extrabold leading-none text-[#d95959]">{formatPct(tier.ratePct)}</p>
                    <p className="mt-1 text-[12px] sm:text-[13px]" style={BODY_COLOR}>of collections</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Coverage panel */}
          <div className="lg:col-span-5 rounded-[16px] bg-[#591e60] px-6 py-7 sm:px-8 sm:py-8 text-white shadow-lg">
            <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-balance">
              What Your <span className="text-[#f5a5a5]">PT Billing Percentage</span> Covers
            </h3>
            <ul className="mt-5 list-none m-0 p-0 flex flex-col gap-3">
              {COVERED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] sm:text-[16px] leading-[1.45] font-medium">
                  <span aria-hidden="true" className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d95959]">
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 6.2 5 8.5l4.5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/20 pt-5 space-y-2 text-[14px] leading-[1.55] text-white/85">
              <p>Open claims from your last billing company get worked at this same rate after you&nbsp;switch.</p>
              <p>
                New PTs get{" "}
                <Link href="/insurance-credentialing-for-therapists" className="font-semibold text-white underline decoration-[#f5a5a5] underline-offset-[3px] hover:text-[#f5a5a5]">
                  credentialed
                </Link>{" "}
                from {formatUsd(CREDENTIALING.commercial)} per commercial&nbsp;payer.
              </p>
            </div>
          </div>
        </div>

        <div className="font-body mx-auto mt-10 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Get My PT Pricing Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
