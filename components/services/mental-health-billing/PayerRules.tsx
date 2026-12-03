import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import DarkSectionBg from "@/components/DarkSectionBg";

type PayerRule = {
  id: number;
  title: string;
  paragraphs: string[];
  // Paste the image link here; until then an empty dashed slot holds its place
  image: string;
  blobPosition: "left" | "right";
};

// Three rules specific to mental health billing. Facts: carve-out routing (UnitedHealthcare/Optum, Cigna/Evernorth,
// Anthem/Carelon), HIPAA psychotherapy notes (45 CFR 164.508: specific authorization; payment can't be conditioned on it),
// and MHPAEA parity. Prior authorization is covered in the Services cards, so it isn't repeated here.
const PAYER_RULES_LIST: PayerRule[] = [
  {
    id: 1,
    title: "Carve-Outs Send Claims to a Different Company",
    paragraphs: [
      "Many health plans hand mental health benefits to a separate behavioral health company. UnitedHealthcare plans often route therapy claims through Optum, Cigna through Evernorth, and Anthem through Carelon. The plan name on a client's card isn't always the company that pays.",
      "A claim sent to the wrong company gets denied or bounced while the timely filing clock keeps running. Prime Therapy Billing spots the carve‑out during the eligibility check and sends each claim to the right payer ID.",
    ],
    // PENDING: this image was drawn for the old prior authorization card; swap in a carve-out image when one is ready
    image: "/imgs/mental-health-billing-page/behavioural%20health%20difference/Prior%20Authorization%20Volume%20Runs%20Higher%20in%20Behavioral%20Health.webp",
    blobPosition: "right",
  },
  {
    id: 2,
    title: "Psychotherapy Notes Have Their Own HIPAA Protection",
    paragraphs: [
      "HIPAA treats psychotherapy notes as separate from the rest of the record. Sharing them generally needs the client's specific authorization, even for payment, and a health plan can't make payment depend on receiving them.",
      "Progress notes support the claim, and psychotherapy notes stay in the clinician's file. Prime Therapy Billing sends payers only the progress documentation a claim needs, which protects both your compliance and your clients' trust.",
    ],
    image: "/imgs/mental-health-billing-page/behavioural%20health%20difference/Psychotherapy%20Notes%20Carry%20a%20Separate%20HIPAA%20Protection%20Level.webp",
    blobPosition: "left",
  },
  {
    id: 3,
    title: "Parity Denials Call for a Federal Appeal",
    paragraphs: [
      "The Mental Health Parity and Addiction Equity Act requires most group and individual health plans to cover mental health on terms no more restrictive than comparable medical care. Visit limits and medical necessity criteria both fall under it.",
      "A denial that holds therapy to a stricter standard than medical care needs a parity appeal comparing the two sets of rules. Prime Therapy Billing builds that comparison from the plan's own criteria and flags repeated denials from one payer as a possible parity pattern.",
    ],
    image: "/imgs/mental-health-billing-page/behavioural%20health%20difference/Parity%20Denials%20Need%20a%20Different%20Appeal%20Than%20Medical%20Necessity%20Denial.webp",
    blobPosition: "right",
  },
];

// ============================================================================
// REUSABLE DECORATIVE GRAPHICS
// ============================================================================
// Image beside each rule; fills its column at its own proportions so nothing is cropped
// Negative margin on desktop: the tall pictures no longer set the row height, so the rows sit closer together
const RuleImage = ({ src }: { src: string }) => (
  <div className="w-full flex items-center justify-center lg:-my-6">
    <div className="w-full max-w-[560px]">
      <SectionImage src={src} dark shape={src ? "h-auto" : "aspect-[4/3]"} />
    </div>
  </div>
);

// SECTION 5: HOW MENTAL HEALTH BILLING WORKS ACROSS PAYERS
export default function PayerRules() {
  return (
    <section className="w-full bg-[#591e60] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-4 sm:mb-5">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              The Behavioral Health Difference
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-white">
            Three <span className="text-[#d95959]">Mental Health Billing Rules</span> That Decide Whether Therapy Claims Get Paid
          </h2>

          <p className="leading-[1.6] font-normal max-w-[850px] mx-auto text-[18px] text-white mt-[15px]">
            Mental health claims follow rules general medical billing rarely meets. Payers send behavioral health benefits to
            separate companies, HIPAA walls off psychotherapy notes, and federal parity law shapes how denials get appealed. A
            biller who misses any one of them loses claims that should have paid.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {PAYER_RULES_LIST.map((item, index) => {
            const isBlobRight = item.blobPosition === "right";

            return (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 xl:gap-14"
              >
                <div
                  className={`${
                    isBlobRight
                      ? "lg:col-span-8 order-1"
                      : "hidden lg:block lg:col-span-4 order-2 lg:order-1"
                  } w-full`}
                >
                  {isBlobRight ? (
                    <div className="bg-white rounded-[16px] sm:rounded-[16px] p-6 sm:p-8 lg:p-9 shadow-lg text-left transition-transform duration-300 hover:-translate-y-1">
                      <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#d95959] tracking-tight mb-3 sm:mb-4">
                        {item.title}
                      </h3>
                      <div className="text-[16px] leading-[1.6] flex flex-col gap-3 sm:gap-3.5 text-[#301334] font-normal">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="text-gray-700">{p}</p>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <RuleImage src={item.image} />
                  )}
                </div>

                <div
                  className={`${
                    isBlobRight
                      ? "hidden lg:block lg:col-span-4 order-2"
                      : "lg:col-span-8 order-1 lg:order-2"
                  } w-full`}
                >
                  {isBlobRight ? (
                    <RuleImage src={item.image} />
                  ) : (
                    <div className="bg-white rounded-[16px] sm:rounded-[16px] p-6 sm:p-8 lg:p-9 shadow-lg text-left transition-transform duration-300 hover:-translate-y-1">
                      <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#d95959] tracking-tight mb-3 sm:mb-4">
                        {item.title}
                      </h3>
                      <div className="text-[16px] leading-[1.6] flex flex-col gap-3 sm:gap-3.5 text-[#301334] font-normal">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="text-gray-700">{p}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My Payer Carve&#8209;Outs
          </Link>
        </div>
      </div>
    </section>
  );
}
