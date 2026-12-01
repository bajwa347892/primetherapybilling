import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Illustration beside the cards; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/cards%20imgs/prior-authorization/Approval%20Data.webp";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 9: MONTHLY REPORT AND GOLD-CARD EXEMPTIONS
// White band: centred header, then the illustration on the left and, on the right, the lilac report card (thick purple
// band along its top edge) with the gold-card card under it. Stacked on phones and tablets, cards first.
export default function MonthlyReport() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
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
          <div className="relative order-2 mx-auto w-full max-w-[520px] lg:order-1">
            {/* Backdrop behind the figure (same 6:5 box, so it lines up at every width): one soft lilac shape drawn
                freehand, slightly uneven like a hand-drawn circle */}
            <svg aria-hidden="true" viewBox="0 0 600 500" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
              <defs>
                <radialGradient id="mr-glow" cx="50%" cy="42%" r="60%">
                  <stop offset="0%" stopColor="#f4ecfb" />
                  <stop offset="70%" stopColor="#e9dbf6" />
                  <stop offset="100%" stopColor="#d9bdee" />
                </radialGradient>
              </defs>
              <path d="M 301.1 51.7 C 343.2 51.1 372.6 70.0 402.2 102.5 C 431.9 134.9 475.9 206.0 479.1 246.2 C 482.2 286.4 454.4 320.2 421.3 343.8 C 388.2 367.4 321.4 383.9 280.5 387.7 C 239.5 391.4 202.3 393.6 175.5 366.2 C 148.8 338.7 124.4 266.4 120.1 223.0 C 115.8 179.6 119.7 134.3 149.8 105.7 C 180.0 77.2 259.0 52.2 301.1 51.7 Z" fill="url(#mr-glow)" />
            </svg>
            <SectionImage src={SECTION_IMAGE} shape="aspect-[6/5]" fit="contain" className="relative" />
          </div>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <div className="rounded-[12px] border-t-[10px] border-[#591e60] bg-[#f3eef5] px-8 py-10 shadow-[0_10px_24px_rgba(50,15,60,0.12)] sm:px-12">
              <p className="text-[16px] leading-[1.6]" style={TEXT_COLOR}>
                Each report leads with the authorizations ending soonest and the visits or units left on each. Below that are
                requests still waiting, with the days elapsed against each plan&apos;s deadline, and every denied request with its
                appeal status. Approval rates appear for each payer and service. You go through it with your dedicated specialist
                on a monthly call.
              </p>
            </div>

            <div className="rounded-[12px] bg-white p-7 sm:p-9 border border-[#591e60]/[0.08] shadow-[0_8px_24px_rgba(89,30,96,0.12)]">
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">
                Approval Rates and Gold-Card Exemptions
              </h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#591e60]">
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
