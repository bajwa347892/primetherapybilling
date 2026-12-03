import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import StageTabs, { type Stage } from "./StageTabs";

const LINK_CLASS = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";

const STAGES: Stage[] = [
  {
    title: "Set Up the Business",
    columns: "xl:grid-cols-2",
    carousel: true,
    cards: [
      {
        title: "Entity and EIN",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%201/Entity%20and%20EIN%20(2).webp",
        text: "Your LLC, PLLC, or professional corporation gets formed under your state's rules for licensed professionals, with an EIN that matches every payer file. Prime coordinates the filing, while your attorney or CPA advises on the structure itself.",
      },
      {
        title: "NPI and Taxonomy",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%201/NPI%20and%20Taxonomy%20(2).webp",
        text: "Each clinician gets a Type 1 NPI, and an incorporated practice gets its own Type 2. Every NPI carries the taxonomy code that matches the license, since a mismatch is one of the fastest ways to stall a payer application.",
      },
    ],
  },
  {
    title: "Get In Network",
    columns: "xl:grid-cols-2",
    carousel: true,
    cards: [
      {
        title: "Medicare Enrollment",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%202/Medicare%20Enrollment%20(2).webp",
        text: "Your PECOS enrollment goes in on the CMS-855I, plus the CMS-855B when the practice enrolls as a group, with a CMS-588 for direct deposit. Filing early matters, since Medicare reaches back only 30 days before your effective date.",
      },
      {
        title: "CAQH Profile",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%202/CAQH%20Profile%20(2).webp",
        text: "A complete CAQH Provider Data Portal profile, formerly ProView, with every document uploaded and payer access granted. Re-attestation comes due every 120 days, or 180 in Illinois, and Prime tracks each date so the profile doesn't lapse.",
      },
      {
        title: "Payer Credentialing",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%202/Payer%20Credentialing%20(2).webp",
        text: (
          <>
            Applications go to the commercial plans you choose, your state Medicaid program, and each Medicaid managed care plan,
            filed in parallel and tracked by provider and payer. Adding payers to an established practice? See{" "}
            <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>
              insurance credentialing for therapists
            </Link>{" "}
            →
          </>
        ),
      },
      {
        title: "Pre-Approval Plan",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%202/Pre-Approval%20Plan%20(2).webp",
        text: "A written, payer-by-payer plan for the weeks before approval, showing which sessions fall inside Medicare's 30-day window and which need a self-pay or out-of-network path instead.",
      },
    ],
  },
  {
    title: "Get Ready to Bill",
    columns: "xl:grid-cols-3",
    carousel: true,
    cards: [
      {
        title: "EHR and Clearinghouse",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%203/EHR%20and%20Clearinghouse%20(2).webp",
        text: "Your EHR gets configured for billing and connected to a clearinghouse, with ERA and EFT enrolled for each payer. Payments then land in your practice account and post against the right claims.",
      },
      {
        title: "Fee Schedule",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%203/Fee%20Schedule%20(2).webp",
        text: "Charges get set from your Medicare locality rates and commercial benchmarks. Medicare and many commercial contracts pay the lesser of your charge or the allowed amount, so a charge set too low caps every claim it touches.",
      },
      {
        title: "Good Faith Estimates",
        icon: "/cards%20imgs/practice%20startup/Your%20Launch%2C%20Covered/stage%203/Good%20Faith%20Estimates%20(2).webp",
        text: "Self-pay and uninsured clients get Good Faith Estimates on the No Surprises Act timeline, and your website and office carry the required notice. One estimate can cover up to 12 months of recurring sessions.",
      },
    ],
  },
];

// SECTION 3: SERVICES
// On the light lilac band: a purple box with a tab per stage; the chosen stage's service cards show below the tabs (see StageTabs.tsx)
export default function Services() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} pt-[30px]! overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Your Launch, Covered"
          heading={
            <>
              What Our <Accent>Therapy Practice Startup Services</Accent> Set Up Before Your First Client
            </>
          }
          intro="Prime covers nine launch steps across three stages, run in the order payers check them. One team owns all nine, so nothing gets lost between your paperwork and your first claim."
        />

        <StageTabs stages={STAGES} />
      </div>
    </section>
  );
}
