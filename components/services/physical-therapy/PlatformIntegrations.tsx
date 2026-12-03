import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";

// logo: a file in public/logos/platforms. A platform without one keeps the dashed placeholder.
const PT_PLATFORMS: { name: string; logo?: string; alt?: string }[] = [
  { name: "WebPT", logo: "/logos/platforms/webpt.svg" },
  { name: "Prompt", logo: "/logos/platforms/prompt.svg" },
  { name: "Raintree", logo: "/logos/platforms/raintree.webp" },
  { name: "Clinicient", logo: "/logos/platforms/clinicient.svg" },
  { name: "Net Health", logo: "/logos/platforms/net-health.svg" },
  { name: "TheraOffice", logo: "/logos/platforms/logo-netsmart.svg", alt: "TheraOffice by Netsmart logo" },
  { name: "Practice Perfect", logo: "/logos/platforms/practice-perfect.webp" },
  { name: "BestPT", logo: "/logos/platforms/1767112719_k3zfyu6hx9oel7bcpptoxttl75q5.webp" },
  { name: "SPRY", logo: "/logos/platforms/spry.webp" },
];

// SECTION 9: PT PLATFORM INTEGRATIONS
export default function PlatformIntegrations() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-4 sm:mb-5">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Your Documentation System
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] text-[#591e60] text-center tracking-tight max-w-[900px] mb-3 sm:mb-4">
          {/* "Physical therapy billing software" is a high-volume search; "integration" keeps it accurate for a service.
              Structure differs from the ABA and mental health EHR headings */}
          <span className="text-[#d95959]">Physical Therapy Billing Software</span> Integration Across WebPT and Other Leading
          PT&nbsp;EMRs
        </h2>

        <div className="leading-[1.6] font-normal text-center max-w-[950px] mb-8 sm:mb-10 lg:mb-12 px-2 space-y-3 text-[18px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          <p>
            Your PTs keep documenting in the EMR they already use, and Prime Therapy Billing&apos;s specialists bill directly
            from it. Treatment minutes flow from the note to the claim with no export or&nbsp;retyping.
          </p>
          <p>
            Each PT EMR stores timed minutes in its own place, whether on the code line or inside the session note. The billing
            team knows where to find them in each system, so unit counts match what your PTs&nbsp;documented.
          </p>
        </div>

        <div className="software-ecosystem-scroller w-full overflow-hidden pb-3">
          <div className="software-ecosystem-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex w-max gap-4 pr-4" aria-hidden={copy === 1}>
                {PT_PLATFORMS.map((platform) => (
                  <div
                    key={`${copy}-${platform.name}`}
                    className="software-ecosystem-card h-[76px] shrink-0 flex items-center justify-center px-3 py-2 rounded-lg border border-[#591e60]/10 shadow-sm bg-white"
                  >
                    <img
                      src={platform.logo ?? "/platform-logo-placeholder.svg"}
                      alt={platform.logo ? platform.alt ?? `${platform.name} logo` : `${platform.name} logo placeholder`}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="text-[16px] md:text-[18px] font-bold max-w-[820px] mx-auto text-center text-balance leading-[1.6] mt-8 sm:mt-10 px-4" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Using a different system? Support covers {COMPANY_STATS.ehrSystems}&nbsp;platforms, and access gets confirmed on your
          first&nbsp;call.
        </p>

        <div className="font-body mx-auto mt-4 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My PT EMR Compatibility
          </Link>
        </div>
      </div>
    </section>
  );
}
