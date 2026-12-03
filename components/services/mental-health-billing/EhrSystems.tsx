import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";

// Every platform listed here is already shown as supported elsewhere on the site (homepage, medical billing, ABA pages).
// Mental health EHRs come first; the rest show the breadth behind the 50+ figure.
const PLATFORMS: { title: string; logo: string; alt?: string }[] = [
  { title: "SimplePractice", logo: "/logos/platforms/simplepractice.webp" },
  { title: "TherapyNotes", logo: "/logos/platforms/therapynotes.webp" },
  { title: "Valant", logo: "/logos/platforms/valant.svg" },
  { title: "TheraNest", logo: "/logos/platforms/theranest-logo.svg", alt: "TheraNest by Ensora Health logo" },
  { title: "ClinicTracker", logo: "/logos/platforms/clinic-tracker-logo-1.svg" },
  { title: "Tebra", logo: "/logos/platforms/tebra.svg" },
  { title: "AdvancedMD", logo: "/logos/platforms/advancedmd-logo-wordmark.svg" },
  { title: "DrChrono", logo: "/logos/platforms/DrChrono_FullColor_Default.webp" },
  { title: "Practice Fusion", logo: "/logos/platforms/practice-fusion-logo.svg" },
  { title: "Netsmart", logo: "/logos/platforms/logo-netsmart.svg", alt: "Netsmart logo" },
  { title: "Noteable", logo: "/logos/platforms/Noteable-Logo.webp" },
  { title: "CentralReach", logo: "/logos/platforms/centralreach.svg" },
];

// SECTION 8B: EHR AND EMR SYSTEMS (same logo-strip design as the homepage "Your Platform" section)
export default function EhrSystems() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[clamp(48px,7vw,60px)] overflow-hidden">
      <div className="mx-auto w-[92%] max-w-[1320px] flex flex-col items-center text-center">
        <Reveal preset="blurUp" className="mb-4 sm:mb-5">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            EHR and EMR Systems
          </span>
        </Reveal>

        <Reveal as="h2" preset="blurUp" delay={0.1} className="font-heading max-w-[900px] mx-auto text-[clamp(30px,3vw,42px)] font-extrabold text-[#591e60] tracking-tight leading-[1.15] text-balance">
          Mental Health Billing That Works Inside <span className="whitespace-nowrap text-[#d95959]">Your EHR or EMR</span>
        </Reveal>

        <Reveal as="p" preset="blurUp" delay={0.2} className="font-body max-w-[900px] text-[18px] leading-relaxed tracking-normal mt-[15px] mb-[30px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Your billing team at Prime Therapy Billing logs into the system you already chart in, with {COMPANY_STATS.ehrSystems}{" "}
          platforms supported, including SimplePractice, TherapyNotes, and Valant. Claims, ERAs, and payment posting all run from there. Clinicians don&apos;t
          learn new software, and client records stay where they are.
        </Reveal>

        {/* The logo strip fades up as one piece; its scrolling animation (globals.css) runs on the track inside */}
        <Reveal delay={0.25} amount={0.4} className="software-ecosystem-scroller w-full overflow-hidden pb-3">
          <div className="software-ecosystem-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex w-max gap-4 pr-4" aria-hidden={copy === 1}>
                {PLATFORMS.map((item) => (
                  <div
                    key={`${copy}-${item.title}`}
                    className="software-ecosystem-card h-[76px] shrink-0 flex flex-col justify-center items-center gap-1 text-center px-2 py-2 rounded-lg transition-all duration-200 border border-[#591e60]/10 shadow-sm bg-white text-[#591e60]"
                    style={{ flexBasis: "207px" }}
                  >
                    <img
                      src={item.logo}
                      alt={item.alt ?? `${item.title} logo`}
                      width={180}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="font-body mt-[30px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Confirm My EHR Is Supported
          </Link>
        </div>
      </div>
    </section>
  );
}
