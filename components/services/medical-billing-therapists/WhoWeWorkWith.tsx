import type { ReactNode } from "react";
import Link from "next/link";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

type WorkWithCard = {
  id: string;
  title: ReactNode;
  description: ReactNode;
};

const LINK_CLASS = "font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-[3px] hover:text-[#d95959]";

// Each card: a billing rule for that practice size (expertise), what Prime Therapy Billing does (service),
// and what the practice gets (solution)
const WHO_WE_WORK_WITH_CARDS: WorkWithCard[] = [
  {
    id: "01",
    // Hyphenated words and number pairs stay on one line in every title
    title: <>Solo and <span className="whitespace-nowrap">Part-Time</span> Therapists</>,
    description:
      "Solo therapists bill under their own individual NPI, so one setup error can hold up every claim. Prime Therapy Billing checks your NPI and payer enrollments before the first claim goes out. One account manager then handles your billing, and your evenings stop going to payer calls.",
  },
  {
    // PENDING: ops to confirm group reports break out denials by clinician
    id: "02",
    title: (
      <>
        <Link href="/group-practices" className="hover:text-[#d95959]">Group Practices</Link>, <span className="whitespace-nowrap">2 to 15 Providers</span>
      </>
    ),
    description: (
      <>
        Group claims carry the group&apos;s NPI plus each rendering provider&apos;s NPI, and claims from a clinician who isn&apos;t linked to the contract get denied. Prime Therapy Billing checks every provider&apos;s enrollment and reports denials by clinician. New hires start with{" "}
        <Link href="/insurance-credentialing-for-therapists" className={LINK_CLASS}>credentialing</Link>, priced <span className="whitespace-nowrap">from {formatUsd(CREDENTIALING.commercial)} per payer</span>.
      </>
    ),
  },
  {
    id: "03",
    title: <><span className="whitespace-nowrap">Multi-Location</span> and <span className="whitespace-nowrap">Multi-State</span> Groups</>,
    description: (
      <>
        Each state&apos;s Medicaid program needs its own enrollment, and each location&apos;s service address has to match what the payer has on file. Prime Therapy Billing tracks enrollments by state and location, so a new site or an out-of-state telehealth patient doesn&apos;t trigger an{" "}
        <span className="whitespace-nowrap">enrollment denial</span>.
      </>
    ),
  },
];

// SECTION 4: WHO WE WORK WITH
export default function WhoWeWorkWith() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center mb-[30px] max-w-6xl mx-auto px-2">
          <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Who We Serve
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[1000px] text-balance">
            {/* Three-part list approved as an exception to the no-triads rule */}
            <span className="text-[#d95959]">Scalable Medical Billing</span> for Solo Therapists, Group Practices, and{" "}
            <span className="whitespace-nowrap">Multi-Location Groups</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] text-[18px] mt-[15px] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            A solo therapist and a multi-state group need different things from a billing team. Prime Therapy Billing runs the same claim process for both. What changes is the setup work, from one individual NPI to enrollments tracked across every state and location.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-8 max-w-[1320px] mx-auto items-stretch">
          {WHO_WE_WORK_WITH_CARDS.map((card) => (
            <div
              key={card.id}
              className="relative w-full mx-auto h-full flex flex-col items-center"
            >
              {/* Tinted panel (starts below the top half of the number badge) */}
              <div className="absolute inset-x-0 top-[66px] bottom-0 rounded-[12px] bg-white shadow-[0_14px_18px_-10px_rgba(0,0,0,0.3)]" />

              {/* Side bars */}
              <div className="absolute left-0 top-[40%] h-[35%] w-[9px] bg-[#591e60] rounded-r-[6px]" />
              <div className="absolute right-0 top-[40%] h-[35%] w-[9px] bg-[#591e60] rounded-l-[6px]" />

              {/* Number badge */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[138px] h-[138px]">
                <div className="absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-[#591e60]" />
                <div className="absolute inset-[10px] rounded-full bg-[#f6f6f6]" />
                <div className="font-heading absolute inset-[26px] rounded-full bg-[#591e60] flex items-center justify-center text-white text-[22px] font-black leading-none select-none">
                  {card.id}
                </div>
              </div>

              <div className="relative z-10 flex flex-col items-center text-center px-5 pt-[146px] pb-6">
                <h3 className="text-[22px] font-heading font-extrabold leading-[1.25] text-[#591e60] mb-2">
                  {card.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-gray-700 font-normal max-w-[360px]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
