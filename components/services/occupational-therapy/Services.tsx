import HoverRevealCards from "@/components/services/HoverRevealCards";
import { SectionHeader, Accent } from "./ui";

type ServiceCard = {
  title: string;
  description: string;
  theme: "purple" | "pink";
  offset: boolean;
  // Paste the icon link here; until then an empty dashed slot holds its place
  icon: string;
};

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Eligibility and Benefits Verification",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "Active coverage, OT visit limits, deductibles and prior authorization rules get confirmed before the first visit. Plans with one visit cap shared across PT and OT get flagged.",
  },
  {
    title: "OT Coding and Charge Entry",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "Evaluations are coded by complexity (97165 to 97167) and re-evaluations as 97168. Timed codes follow documented minutes, and every billed unit matches the session note.",
  },
  {
    title: "Claim Scrubbing and Submission",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "Before a claim leaves, the GO and CO modifiers, NPI, taxonomy and diagnosis pairing all get checked. A claim that fails any check is corrected before it reaches the payer.",
  },
  {
    title: "Medicare Compliance",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "Each patient is tracked against the yearly KX threshold and plan-of-care certification dates. Maintenance therapy is billed the way the Jimmo settlement allows.",
  },
  {
    title: "OTA Billing",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "When OTA time passes 10% of a service, CO goes on alongside GO and the claim bills under the supervising OT. Mixed OT and OTA visits are split by Medicare's minute rules.",
  },
  {
    title: "Denial Management and Appeals",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Every OT denial is sorted by cause: modifier, units, authorization or medical necessity. Each one gets fixed and sent back, or appealed with the payer's required records.",
  },
  {
    title: "AR Follow-Up and Patient Statements",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "Unpaid OT claims are followed up by age, with older balances escalated to the payer. Copays, coinsurance and deductibles are billed to patients on your cycle.",
  },
  {
    title: "Monthly OT Reporting",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Each month you get collections, denial trends, AR aging, and unit accuracy by payer and provider, reviewed with your account manager.",
  },
];

// Where each card's button goes: the related page on the site, or (titles not listed)
// the Contact Us page. See components/CardAction.tsx
const CARD_LINKS: Record<string, string | undefined> = {
  "Eligibility and Benefits Verification": "/insurance-verification-for-therapists",
  "Denial Management and Appeals": "/denial-management-for-therapists",
  "AR Follow-Up and Patient Statements": "/therapy-accounts-receivable-management",
};

// SECTION 3: SERVICES (same card design as the Medical Billing for Therapists services grid)
export default function Services() {
  return (
    <section className="font-body w-full bg-white pt-[60px] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="OT Billing Services"
          wideIntro
          heading={
            <>
              Complete <Accent>Occupational Therapy Billing Services</Accent>, Built Around OT Rules
            </>
          }
          intro="Prime Therapy Billing works as the full revenue cycle team for your OT clinic. One team handles eligibility, coding, claim scrubbing, Medicare compliance, OTA billing, denials, AR follow-up and reporting, all for one percentage of collections. Each step follows OT rules, so errors get caught before a claim is sent."
        />

        <HoverRevealCards
          label="OT billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            icon: card.icon,
            href: CARD_LINKS[card.title],
          }))}
        />
      </div>
    </section>
  );
}
