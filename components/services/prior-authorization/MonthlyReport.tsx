import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Illustration beside the cards; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/cards%20imgs/prior-authorization/Approval%20Data%20Specialist%20v2.webp";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 9: MONTHLY REPORT AND GOLD-CARD EXEMPTIONS
// White band: centred header, then the illustration on the left and, on the right, the lilac report card (thick purple
// band along its top edge) with the gold-card card under it. Stacked on phones and tablets, cards first.
export default function MonthlyReport() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Approval Data"
          heading={
            <>
              The Authorization Numbers <Accent>You&apos;ll See Each Month</Accent>
            </>
          }
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          {/* The illustration carries its own lilac backdrop */}
          <div className="order-2 mx-auto w-full max-w-[520px] lg:order-1">
            <SectionImage src={SECTION_IMAGE} shape="aspect-[6/5]" fit="contain" />
          </div>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            {/* Plain text straight on the section background, no card */}
            <div>
              <p className="text-[18px] leading-[1.6]" style={TEXT_COLOR}>
                Each report leads with the authorizations ending soonest and the visits or units left on each. Below that sit
                requests still waiting, with days elapsed against each plan&apos;s deadline, and denied requests with their appeal
                status. Approval rates appear by payer and service. You review it with your dedicated specialist each month.
              </p>
            </div>

            <div className="rounded-[12px] bg-white p-7 sm:p-9 border border-[#591e60]/[0.08] shadow-[0_8px_24px_rgba(89,30,96,0.12)]">
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">
                Approval Rates and Gold-Card Exemptions
              </h3>
              <p className="mt-3 text-[16px] leading-[1.6]" style={TEXT_COLOR}>
                Texas, Wyoming, Arkansas, and West Virginia let some providers with high approval rates skip prior authorization on
                state-regulated plans, and therapists can qualify in Texas and Wyoming. Your report shows where you may be close.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
