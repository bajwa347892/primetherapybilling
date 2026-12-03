import { altFromSrc } from "@/utils/altFromSrc";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import ZigzagSteps from "@/components/services/ZigzagSteps";
import type { VobStep } from "./VobStepsPin";
import DarkSectionBg from "@/components/DarkSectionBg";

// Paste a step's icon link into its `icon`; until then the shield-check mark shows
const STEPS: VobStep[] = [
  {
    title: "Pull the Schedule",
    icon: "",
    description:
      "Upcoming appointments come straight from your EHR, with insurance details collected for new patients at intake. Each patient gets checked once per discipline, since PT, speech, and ABA can sit under different benefits.",
  },
  {
    title: "Run the Electronic Check",
    icon: "",
    description:
      "The electronic eligibility request (the 270) goes through a clearinghouse, and the payer's 271 reply is read for active coverage and plan-level cost-share.",
  },
  {
    title: "Call for the Therapy Details",
    icon: "",
    description:
      "When the 271 leaves out visit counts or auth triggers, we call the payer or check its portal. We log the rep's name and the call reference number on every call.",
  },
  {
    title: "Deliver the Benefits Summary",
    icon: "",
    description:
      "Your front desk gets a benefits summary for each patient before the visit, with any problem flagged. Auth requirements go straight to our prior authorization team, and we set a re-check date for each plan.",
  },
];

const DENIAL_ICONS = "/imgs/insurance-verification-for-therapists/how%20VOB%20works/";

const DENIALS = [
  { code: "CARC 27", title: "Coverage Ended", icon: `${DENIAL_ICONS}Coverage%20Ended.webp`, text: "Active coverage confirmed on every date of service." },
  { code: "CARC 31", title: "Patient Not Found", icon: `${DENIAL_ICONS}Patient%20Not%20Found.webp`, text: "Name, birth date, and member ID matched to the payer's records." },
  { code: "CARC 109 or 22", title: "Wrong Payer", icon: `${DENIAL_ICONS}Wrong%20Payer.webp`, text: "Payer order, the current Medicaid plan, and any carve-out entity confirmed." },
  { code: "CARC 197", title: "Missing Authorization", icon: `${DENIAL_ICONS}Missing%20Authorization.webp`, text: "Every auth trigger flagged at intake." },
  { code: "CARC 119", title: "Visit Limit Reached", icon: `${DENIAL_ICONS}Visit%20Limit%20Reached.webp`, text: "Visits left tracked for each discipline." },
  { code: "CARC 242", title: "Out of Network", icon: `${DENIAL_ICONS}Out%20of%20Network.webp`, text: "Network status confirmed for each clinician." },
];

// SECTION 4: VOB PROCESS
// Purple stage (same gradient as the "Why Outsource" section) with two soft rings in the corners.
// The four steps as zigzag cards (ZigzagSteps): outlined cards in one row, every other one dropped lower, each with
// a round STEP badge and an arrow to the next. They stack on tablets and phones.
// Below, the six denials the process prevents as frosted glass cards, 3 x 2 on desktop.
export default function VobProcess() {
  return (
    <section
      className={`font-body relative w-full ${SECTION_PADDING} overflow-clip text-white bg-[linear-gradient(115deg,#2d123c_0%,#3c1a47_35%,#4d1e5e_68%,#631f7f_100%)] isolate`}
    >
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      {/* Soft rings in the top-left and bottom-right corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[260px] -top-[300px] h-[720px] w-[720px] rounded-full border-[110px] border-white/[0.035]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[320px] -right-[260px] h-[760px] w-[760px] rounded-full border-[120px] border-white/[0.04]"
      />

      <div className="relative max-w-[1320px] mx-auto">
        <SectionHeader
          dark
          eyebrow="How VOB Works"
          heading={
            <>
              How Our Therapy <Accent>VOB Process</Accent> Works, From Schedule to Summary
            </>
          }
          intro="Prime Therapy Billing runs every VOB in four steps, for each scheduled patient and each discipline you bill. Every step closes a gap that would otherwise come back as a denial on your remittance, and your front desk gets the results before the visit."
        />
        {/* The four steps as zigzag cards (components/services/ZigzagSteps.tsx) */}
        <ZigzagSteps steps={STEPS} />

        {/* Six denials the process is built to prevent */}
        <div className="mt-[60px] mb-[30px] mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-white">
            <Accent>Six Denials</Accent> Our <Accent>VOB Process</Accent> Is Built to Prevent
          </h3>
          <p className="mt-[15px] text-[16px] leading-[1.6] text-white">
            Each check in our process stops one of these denial codes before it reaches your remittance.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DENIALS.map((denial) => (
            <li
              key={denial.code}
              className="flex h-full flex-col rounded-[12px] bg-white p-6 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-shadow duration-300 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-heading text-[20px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{denial.title}</h4>
                <span className="font-heading mt-0.5 shrink-0 rounded-full bg-[#591e60]/10 px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-[#591e60]">
                  {denial.code}
                </span>
              </div>
              <div className="mt-3 flex flex-1 items-center justify-between gap-4">
                <p className="text-[16px] leading-[1.6] text-[#333333]">{denial.text}</p>
                {/* Decorative: the card title names the same denial */}
                <img src={denial.icon} alt={altFromSrc(denial.icon)} aria-hidden="true" loading="lazy" decoding="async" className="h-12 w-12 shrink-0 object-contain" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
