import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import ZigzagSteps from "@/components/services/ZigzagSteps";
import DarkSectionBg from "@/components/DarkSectionBg";

type Step = {
  title: string;
  description: string;
  // Paste the step's icon link here; until then the shield-check mark shows
  icon: string;
};

const STEPS: Step[] = [
  {
    title: "Pull Open Denials",
    icon: "",
    description:
      "Denials come in from your ERA files and payer portals, plus the open ones already sitting in your accounts receivable. Each gets logged with its reason codes and appeal deadline.",
  },
  {
    title: "File the Right Fix",
    icon: "",
    description:
      "Each correction or appeal goes out with the records it needs, whether that's clinical notes, the auth approval, a signed plan of care, or a clearinghouse report.",
  },
  {
    title: "Track Payer Answers",
    icon: "",
    description:
      "Each claim stays on follow-up with the payer until it pays or a decision comes back. If the plan upholds the denial, we move it to the next appeal level.",
  },
  {
    title: "Check the Payment",
    icon: "",
    description:
      "A paid claim isn't closed until we compare the payment to your contracted rate or the Medicare fee schedule. Short payments go back to the payer before we mark the denial resolved.",
  },
];

// SECTION 4: PROCESS
// Same purple stage and zigzag step cards as the Insurance Verification "VOB Process" section (ZigzagSteps).
export default function DenialProcess() {
  return (
    <section
      className={`font-body relative w-full ${SECTION_PADDING} overflow-hidden text-white bg-[linear-gradient(115deg,#2d123c_0%,#3c1a47_35%,#4d1e5e_68%,#631f7f_100%)] isolate`}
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
          eyebrow="How It Works"
          heading={
            <>
              Our <Accent>Denial Management Process</Accent> for Therapy Claims
            </>
          }
          intro="Prime Therapy Billing follows each denial from the day it lands on your remittance to the day it's paid or closed. Much of the work happens after the first appeal goes out."
        />

        {/* The steps as zigzag cards (components/services/ZigzagSteps.tsx) */}
        <ZigzagSteps steps={STEPS} />
      </div>
    </section>
  );
}
