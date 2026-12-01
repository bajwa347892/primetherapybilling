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
      "We confirm active coverage, OT visit limits, deductibles, and prior authorization rules before the first visit. Some plans share one visit cap across PT and OT, so we check that too.",
  },
  {
    title: "OT Coding and Charge Entry",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "Evaluations are coded by complexity (97165 to 97168), timed codes by documented minutes, and untimed codes once per visit. Every unit we bill matches the session note.",
  },
  {
    title: "Claim Scrubbing and Submission",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "Before a claim leaves, we check the GO and CO modifiers, NPI, taxonomy, and diagnosis pairing. Clean claims go out within 1 business day of charge entry.",
  },
  {
    title: "Medicare Compliance",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "We track each patient against the yearly KX threshold, watch plan-of-care certification dates, and document maintenance therapy the way the Jimmo settlement allows.",
  },
  {
    title: "OTA Billing",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "When an OTA furnishes more than 10% of a service, we apply CO alongside GO and bill under the supervising OT. Mixed OT and OTA visits are split by Medicare's minute rules.",
  },
  {
    title: "Denial Management and Appeals",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Every OT denial is sorted by cause: modifier, units, authorization, or medical necessity. We correct and resubmit, or appeal with the documentation that payer requires.",
  },
  {
    title: "AR Follow-Up and Patient Statements",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "Unpaid OT claims get active follow-up from day 15 and escalation at day 30. Copays, coinsurance, and deductibles are billed to patients on your cycle.",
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
          intro="As a therapy-only occupational therapy billing company, Prime Therapy Billing works as your full OT revenue cycle management team, not a claims-submission add-on. One team runs your occupational therapy billing and coding services: eligibility, coding, claim scrubbing, Medicare compliance, OTA billing, denials, AR follow-up, and reporting, all under one percentage-of-collections fee. Each step is built around OT rules, so errors get caught before claims go out."
        />

        <HoverRevealCards
          label="OT billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            icon: card.icon,
          }))}
        />
      </div>
    </section>
  );
}
