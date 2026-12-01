import ChevronSteps, { type ChevronStep } from "@/components/services/ChevronSteps";

// Step labels avoid day counts; the only timeframe used is the approved 24-hour filing time.
const TRANSITION_STEPS: ChevronStep[] = [
  {
    id: 1,
    title: "Documents and\nCAQH",
    description:
      "One intake collects your licenses, malpractice certificate, W-9, and work history, plus a DEA registration for prescribers. Your CAQH profile then gets built and attested. A complete file at this stage keeps payers from sending applications back later.",
    dayLabel: "Step 1",
    icon: "/icons/insurance-credentialing-page/timeline/1%20Documents%20and%20CAQH.webp",
    highlights: ["Document Intake", "CAQH Profile", "Attestation"],
  },
  {
    id: 2,
    title: "Every Payer\nFiled",
    description:
      "Every payer application goes out within 24 hours once your documents are complete, with government and commercial payers filed together. Filing them at the same time means each payer's review starts on the same day.",
    dayLabel: "Within 24 Hours",
    icon: "/icons/insurance-credentialing-page/timeline/2%20Everything%20Filed.webp",
    highlights: ["Commercial Payers", "Medicare and Medicaid", "Filed Together"],
  },
  {
    id: 3,
    title: "Payer\nFollow-Up",
    description:
      "Your dedicated account manager follows up with each payer to confirm receipt and answers document requests as they arrive. Most delays come from a file sitting in a queue, and regular follow-up keeps yours moving.",
    dayLabel: "Until Decision",
    icon: "/icons/insurance-credentialing-page/timeline/3%20Payer%20Follow-Up.webp",
    highlights: ["Account Manager", "Document Requests", "Receipt Confirmed"],
  },
  {
    id: 4,
    title: "Escalation and\nPayment Setup",
    description:
      "A stalled file gets escalated through the payer's provider-relations channel. As each approval comes in, EFT and ERA enrollment gets set up with that payer, so your payments arrive electronically from the start.",
    dayLabel: "As Approvals Land",
    icon: "/icons/insurance-credentialing-page/timeline/4%20Escalation.webp",
    highlights: ["Escalation", "EFT", "ERA"],
  },
  {
    id: 5,
    title: "Effective Date",
    description:
      "Payers set the effective date differently, from the day they received your application to the day the contract was signed. Sessions before that date usually can't be billed in network, so the date gets confirmed with every payer.",
    dayLabel: "After Approval",
    icon: "/icons/insurance-credentialing-page/timeline/5%20Effective%20Date.webp",
    highlights: ["Effective Date", "In-Network Billing", "Every Payer"],
  },
];

// SECTION 4: SWITCHING OVER
export default function SwitchingOver() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-0">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-2 sm:mb-4 max-w-4xl mx-auto">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              The Timeline
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            How Prime Therapy Billing Gets Your{" "}
            <span className="text-[#d95959]">Applications Approved Faster</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[890px] mx-auto text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Insurance credentialing for therapists takes longer when applications go out one payer at a time, because each new
            filing starts its own wait. Prime Therapy Billing files every payer within 24 hours once your documents are
            complete, so every review runs at the same time. Your dedicated account manager then follows up with each payer
            and answers document requests as they arrive. Each payer sets its own review time, and your side of the file
            stays complete the whole way through.
          </p>
        </div>

        <ChevronSteps steps={TRANSITION_STEPS} className="pt-0" />
      </div>
    </section>
  );
}
