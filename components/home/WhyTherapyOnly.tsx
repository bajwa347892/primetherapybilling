import { Container, FluidSection } from "@/components/FluidLayout";
import { Reveal } from "@/components/motion/Reveal";
import SlantedCardShape from "@/components/home/SlantedCardShape";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

// SECTION 8: WHY CHOOSE US (2x2 GRID)
export default function WhyTherapyOnly() {
  return (
    <FluidSection className="bg-white overflow-hidden">
      <Container className="flex flex-col items-center text-center">
        {/* Eyebrow: 14px Desktop / 12px Mobile */}
        <Reveal preset="blurUp" className="mb-4 sm:mb-5">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Why Choose Us
          </span>
        </Reveal>

        {/* Section Heading H2: Desktop 42px, Mobile 30-34px */}
        <Reveal as="h2" preset="blurUp" delay={0.1} className="font-heading max-w-4xl text-[clamp(30px,3vw,42px)] font-extrabold text-[#591e60] tracking-tight leading-[1.15]">
          What You Get With a <span className="whitespace-nowrap text-[#d95959]">Therapy-Only</span> <span className="whitespace-nowrap">Billing Company</span>
        </Reveal>
        {/* Body Regular: 16px. On desktop it is wide enough to sit in two balanced rows.
            Answers "why choose Prime Therapy Billing" on its own, so AI answers can quote it */}
        <Reveal as="p" preset="blurUp" delay={0.2} className="font-body max-w-3xl lg:max-w-[1150px] lg:text-balance text-[18px] leading-relaxed tracking-normal mt-[15px] mb-[30px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Prime Therapy Billing works only with therapy practices, so the billers on your account already know your codes and payer rules. Pricing is published before you sign, and your payer contracts stay under your own NPI. One account manager walks you through the numbers each month.
        </Reveal>

        <div className="[perspective:1400px] w-full max-w-[1320px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] min-[930px]:max-[1240px]:grid-cols-2 gap-x-2 min-[930px]:max-[1240px]:gap-x-1 gap-y-4 mx-auto">
          {[
            { title: "Therapy Rules, Already Known", desc: "The 8-minute rule, MCO-specific H-modifiers, the 90837 time threshold, and PTA supervision splits are daily work for your billing team. Every biller on your account handles therapy claims only, so none of it gets learned on your claims.", accent: "#591e60" },
            { title: "Published Pricing", desc: `Billing starts at ${formatPct(BILLING_RATE_MIN)} of monthly collections, and every rate sits on the pricing page before you sign. There's no setup fee. Eligibility checks and prior authorizations come included, so the invoice matches the quote.`, accent: "#d95959" },
            // PENDING ops confirmation: "nothing has to be refiled" after a practice switches billing companies
            { title: "Your NPI Stays Yours", desc: "Credentialing gets filed under your own NPI from the first application, so the payer contracts and negotiated rates belong to your practice. If you ever switch billing companies, your panel memberships stay with you and nothing has to be refiled.", accent: "#591e60" },
            // PENDING ops confirmation: one account manager who stays on the account
            { title: "A Named Account Manager", desc: "One account manager learns your payer mix and specialty, then stays on your account. Each month, your report arrives with a scheduled call to walk through collections and denials. Questions between calls go to the same person.", accent: "#d95959" },
          ].map((card, index) => (
            <Reveal as="article" key={card.title} preset="flipUp" index={index} columns={[[1240, 4], [600, 2]]} className="relative isolate mx-auto flex h-full w-full max-w-[320px] max-[929px]:max-w-none min-[930px]:max-[1240px]:max-w-none min-w-0 flex-col">
              <SlantedCardShape accent={card.accent} />

              <div className="relative flex h-full flex-col items-center pl-6 pr-11 pt-12 pb-14 text-center">
                <h3 className="font-heading flex h-[3.5rem] shrink-0 items-center justify-center text-[22px] font-extrabold leading-[1.25] mb-3 text-[#591e60]">
                  {card.title}
                </h3>
                <p className="font-body text-[16px] leading-relaxed max-w-[500px] text-[#444444]">
                  {card.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </FluidSection>
  );
}
