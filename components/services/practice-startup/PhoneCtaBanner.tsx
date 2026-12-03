import GroupCtaBanner, { CTA_OUTLINE_CLASS, CTA_SOLID_CLASS } from "@/components/group-practices/CtaBanner";
import { BUSINESS_PHONE } from "@/config/contact";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

// The page's boxed CTA banner (same design as BoxedCtaBanner) with a call link beside the form button,
// for the banner after Section 8; its band is light to match that section
export default function PhoneCtaBanner({ statement, accent, highlight }: { statement: string; accent?: string; highlight?: string }) {
  return (
    <section className="font-body w-full bg-[#fbf6fa] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <GroupCtaBanner
        highlight={highlight}
        button={
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {/* Call button and the main button side by side (stacked on phones); main is coral, white with coral text on hover */}
            <a href={BUSINESS_PHONE.href} className={CTA_OUTLINE_CLASS}>
              Call {BUSINESS_PHONE.display}
            </a>
            <a href={`#${ASSESSMENT_FORM_ID}`} className={CTA_SOLID_CLASS}>
              {CTA_LABEL}
            </a>
          </div>
        }
      >
        {/* White heading; only the `highlight` words are coral */}
        {`${statement}${accent ?? ""}`}
      </GroupCtaBanner>
    </section>
  );
}
