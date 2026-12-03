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
    href: "/specialities/physical-therapy-billing",
    description:
      "Timed codes are counted under each payer's unit rule, with the GP modifier on every line. Medicare claims past the annual threshold, shared with speech, need the KX modifier. Prime Therapy Billing tracks each patient's running total, so the KX modifier goes on at the right visit.",
  },
  {
    id: 2,
    icon: `${ICONS}Occupational%20Therapy%20(OT).webp`,
    title: "Occupational Therapy Billing",
    href: "/specialities/occupational-therapy-billing-services",
    description:
      "Evaluations bill at one of three complexity tiers, and the tier has to match the documentation. OT carries the GO modifier and its own Medicare threshold, separate from PT and speech. Prime Therapy Billing checks the tier against the note before the evaluation claim goes out.",
  },
  {
    id: 3,
    icon: `${ICONS}Speech-Language%20Pathology%20(SLP).webp`,
    title: "Speech Therapy Billing",
    href: "/specialities/speech-therapy-billing-services",
    description:
      "Speech treatment code 92507 bills once per session, with no timed units, and claims carry the GN modifier. Denials often trace back to medical necessity documentation. Prime Therapy Billing flags notes missing goals or progress before the claim goes out, so the payer sees why therapy continues.",
  },
  {
    id: 4,
    icon: `${ICONS}ABA%20Therapy.webp`,
    title: "ABA Therapy Billing",
    href: "/specialities/aba-therapy-billing",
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

        {/* Five connected cards: one row on large desktops, two per row on tablets (fifth centred), one per row on phones.
            Number badges alternate top and bottom; the coral outline alternates too (a U under cards 1, 3, 5 and an
            upside-down U over cards 2 and 4) so the row reads as one chain, with an arrow circle joining each pair. */}
        <div className="mt-10 grid w-full max-w-[1320px] grid-cols-1 gap-x-3 gap-y-16 py-6 sm:mt-14 md:grid-cols-2 xl:grid-cols-5">
          {SPECIALTY_CARDS.map((card, index) => {
            const badgeBottom = index % 2 === 1;
            return (
              <div
                key={card.id}
                className={`relative flex h-full flex-col ${index === 4 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-6px)] xl:col-span-1 xl:mx-0 xl:w-auto" : ""}`}
              >
                {/* Purple outline: lower part of cards 1, 3, 5; upper part of cards 2 and 4 */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-x-[7.5px] border-[3px] border-[#591e60] ${
                    badgeBottom
                      ? "-top-[6px] bottom-[22%] rounded-t-[20px] border-b-0"
                      : "top-[35%] -bottom-[6px] rounded-b-[20px] border-t-0"
                  }`}
                />

                {/* Card body */}
                <div className="relative flex flex-1 flex-col rounded-[16px] bg-[#f4edf4] px-5 pb-9 pt-10">
                  <div className="flex flex-col items-center text-center">
                    <CardIcon src={card.icon} className="mb-3 h-14 w-14 drop-shadow-[0_5px_7px_rgba(89,30,96,0.35)]" />
                    <h3 className="font-heading text-[21px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] text-balance">
                      {/* The link's ::after covers the card, so the whole card opens the specialty page */}
                      <Link href={card.href} className="transition-colors hover:text-[#d95959] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-[16px] focus-visible:after:ring-2 focus-visible:after:ring-[#d95959]">
                        {card.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] font-normal leading-[1.55] text-gray-700">{card.description}</p>
                </div>

                {/* Number badge: top left on cards 1, 3, 5; bottom left on cards 2 and 4 */}
                <span
                  className={`font-heading pointer-events-none absolute left-5 z-10 select-none rounded-[8px] bg-[#591e60] px-2 py-1 text-[30px] font-extrabold leading-none text-white ${
                    badgeBottom ? "-bottom-5" : "-top-5"
                  }`}
                >
                  {String(card.id).padStart(2, "0")}
                </span>

                {/* Arrow circle joining this card to the next one (large desktops only) */}
                {index < SPECIALTY_CARDS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(100%+6px)] top-1/2 z-20 hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#d95959] bg-white xl:flex"
                  >
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#d95959]">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
