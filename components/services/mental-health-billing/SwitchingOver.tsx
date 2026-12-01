import Link from "next/link";
import ChevronSteps, { type ChevronStep } from "@/components/services/ChevronSteps";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// Step labels in place of day counts: switching timeframes are PENDING ops confirmation.
// Mental-health-specific details (carve-outs, open authorizations, psychotherapy code payments) keep this distinct from
// the medical billing page's switching steps.
const TRANSITION_STEPS: ChevronStep[] = [
  {
    id: 1,
    title: "Discovery Call",
    icon: "/icons/medical-billing-therapist-page/getting%20started/Discovery%20and%20Access.webp",
    description:
      "Your payer mix, carve-outs, open authorizations, and unpaid claims get reviewed on the first call. You share access to your EHR and clearinghouse, and your clinicians keep documenting exactly as they do now.",
    dayLabel: "Step 1",
    highlights: ["Payer Mix", "Carve-Outs", "Open Authorizations"],
  },
  {
    id: 2,
    title: "Setup",
    icon: "/icons/medical-billing-therapist-page/getting%20started/Setup.webp",
    description:
      "Payer enrollments, ERA and EFT routing, and each payer's claim rules get confirmed before anything is billed. Open authorizations move onto a tracker with their session counts and end dates, so none lapses during the handover.",
    dayLabel: "Step 2",
    highlights: ["Payer Setup", "ERA + EFT", "Authorization Tracker"],
  },
  {
    id: 3,
    title: "First Claims",
    icon: "/icons/medical-billing-therapist-page/getting%20started/First%20Claims.webp",
    description:
      "The first claims go out after an NPI and taxonomy audit for every clinician. When one of those first claims comes back denied, the cause gets corrected so later claims don't repeat the error.",
    dayLabel: "Step 3",
    highlights: ["NPI + Taxonomy", "Clinician Audit", "First Batch"],
  },
  {
    id: 4,
    title: "First Monthly Report",
    icon: "/icons/medical-billing-therapist-page/getting%20started/First%20Report.webp",
    description:
      "The first report breaks down what each payer paid for your psychotherapy codes and where claims stalled. Practices that switched also see older unpaid claims recovered next to their first month of new billing.",
    dayLabel: "Step 4",
    highlights: ["Payments by Code", "Stalled Claims", "Recovered AR"],
  },
];

// SECTION 8: SWITCHING OVER
export default function SwitchingOver() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-0">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-4 sm:mb-6 max-w-4xl mx-auto">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Getting Started
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Switching to a New <span className="text-[#d95959]">Mental Health Billing Company</span>, Step by Step
          </h2>

          <p className="font-normal leading-[1.6] max-w-[890px] mx-auto text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Changing billers while clients keep booking sessions feels risky. Prime Therapy Billing works inside your current EHR,
            so clinicians keep charting and scheduling the same way. Four steps take your practice from the first call to the
            first monthly report, so your revenue keeps flowing without disruption. Unpaid claims left by your previous biller get
            worked under the same rate, so you get paid for care you&apos;ve already provided.
          </p>
        </div>

        <ChevronSteps steps={TRANSITION_STEPS} className="pt-1" />
        <div className="relative overflow-hidden max-w-[1020px] mx-auto mt-8 sm:mt-10 rounded-[12px] bg-[#591e60] px-6 sm:px-14 py-6 sm:py-7 text-white shadow-lg flex flex-col items-center text-center">
          {/* Decorative circles and rings on the left and right edges, behind the text */}
          <svg aria-hidden="true" className="pointer-events-none absolute -left-[30px] top-1/2 h-[150px] w-[60px] -translate-y-1/2" viewBox="0 0 60 150" fill="none">
            <circle cx="22" cy="28" r="20" stroke="#d95959" strokeWidth="2.5" opacity=".7" />
            <circle cx="48" cy="62" r="5" fill="#d95959" opacity=".85" />
            <circle cx="26" cy="108" r="14" stroke="#c79bcc" strokeWidth="2" opacity=".6" />
            <circle cx="47" cy="136" r="4" fill="#c79bcc" opacity=".8" />
          </svg>
          <svg aria-hidden="true" className="pointer-events-none absolute -right-[30px] top-1/2 h-[150px] w-[60px] -translate-y-1/2" viewBox="0 0 60 150" fill="none">
            <circle cx="34" cy="30" r="14" stroke="#c79bcc" strokeWidth="2" opacity=".6" />
            <circle cx="13" cy="14" r="4" fill="#c79bcc" opacity=".8" />
            <circle cx="38" cy="120" r="20" stroke="#d95959" strokeWidth="2.5" opacity=".7" />
            <circle cx="12" cy="86" r="5" fill="#d95959" opacity=".85" />
          </svg>

          <h3 className="relative font-heading text-[20px] sm:text-[22px] font-extrabold leading-tight mb-2">
            Already Have Claims Sitting Unpaid?
          </h3>
          <p className="relative max-w-[760px] text-[16px] leading-[1.6] text-white/90 text-balance">
            Older unpaid claims from your previous biller get sorted by each payer&apos;s timely filing deadline, so the ones
            closest to expiring get worked first. You approve every write-off before it happens.
          </p>
          {/* Confirmed by Hamza on 2026-11-25: older claims from a previous biller are worked under the same billing rate */}
          <div className="relative font-body mt-4 w-full max-w-[320px]">
            <Link href="/therapy-accounts-receivable-management" className={CTA_BUTTON_CLASS}>
              Get My Old Claims Reviewed
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
