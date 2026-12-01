import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";

type WhyPrimeFeature = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
const WHY_ICONS = "/icons/medical-billing-therapist-page/why%20prime/";
const SERVICE_ICONS = "/icons/medical-billing-therapist-page/services/";

// Outcome-first titles (Lower, Prevent, Reduce, Keep, Recover, Get), each backed by a specific rule or number.
// Order follows a claim: cost, errors, denials, authorizations, old claims, reports.
const WHY_PRIME_CARDS: WhyPrimeFeature[] = [
  {
    id: 1,
    title: `Lower Your Billing Costs From ${formatPct(BILLING_RATE_MIN)}`,
    icon: `${WHY_ICONS}One%20Rate%20Covers%20Everything%202.webp`,
    description: `Prime Therapy Billing charges from ${formatPct(BILLING_RATE_MIN)} of monthly collections, set by volume, with no setup fee. Eligibility checks and prior authorizations come included, so your invoice shows one percentage. ABA plans cover ${perBcbaPerMonth} authorizations per BCBA a month, then ${formatUsd(overageEach)} each.`,
  },
  {
    id: 2,
    title: "Prevent Billing Errors Before Submission",
    icon: `${SERVICE_ICONS}Claim%20Submission%20and%20Scrubbing%203.webp`,
    description: `Each claim gets checked against therapy edits before it leaves, including unit counts and Medicare's KX threshold. That review is behind the ${COMPANY_STATS.cleanClaimRate} clean claim rate across Prime Therapy Billing accounts, so fewer claims come back for a second round of work.`,
  },
  {
    // PENDING: ops to confirm denials on claims Prime submits carry no fee beyond the billing rate
    id: 3,
    title: "Reduce Claim Denials at No Extra Cost",
    icon: `${SERVICE_ICONS}Denial%20Management%205.webp`,
    description:
      "Every denial on a claim Prime Therapy Billing submits gets traced to its cause, then corrected or appealed inside your billing rate. The fix goes into your setup too, so the same coding or enrollment error doesn't deny the next claim.",
  },
  {
    id: 4,
    title: "Keep Authorizations From Lapsing",
    icon: `${SERVICE_ICONS}Eligibility%20and%20Benefits%20Verification%201.webp`,
    description:
      "Many therapy plans approve a set number of visits, and a visit past that count goes unpaid. Prime Therapy Billing tracks visits used against each authorization and files the renewal before the approval runs out, so care continues without a gap in payment.",
  },
  {
    // Confirmed by Hamza on 2026-11-25: old AR from a previous biller is worked under the same billing rate
    id: 5,
    title: "Recover Revenue From Old Claims",
    icon: `${SERVICE_ICONS}AR%20Follow-Up%206.webp`,
    description:
      "Switching billers often leaves aged claims sitting near their filing deadlines. Prime Therapy Billing reviews your open AR during setup and works the claims closest to their timely filing limit first. Nothing gets written off without your approval, and your first report shows what was recovered.",
  },
  {
    id: 6,
    title: "Get Clear Reports From One Account Manager",
    icon: `${WHY_ICONS}A%20Named%20Account%20Manager.webp`,
    description:
      "Your monthly report breaks out collections and denials by payer, and your account manager walks you through it on a scheduled call. That manager learns your payer mix and denial history, so you don't explain each claim from scratch. A therapy billing specialist replies within one business day.",
  },
];

// SECTION 5: WHY PRIME
export default function WhyPrime() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Why Prime
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-balance">
            Why Therapists Outsource Their Medical Billing to{" "}
            <span className="whitespace-nowrap text-[#d95959]">Prime Therapy Billing</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Outsourced medical billing for therapists only works when the billing team knows therapy. Prime Therapy Billing bills nothing else, so timed units and authorization renewals are routine work for the team on your account. Six commitments come with every account.
          </p>
        </div>

        {/* Three cards per row on desktop (two on tablets, one on phones); cards in a row share the tallest height */}
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_PRIME_CARDS.map((card) => {
            // The coral top bar alternates sides from card to card
            const barOnLeft = card.id % 2 === 0;

            return (
              <article
                key={card.id}
                className="relative h-full min-h-[148px] w-full overflow-hidden rounded-[12px] bg-[#f4edf4] px-5 py-5 shadow-[0_8px_10px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[156px] sm:rounded-[12px] sm:px-8 sm:py-6 lg:px-7"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 h-2 w-[24%] rounded-b-md bg-[#d95959] sm:h-2 ${
                    barOnLeft ? "left-5 sm:left-7" : "right-5 sm:right-7"
                  }`}
                />

                <div className="relative z-10 flex h-full min-h-[108px] flex-col justify-center sm:min-h-[108px]">
                  <div className="mb-1.5 flex items-center gap-2 sm:mb-2 sm:gap-3">
                    <img loading="lazy" decoding="async"
                      src={card.icon}
                      // Decorative: the card title beside it says the same thing
                      alt=""
                      aria-hidden="true"
                      className="h-10 w-12 shrink-0 origin-right scale-[1.35] object-contain drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)] sm:h-12 sm:w-14"
                    />
                    <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[13px] leading-[1.45] text-gray-800 sm:text-[15px] sm:leading-[1.5]">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
