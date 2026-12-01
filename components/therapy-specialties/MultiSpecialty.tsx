import Link from "next/link";
import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

const BENEFITS = [
  "A dedicated specialist who knows each discipline's codes and modifiers",
  "Credentialing for every new clinician, run alongside billing",
  "Payer rules set up per discipline before the first claim goes out",
  "A monthly report broken out by clinician, so one specialty's denials don't hide in the practice total",
];

// SECTION 3: MULTI-SPECIALTY PRACTICES
// White band. Desktop: eyebrow, heading, the two paragraphs and the group accounts link on the left; the four benefits in
// a white card (coral dots) on the right. Stacked on phones and tablets.
export default function MultiSpecialty() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING}`}>
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 sm:mb-5">
            <Eyebrow>Multi-Specialty Practices</Eyebrow>
          </div>
          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
            One Expert Billing Team for <Accent>Every Specialty in Your Practice</Accent>
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[1.6] mt-[15px]" style={TEXT_COLOR}>
            Multi-specialty practices carry a heavier billing load than single-discipline clinics. A clinic with PT and speech
            under one roof bills two plans of care on the same patients, and Medicare counts both against one shared threshold. An
            ABA agency that adds counseling picks up a second payer track, since mental health benefits often sit with a separate
            behavioral health company.
          </p>
          <p className="mt-4 text-[16px] md:text-[18px] leading-[1.6]" style={TEXT_COLOR}>
            Prime Therapy Billing runs every specialty you offer under one account, so mixed-discipline practices get:
          </p>
        </div>

        <div className="flex flex-col items-center lg:items-start">
          <ul className="w-full space-y-5 sm:space-y-6 rounded-[12px] bg-white px-6 py-8 sm:px-10 sm:py-10 text-left shadow-[0_24px_60px_-34px_rgba(89,30,96,0.6)]">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex gap-4 sm:gap-5 text-[16px] font-medium leading-[1.6] text-[#333]">
                <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/group-practices"
            className="mt-6 text-[16px] font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]"
          >
            See how group accounts work →
          </Link>
        </div>
      </div>
    </section>
  );
}
