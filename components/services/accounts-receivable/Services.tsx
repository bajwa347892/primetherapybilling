import Link from "next/link";
import HoverRevealCards, { type HoverRevealCard } from "@/components/services/HoverRevealCards";
import { SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

type ServiceCard = Pick<HoverRevealCard, "description"> & {
  title: string;
  // Paste the background photo link here
  image: string;
};

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Unbilled Session Catch-Up",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Unbilled%20Session%20Catch-Up.webp",
    description:
      "Sessions that never went out get billed in deadline order, so a 90-day commercial limit comes ahead of Medicare's one year. Any session without a signed note goes back to the clinician first.",
  },
  {
    title: "Rejection Report Fixes",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Rejection%20Report%20Fixes.webp",
    description:
      "A 999 rejection can bounce a whole batch over one formatting error, and a 277CA rejects claims one at a time. We fix the NPI, taxonomy, payer ID, or subscriber detail and resubmit.",
  },
  {
    title: "Claim Status Checks",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Claim%20Status%20Checks.webp",
    description:
      "Any claim still silent after 30 days gets a status check through a 276/277 inquiry or the payer's portal. We call only when neither works, and we log each answer.",
  },
  {
    title: "Medicare Claim Tracking",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Medicare%20Claim%20Tracking.webp",
    description:
      "Medicare can't pay a clean electronic claim before day 14, so we don't chase it on day 10. After day 30 it owes interest, and ADRs get their records within 45 days.",
  },
  {
    title: "Medicaid Plan Routing",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Medicaid%20Plan%20Routing.webp",
    description:
      "Medicaid and most MCOs must pay 90% of clean claims within 30 days, and we escalate plans that lag. Behavioral health claims go to the plan your state assigns, like a Colorado RAE.",
  },
  {
    title: "Commercial Plan Deadlines",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Commercial%20Plan%20Deadlines.webp",
    description:
      "Commercial plans give each claim two deadlines. The filing limit usually runs from the date of service, while the appeal window usually starts at the remittance. We track both against your contract.",
  },
  {
    title: "Comp and Auto Claims",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Comp%20and%20Auto%20Claims.webp",
    description:
      "Workers' comp and auto claims are usually paid by a carrier, and each case has its own claim number and adjuster. We track both on every case and follow up under your state's rules.",
  },
  {
    title: "Patient Balance Billing",
    image: "/cards%20imgs/accounts-receivable-management/service%20cards/Patient%20Balance%20Billing.webp",
    description:
      "Patients get billed only for the share the remittance shows. We send their statements and answer their billing calls, and any payment plan follows terms your practice sets.",
  },
];

// SECTION 3: SERVICES
// Eight cards on the lilac band: 2 columns on tablets, 4 x 2 from 1280px, a swipe row on phones.
export default function Services() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          wideIntro
          eyebrow="Scope of Work"
          heading={
            <>
              <Accent>Accounts Receivable Management Services</Accent> for Therapists, From Unbilled Sessions to Patient Balances
            </>
          }
          intro={
            <>
              Medicare, Medicaid plans, commercial payers, and patients each pay on their own timeline, so each gets its own
              follow-up. Denied claims go to our{" "}
              <Link href="/denial-management-for-therapists" className="font-semibold underline underline-offset-2 hover:text-[#d95959]">
                denial management team
              </Link>
              . Everything else stays with our AR team.
            </>
          }
        />

        <HoverRevealCards
          label="Accounts receivable management services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            image: card.image,
            buttonLabel: CTA_LABEL,
          }))}
        />
      </div>
    </section>
  );
}
