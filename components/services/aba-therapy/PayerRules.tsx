import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import DarkSectionBg from "@/components/DarkSectionBg";

// Facts: EVV under the 21st Century Cures Act; CMS-0057-F decision deadlines apply to Medicaid managed care plans;
// every state has an autism insurance mandate; self-funded (ERISA) plans are exempt from state mandates.
type PayerRule = {
  id: number;
  title: string;
  paragraphs: string[];
  image: string;
  blobPosition: "left" | "right";
};

// SECTION 6: HOW ABA BILLING WORKS ACROSS MEDICAID, MCOS, AND COMMERCIAL PAYERS
export default function PayerRules() {
  // --- [DATA: SECTION 6 - MEDICAID & PAYER RULES] ---
  const payerRulesList: PayerRule[] = [
    {
      id: 1,
      title: "State Medicaid and EVV",
      image: "/imgs/aba-therapy-page/medicide%20and%20payer%20rules/State%20Medicaid%20and%20EVV.webp",
      paragraphs: [
        "Some states apply Electronic Visit Verification to home-based ABA through their Medicaid EVV programs, which stem from the 21st Century Cures Act. EVV records the date, time, location, provider, and client for each session.",
        "A claim without a matching EVV record gets denied, and the visit record has to be reconciled before the claim can be resubmitted. Requirements differ by state and sometimes by service type.",
        "Prime Therapy Billing confirms your state's EVV rule before the first home-based claim goes out.",
      ],
      blobPosition: "right",
    },
    {
      id: 2,
      title: "Medicaid MCO Variation",
      image: "/imgs/aba-therapy-page/medicide%20and%20payer%20rules/Medicaid%20MCO%20Variation.webp",
      paragraphs: [
        "Most states run Medicaid through managed care organizations, so one ABA practice often bills several MCOs. Each sets its own fee schedule, authorization process, and code preferences.",
        "Some MCOs want HCPCS codes in place of the CPT set, and two MCOs in the same state can want different formats for the same service. Under CMS-0057-F, Medicaid managed care plans must decide standard authorization requests within 7 calendar days and urgent ones within 72 hours.",
        "Prime Therapy Billing keeps a rule profile for every MCO you bill, so each claim goes out in the format that plan expects.",
      ],
      blobPosition: "left",
    },
    {
      id: 3,
      title: "Commercial Payers and State Mandates",
      image: "/imgs/aba-therapy-page/medicide%20and%20payer%20rules/Commercial%20Payers%20and%20State%20Mandates.webp",
      paragraphs: [
        "Every state has an autism insurance mandate that requires many commercial plans to cover ABA, though coverage levels and authorization rules differ by payer. UnitedHealthcare, Blue Cross Blue Shield plans, and Aetna each publish their own ABA billing guidelines.",
        "Self-funded employer plans fall under ERISA, so state mandates don't reach them, and benefits depend on what the employer chose to cover. Two families with the same insurance card can have different ABA benefits.",
        "Prime Therapy Billing checks whether each client's plan is fully insured or self-funded before the first session is billed.",
      ],
      blobPosition: "right",
    },
  ];

  return (
    <section className="w-full bg-[#591e60] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="max-w-[1320px] mx-auto">
        {/* Header Area */}
        <div className="flex flex-col items-center text-center max-w-[1200px] mx-auto mb-[30px]">
          {/* Pill Tag */}
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Medicaid and Payer Rules
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-white">
            <span className="text-[#d95959]">Expert ABA Medicaid Billing</span> Across MCOs and Commercial Payers
          </h2>

          {/* Description Paragraph */}
          <p className="font-normal leading-[1.6] max-w-[900px] mx-auto text-[18px] text-white mt-[15px] text-balance">
            For many ABA practices, Medicaid and its managed care plans are the largest payers, which flips the payer mix of most
            other therapy specialties. Each state, each MCO, and each commercial plan sets its own ABA rules. Prime Therapy Billing
            tracks those rules plan by plan, so a claim built for one payer doesn&apos;t fail at the next.
          </p>
        </div>

        {/* Alternating Cards & Shapes Container */}
        <div className="flex flex-col gap-5 max-w-[1320px] mx-auto">
          {payerRulesList.map((item, index) => {
            const isBlobRight = item.blobPosition === "right";

            return (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8 xl:gap-10"
              >
                {/* Card */}
                <div className={`lg:col-span-7 w-full ${isBlobRight ? "" : "lg:order-2"}`}>
                  <div className="bg-white rounded-[16px] sm:rounded-[16px] p-6 sm:p-8 lg:p-9 shadow-lg text-left transition-transform duration-300 hover:-translate-y-1">
                    <h3 className="font-heading text-[22px] text-[#d95959] font-extrabold leading-[1.25] tracking-tight mb-3 sm:mb-4">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-3 sm:gap-3.5 text-[#301334] text-[16px] leading-[1.6] font-normal">
                      {item.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-gray-700">{p}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Illustration: shown only where it sits beside the card, hidden once the row stacks. lg:-my-2.5 lets it reach
                    10px past its row at top and bottom, so the space between rows is 20px less */}
                <div className={`hidden lg:block lg:-my-2.5 lg:col-span-5 w-full ${isBlobRight ? "" : "lg:order-1"}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-auto max-h-[400px] w-full max-w-[380px] object-contain drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My MCO Billing Rules
          </Link>
        </div>
      </div>
    </section>
  );
}
