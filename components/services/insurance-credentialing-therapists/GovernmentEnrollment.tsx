import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import DarkSectionBg from "@/components/DarkSectionBg";

// Paste the image link between the quotes; until then an empty dashed slot holds its place
const MEDICARE_IMAGE = "/imgs/insurance-credentialing-page/medicare.webp";
const MEDICAID_IMAGE = "/imgs/insurance-credentialing-page/medicaid.webp";

// SECTION 7: MEDICARE AND MEDICAID - GOVERNMENT ENROLLMENT
export default function GovernmentEnrollment() {
  return (
    <section className="w-full bg-[#591e60] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative text-white isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="max-w-[1320px] mx-auto">
        {/* Wider on desktop so the description sits in three rows; the extra bottom space keeps the scaled-up Medicare image clear of it */}
        <div className="flex flex-col items-center text-center max-w-4xl lg:max-w-[1140px] mx-auto mb-[30px] lg:mb-[64px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Medicare and Medicaid
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-w-[760px] lg:max-w-4xl text-white">
            <span className="text-[#d95959]">Hassle‑Free Government</span> Payer Enrollment for Medicare and Medicaid
          </h2>

          {/* Pricing rule: the $150 government price appears only on the Pricing section's card, not in this copy */}
          <p className="leading-[1.6] max-w-[900px] lg:max-w-[1100px] font-normal px-2 text-[18px] text-white mt-[15px] text-balance">
            Government enrollment usually takes the longest, so Prime Therapy Billing files it within the same 24 hours as
            your commercial applications. Your account manager handles every portal and follow‑up. Since January 2024, marriage and family therapists and mental
            health counselors can enroll in Medicare, giving those practices access to Medicare patients for the first time.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 max-w-[1140px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-8 lg:gap-y-6 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center text-left bg-white rounded-[12px] p-6 sm:p-8 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#d95959] mb-3 tracking-tight">
                Medicare
              </h3>
              <p className="text-[16px] text-[#333333] leading-[1.6] font-normal">
                Medicare credentialing for therapists runs through PECOS, with the CMS-855I form for individual clinicians and
                the CMS-855B form for group practices. Your regional Medicare Administrative Contractor reviews each application,
                and processing times vary by contractor. Prime Therapy Billing files every form with matching NPI and practice
                details, then tracks your 5‑year revalidation date so your enrollment stays active.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[390px] aspect-[1.2/1]">
                <SectionImage src={MEDICARE_IMAGE} dark fit="contain" className="lg:scale-[1.3] lg:origin-right" />
              </div>
            </div>
          </div>

          {/* Extra space on desktop so the scaled-up images clear the card in the other row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-8 lg:gap-y-6 items-center lg:mt-14">
            <div className="order-2 lg:order-1 lg:col-span-6 flex items-center justify-center lg:justify-start">
              <div className="w-full max-w-[340px] sm:max-w-[390px] aspect-[1.2/1]">
                <SectionImage src={MEDICAID_IMAGE} dark fit="contain" className="lg:scale-[1.3] lg:origin-left" />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-center text-left bg-white rounded-[12px] p-6 sm:p-8 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#d95959] mb-3 tracking-tight">
                Medicaid
              </h3>
              <p className="text-[16px] text-[#333333] leading-[1.6] font-normal">
                Each state runs its own Medicaid enrollment portal and rules, and managed care organizations often require a
                separate credentialing application on top. Prime Therapy Billing handles the state enrollment and each MCO
                application together. Your roster and revalidation dates stay tracked, so a missed deadline doesn&apos;t
                interrupt claims for your Medicaid patients.
              </p>
            </div>
          </div>
        </div>

        {/* Wider than the usual 320px banner button so the longer label stays on one line */}
        <div className="font-body mx-auto mt-[30px] w-full max-w-[380px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Start My Government Payer Enrollment
          </Link>
        </div>
      </div>
    </section>
  );
}
