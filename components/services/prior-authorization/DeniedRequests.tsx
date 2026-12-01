import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";
import SourceLink from "./SourceLink";
import { KFF_ANALYSIS_URL } from "./constants";

// Illustration above the appeal-results card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/cards%20imgs/prior-authorization/Request%20Denials%20(cropped).webp";

const LINK_CLASS = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";
const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

const STEPS = [
  "Read the specific reason the plan now has to give for each denial.",
  "Set up a peer-to-peer between your clinician and the plan's reviewer, where offered.",
  "Resend the request with any records the plan said were missing.",
  "Send Medicare Advantage reconsiderations for the patient, under a signed representative form, within 60 days of the notice.",
  "File commercial appeals inside the right window: the member's 180 days or more, or the provider window in your contract.",
  "Request external review of a medical necessity denial with the patient's written consent; the plan must follow a reversal.",
];

// SECTION 7: DENIED AUTHORIZATION REQUESTS
// Same design as the Denial Management "Prevention" section. Desktop: eyebrow, heading and intro over a white card
// listing the six steps in order (numbered coral dots) on the left; on the right an illustration sits on top of the
// appeal-results card, whose bottom lines up with the list card. Stacked on phones and tablets.
export default function DeniedRequests() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,840px)_minmax(0,1fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-4 sm:mb-5">
              <Eyebrow>Request Denials</Eyebrow>
            </div>
            <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
              After a Plan Says No to a <Accent>Therapy Authorization</Accent>
            </h2>
            <p className="max-w-[900px] text-[16px] md:text-[18px] leading-[1.6] font-normal mt-[15px]" style={TEXT_COLOR}>
              The denial letter often arrives mid-care, with the patient already booked for next week. Our team works a denied
              request in the order below. Denied claims follow a separate track through{" "}
              <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
                denial management for therapists
              </Link>
              .
            </p>

            <ol className="mt-6 w-full space-y-5 sm:space-y-6 rounded-[12px] bg-white px-6 py-8 sm:px-10 sm:py-10 text-left shadow-[0_24px_60px_-34px_rgba(89,30,96,0.6)]">
              {STEPS.map((step, index) => (
                <li key={step} className="flex gap-4 sm:gap-5 text-[16px] font-medium leading-[1.6] text-[#333]">
                  <span
                    aria-hidden="true"
                    className="font-heading mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d95959] text-[13px] font-extrabold text-white"
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Illustration on top of the appeal-results card. On desktop the column is laid over the row (absolute), so the
              left column alone sets the height: the card sits on the bottom, level with the list card, and the image fills
              whatever height is left above it. */}
          <div className="mx-auto w-full max-w-[560px] lg:relative lg:max-w-none">
            <div className="flex flex-col justify-end lg:absolute lg:inset-0">
              {/* Desktop: drawn 20% larger from its bottom edge; a visual scale only, so the layout and card don't move */}
              <div className="lg:min-h-0 lg:flex-1 lg:origin-bottom lg:scale-[1.2]">
                <SectionImage src={SECTION_IMAGE} shape="aspect-[1/1] lg:aspect-auto lg:h-full" fit="contain" className="object-bottom" />
              </div>
              <div className="shrink-0 rounded-[12px] bg-white p-7 sm:p-9 border border-[#591e60]/[0.08] shadow-[0_8px_24px_rgba(89,30,96,0.12)]">
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">
                  Why We Appeal
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#591e60]">
                  We appeal because appeals often change the outcome. In 2025 data posted under the new federal reporting rule,
                  the large Medicare Advantage insurers{" "}
                  <SourceLink href={KFF_ANALYSIS_URL} className={LINK_CLASS}>
                    KFF reviewed
                  </SourceLink>{" "}
                  overturned 67% of appealed standard denials. Medicaid managed care insurers overturned 47%, and HealthCare.gov
                  Marketplace insurers 43%. The figures cover every kind of service, with no therapy breakdown.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
