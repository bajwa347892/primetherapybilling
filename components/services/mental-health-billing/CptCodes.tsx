import { altFromSrc } from "@/utils/altFromSrc";
import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// Same wording as the earlier blob cards; card 3 had no separate code heading, so its label is the heading
const CARDS = [
  {
    label: "Psychotherapy Codes",
    title: "90832, 90834, and 90837",
    text: "Time thresholds are exact: 90832 needs 16 minutes, 90834 needs 38, and 90837 needs 53. A 52-minute session bills as 90834. The note has to state total face-to-face minutes, or a 90837 claim is easy to deny.",
    icon: "/imgs/Mental%20Health%20Billing/CPT%20Codes%20and%20Billing%20Rules/Psychotherapy%20Codes.webp",
  },
  {
    label: "Evaluation Codes",
    title: "90791 vs 90792",
    text: "90791 is the intake code for non-prescribing clinicians and psychologists. 90792 adds medical services, so it belongs to prescribers such as PMHNPs. A therapist billing 90792 invites an audit, and many payers allow 90791 once per episode of care.",
    icon: "/imgs/Mental%20Health%20Billing/CPT%20Codes%20and%20Billing%20Rules/Evaluation%20Codes.webp",
  },
  {
    label: "Family, Group, and Crisis Codes",
    title: "",
    text: "90847 covers family or couples therapy with the client present, and 90846 covers it without. 90853 bills group as one unit at any length. 90839 covers crisis care from 30 to 74 minutes, and 90785 needs a documented complexity factor.",
    icon: "/imgs/Mental%20Health%20Billing/CPT%20Codes%20and%20Billing%20Rules/Family,%20Group,%20and%20Crisis%20Codes.webp",
  },
  {
    label: "Telehealth Place of Service",
    title: "POS 02 vs POS 10",
    text: "Under Medicare, POS 10 applies when the client is at home and POS 02 everywhere else. POS 10 pays at the higher non-facility rate for the same session. Many payers also want modifier 95 on video visits, so a home session coded POS 02 gets underpaid.",
    icon: "/imgs/Mental%20Health%20Billing/CPT%20Codes%20and%20Billing%20Rules/Telehealth%20Place%20of%20Service.webp",
  },
];

// Facts: 90832 16-37 min, 90834 38-52, 90837 53+; 90839 30-74 min; POS 10 non-facility rate is a Medicare rule.
// SECTION 7: MENTAL HEALTH CPT CODES & BILLING RULES
export default function CptCodes() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              CPT Codes and Billing Rules
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Mental Health <span className="text-[#d95959]">CPT Codes</span>: What Your
            <br />
            <span className="text-[#591e60]">Billing Team Must Know for Clean Claims</span>
          </h2>

          <p className="leading-[1.6] font-normal max-w-[760px] px-2 text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Clean mental health claims need the right code, the right time threshold, and documentation that proves both.
          </p>
        </div>

        {/* Clean white cards: label and code heading with the icon to their right, then the rule */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1080px] mx-auto">
          {CARDS.map(({ label, title, text, icon }) => (
            <div
              key={label}
              className="flex flex-col rounded-[20px] border border-[#eee7f0] bg-white p-6 shadow-[0_8px_24px_rgba(50,15,60,0.08)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(50,15,60,0.14)] sm:p-7"
            >
              {/* Heading on the left, icon on the right beside it */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  {title ? (
                    <>
                      <p className="font-heading text-[14px] font-bold text-[#591e60]">{label}</p>
                      <h3 className="mt-1 font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{title}</h3>
                    </>
                  ) : (
                    <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959]">{label}</h3>
                  )}
                </div>
                {/* Same 48px slot as the old round icon, so the cards keep their exact size; the picture overflows it a little
                    since the icon files have empty margins */}
                <span className="relative h-12 w-12 shrink-0">
                  <img src={icon} alt={altFromSrc(icon)} aria-hidden="true" loading="lazy" decoding="async" className="absolute -inset-3 h-[72px] w-[72px] max-w-none object-contain" />
                </span>
              </div>

              <div className="my-4 h-px w-full bg-[#eee7f0]" />

              <p className="text-[16px] leading-[1.6] font-normal text-[#333]">{text}</p>
            </div>
          ))}
        </div>


        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Audit My Mental Health Coding
          </Link>
        </div>
      </div>
    </section>
  );
}
