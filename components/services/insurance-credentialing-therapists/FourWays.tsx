import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

type FourWaysCardItem = {
  id: number;
  number: string;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: string;
};

const FOUR_WAYS_CARDS: FourWaysCardItem[] = [
  {
    id: 1,
    number: "01",
    icon: "/icons/insurance-credentialing-page/four%20ways%20to%20get%20on%20panels/Do%20It%20Yourself.webp",
    title: "Do It Yourself",
    description:
      "Download each payer's application, build your CAQH profile, and submit one payer at a time. One person can't work several applications at once, and a single missing document sends a file back. Credentialing software tracks applications, but it doesn't file them or call payers. Speed: slowest. Ownership: full.",
  },
  {
    id: 2,
    number: "02",
    icon: "/icons/insurance-credentialing-page/four%20ways%20to%20get%20on%20panels/Hand%20It%20to%20Your%20Front%20Desk.webp",
    title: "Hand It to Your Front Desk",
    description:
      "It looks like the cheapest option. Your admin already has a full day, so credentialing slips whenever the phones ring, and follow-up stops after the first call. A stalled file can sit for weeks before anyone notices. Speed: unpredictable. Ownership: full.",
  },
  {
    id: 3,
    number: "03",
    icon: "/icons/insurance-credentialing-page/four%20ways%20to%20get%20on%20panels/Join%20a%20Network%20Platform.webp",
    title: "Join a Network Platform",
    description:
      "Large therapy networks credential you quickly under their own group NPI. The contracts and negotiated rates stay with the platform, and it keeps a share of every session you bill for as long as you stay. Speed: fast. Ownership: none.",
  },
  {
    id: 4,
    number: "04",
    icon: "/icons/insurance-credentialing-page/four%20ways%20to%20get%20on%20panels/Hire%20a%20Credentialing%20Service.webp",
    title: "Hire a Credentialing Specialist",
    description:
      `A therapy-only credentialing specialist like Prime Therapy Billing files every payer within 24 hours under your own NPI, with each license checklist known in advance. You keep your contracts and the full payment for every session, from ${formatUsd(CREDENTIALING.commercial)} per payer. Speed: fast. Ownership: full.`,
  },
];

// ============================================================================
// SECTION 11 REUSABLE CARD
// ============================================================================
// Built in CSS so the card grows with its text: white card with a number badge
// on its top-left corner (purple over a coral offset) and a purple lip at the bottom.
function FourWaysCard({ card }: { card: FourWaysCardItem }) {
  return (
    <div className="relative w-full h-full pt-3 pl-3 select-none transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative h-full bg-white rounded-[12px] shadow-[4px_6px_14px_rgba(0,0,0,0.4)] px-6 pt-[104px] pb-9 text-left">
        {/* Icon slot, top right */}
        <div className="absolute top-6 right-6">
          <CardIcon src={card.icon} className="w-[72px] h-[72px] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
        </div>

        {/* Tall enough for two lines so the descriptions line up across a row */}
        <h3 className="font-heading text-[22px] font-extrabold text-[#591e60] leading-[1.25] tracking-tight mb-2 sm:min-h-[55px]">
          {card.title}
        </h3>
        <p className="text-[16px] text-gray-700 leading-[1.6] font-normal">
          {card.description}
        </p>

        {/* Purple lip on the bottom edge */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[46%] h-2 rounded-t-[8px] bg-[#591e60]" />
      </div>

      {/* Number badge */}
      <div className="absolute top-[7px] left-[9px] w-[112px] h-[84px] rounded-[12px] bg-[#d95959]" />
      <div className="absolute top-0 left-0 w-[112px] h-[84px] rounded-[12px] bg-[#591e60] flex items-center justify-center text-white">
        <span className="font-heading font-black text-[26px] leading-none tracking-tight">
          {card.number}
        </span>
      </div>
    </div>
  );
}

// SECTION 11: FOUR WAYS TO GET ON PANELS
export default function FourWays() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Four Ways to Get on Panels
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Four Ways to Get Credentialed, and{" "}
            <span className="text-[#d95959]">Which One Gets You <span className="whitespace-nowrap">In{"‑"}Network Sooner</span></span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Therapists have four ways to get credentialed: doing it themselves, handing it to the front desk,
            joining a network platform, or hiring a therapy-only credentialing specialist. The right choice comes down to how fast your panels
            get approved and whose NPI the contracts sit under. Prime Therapy Billing files every payer within 24 hours, under
            your own NPI.
          </p>
        </div>

        {/* Four per row on desktop, two on laptops and tablets, one on phones. Equal-height rows keep all four cards the same size */}
        <div className="mx-auto max-w-[460px] sm:max-w-none grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 auto-rows-fr gap-6">
          {FOUR_WAYS_CARDS.map((card) => (
            <FourWaysCard key={card.id} card={card} />
          ))}
        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Start My Credentialing
          </Link>
        </div>
      </div>
    </section>
  );
}
