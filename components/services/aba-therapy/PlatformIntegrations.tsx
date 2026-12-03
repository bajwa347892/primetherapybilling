import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";

// SECTION 8: INTEGRATED ABA BILLING INSIDE THE PLATFORM YOUR CLINIC ALREADY RUNS
// logo: a file in public/logos/platforms. A platform without one shows its name instead.
const ABA_PLATFORMS: { name: string; logo?: string }[] = [
  { name: "CentralReach", logo: "/logos/platforms/centralreach.svg" },
  { name: "Rethink", logo: "/logos/platforms/rethink.svg" },
  { name: "Motivity", logo: "/logos/platforms/motivity.svg" },
  { name: "Noteable", logo: "/logos/platforms/Noteable-Logo.webp" },
  { name: "ClinicTracker", logo: "/logos/platforms/clinic-tracker-logo-1.svg" },
  { name: "Catalyst", logo: "/logos/platforms/Catalyst_Logo_Text_RGB_Original%20file.svg" },
  { name: "Hi Rasmus", logo: "/logos/platforms/hi-rasmus.webp" },
  { name: "Theralytics", logo: "/logos/platforms/theralytics.webp" },
  { name: "AccuPoint", logo: "/logos/platforms/AP%20Logo%20-%20Color%402x.webp" },
];

export default function PlatformIntegrations() {
  return (
    <section
      className="w-full py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative"
      style={{ backgroundColor: "#fbf6fa" }}
    >
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Your System
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-center text-[#591e60] mb-3 sm:mb-4 max-w-[900px] text-balance">
          <span className="text-[#d95959]">Integrated ABA Billing</span> Inside the Platform Your Clinic Already Runs
        </h2>

        <div className="font-normal leading-[1.6] max-w-[1000px] mx-auto text-center mb-10 sm:mb-14 space-y-3 text-[18px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          <p className="max-w-[900px] mx-auto">
            Your practice keeps its current practice management system, and Prime Therapy Billing bills from inside it. BCBAs
            never learn a second platform, and session data never needs exporting to reach a claim.
          </p>
          <p className="max-w-[1000px] mx-auto">
            ABA platforms store the unit, the rendering provider, and the authorization balance in separate places. Prime Therapy
            Billing&apos;s team knows where each system keeps what a claim needs.
          </p>
        </div>

        {/* Same auto-scrolling strip as the home page software section; the second copy makes the loop seamless */}
        <div className="software-ecosystem-scroller w-full overflow-hidden pb-3 mb-10 sm:mb-14">
          <div className="software-ecosystem-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex w-max gap-4 pr-4" aria-hidden={copy === 1}>
                {ABA_PLATFORMS.map((platform, index) => {
                  return (
                    <div
                      key={`${copy}-${platform.name}`}
                      className="software-ecosystem-card h-[76px] shrink-0 flex items-center justify-center text-center px-3 py-2 rounded-lg border border-[#591e60]/10 bg-white shadow-sm"
                      style={{ flexBasis: "207px" }}
                    >
                      {platform.logo ? (
                        <img
                          src={platform.logo}
                          alt={`${platform.name} logo`}
                          width={180}
                          height={40}
                          loading="lazy"
                          decoding="async"
                          className="h-10 w-full object-contain"
                        />
                      ) : (
                        <span className="font-heading text-[18px] font-bold tracking-tight text-[#511e5a] select-none whitespace-nowrap">
                          {platform.name}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <p className="text-[16px] md:text-[18px] font-bold max-w-[820px] mx-auto text-center leading-[1.6] mb-3 px-4" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Running something else? Prime Therapy Billing supports {COMPANY_STATS.ehrSystems} platforms in total and confirms access
          on the discovery call, before you commit to anything.
        </p>

        <div className="font-body mx-auto mt-4 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My ABA Platform
          </Link>
        </div>
      </div>
    </section>
  );
}
