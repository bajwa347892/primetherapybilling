import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Illustration beside the card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/imgs/accounts-receivable-management/Monthly%20Report%20v2.webp";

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

          {/* White card with a purple border; the purple band is its own strip so its ends stay square */}
          <div className="relative order-1 overflow-hidden rounded-[12px] border-2 border-[#591e60] bg-white px-8 pt-[50px] pb-10 shadow-[0_6px_14px_rgba(50,15,60,0.10)] sm:px-12 lg:order-2">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[10px] bg-[#591e60]" />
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
