import { Eyebrow } from "./shared";
import ConsultForm from "./ConsultForm";

const TRUST_CHIPS = ["No setup fee", "No long-term contract", "Buy one service at a time", "BAA before any PHI"];

// SECTION 1: HERO. Copy on the left, consult form on the right; on phones and tablets the form sits under the copy.
export default function Hero() {
  return (
    <section className="hero-section font-body relative overflow-hidden pt-[130px] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-10 w-full bg-white">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
        <div className="hero-content flex flex-col items-start pt-2 md:pt-4">
          <div className="mb-3 sm:mb-4">
            <Eyebrow>Therapy Practice Marketing</Eyebrow>
          </div>

          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-[1025px]:max-w-[760px]">
            Modern, Billing-Backed <span className="text-[#d95959]">Marketing for Therapists</span>: PT, OT, SLP, ABA, and Mental Health
          </h1>

          {/* Answer block */}
          <p className="mt-[15px] text-[18px] font-normaltext-gray-900 leading-[1.6] max-[1025px]:max-w-[760px]">
            Prime Therapy Billing provides marketing for therapists and therapy practices: SEO, websites, Google Business Profile, Google and Meta ads, and AI search. Every campaign is built around the payers you&apos;re credentialed with, for in-person and telehealth care, and each service is sold on its own. A busy phone line doesn&apos;t help when callers carry out-of-network plans or your credentialing isn&apos;t active. Our billing team knows which plans pay you, so ads and search pages aim at patients you can bill. There&apos;s no setup fee and no long-term contract.
          </p>

          {/* Trust chips */}
          {/* One row on wide screens; wraps on smaller ones where the four don't fit side by side */}
          <ul className="mt-6 sm:mt-8 flex flex-wrap xl:flex-nowrap gap-x-5 gap-y-2.5 max-[1025px]:justify-center" aria-label="What you can count on">
            {TRUST_CHIPS.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-2 whitespace-nowrap py-2 text-[14px] font-semibold text-[#591e60]">
                <span aria-hidden="true" className="shrink-0 w-2.5 h-2.5 rounded-full bg-[#d95959]" />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col items-center lg:items-end justify-center w-full pt-4 sm:pt-6 lg:pt-0">
          <ConsultForm />
        </div>
      </div>
    </section>
  );
}
