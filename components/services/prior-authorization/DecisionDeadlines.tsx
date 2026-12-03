import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import SourceLink from "./SourceLink";
import { CMS_0057F_URL } from "./constants";

// Illustration beside the card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/cards%20imgs/prior-authorization/2026%20Rules.webp";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };
const LINK_CLASS = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";

// SECTION 5: 2026 DECISION DEADLINES
// Same layout as the AR page's "Monthly Report" section: centred header, then the illustration on the left and a lilac
// card (thick purple band along its top edge) holding the two paragraphs on the right. Stacked on phones and tablets, card first.
export default function DecisionDeadlines() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="2027 Rules"
          heading={
            <>
              Every Request Timed Against Its <Accent>Plan&apos;s 2027 Deadline</Accent>
            </>
          }
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="order-2 mx-auto w-full max-w-[520px] lg:order-1">
            <SectionImage src={SECTION_IMAGE} shape="aspect-[6/5]" fit="contain" />
          </div>

          {/* Thin border and a tight shadow keep the card's edges sharp; the purple band is its own strip so its ends stay square */}
          <div className="relative order-1 overflow-hidden rounded-[12px] border-2 border-[#591e60] bg-white px-8 pt-[50px] pb-10 shadow-[0_6px_14px_rgba(50,15,60,0.10)] sm:px-12 lg:order-2">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[10px] bg-[#591e60]" />
            <p className="text-[16px] leading-[1.6]" style={TEXT_COLOR}>
              Each request we file gets logged with its submission date and the plan&apos;s due date. Under{" "}
              <SourceLink href={CMS_0057F_URL} className={LINK_CLASS}>
                CMS-0057-F
              </SourceLink>
              , Medicare Advantage plans have had 7 calendar days to decide a standard request, and 72 hours for an expedited one,
              since January 1, 2026. Medicaid and CHIP programs follow the same limits, and each denial has to name a specific
              reason.
            </p>
            <p className="mt-4 text-[16px] leading-[1.6]" style={TEXT_COLOR}>
              A plan that runs past its deadline and any extension gives us grounds to act. In Medicare Advantage, a late decision
              counts as a denial that can be appealed. Medicaid managed care treats it as a denial on the day the deadline passes.
              We then file the patient&apos;s appeal with their signed authorization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
