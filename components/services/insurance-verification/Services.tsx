import type { ReactNode } from "react";
import Link from "next/link";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import { SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

type ServiceCard = {
  title: string;
  description: ReactNode;
  // Paste the background photo link here; until then a soft lilac panel holds its place
  image: string;
};

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Active Coverage",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Active%20Coverage.webp",
    description:
      "Eligibility is verified for every date of service, and the payer that bills first gets confirmed. Medicaid expansion adults renew every six months from 2027, so we track renewal dates.",
  },
  {
    title: "Visit Limits",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Visit%20Limits.webp",
    description:
      "Some plans pool PT, OT, and speech visits, and others split them. We confirm the visits left per discipline and the hours authorized for ABA. We also check mental health limits against federal parity rules.",
  },
  {
    title: "Patient Cost-Share",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Patient%20Cost-Share.webp",
    description:
      "One plan charges a specialist copay for therapy, and another applies the deductible first. We calculate each patient's share per visit and per discipline before they arrive.",
  },
  {
    title: "Authorization Triggers",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Authorization%20Triggers.webp",
    description: (
      <>
        Some payers want authorization before the evaluation, and others after a set number of visits. We flag each trigger at
        intake and hand it to our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization team
        </Link>
        .
      </>
    ),
  },
  {
    title: "Network and Telehealth",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Network%20and%20Telehealth.webp",
    description:
      "Network status gets confirmed for each clinician and plan, since a new hire can still be pending. For telehealth, we confirm coverage and the place of service code each plan expects.",
  },
  {
    title: "Real-Time Eligibility",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Real-Time%20Eligibility.webp",
    description:
      "The electronic check confirms coverage in seconds, but it often skips visit counts and auth rules. We fill the gaps by portal or phone and log the call reference.",
  },
  {
    title: "Medicare KX Thresholds",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Medicare%20KX%20Thresholds.webp",
    description:
      "Part B or Medicare Advantage gets confirmed first. The therapy dollars already used toward this year's KX threshold and the certifying physician's Medicare enrollment get checked with it.",
  },
  {
    title: "Medicaid and Carve-Outs",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Medicaid%20and%20Carve-Outs.webp",
    description:
      "Patients can switch Medicaid plans mid-episode, and some states route behavioral health to a carve-out plan. We confirm the right plan each month and any electronic visit verification (EVV) rule for in-home visits.",
  },
  {
    title: "Out-of-Network Benefits Check",
    image: "/cards%20imgs/insurance-verification-for-therapists/service%20cards/Out-of-Network%20Benefits%20Check.webp",
    description:
      "For out-of-network mental health clients, we confirm the deductible, coinsurance, allowed amount, and superbill reimbursement, and flag when a Good Faith Estimate is due.",
  },
];

// SECTION 3: SERVICES
// Nine cards on the lilac band: 2 columns on tablets, 3 x 3 from 1024px, a swipe row on phones.
export default function Services() {
  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-10">
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Services Included"
          heading={
            <>
              What Our <Accent>Insurance Verification Services</Accent> Check for Therapists Before Each Session
            </>
          }
          intro="Prime Therapy Billing's insurance eligibility verification services cover nine checks for every scheduled patient, run separately for each discipline you bill. Each check feeds the benefits summary your front desk uses at check-in, so the copay you collect and the visits you schedule match what the plan pays."
        />

        <HoverRevealCards
          label="Insurance verification services"
          cards={SERVICE_CARDS.map((card) => ({
            key: card.title,
            title: card.title,
            label: card.title,
            description: card.description,
            image: card.image,
            buttonLabel: "Find My Verification Gaps",
          }))}
        />
      </div>
    </section>
  );
}
