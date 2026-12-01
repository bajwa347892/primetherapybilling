import HoverRevealCards from "@/components/services/HoverRevealCards";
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
      "We confirm SLP visit limits and combined PT and SLP caps before the first visit, then request prior authorization for dysphagia and device evaluations, holding Medicare Advantage and Medicaid plans to the 7-day decision rule. You get a benefits summary before the first session.",
  },
  {
    title: "2027-Ready Coding",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "We code each session from your documentation and bill the units your minutes support, under the per-session rule through 2026 and the timed codes from January 1, 2027.",
  },
  {
    title: "Clean Claim Submission",
    icon: "",
    theme: "purple",
    offset: false,
    description:
      "Before a claim goes out, we check the SLP taxonomy code (235Z00000X), the GN modifier, the diagnosis pairing, and each payer's rules. Clean claims go out within one business day of documentation.",
  },
  {
    title: "Medicare Billing",
    icon: "",
    theme: "pink",
    offset: true,
    description:
      "We track every plan of care certification and recertification and apply KX once combined PT and SLP charges pass the yearly Medicare threshold.",
  },
  {
    title: "Denial Management",
    icon: "",
    theme: "pink",
    offset: false,
    description:
      "We sort each SLP denial by cause before we appeal it: extra 92507 units, missing GN, diagnosis mismatches, or pediatric sessions called educational. We flag payments below your contract rate and appeal those. You get a monthly denial report by payer and code.",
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
      "We contact payers on unpaid claims by day 15 and work AR before timely filing closes. AAC (augmentative and alternative communication) cases run two tracks: device claims billed by the supplier to the DME MAC, evaluations through Part B.",
  },
  {
    title: "Monthly Revenue Reports",
    icon: "",
    theme: "purple",
    offset: true,
    description:
      "Each month you see collections by payer, denials by CPT code and modifier, AR aging, and units billed against documented minutes. Your dedicated specialist walks you through the report on a monthly call.",
  },
];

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
          intro="Prime Therapy Billing covers eight parts of your SLP revenue cycle, from the first benefits check to the monthly report. One rate from 2.99% of collections pays for all eight, with no setup fee and no minimum claim volume."
        />

        <HoverRevealCards
          label="SLP billing services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            icon: card.icon,
            // Card image: public/cards imgs/speech-therapy-billing/SERVICES/<card title>.webp
            image: `/cards%20imgs/speech-therapy-billing/SERVICES/${encodeURIComponent(card.title)}.webp`,
          }))}
        />
      </div>
    </section>
  );
}
