import type { ReactNode } from "react";
import Link from "next/link";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import { SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { CTA_LABEL } from "./constants";

type ServiceCard = {
  title: string;
  description: ReactNode;
  // Paste the background photo link here; until then a stand-in image from HoverRevealCards shows
  image?: string;
};

const LINK_CLASS = "font-semibold underline underline-offset-2 hover:text-[#f2b1b1]";

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Code List Checks",
    image: "/cards%20imgs/prior-authorization/service%20cards/Code%20List%20Checks.webp",
    description:
      "Plans change which codes need review. On January 1, 2027 the speech code set changes, and UnitedHealthcare has not published whether the replacements need Medicare Advantage review. Each plan's current list gets checked before the first visit.",
  },
  {
    title: "First Requests",
    image: "/cards%20imgs/prior-authorization/service%20cards/First%20Requests.webp",
    description:
      "The evaluation findings and plan of care go to the reviewer the plan names, in that reviewer's portal.",
  },
  {
    title: "Visit Counting",
    image: "/cards%20imgs/prior-authorization/service%20cards/Visit%20Counting.webp",
    description:
      "Each visit or unit gets checked against the approved total and the end date. You hear about the last approved visit before the schedule gets there.",
  },
  {
    title: "Renewal Filing",
    image: "/cards%20imgs/prior-authorization/service%20cards/Renewal%20Filing.webp",
    description:
      "Progress notes and updated goals go to the reviewer before the visits or dates run out. Then we confirm the new approval's dates and units before the next session.",
  },
  {
    title: "ABA Authorizations",
    image: "/cards%20imgs/prior-authorization/service%20cards/ABA%20Authorizations.webp",
    description:
      "Assessment hours come first where the plan approves them separately. Treatment units follow by code, often for six months at a time, and renew with an updated treatment plan.",
  },
  {
    title: "Deadline Tracking",
    image: "/cards%20imgs/prior-authorization/service%20cards/Deadline%20Tracking.webp",
    description:
      "Medicare Advantage and Medicaid managed care plans get 7 calendar days for a standard request, plus any extension. If that passes with no answer, we start the patient's appeal.",
  },
  {
    title: "Denied Requests",
    image: "/cards%20imgs/prior-authorization/service%20cards/Denied%20Requests.webp",
    description: (
      <>
        When a plan says no, we book a peer-to-peer call for your clinician where one&apos;s offered, then file the appeal before
        the deadline. Denied claims belong to our{" "}
        <Link href="/denial-management-for-therapists" className={LINK_CLASS}>
          denial management specialists
        </Link>
        .
      </>
    ),
  },
  {
    title: "Late-Start Requests",
    image: "/cards%20imgs/prior-authorization/service%20cards/Late-Start%20Requests.webp",
    description:
      "Some plans accept a request shortly after care starts: 14 calendar days for UnitedHealthcare Medicare Advantage, two in some Evolent programs. We file inside those windows and flag plans that have none.",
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
          eyebrow="Requests to Renewals"
          heading={
            <>
              Inside Our <Accent>Prior Authorization Services</Accent> for Therapy Practices
            </>
          }
          intro="Each payer keeps its own code list and reviewer, and each one runs its own clock. Our prior authorization management covers the work from the first code check to a denied request."
        />

        <HoverRevealCards
          label="Prior authorization services"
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
