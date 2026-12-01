import { BUSINESS_PHONE } from "@/config/contact";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// Phones only: a bar fixed to the bottom of the screen with the call number and a jump to the hero form
// (same bar as the Insurance Verification page)
export default function MobileStickyBar() {
  return (
    <div className="font-body fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#591e60]/10 bg-white/95 p-2 shadow-[0_-6px_20px_rgba(89,30,96,0.12)] backdrop-blur md:hidden">
      <a
        href={BUSINESS_PHONE.href}
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border-2 border-[#591e60] px-2 text-center text-[14px] font-semibold text-[#591e60]"
      >
        Call {BUSINESS_PHONE.display}
      </a>
      <a
        href={`#${ASSESSMENT_FORM_ID}`}
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#d95959] px-2 text-center text-[13px] font-semibold leading-tight text-white"
      >
        {CTA_LABEL}
      </a>
    </div>
  );
}
