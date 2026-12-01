import type { ReactNode } from "react";
import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

type PracticeSizeCard = {
  id: string;
  title: ReactNode;
  description: ReactNode;
};

const FROM_PRICE = formatUsd(CREDENTIALING.commercial);

// Each card: what that practice size needs (expertise), what Prime Therapy Billing does (service), and the result
// (solution). Each card carries a different keyword variant, so the section doesn't repeat one phrase.
const PRACTICE_SIZE_CARDS: PracticeSizeCard[] = [
  {
    id: "01",
    // Hyphenated words stay on one line in every title
    title: <>Solo and <span className="whitespace-nowrap">Part-Time</span> Therapists</>,
    description: `Solo therapists credential under an individual NPI, often while still seeing patients full time. Prime Therapy Billing's therapist credentialing services build your CAQH profile and match you with the panels that pay well for your license. Every application goes out within 24 hours of your complete documents, starting at ${FROM_PRICE} per commercial payer.`,
  },
  {
    id: "02",
    title: (
      <>
        <Link href="/group-practices" className="hover:text-[#d95959]">Group Practices</Link>,{" "}
        <span className="whitespace-nowrap">2 to 15 Providers</span>
      </>
    ),
    description:
      "Each clinician in a group needs credentialing with every payer and a link to the group's NPI and contract. A clinician missing that link sees patients the group can't bill for. Your dedicated account manager credentials each new hire and keeps the roster current. CAQH upkeep and re‑credentialing for every clinician come included.",
  },
  {
    id: "03",
    title: <><span className="whitespace-nowrap">Multi-Location</span> and <span className="whitespace-nowrap">Multi-State Groups</span></>,
    description:
      "Each new state brings its own Medicaid enrollment and regional plans, and each new location needs its address updated with every payer. Prime Therapy Billing handles insurance credentialing for therapists in all 50 states and tracks your roster by clinician and location. Credentialing for a new site starts as soon as its address is set.",
  },
  {
    id: "04",
    title: (
      <>
        <Link href="/therapy-practice-startup-services" className="hover:text-[#d95959]">New Practices</Link> Opening Their Doors
      </>
    ),
    description:
      "A new practice needs a group NPI and a practice address on file before most payers accept an application. Prime Therapy Billing sets up both with your CAQH profile, then files commercial and government applications within 24 hours of your complete documents. Your panels move forward while you finish opening the practice.",
  },
];

// SECTION: WHO WE SERVE (practice sizes). Same card design as the medical billing page's Who We Serve section
export default function PracticeSizes() {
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
            <span className="text-[#d95959]">End{"‑"}to{"‑"}End Credentialing Services for Therapists</span>, From Solo
            Practices to <span className="whitespace-nowrap">Multi-State</span> Therapy Groups
          </h2>

          <p className="font-normal leading-[1.6] max-w-[940px] text-[18px] mt-[15px] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing provides credentialing services for therapists at every practice size, from a solo
            clinician&apos;s first panel to a group credentialing clinicians in several states. Every account gets the same
            proven process from specialists who work only with therapy licenses. Every payer gets filed within 24 hours once
            documents are complete, and a dedicated account manager follows up until each decision comes back. Commercial
            credentialing starts at {FROM_PRICE} per payer, in all 50 states.
          </p>
        </div>

        {/* Four across on large desktops, two by two on tablets, one per row on phones */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 md:gap-6 lg:gap-8 max-w-[1320px] mx-auto items-stretch">
          {PRACTICE_SIZE_CARDS.map((card) => (
            <div key={card.id} className="relative w-full mx-auto h-full flex flex-col items-center">
              {/* White panel (starts below the top half of the number badge) */}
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

        <div className="font-body mx-auto mt-[40px] w-full max-w-[380px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Get My Practice&apos;s Credentialing Plan
          </Link>
        </div>
      </div>
    </section>
  );
}
