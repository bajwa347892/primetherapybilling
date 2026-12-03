import type { ReactNode } from "react";
import Link from "next/link";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import { SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

type ServiceCard = {
  title: string;
  description: ReactNode;
  // Paste the background photo link here; until then a soft lilac panel holds its place
  image: string;
};

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Denial Triage",
    image: "/cards%20imgs/denial-management/services%20cards/Denial%20Triage.webp",
    description:
      "Our team reads both codes on every denial in your electronic remittance (ERA). The CARC names the problem, and the RARC often tells us which field or document the payer wants.",
  },
  {
    title: "Coding Denials",
    image: "/cards%20imgs/denial-management/services%20cards/Coding%20Denials.webp",
    description:
      "Coding denials usually sit on one line, like a missing GN modifier or units that don't match the minutes. We fix that line, then send a corrected claim, or a reopening or redetermination for Medicare.",
  },
  {
    title: "Authorization Denials",
    image: "/cards%20imgs/denial-management/services%20cards/Authorization%20Denials.webp",
    description: (
      <>
        Visits past the approved count (CARC 198) need a different fix than a visit with no auth (197). We request
        retro-authorization where the payer allows it, and our{" "}
        <Link href="/therapy-prior-authorization" className={LINK_CLASS}>
          prior authorization team
        </Link>{" "}
        tracks units from there.
      </>
    ),
  },
  {
    title: "Medical Necessity Appeals",
    image: "/cards%20imgs/denial-management/services%20cards/Medical%20Necessity%20Appeals.webp",
    description:
      "A medical necessity appeal stands or falls on the notes. We quote the payer's coverage criteria and point to the lines in the clinician's notes that meet them. For Medicare, skilled maintenance therapy counts too.",
  },
  {
    title: "Timely Filing Disputes",
    image: "/cards%20imgs/denial-management/services%20cards/Timely%20Filing%20Disputes.webp",
    description:
      "Sometimes a plan says the claim came in late (CARC 29) when the clearinghouse report shows it went out on time. For commercial and managed care plans, we attach that report to a dispute.",
  },
  {
    title: "Medicare Therapy Denials",
    image: "/cards%20imgs/denial-management/services%20cards/Medicare%20Therapy%20Denials.webp",
    description:
      "Our team handles KX threshold denials, 8-minute rule unit reductions, uncertified plans of care, and Medicare Advantage denials. Original Medicare allows 120 days to request a redetermination, and we file inside that window.",
  },
  {
    title: "ABA and Mental Health Denials",
    image: "/cards%20imgs/denial-management/services%20cards/ABA%20and%20Mental%20Health%20Denials.webp",
    description:
      "ABA claims get denied over units and over who rendered the session, and we work both. On mental health claims, we appeal medical necessity denials and request the plan's criteria when parity is in question.",
  },
  {
    title: "External Review Requests",
    image: "/cards%20imgs/denial-management/services%20cards/External%20Review%20Requests.webp",
    description:
      "If a commercial plan still denies medical necessity after appeal, an outside reviewer can decide. We prepare that request with the patient's signed authorization. On most plans, that decision binds the plan.",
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
          eyebrow="What We Handle"
          heading={
            <>
              What Our <Accent>Denial Management Services</Accent> Cover for Therapists
            </>
          }
          intro="Prime Therapy Billing matches each denied therapy claim to the fix it needs. A coding error gets a corrected claim, or a reopening for Medicare. A medical necessity denial needs an appeal built on the notes, since resubmitting it only draws a duplicate denial while the appeal clock runs."
        />

        <HoverRevealCards
          label="Denial management services"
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
