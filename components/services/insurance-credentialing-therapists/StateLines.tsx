import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

type StateLineCardItem = {
  id: number;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: string;
};

const STATE_LINE_CARDS: StateLineCardItem[] = [
  {
    id: 1,
    icon: "/icons/insurance-credentialing-page/state%20lines/Medicaid%20and%20the%20MCO%20Layer.webp",
    title: "Medicaid and the\nMCO Layer",
    description:
      "Each state runs its own Medicaid enrollment, and most route claims through managed care organizations that credential separately on top of state approval. Three states means three enrollments plus every MCO in each.",
  },
  {
    id: 2,
    icon: "/icons/insurance-credentialing-page/state%20lines/Licensure%20Verification%20and%20Compacts.webp",
    title: "Licensure Verification\nand Compacts",
    description:
      "Payers verify licensure at the source in every state. Interstate compacts exist for most disciplines: PT Compact, PSYPACT for psychologists, the Counseling Compact for LPCs, and ASLP-IC for speech. None of them replace payer credentialing in each state.",
  },
  {
    id: 3,
    icon: "/icons/insurance-credentialing-page/state%20lines/Telehealth%20Across%20State%20Lines.webp",
    title: "Telehealth Across\nState Lines",
    description:
      "A therapist licensed in one state treating a patient in another needs credentialing in the patient's state. Payers verify against the patient's location, which is where many telehealth credentialing files run into trouble. Prime Therapy Billing credentials you in each state where your patients are.",
  },
  {
    id: 4,
    icon: "/icons/insurance-credentialing-page/state%20lines/Practices%20Credentialing%2010%20or%20More%20States.webp",
    title: "Practices Credentialing\n10 or More States",
    description:
      "At that scale the work shifts from complexity to volume. A ten-state practice with six providers needs 60 license verifications and several hundred payer applications. Prime Therapy Billing tracks every application by clinician and state.",
  },
];

// SECTION 9: ACROSS STATE LINES - CREDENTIALING REQUIREMENTS
export default function StateLines() {
  return (
    <section className="w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Across State Lines
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            <span className="block text-[#d95959]">Credentialing Requirements</span>
            <span className="text-[#591e60]">Change at Every State Line</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[890px] px-2 text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Commercial credentialing runs roughly the same everywhere. Insurance credentialing for therapists changes at the state line in three places, and telehealth practices hit all three at once. Credentialing requirements for behavioral health providers add a fourth layer through Medicaid.
          </p>
        </div>

        {/* Four per row on desktop, two on laptops and tablets, one on phones. Equal-height rows keep all four cards the same size */}
        <div className="mx-auto max-w-[360px] sm:max-w-[760px] xl:-mx-4 xl:w-[calc(100%+32px)] xl:max-w-none grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 auto-rows-fr gap-x-2 gap-y-5">
          {STATE_LINE_CARDS.map((card) => (
            // The wavy top with its circle is the original artwork; the body below it is CSS, so the card grows with its text.
            // Measurements are in cqw (share of the card width) so the body lines up with the artwork at any card size.
            // The viewBox is cropped to the shape (x 4 to 298), so the white card fills nearly the full column width.
            <div
              key={card.id}
              className="@container relative w-full h-full flex flex-col transition-transform duration-300 hover:-translate-y-1.5 [filter:drop-shadow(5px_6px_5px_rgba(0,0,0,0.42))]"
            >
              {/* Purple foot under the bottom edge of the body */}
              <div className="absolute bottom-0 left-[6.1cqw] right-[6.08cqw] h-[12.9cqw] rounded-b-[6.88cqw] bg-[#591e60]" />

              {/* Top of the card: wavy edge and icon circle */}
              <svg
                viewBox="4 0 294 150"
                className="relative block w-full h-auto select-none pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M293.79,94.1V380.32c0,16.62-13.47,30.09-30.09,30.09H38.33c-16.61,0-30.08-13.47-30.08-30.08V124.73C8.25,108.37,21.46,93.25,42.61,86.28C52.1,83.16,63.52,81.32,76.86,82.33C85.69,82.99,94.15,85.12,101.84,88.23C105.05,89.53,108.65,90.78,112.67,91.91C118.8,93.61,124.73,94.68,130.23,95.31C140.23,96.45,150.45,96.26,160.41,94.94C165.14,94.31,169.87,93.68,174.59,93.05C181.9,92.08,188.57,89.46,193.44,85.52C198.39,81.49,200.32,78.53,203.68,74.8C209.3,68.55,215.44,63.98,217.86,62.39C230,56,248,62,264,64C284,66,293,76,293.79,94.1Z"
                  fill="#591e60"
                  // The same edge, 10.5px higher: the purple band that shows above the white shape
                  transform="translate(0 -10.48)"
                />
                <path
                  d="M293.79,94.1V380.32c0,16.62-13.47,30.09-30.09,30.09H38.33c-16.61,0-30.08-13.47-30.08-30.08V124.73C8.25,108.37,21.46,93.25,42.61,86.28C52.1,83.16,63.52,81.32,76.86,82.33C85.69,82.99,94.15,85.12,101.84,88.23C105.05,89.53,108.65,90.78,112.67,91.91C118.8,93.61,124.73,94.68,130.23,95.31C140.23,96.45,150.45,96.26,160.41,94.94C165.14,94.31,169.87,93.68,174.59,93.05C181.9,92.08,188.57,89.46,193.44,85.52C198.39,81.49,200.32,78.53,203.68,74.8C209.3,68.55,215.44,63.98,217.86,62.39C230,56,248,62,264,64C284,66,293,76,293.79,94.1Z"
                  fill="#fff"
                />
                <circle cx="194.85" cy="64.34" r="52" fill="#591e60" />
                <circle cx="194.85" cy="64.34" r="47.3" fill="#fff" />
              </svg>

              {/* Icon slot, centered in the circle */}
              <div className="absolute left-[64.91cqw] top-[21.88cqw] -translate-x-1/2 -translate-y-1/2">
                <CardIcon src={card.icon} className="w-[16.12cqw] h-[16.12cqw] scale-[1.6] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
              </div>

              {/* Body: continues the white shape of the artwork straight down */}
              <div className="relative flex-1 -mt-px ml-[1.45cqw] mr-[1.43cqw] mb-[2.72cqw] bg-white rounded-b-[10.21cqw] px-[6.45cqw] pt-[1.07cqw] pb-[6cqw] flex flex-col items-center text-center">
                <h3 className="font-heading text-[length:min(22px,7.09cqw)] font-extrabold text-[#591e60] leading-[1.25] whitespace-pre-line tracking-tight mb-3">
                  {card.title}
                </h3>

                <p className="text-[16px] text-gray-700 leading-[1.6] font-normal">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Map My State Requirements
          </Link>
        </div>
      </div>
    </section>
  );
}
