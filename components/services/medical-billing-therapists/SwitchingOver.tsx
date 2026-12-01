import ChevronSteps, { type ChevronStep } from "@/components/services/ChevronSteps";
import { COMPANY_STATS } from "@/config/stats";

const ICONS = "/icons/medical-billing-therapist-page/getting%20started/";

// Step labels instead of day counts: switching timeframes are PENDING ops confirmation
const TRANSITION_STEPS: ChevronStep[] = [
  {
    id: 1,
    title: "Discovery Call",
    icon: `${ICONS}Discovery%20and%20Access.webp`,
    description:
      "A billing specialist reviews your payer mix and open AR with you. You share EHR and clearinghouse access, and nothing changes in how your clinicians document or schedule. The call also confirms which payers need new enrollments.",
    dayLabel: "Step 1",
    highlights: ["Payer Mix", "Open AR", "EHR Access"],
  },
  {
    id: 2,
    title: "Setup",
    icon: `${ICONS}Setup.webp`,
    description: `Payer enrollments and ERA routing get confirmed for each payer, and claim rules get set inside your EHR. Prime Therapy Billing works in ${COMPANY_STATS.ehrSystems} systems, including SimplePractice, TherapyNotes, WebPT, and CentralReach. No data migration is needed.`,
    dayLabel: "Step 2",
    highlights: ["ERA Routing", "Payer Rules", `${COMPANY_STATS.ehrSystems} EHRs`],
  },
  {
    id: 3,
    title: "First Claims",
    icon: `${ICONS}First%20Claims.webp`,
    description:
      "Your first claims go out after a full audit of NPI, taxonomy, fee schedule, and modifier rules. If an early claim denies, the setup error gets found and fixed before the next batch goes out.",
    dayLabel: "Step 3",
    highlights: ["NPI and Taxonomy", "Modifier Rules", "Setup Audit"],
  },
  {
    // Confirmed by Hamza on 2026-11-25: old AR from a previous biller is worked under the same billing rate
    id: 4,
    title: "First Monthly Report",
    icon: `${ICONS}First%20Report.webp`,
    description:
      "Your first report shows collections and denial reasons by payer. For practices switching from another biller, it also shows the old AR recovered next to the claims Prime Therapy Billing submitted. Your account manager walks through it with you on a call.",
    dayLabel: "Step 4",
    highlights: ["Collections", "Denial Reasons", "Old AR"],
  },
];

// SECTION 6: SWITCHING OVER
export default function SwitchingOver() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-0">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-6 sm:mb-8 max-w-4xl mx-auto">
          <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Switching Billers
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[850px] text-balance">
            How <span className="text-[#d95959]">Switching</span> Medical Billing Companies Works for Therapists
          </h2>

          <p className="font-normal leading-[1.6] max-w-[820px] mx-auto text-[18px] mt-[15px] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Switching billers is the part therapists tend to dread. Prime Therapy Billing sets up inside your current EHR and clearinghouse, so clinicians keep scheduling and documenting the same way. Open claims from your old biller get reviewed first, and new claims go out after a setup audit.
          </p>
        </div>

        <ChevronSteps steps={TRANSITION_STEPS} className="pt-0" />
      </div>
    </section>
  );
}
