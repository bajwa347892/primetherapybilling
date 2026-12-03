import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";

const PLATFORMS = [
  { name: "SimplePractice", logo: "/logos/platforms/simplepractice.webp" },
  { name: "TherapyNotes", logo: "/logos/platforms/therapynotes.webp" },
  { name: "WebPT", logo: "/logos/platforms/webpt.svg" },
  { name: "CentralReach", logo: "/logos/platforms/centralreach.svg" },
  { name: "TheraNest", logo: "/logos/platforms/theranest-logo.svg" },
  { name: "Prompt", logo: "/logos/platforms/prompt.svg" },
  { name: "Tebra", logo: "/logos/platforms/tebra.svg" },
  { name: "Fusion", logo: "/logos/platforms/FusionLogo.webp" },
  { name: "Rethink", logo: "/logos/platforms/rethink.svg" },
  { name: "eClinicalWorks", logo: "/logos/platforms/main-logo.png.webp" },
  { name: "DrChrono", logo: "/logos/platforms/DrChrono_FullColor_Default.webp" },
  { name: "AdvancedMD", logo: "/logos/platforms/advancedmd-logo-wordmark.svg" },
  { name: "Practice Fusion", logo: "/logos/platforms/practice-fusion-logo.svg" },
];

// SECTION 9: PLATFORM INTEGRATIONS
export default function SecurityCompliance() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center text-center">
        <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            EHR Integrations
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[900px] px-2 text-balance">
          <span className="text-[#d95959]">Seamless Medical Billing</span> Inside the EHR You Already Use
        </h2>

        <p className="max-w-[900px] mt-[15px] px-2 text-[18px] font-normal leading-[1.6] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Prime Therapy Billing works inside {COMPANY_STATS.ehrSystems} EHR and practice management systems, including SimplePractice, TherapyNotes, WebPT, and CentralReach. Your clinicians keep the software they know, with no data migration. Patient records stay in your system, and billers work in them under a signed BAA.
        </p>

        <div className="software-ecosystem-scroller mt-8 w-full overflow-hidden pb-3 sm:mt-10">
          <div className="software-ecosystem-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex w-max gap-4 pr-4">
                {PLATFORMS.map((platform) => (
                  <div
                    key={`${copy}-${platform.name}`}
                    className="software-ecosystem-card group flex h-[76px] shrink-0 items-center justify-center rounded-lg border border-[#591e60]/10 bg-white px-3 py-2 text-center shadow-sm transition-shadow hover:shadow-[0_8px_20px_rgba(89,30,96,0.12)]"
                  >
                    {platform.logo ? (
                      <img
                        src={platform.logo}
                        alt={`${platform.name} logo, therapy billing integration.`}
                        width={180}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-full object-contain"
                      />
                    ) : (
                      <span className="font-heading text-base font-bold text-[#591e60]/70 transition-colors group-hover:text-[#591e60]">
                        {platform.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-7 max-w-[900px] px-2 text-[16px] font-medium leading-relaxed text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Running something else? Prime Therapy Billing confirms access to your system on the first call, before you sign anything.
        </p>

        {/* The same button as the mid-page banner (shared CTA_BUTTON_CLASS), at the banner's 320px width */}
        <div className="font-body mt-5 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My EHR Compatibility
          </Link>
        </div>
      </div>
    </section>
  );
}
