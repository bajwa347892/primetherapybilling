import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

type PayerRoutingItem = {
  id: number;
  title: string;
  description: string;
};

const PAYER_ROUTING_CARDS: PayerRoutingItem[] = [
  {
    id: 1,
    title: "UnitedHealthcare\nand Optum",
    description:
      "UnitedHealthcare credentials behavioral health providers through Optum, which keeps its own list of accepted provider types. Whether an LPC or LMHC can join depends on the state and the plan. Prime Therapy Billing checks Optum's current rules for your license before the application goes out.",
  },
  {
    id: 2,
    title: "Cigna and\nEvernorth",
    description:
      "Cigna's behavioral health network is managed by Evernorth Behavioral Health. A behavioral health application sent to Cigna's medical network gets rerouted or returned, which delays a file that was otherwise complete. Your application goes straight to Evernorth with the documents it asks for.",
  },
  {
    id: 3,
    title: "Anthem, the Blues,\nand Carelon",
    description:
      "Anthem and several other Blue Cross Blue Shield plans use Carelon Behavioral Health, formerly Beacon Health Options. Carelon has its own provider type list and review process, separate from the plan's medical panel. Prime Therapy Billing files with Carelon directly, so nothing waits in the wrong queue.",
  },
  {
    id: 4,
    title: "Aetna and\nRegional Plans",
    description:
      "Aetna credentials most behavioral health providers through its own behavioral health network. Regional and state Blue plans vary, and some hand behavioral health to a separate company that isn't obvious from the member card. The right network for each plan gets confirmed before filing.",
  },
];

// Paste the image link between the quotes; until then an empty dashed slot holds its place
const SECTION_IMAGE = "/imgs/insurance-credentialing-page/payers%20by%20license.webp";

// SECTION 8: PAYER BY LICENSE - HOW BEHAVIORAL HEALTH CREDENTIALING GETS ROUTED
export default function PayerRouting() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Payer Routing
            </span>
          </div>

          <h2 className="font-heading text-balance text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-[760px]">
            <span className="text-[#d95959]">Behavioral Health Credentialing</span> Filed With the Right Network the First Time
          </h2>

          <p className="font-normal text-balance leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Many commercial plans hand behavioral health credentialing to a separate company. UnitedHealthcare uses Optum,
            Cigna uses Evernorth, and Anthem uses Carelon. An application sent to the wrong entity gets returned or rerouted,
            and the wait starts over. Prime Therapy Billing confirms the right network for your license before filing, so your
            mental health credentialing moves forward on the first submission.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Two per row from sm up, one per row on phones. Equal-height rows keep all four cards the same size */}
          <div className="lg:col-span-8 mx-auto w-full max-w-[420px] sm:max-w-none grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-6">
            {PAYER_ROUTING_CARDS.map((card) => (
              // Built in CSS so the card grows with its text: thin outline, thick purple frame, white panel, and a title pill sitting on the top edge
              <div
                key={card.id}
                className="relative w-full h-full pt-9 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="h-full rounded-[16px] border-2 border-[#591e60] bg-white p-[5px] shadow-[6px_6px_10px_rgba(0,0,0,0.25)]">
                  <div className="h-full rounded-[12px] bg-[#591e60] p-[9px]">
                    <div className="h-full rounded-[12px] bg-white px-5 pt-14 pb-6 flex items-center justify-center">
                      <p className="text-[16px] text-gray-700 leading-[1.6] font-normal text-center">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Title pill */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[78%] min-h-[74px] rounded-full bg-white border border-[#591e60] flex items-center justify-center px-4 py-2">
                  <h3 className="font-heading text-[clamp(17px,5vw,22px)] sm:text-[clamp(17px,2.6vw,22px)] font-extrabold text-[#591e60] text-center leading-[1.25] whitespace-pre-line tracking-tight">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center justify-center lg:col-span-4 relative w-full pl-2 xl:pl-6">
            <div className="w-full max-w-[340px] xl:max-w-[380px]">
              <SectionImage src={SECTION_IMAGE} fit="contain" shape="aspect-[789/1101]" className="drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)]" />
            </div>
          </div>
        </div>
        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Check My Payer Networks
          </Link>
        </div>
      </div>
    </section>
  );
}
