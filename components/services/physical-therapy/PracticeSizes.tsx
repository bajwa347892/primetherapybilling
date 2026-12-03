import type { ReactNode } from "react";
import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

type SizeCard = {
  id: string;
  title: ReactNode;
  description: ReactNode;
  buttonText: string;
};

// Each card targets a different search phrase (PT billing for private practice, physical therapy clinics,
// multi-location physical therapy billing, new PT practices), so no keyword repeats within the section.
// Confirmed facts only: dedicated account manager, all 50 states, 24-hour filing once documents are complete.
// The tier-card layout (coral accent bar, button per card) differs from the credentialing and ABA size sections.
const SIZE_CARDS: SizeCard[] = [
  {
    id: "solo",
    title: <>PT Billing for Solo Private Practices</>,
    description:
      "When the owner treats patients all day, claims often wait until evening. Outsourced PT billing takes everything from eligibility checks to payment posting off your desk, and a dedicated account manager handles every follow‑up.",
    buttonText: "Get My Solo PT Billing Quote",
  },
  {
    id: "growing",
    title: <>Billing for Growing Physical Therapy Clinics</>,
    description: (
      <>
        More therapists means more plans of care and more authorizations expiring at once. Visit counts get tracked across
        your whole team, and each new PT is linked to your{" "}
        <Link href="/group-practices" className="font-medium text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
          group
        </Link>{" "}
        NPI with every payer before their first&nbsp;visit.
      </>
    ),
    buttonText: "Get My PT Clinic Billing Quote",
  },
  {
    id: "multi",
    title: (
      <>
        <span className="whitespace-nowrap">Multi&#8209;Location</span> Physical Therapy Billing
      </>
    ),
    description:
      "Each state you expand into adds its own Medicaid plans and workers' comp fee schedule. Collections and denials get reported by location, and billing support covers PT groups in all 50 states.",
    buttonText: "Get My Multi‑Location PT Quote",
  },
  {
    id: "new",
    title: (
      <>
        Billing and Credentialing for{" "}
        <Link href="/therapy-practice-startup-services" className="hover:text-[#d95959]">
          New PT Practices
        </Link>
      </>
    ),
    description:
      "A new clinic needs its group NPI and Medicare enrollment as a PT in private practice before claims can pay. Payer applications get filed within 24 hours of complete documents, and billing is ready for your first patient visits.",
    buttonText: "Launch My New PT Practice Billing",
  },
];

// SECTION 5B: PRACTICE SIZE (sits after Practice Types, so setting and size read together)
export default function PracticeSizes() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-[30px] max-w-6xl mx-auto px-2">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Practice Size
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[1000px] text-balance">
            Scalable <span className="text-[#d95959]">Physical Therapy Billing Outsourcing</span> That Grows With Your&nbsp;Practice
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] mx-auto text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Billing needs shift each time a PT practice adds staff or opens another site. Prime Therapy Billing&apos;s physical
            therapy billing services adjust their setup and reporting to your size, and the rate starts from{" "}
            {formatPct(BILLING_RATE_MIN)} of collections at every&nbsp;stage.
          </p>
        </div>

        {/* 2 x 2 from 768px up: four across made the cards too narrow for one-line buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[520px] md:max-w-[1040px] mx-auto">
          {SIZE_CARDS.map((card) => (
            <div
              key={card.id}
              className="relative flex flex-col overflow-hidden rounded-[12px] bg-white shadow-[0_10px_28px_-8px_rgba(89,30,96,0.28)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(89,30,96,0.38)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {/* Coral accent bar across the top of each tier card */}
              <div aria-hidden="true" className="h-[6px] w-full bg-[#d95959]" />
              <div className="flex flex-1 flex-col px-6 pt-6 pb-6">
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] text-balance md:min-h-[2.5em]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#333333] font-normal">{card.description}</p>
                {/* Narrower than the card and centered */}
                <div className="mt-auto mx-auto w-full max-w-[320px] pt-6">
                  <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
                    {card.buttonText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
