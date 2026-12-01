import Link from "next/link";
import ChevronSteps, { type ChevronStep } from "@/components/services/ChevronSteps";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// --- [DATA: TIMELINE STEPS] ---
// Step labels in place of day counts: switching timeframes are not confirmed. Old AR at the same rate is stated in the
// Specialist Case section, so it stays out of here. PT-specific angle: KX threshold totals and open authorizations
// carried over mid-year. The platform list lives in the Platform Integrations section.
const TRANSITION_STEPS: ChevronStep[] = [
  {
    id: 1,
    title: "Payer Mix and\nOpen Claims",
    icon: "/icons/physical-therapy-page/the%20handoff/Fee%20Schedule%20and%20Open%20AR.webp",
    description:
      "The first call covers your payer mix, PTA staffing, Medicare volume, and claims still waiting on payment. Logins for your EHR and clearinghouse get set up on that call, and your PTs keep documenting the same way.",
    dayLabel: "Step 1",
    highlights: ["Payer Mix", "PTA Staffing", "Medicare Volume"],
  },
  {
    id: 2,
    title: "Threshold and\nAuthorization Carryover",
    icon: "/icons/physical-therapy-page/the%20handoff/Modifier%20Rules%20Per%20Payer.webp",
    description:
      "Each Medicare patient's KX threshold total carries over from your old system, and open authorizations move to a tracker with their remaining visits. Payer enrollments and ERA and EFT routing get confirmed before anything bills.",
    dayLabel: "Step 2",
    highlights: ["KX Balances", "Visit Tracker", "ERA + EFT"],
  },
  {
    id: 3,
    title: "Setup Audit,\nThen First Claims",
    icon: "/icons/physical-therapy-page/the%20handoff/Setup%20Audit,%20Then%20Claims.webp",
    description:
      "Claims start flowing once each PT's NPI, taxonomy 225100000X, fee schedule, and modifier settings pass a setup audit. When an early claim denies, its root cause gets corrected in the setup itself, which protects every PT claim after it.",
    dayLabel: "Step 3",
    highlights: ["NPI + Taxonomy", "Fee Schedule", "Modifier Settings"],
  },
  {
    id: 4,
    title: "Units Against\nDocumentation",
    icon: "/icons/physical-therapy-page/the%20handoff/Units%20Against%20Documentation.webp",
    description:
      "Your account manager reviews the first monthly report with you, payer by payer. Units billed get compared with documented minutes, so any gap in charge capture shows up early.",
    dayLabel: "Step 4",
    highlights: ["Account Manager Review", "Payer Breakdown", "Charge Capture"],
  },
];

// SECTION 8: SWITCHING OVER
export default function SwitchingOver() {
  return (
    <section className="font-body w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-0">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-4 sm:mb-6 max-w-4xl mx-auto">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              The Handoff
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Seamless <span className="text-[#d95959]">Physical Therapy Billing Transition</span> That Keeps Your Clinic&apos;s
            Claims&nbsp;Moving
          </h2>

          <p className="font-normal leading-[1.6] max-w-[890px] mx-auto text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Changing billers can feel risky when Medicare patients are partway to their therapy threshold and plans of care are
            still open. Prime Therapy Billing carries those running totals and open authorizations over during setup, so claims
            keep going out while your PTs keep&nbsp;treating.
          </p>
        </div>

        <ChevronSteps steps={TRANSITION_STEPS} className="pt-1" />

        <div className="font-body mx-auto mt-8 sm:mt-10 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Plan My PT Billing Switch
          </Link>
        </div>
      </div>
    </section>
  );
}
