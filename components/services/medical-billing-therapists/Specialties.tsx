import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";

type SpecialtyCard = {
  id: number;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: string;
  // The specialty's billing page (the same URLs the site header uses)
  href: string;
};

const ICONS = "/icons/medical-billing-therapist-page/billing%20by%20speciality/";

// Each card: a billing rule the discipline carries, then what Prime Therapy Billing does about it.
// Facts: PT and speech share one Medicare therapy threshold; OT has its own. 90837 needs 53+ minutes.
const SPECIALTY_CARDS: SpecialtyCard[] = [
  {
    id: 1,
    icon: `${ICONS}Physical%20Therapy.webp`,
    title: "Physical Therapy Billing",
    href: "/physical-therapy-billing",
    description:
      "Timed codes are counted under each payer's unit rule, with the GP modifier on every line. Medicare claims past the annual threshold, shared with speech, need the KX modifier. Prime Therapy Billing tracks each patient's running total, so the KX modifier goes on at the right visit.",
  },
  {
    id: 2,
    icon: `${ICONS}Occupational%20Therapy%20(OT).webp`,
    title: "Occupational Therapy Billing",
    href: "/occupational-therapy-billing-services",
    description:
      "Evaluations bill at one of three complexity tiers, and the tier has to match the documentation. OT carries the GO modifier and its own Medicare threshold, separate from PT and speech. Prime Therapy Billing checks the tier against the note before the evaluation claim goes out.",
  },
  {
    id: 3,
    icon: `${ICONS}Speech-Language%20Pathology%20(SLP).webp`,
    title: "Speech Therapy Billing",
    href: "/speech-therapy-billing-services",
    description:
      "Speech treatment code 92507 bills once per session, with no timed units, and claims carry the GN modifier. Denials often trace back to medical necessity documentation. Prime Therapy Billing flags notes missing goals or progress before the claim goes out, so the payer sees why therapy continues.",
  },
  {
    id: 4,
    icon: `${ICONS}ABA%20Therapy.webp`,
    title: "ABA Therapy Billing",
    href: "/aba-therapy-billing",
    description:
      "ABA bills in 15-minute units under codes 97151 to 97158, often with provider-level modifiers for BCBAs and technicians. Authorizations cover a set number of hours. Prime Therapy Billing tracks hours used against each authorization and files renewals with the updated treatment plan before hours run out.",
  },
  {
    id: 5,
    icon: `${ICONS}Mental%20Health%20and%20Behavioral%20Health.webp`,
    title: "Mental Health Billing",
    href: "/services/mental-health-billing",
    description:
      "Psychotherapy codes follow session length, and 90837 applies only at 53 minutes or more. Telehealth claims need place‑of‑service 02 or 10, depending on where the patient sits. Prime Therapy Billing matches each code to the documented session time and each telehealth claim to the payer's rules.",
  },
];

// SECTION 8: FIVE SPECIALTIES
export default function Specialties() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Five Disciplines
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-center max-w-4xl text-balance">
          Expert Medical Billing for <span className="whitespace-nowrap text-[#d95959]">Your Therapy Specialty</span>
        </h2>

        <p className="font-normal leading-[1.6] max-w-[900px] text-center px-2 text-[18px] mt-[15px] lg:text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Your discipline has billing rules a general biller can miss, from timed units to telehealth <span className="whitespace-nowrap">place-of-service</span> codes. Prime Therapy Billing applies the codes and modifiers your specialty carries on every claim. Each card shows one of those rules and links to the full billing guide for your specialty.
        </p>

        {/* Three cards then two on desktop, two per row on tablets (fifth centered), one per row on phones. Equal-height rows keep every card the same size */}
        <div className="w-full max-w-[1320px] mt-10 sm:mt-14 grid grid-cols-1 min-[1024px]:grid-cols-4 xl:grid-cols-6 auto-rows-fr min-[768px]:max-[1023.99px]:auto-rows-auto gap-5">
          {SPECIALTY_CARDS.map((card, index) => (
            <div
              key={card.id}
              // Every measurement inside the card is in cqw (share of the card width), so the artwork keeps its shape at any card size
              className={`@container relative w-full h-full flex flex-col min-[1024px]:col-span-2 transition-transform duration-300 hover:-translate-y-1.5 drop-shadow-sm ${
                index === 3 ? "xl:col-start-2" : ""
              } ${index === 4 ? "min-[1024px]:col-start-2 xl:col-start-auto" : ""}`}
            >
              {/* Purple tab behind the bottom-right corner, carrying the card number */}
              <div className="absolute top-1/2 bottom-0 min-[768px]:max-[1023.99px]:bottom-[-1.5cqw] right-0 left-[61.2cqw] rounded-[12px] bg-[#591e60]" />

              {/* Card body */}
              <div className="relative flex flex-col flex-1 ml-[7.6cqw] mt-[7.7cqw] max-[1023.99px]:mt-[6cqw] min-[768px]:max-[1023.99px]:mt-[2.5cqw] mr-[4.37cqw] mb-[4.67cqw] max-[1023.99px]:mb-[3cqw] min-[768px]:max-[1023.99px]:mb-[2cqw] rounded-[12px] rounded-br-[30px] bg-white shadow-[0_6px_18px_rgba(89,30,96,0.14)]">
                {/* The heading sits beside the circle and is at least as tall as it, so the description always starts below the circle. It is 22px on a full-width card and scales down with narrower cards (small phones) so it stays on two lines */}
                <div className="min-h-[22.3cqw] max-[1023.99px]:min-h-[22cqw] min-[768px]:max-[1023.99px]:min-h-[7cqw] pl-[27cqw] pr-[3cqw] pt-[1.5cqw] flex items-center justify-center text-center">
                  <h3 className="font-heading text-[length:min(22px,6.1cqw)] font-extrabold text-[#591e60] leading-[1.25] whitespace-pre-line tracking-tight">
                    {/* The link's ::after covers the card body, so the whole card opens the specialty page */}
                    <Link href={card.href} className="transition-colors hover:text-[#d95959] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-[12px] focus-visible:after:ring-2 focus-visible:after:ring-[#d95959]">
                      {card.title}
                    </Link>
                  </h3>
                </div>

                <p className="flex-1 px-[8.5cqw] min-[768px]:max-[1023.99px]:pl-[18cqw] pt-[2.5cqw] max-[1023.99px]:pt-[1.5cqw] min-[768px]:max-[1023.99px]:pt-[0.5cqw] pb-[7cqw] max-[1023.99px]:pb-[6cqw] min-[768px]:max-[1023.99px]:pb-[4cqw] text-[16px] text-gray-700 leading-[1.6] font-normal text-left">
                  {card.description}
                </p>

              </div>

              {/* Icon circle, overlapping the top-left corner of the body */}
              <div className="absolute top-0 left-0 w-[30cqw] h-[30cqw] max-[1023.99px]:max-w-[128px] max-[1023.99px]:max-h-[128px] rounded-full bg-[#591e60] flex items-center justify-center">
                <div className="w-[77%] h-[77%] rounded-full bg-white flex items-center justify-center">
                  <CardIcon src={card.icon} className="w-[72%] h-[72%] drop-shadow-[0_5px_7px_rgba(89,30,96,0.45)]" />
                </div>
              </div>

              <span className="font-heading absolute right-[3.4cqw] bottom-[1.5cqw] min-[768px]:max-[1023.99px]:right-[4cqw] min-[768px]:max-[1023.99px]:bottom-[-1.5cqw] z-10 text-[length:5.67cqw] min-[768px]:max-[1023.99px]:text-[length:3.5cqw] leading-none font-black text-white select-none pointer-events-none">
                {card.id}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
