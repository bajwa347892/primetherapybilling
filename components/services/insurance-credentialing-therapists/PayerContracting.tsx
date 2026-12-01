import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import CtaBanner from "@/components/group-practices/CtaBanner";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

type ContractingCardItem = {
  id: string | number;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: string;
};

const CONTRACTING_CARDS: ContractingCardItem[] = [
  {
    id: 1,
    icon: "/icons/insurance-credentialing-page/contract%20and%20rules/What%20We%20Check%20Before%20You%20Sign.webp",
    title: "What Gets Checked Before You Sign",
    description:
      "Fee schedule, covered CPT codes, effective date, and termination terms. Rates below benchmark get flagged with the comparison data behind them. Fee schedule negotiation for therapists works differently at every payer, and an increase request can take weeks or get declined. Optum, UnitedHealthcare, Aetna, Cigna, and Blue Cross Blue Shield each have their own process.",
  },
  {
    id: 2,
    icon: "/icons/insurance-credentialing-page/contract%20and%20rules/When%20a%20Panel%20Is%20Closed.webp",
    title: "When a Panel Is Closed",
    description:
      "A closed panel means the payer isn't accepting new providers in your area. Prime Therapy Billing checks whether a network-adequacy appeal fits, arguing the payer lacks enough providers in your specialty to serve its members, and files it when it does. Your other applications are already filed, so one closed panel doesn't stall the rest.",
  },
  {
    id: 3,
    icon: "/icons/insurance-credentialing-page/contract%20and%20rules/When%20an%20Application%20Is%20Denied.webp",
    title: "When an Application Is Denied",
    description:
      "Many denials are fixable, from incomplete work history and unexplained employment gaps to missing malpractice dates or a taxonomy mismatch. Prime Therapy Billing corrects the file and refiles. Denials tied to malpractice history or a licensing board action get a written explanation submitted with the reconsideration, which addresses the issue directly.",
  },
];

// ============================================================================
// SECTION 10 REUSABLE CARD
// ============================================================================
// White card (12px corners) in the site style: a short coral bar inside the top edge, the icon in a soft lilac tile with
// the step number as a faint watermark opposite it, then the title and the text left-aligned for easy reading.
// Hover (or keyboard focus): the card lifts, the coral bar sweeps across the full width, and the icon tile turns purple.
function ContractCard({ card, index }: { card: ContractingCardItem; index: number }) {
  return (
    <article
      tabIndex={0}
      className="group relative flex h-full flex-col overflow-hidden rounded-[12px] border border-[#591e60]/[0.08] bg-white px-7 pb-6 pt-7 text-left shadow-[0_10px_28px_-12px_rgba(89,30,96,0.32)] outline-none transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-16px_rgba(89,30,96,0.45)] focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-[#591e60]/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Coral bar inside the top edge: short at rest, full width on hover */}
      <span
        aria-hidden="true"
        className="absolute left-7 top-0 h-[5px] w-14 rounded-b-[6px] bg-[#d95959] transition-[width,left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-0 group-hover:w-full group-hover:rounded-none group-focus-visible:left-0 group-focus-visible:w-full group-focus-visible:rounded-none motion-reduce:transition-none"
      />

      {/* Step number as a faint watermark */}
      <span
        aria-hidden="true"
        className="font-heading pointer-events-none absolute right-6 top-5 select-none text-[64px] font-black leading-none tracking-tight text-[#591e60]/[0.07] transition-colors duration-500 group-hover:text-[#d95959]/[0.14]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Icon tile */}
      <span className="relative flex h-[76px] w-[76px] items-center justify-center rounded-[12px] bg-[#f6eff6] transition-colors duration-500 group-hover:bg-[#591e60] group-focus-visible:bg-[#591e60] motion-reduce:transition-none">
        <CardIcon
          src={card.icon}
          className="h-[60px] w-[60px] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none"
        />
      </span>

      {/* Room for two lines from 1024px, so the descriptions start level across the row */}
      <h3 className="font-heading mt-5 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] lg:min-h-[2.5em]">{card.title}</h3>
      <p className="mt-3 text-[16px] font-normal leading-[1.6] text-[#333]">{card.description}</p>
    </article>
  );
}

// SECTION 10: PAYER CONTRACTING, FEE SCHEDULES, AND CLOSED PANEL STRATEGY
export default function PayerContracting() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Contracts and Rates
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Payer <span className="text-[#d95959]">Contracting</span>,{" "}
            <span className="text-[#d95959]">Fee Schedules</span>, and Closed Panel Strategy
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Approval puts you on the panel, and the payer contract then sets what each session pays. Prime Therapy Billing
            reviews every contract before you sign and compares the fee schedule with typical rates for your discipline and
            region. Low rates and unclear terms get flagged quickly, so signing doesn&apos;t hold up your
            effective date.
          </p>
        </div>

        {/* The cards rise in one after another as the row scrolls into view */}
        <RevealGroup stagger={0.14} className="mx-auto grid w-full max-w-[560px] grid-cols-1 gap-6 auto-rows-fr lg:max-w-[1320px] lg:grid-cols-3">
          {CONTRACTING_CARDS.map((card, index) => (
            <RevealItem key={card.id} preset="fadeUp" duration={0.7} className="h-full">
              <ContractCard card={card} index={index} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Mid-page CTA: the site's centered banner */}
        <div className="font-body mt-[40px] sm:mt-[50px]">
          <CtaBanner
            centered
            eyebrow="Closed Panel Help"
            description="Tell us the payer and your discipline. A credentialing specialist replies within one business day with the options that fit your situation, from a network-adequacy appeal to a fee schedule review."
            button={
              // Coral button, as in the Pricing section's "Included With Every Application" banner
              <Link href="/contact-us" className="btn-hover inline-flex items-center justify-center min-h-[46px] font-body border-2 border-[#d95959] bg-[#d95959] text-white text-[16px] font-semibold leading-none px-5 py-[10px] rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer">
                Get My Panel Options
              </Link>
            }
          >
            Facing a Closed Panel or a <span className="text-[#d95959]">Low Fee Schedule</span>?
          </CtaBanner>
        </div>
      </div>
    </section>
  );
}
