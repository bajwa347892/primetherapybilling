import type { ReactNode } from "react";
import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import ZigzagSteps from "@/components/services/ZigzagSteps";
import DarkSectionBg from "@/components/DarkSectionBg";

type Step = {
  title: string;
  description: ReactNode;
  // Paste the step's icon link here; until then the shield-check mark shows
  icon: string;
};

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const STEPS: Step[] = [
  {
    title: "Before the Evaluation",
    icon: "",
    description: (
      <>
        Plans differ on whether approval covers the evaluation itself or only the treatment after it. UnitedHealthcare Medicare
        Advantage skips review for the initial evaluation, though some Evolent Medicaid programs review speech evaluations. Our{" "}
        <Link href="/insurance-verification-for-therapists" className={LINK_CLASS}>
          insurance verification
        </Link>{" "}
        team flags the rule before the first visit.
      </>
    ),
  },
  {
    title: "After the Evaluation",
    icon: "",
    description:
      "The request goes in with the evaluation results and plan of care before treatment visits start, or inside the plan's post-start window where one exists. Plans that skip clinical review for the first visits of a new episode still get the request on file.",
  },
  {
    title: "While Visits Are Running",
    icon: "",
    description:
      "After each session, the visit or units come off the approval on file. ABA approvals often split units by code, so 97153 hours can run low while 97155 hours remain. If the count gets close or the plan of care changes, the reauthorization moves up.",
  },
  {
    title: "Before the End Date",
    icon: "",
    description:
      "Each payer's renewal window sets when the reauthorization goes in. For TRICARE ABA, that's 60 to 30 days before the current approval ends, since a later request risks unpaid sessions. The new approval's start date gets lined up with the old one's end.",
  },
];

// SECTION 4: AUTHORIZATION LIFECYCLE
// Same purple stage and zigzag step cards as the Insurance Verification "VOB Process" section (ZigzagSteps).
export default function Lifecycle() {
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
          eyebrow="Authorization Lifecycle"
          heading={
            <>
              Where Our Team Steps In on Each <Accent>Therapy Authorization</Accent>
            </>
          }
          intro="A miss at any of these four points can leave visits without an approval, so each one has an owner on our team."
        />

        {/* The steps as zigzag cards (components/services/ZigzagSteps.tsx) */}
        <ZigzagSteps steps={STEPS} />
      </div>
    </section>
  );
}
