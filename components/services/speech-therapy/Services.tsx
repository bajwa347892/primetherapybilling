import HoverRevealCards from "@/components/services/HoverRevealCards";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";
import { SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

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
    title: "Insurance Verification",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "SLP visit limits and combined PT and SLP caps are checked before the first visit. Prior authorization for dysphagia and device evaluations gets requested, and Medicare Advantage and Medicaid plans are held to their 7-day decision rule. You get a benefits summary before the first session.",
  },
  {
    title: "2027-Ready Coding",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "Each session gets coded from your documentation and billed for the units your minutes support, under the per-session rule through 2026 and the timed codes from January 1, 2027.",
  },
  {
    title: "Clean Claim Submission",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "Before a claim goes out, the SLP taxonomy code (235Z00000X), the GN modifier, the diagnosis pairing and each payer's rules all get checked. Anything that fails gets fixed before the payer sees it.",
  },
  {
    title: "Medicare Billing",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "Every plan of care certification and recertification gets tracked, and KX goes on once combined PT and SLP charges pass the yearly Medicare threshold.",
  },
  {
    title: "Denial Management",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "Each SLP denial gets sorted by cause before it's appealed: extra 92507 units, missing GN, diagnosis mismatches, or pediatric sessions called educational. Payments below your contract rate get flagged and appealed too. You get a monthly denial report by payer and code.",
  },
  {
    title: "Pediatric and Dysphagia Billing",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Dysphagia claims need a swallowing diagnosis: R13.1x, with I69.x91 first after a stroke, and R63.31 or R63.32 for pediatric feeding disorder. An F80.x code alone on a dysphagia claim draws a medical necessity denial, so we check every pairing before submission.",
  },
  {
    title: "AR Recovery",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "Unpaid claims get followed up with the payer early, and AR gets worked before timely filing closes. AAC (augmentative and alternative communication) cases run two tracks: device claims billed by the supplier to the DME MAC, evaluations through Part B.",
  },
  {
    title: "Monthly Revenue Reports",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Each monthly report shows payments by payer, denials by code and modifier, AR aging, and how billed units compare with documented minutes. Your dedicated specialist reviews it with you on a monthly call.",
  },
];

// Where each card's button goes: the related page on the site, or (titles not listed)
// the Contact Us page. See components/CardAction.tsx
const CARD_LINKS: Record<string, string | undefined> = {
  "Insurance Verification": "/insurance-verification-for-therapists",
  "Denial Management": "/denial-management-for-therapists",
  "AR Recovery": "/therapy-accounts-receivable-management",
};

// SECTION 3: SERVICES (same card design as the Occupational Therapy services grid, on the lilac band)
export default function Services() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] pt-[60px] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Services Included"
          heading={
            <>
              Expert <Accent>Speech Therapy Billing Services</Accent> Behind Every Paid SLP Claim
            </>
          }
          intro={`Prime Therapy Billing covers eight parts of your SLP revenue cycle, from verifying benefits before the first visit to the report at month's end. All eight come with every tier, starting at ${formatPct(BILLING_RATE_MIN)} of collections, and setup costs nothing.`}
        />

        <HoverRevealCards
          label="SLP billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            icon: card.icon,
            href: CARD_LINKS[card.title],
            // Card image: public/cards imgs/speech-therapy-billing/SERVICES/<card title>.webp
            image: `/cards%20imgs/speech-therapy-billing/SERVICES/${encodeURIComponent(card.title)}.webp`,
          }))}
        />
      </div>
    </section>
  );
}
