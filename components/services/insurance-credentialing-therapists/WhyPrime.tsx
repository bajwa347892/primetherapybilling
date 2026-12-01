import NumberedFeatureCards, { type NumberedFeature } from "@/components/services/NumberedFeatureCards";
import { COMPANY_STATS } from "@/config/stats";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

const ICONS = "/icons/insurance-credentialing-page/";

// Six commitments, each card: expertise, then the service, then how it speeds approval.
// Refund guarantee confirmed by Hamza on 2026-11-25; the exact terms live in the client agreement, so card 1 points there.
const WHY_PRIME_CARDS: NumberedFeature[] = [
  {
    id: 1,
    icon: `${ICONS}why%20prime/5%20Approved%20First,%20Billed%20After.webp`,
    title: "Affordable Pricing Backed\nby a Refund Guarantee",
    description: `Commercial credentialing starts at ${formatUsd(CREDENTIALING.commercial)} per payer, and every rate is published on the Prime Therapy Billing pricing page. Your account manager confirms the payer list and the total cost before any application goes out. A refund guarantee backs every application, with the terms written into your agreement.`,
  },
  {
    id: 2,
    icon: `${ICONS}state%20lines/Practices%20Credentialing%2010%20or%20More%20States.webp`,
    title: "Credentialing With Payers\nin All 50 States",
    description:
      "Some credentialing services only work in a limited number of states. Prime Therapy Billing credentials therapists in all 50 states, including each state's Medicaid program and regional plans. A practice adding clinicians or locations across state lines keeps one credentialing partner the whole way.",
  },
  {
    id: 3,
    icon: `${ICONS}why%20prime/1%20Therapy-Only,%20Every%20License.webp`,
    title: `Experience With\n${COMPANY_STATS.payers} Payers`,
    description: `Prime Therapy Billing has filed with ${COMPANY_STATS.payers} payers, from national commercial plans to regional MCOs. Its specialists work only with therapy licenses, so they know each payer's forms and the details it sends back. Your applications go out complete and move through review without a correction request.`,
  },
  {
    id: 4,
    icon: `${ICONS}why%20prime/2%20Parallel%20Filing,%20Not%20Sequential.webp`,
    title: "Expedited Filing\non Every Account",
    description:
      "Expedited filing comes standard on every credentialing account. Every payer gets filed within 24 hours once your documents are complete, and all reviews run at the same time. Your panels come together sooner, with no wait between one payer and the next.",
  },
  {
    id: 5,
    icon: "/icons/medical-billing-therapist-page/why%20prime/A%20Named%20Account%20Manager.webp",
    title: "One Dedicated\nAccount Manager",
    description:
      "Files stall when nobody owns them. One dedicated account manager follows up with every payer on your file and answers document requests as they arrive. You get one contact for status updates, and a stalled application gets caught early.",
  },
  {
    id: 6,
    icon: `${ICONS}Services/8%20Re-Credentialing.webp`,
    // Non-breaking hyphen keeps "Re-Credentialing" on one line on phones
    title: "CAQH and Re‑Credentialing Included",
    description:
      "CAQH requires re-attestation every 120 days, and payers re-credential providers on a regular cycle, usually every three years. Both come included with Prime Therapy Billing credentialing at no added cost. Your panels stay active with no extra invoice and no one on your team watching the calendar.",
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

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Why Therapists Choose <span className="whitespace-nowrap text-[#d95959]">Prime Therapy Billing</span> for
            Expedited Credentialing
          </h2>

          <p className="font-normal leading-[1.6] max-w-[820px] px-2 text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing works only with therapy practices, so its credentialing team knows what each license type
            and each payer requires before your file opens. That knowledge keeps applications from coming back for
            corrections. Paired with fast filing and steady follow-up, it gets therapists approved and in network sooner.
            Six commitments come with every credentialing account.
          </p>
        </div>

        <NumberedFeatureCards
          cards={WHY_PRIME_CARDS}
          iconClassName="h-12 w-12 shrink-0 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)] sm:h-14 sm:w-14"
          variant="medical-billing"
        />
      </div>
    </section>
  );
}
