import Link from "next/link";
import { Eyebrow, H2 } from "./shared";
import CtaBanner, { CTA_BUTTON_CLASS } from "./CtaBanner";
import { DataTable } from "@/components/services/occupational-therapy/ui";

const CHECKS = [
  {
    check: "AR tracked by clinician",
    ask: "“Can I see a sample monthly report broken out by clinician and payer?”",
    good: "They send a redacted sample report with denial reasons for each clinician.",
  },
  {
    check: "Credentialing tied to billing",
    ask: "“Who tells your billers the day a new clinician gets approved?”",
    good: "One team handles both, and held claims go out the day approval posts.",
  },
  {
    check: "A plan for new hires",
    ask: "“What happens to a new clinician’s claims before each payer approves them?”",
    good: "A plan for each payer: Medicare filed within 30 days of the start date, claims held where payers backdate.",
  },
  {
    check: "Clean exits",
    ask: "“What do you file when a clinician leaves?”",
    good: "The Medicare reassignment ended, commercial rosters updated, and a confirmation from each payer.",
  },
  {
    check: "Rules for every discipline",
    ask: "“How do you bill a PTA visit, an RBT session, and a group session differently?”",
    good: "CQ and GP on the PTA claim, the state’s credential modifier for the RBT, and a separate claim for each group attendee.",
  },
  {
    check: "Setup for each office",
    ask: "“How do you set up a second office that bills the same payers?”",
    good: "Each office gets its own service address, place of service, and payer file before its first claim.",
  },
  {
    check: "Pricing as you grow",
    ask: "“What happens to our rate when we add clinicians or offices?”",
    good: "One percentage on combined collections, with no per-clinician or per-office fees, in writing.",
  },
];

// SECTION 3: BUYER'S SCORECARD
export default function Scorecard() {
  return (
    <section id="how-to-choose" className="font-body scroll-mt-[110px] w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <Eyebrow onTint>How to choose</Eyebrow>
        </div>
        <H2 className="text-center max-w-[1000px] mb-3 sm:mb-4">
          How to Spot the <span className="text-[#d95959]">Best Outsourced Billing Service</span> for Therapy Groups
        </H2>
        <p className="max-w-[1320px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6] mb-[30px]">
          Most billing companies say they handle groups. Fewer can show you how. These seven checks only matter once your practice has a second clinician, and each one costs money when nobody owns it. Ask any group billing company all seven before you sign.
        </p>

        {/* Scorecard in the site-wide table design (DataTable): purple header with the last column in coral,
            white rows, bold purple first and last columns */}
        <div className="w-full">
          <DataTable headers={["The Check", "Ask This", "A Good Answer Sounds Like"]} rows={CHECKS.map((row) => [row.check, row.ask, row.good])} lastColumnBold={false} fitOnMobile />
        </div>

        <CtaBanner
          className="mt-10"
          eyebrow="Free Consultation"
            button={<Link href="/contact-us" className={CTA_BUTTON_CLASS}>Get Group Practice Billing Services</Link>}
        >
          We&apos;ll answer all seven <span className="text-[#d95959]">in writing</span> before you sign anything.
        </CtaBanner>
      </div>
    </section>
  );
}
