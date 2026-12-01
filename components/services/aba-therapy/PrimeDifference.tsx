import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

type DifferenceCard = {
  id: number;
  title: string;
  description: string;
};

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

// SECTION 4: WHY BCBA PRACTICE OWNERS CHOOSE PRIME THERAPY BILLING
// The same six selling points as the mental health page (chosen by Hamza on 2026-11-25), written for BCBA owners with
// different wording. The 3% to 8% range is the published range of competitor ABA billing rates (research, 2026-11-25).
// Competitors aren't named. Prices and figures come from config/pricing.ts and config/stats.ts.
export default function PrimeDifference() {
  const differenceCards: DifferenceCard[] = [
    {
      id: 1,
      title: "Published Rates Below\nthe ABA Market",
      description: `ABA billing typically runs 3% to 8% of collections, and many companies only quote after a sales call. Prime Therapy Billing's rate starts at ${formatPct(BILLING_RATE_MIN)} with no setup fee, and every tier sits on the pricing page for any BCBA owner to compare.`,
    },
    {
      id: 2,
      title: `${perBcbaPerMonth} Free Prior\nAuthorizations per BCBA`,
      description: `Authorizations drive ABA revenue, and some billers charge for every request. Prime Therapy Billing includes ${perBcbaPerMonth} per BCBA each month in the rate, with ${formatUsd(overageEach)} apiece beyond that, so a growing caseload doesn't add a surprise line to your invoice.`,
    },
    {
      id: 3,
      title: "Exclusively Therapy\nBilling, ABA Included",
      description:
        "Prime Therapy Billing bills therapy claims only, ABA among them, so its team already knows which units belong under 97153 and which under 97155. BCBA protocol time gets billed as its own units, separate from the RBT's session.",
    },
    {
      id: 4,
      title: `A ${COMPANY_STATS.cleanClaimRate} Clean\nClaim Rate`,
      description: `${COMPANY_STATS.cleanClaimRate} of Prime Therapy Billing claims are accepted the first time they're sent. For an ABA practice billing dozens of units per client each week, fewer returned claims means steadier cash for payroll.`,
    },
    {
      id: 5,
      title: "An Account Manager Who\nKnows Your Caseload",
      description:
        "A single account manager learns your MCOs and your BCBAs by name. A slow Medicaid plan or a roster change goes to that same person every time, and so does your monthly report.",
    },
    {
      id: 6,
      title: "HIPAA Protection for\nEvery Client Record",
      description:
        "A business associate agreement is in place before anyone at Prime Therapy Billing opens a client file, and all billing runs under HIPAA. Families trust your practice with their child's treatment history, and only what a payer requires ever leaves your system.",
    },
  ];

  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        {/* Header Area */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Why Prime
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-balance">
            Why BCBA Practice Owners Choose <span className="whitespace-nowrap text-[#d95959]">Prime Therapy Billing</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[880px] mx-auto text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Most ABA billing companies quote between 3% and 8% of collections and charge separately for authorizations. Prime
            Therapy Billing publishes a lower rate, includes the authorization work a BCBA practice runs on, and bills nothing
            but therapy claims. Six reasons explain why owners switch.
          </p>
        </div>

        {/* Cards Grid: three per row on desktop, two on tablets, one on phones. Equal-height rows keep every card the same size */}
        <div className="w-full max-w-full min-[52rem]:max-w-[900px] xl:max-w-[1320px] mx-auto grid grid-cols-1 min-[52rem]:grid-cols-2 xl:grid-cols-3 auto-rows-fr gap-6">
          {differenceCards.map((card) => (
            // Purple card with the title on top and a white panel below; built in CSS so the card grows with its text
            <div
              key={card.id}
              className="relative w-full h-full flex flex-col rounded-[12px] bg-[#591e60] drop-shadow-sm transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Purple Header: tall enough for two lines so the white panels line up across a row */}
              <div className="min-h-[92px] flex items-center justify-center px-4 py-4 text-center">
                <h3 className="font-heading text-white text-[length:min(22px,6.4vw)] font-extrabold leading-[1.25] whitespace-pre-line tracking-tight">
                  {card.title}
                </h3>
              </div>

              {/* White Card Content */}
              <div className="relative flex-1 flex flex-col justify-between items-center bg-white rounded-[12px] px-5 sm:px-6 pt-5 pb-6 shadow-[-6px_-6px_10px_rgba(0,0,0,0.3)]">
                <p className="text-[16px] italic text-gray-700 leading-[1.6] font-normal text-left w-full">
                  {card.description}
                </p>

                {/* Small purple lip on the bottom edge */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[62%] h-1 rounded-t-[4px] bg-[#591e60]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
