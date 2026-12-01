import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Illustration beside the card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 8: MONTHLY AR REPORT
// White band: centred header, then the illustration on the left and a lilac card (thick purple band along its top
// edge) holding the two paragraphs on the right. Stacked on phones and tablets, card first.
export default function MonthlyReport() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Monthly Reporting"
          heading={
            <>
              Your Therapy AR in <Accent>One Monthly Report</Accent>
            </>
          }
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="order-2 mx-auto w-full max-w-[520px] lg:order-1">
            <SectionImage src={SECTION_IMAGE} shape="aspect-[6/5]" fit="contain" />
          </div>

          <div className="order-1 rounded-[12px] border-t-[10px] border-[#591e60] bg-[#f3eef5] px-8 py-10 shadow-[0_10px_24px_rgba(50,15,60,0.12)] sm:px-12 lg:order-2">
            <p className="text-[16px] leading-[1.6]" style={TEXT_COLOR}>
              Each report opens with the figure you&apos;ll want first: how much of your AR is still inside a filing or appeal
              window. Below that, AR is split by payer and discipline, with days in AR tracked month to month. It also lists claims
              waiting on a rejection fix and flags any payer that changed a rule.
            </p>
            <p className="mt-4 text-[16px] leading-[1.6]" style={TEXT_COLOR}>
              During a backlog cleanup, the report also keeps a running count: sessions billed, claims refiled, payments received,
              and items logged past every deadline. Your dedicated specialist goes over it with you on a monthly call, along with
              next month&apos;s plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
