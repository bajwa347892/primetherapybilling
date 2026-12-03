import { Eyebrow, PrimaryButton, SecondaryButton, QUOTE_ANCHOR } from "./shared";
import QuoteForm from "./QuoteForm";

// The four stats (value, label)
const STATS = [
  { stat: "98.7%", label: "Clean claim rate*" },
  { stat: "No cap", label: "On clinicians or offices" },
  { stat: "50 states", label: "Billed for groups nationwide" },
  { stat: "Same EHR", label: "Nothing migrated at the switch" },
];

// SECTION 1: HERO (same layout as the other service pages: copy on the left, clipboard quote form on the right)
// SECTION 2: STATS
export default function Hero() {
  return (
    <div className="font-body w-full bg-white">
      {/* SECTION 1: HERO */}
      <section className="hero-section relative overflow-hidden pt-[130px] pb-[30px] px-4 sm:px-6 md:px-8 lg:px-10 w-full bg-white">
        <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
          {/* Left Column */}
          <div className="hero-content flex flex-col items-start pt-2 md:pt-4">
            <div className="mb-3 sm:mb-4">
              <Eyebrow>Billing and credentialing for therapy groups</Eyebrow>
            </div>

            <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-[1025px]:max-w-[720px]">
              Specialized <span className="text-[#d95959]">Group Practice Billing</span> Services for Therapists
            </h1>

            {/* Description: two paragraphs (the problem, then what the service covers) */}
            <p className="text-[18px] text-gray-700 leading-[1.6] max-[1025px]:max-w-[720px] mb-3 sm:mb-4 mt-[15px] font-normal">
              <span className="font-semibold text-gray-900">Group practice billing is more than solo billing times five.</span>{" "}
              Every clinician needs their own enrollment with every payer, linked to your group&apos;s tax ID. One clinician missing from one roster can hold their claims for months. Each new hire opens a credentialing gap, and each departure leaves payer files that someone has to close. Without someone watching each clinician, denials hide inside an AR total that looks healthy. Many owners find out when payroll gets tight.
            </p>
            <p className="text-[16px] md:text-[17px] text-gray-700 leading-[1.6] max-[1025px]:max-w-[720px] mb-6 sm:mb-8 font-normal">
              Group practice billing services handle the full revenue cycle for a therapy practice with more than one clinician, from the first credentialing application to the last payment posted. That includes mapping your group and clinician NPIs for each payer and credentialing every new hire. When a clinician leaves, their payer files get closed out. AR, denials, and payments are tracked clinician by clinician, across every office you run. Our specialized therapy billers work every claim to the rules for PT, OT, SLP, ABA, and mental health, at a 98.7% clean claim rate. You get a report for every clinician, every month.{" "}
              <span className="font-semibold text-[#591e60]">This way, every clinician you hire starts billing on time and keeps getting paid.</span>
            </p>

            <div className="hero-actions flex flex-wrap gap-3 sm:gap-4">
              <PrimaryButton href={QUOTE_ANCHOR}>Get My Group Billing Quote</PrimaryButton>
              <SecondaryButton href="/pricing">See Group Pricing</SecondaryButton>
            </div>

            <p className="font-body text-[12px] italic text-[#591e60] tracking-tight mt-2.5 font-normal">
              No setup fee. No long-term contract.
            </p>
          </div>

          {/* Right Column: clipboard quote form with the soft blob behind it */}
          <div className="relative flex flex-col items-center lg:items-end justify-center w-full pt-4 sm:pt-6 lg:pt-0">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS (centred text straight on a purple panel, the site's button colour) */}
      <section className="px-4 sm:px-6 md:px-8 lg:px-10 pt-0 pb-0">
        <div className="max-w-[1320px] mx-auto flex flex-col items-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-lg bg-[#591e60] p-5 sm:p-6">
            {STATS.map((item) => (
              // Dividers between stats: between the pair on each row in 2 columns, between every stat in 4 columns
              <div
                key={item.label}
                className="flex flex-col items-center justify-center text-center border-white/80 sm:even:border-l lg:[&:not(:first-child)]:border-l"
              >
                <p className="font-heading text-[20px] font-extrabold leading-[1.2] text-[#d95959]">{item.stat}</p>
                <p className="text-[14px] text-white/80 leading-[1.4] mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
