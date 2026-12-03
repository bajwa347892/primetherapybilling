import Link from "next/link";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

type Specialty = {
  name: string;
  credentials: string;
  text: string;
  button: string;
  href: string;
  // Line icon paths (24 x 24)
  icon: string[];
};

const SPECIALTIES: Specialty[] = [
  {
    name: "Physical Therapy Billing",
    credentials: "PT and PTA",
    text: "Timed codes get billed from the exact minutes in your notes, never a default count. Medicare visits carry the correct KX and CQ modifiers, and workers' comp and auto claims run on their own dedicated follow-up schedule.",
    button: "See Physical Therapy Billing",
    href: "/specialities/physical-therapy-billing",
    icon: ["M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", "M8 22l2-7 2 2v5", "M14 22v-6l-2-3 1-5 3 3h3", "M10 8l-3 3v3"],
  },
  {
    name: "Occupational Therapy Billing",
    credentials: "OT and COTA",
    text: "Every Medicare OT line goes out with GO, plus CO when a COTA delivers the service. Pediatric and hand therapy claims get precise diagnosis codes matched to the treatment goal before they're sent.",
    button: "See Occupational Therapy Billing",
    href: "/specialities/occupational-therapy-billing-services",
    icon: [
      "M18 11V6a2 2 0 0 0-4 0v5",
      "M14 10V4a2 2 0 0 0-4 0v6",
      "M10 10.5V6a2 2 0 0 0-4 0v8",
      "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
    ],
  },
  {
    name: "Speech Therapy Billing",
    credentials: "SLP practices, pediatric and adult",
    text: "January 2027 brings new timed codes in place of 92507, and your claims go out on the updated set with GN on every Medicare line. Dysphagia and AAC visits get a careful check against payer limits before the session.",
    button: "See Speech Therapy Billing",
    href: "/specialities/speech-therapy-billing-services",
    icon: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z", "M8 9h8", "M8 13h5"],
  },
  {
    name: "ABA Therapy Billing",
    credentials: "BCBAs, BCaBAs, and RBTs",
    text: "Billed units stay inside the approved hours on each authorization, and timely reauthorization requests go in before the current approval runs out. Medicaid plans get the specific credential modifiers and EVV records their state requires.",
    button: "See ABA Therapy Billing",
    href: "/specialities/aba-therapy-billing",
    icon: ["M4 4h7v7H4Z", "M13 4h7v7h-7Z", "M4 13h7v7H4Z", "M16.5 13v7", "M13 16.5h7"],
  },
  {
    name: "Mental Health Billing",
    credentials: "LCSWs, LPCs, LMHCs, and LMFTs",
    text: "Mental health benefits often sit with a separate behavioral health company, so each claim is matched to the plan that actually pays it. Telehealth sessions carry the correct place of service code for each payer.",
    button: "See Mental Health Billing",
    href: "/specialities/mental-health-billing-services",
    icon: ["M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"],
  },
  {
    name: "Psychology Billing",
    credentials: "PhD and PsyD psychologists",
    text: "Testing batteries get authorized before the first session, then billed accurately under 96130 through 96139 according to who performed each part. Psychotherapy sessions bill separately on their own time-based codes.",
    button: "See Psychology Billing",
    href: "/specialities/psychology-billing-services",
    icon: ["M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2", "M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2Z", "M9 12h6", "M9 16h4"],
  },
  {
    name: "PMHNP Billing",
    credentials: "Psychiatric-mental health nurse practitioners",
    text: "Medication management visits get coded by medical decision making or total time, with the 90833 add-on included when the note supports separate psychotherapy minutes. Medicare claims go out under your own individual NPI.",
    button: "See PMHNP Billing",
    // Points to /pmhnp-billing once that page is live
    href: "/contact-us",
    icon: ["M10.5 20.5 3.5 13.5a4.95 4.95 0 1 1 7-7l7 7a4.95 4.95 0 1 1-7 7Z", "M8.5 8.5l7 7"],
  },
];

// SECTION 2: SPECIALTY CARDS
// Lilac band, white cards of equal height: three per row from 1024px (the seventh card centred on its own row),
// two on tablets, one on phones. Each card: line icon, H3 name, credential line, body, and a button pinned to the foot.
export default function SpecialtyCards() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING}`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Choose Your Specialty"
          heading={
            <>
              Dedicated Billing Services for <Accent>Every Therapy Specialty</Accent>
            </>
          }
        />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {SPECIALTIES.map((specialty, index) => {
            const last = index === SPECIALTIES.length - 1;
            return (
              <li
                key={specialty.name}
                className={`flex flex-col rounded-[12px] bg-white p-7 shadow-[0_12px_28px_-14px_rgba(89,30,96,0.4)] transition-transform duration-300 hover:-translate-y-1 lg:col-span-2 ${
                  last ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-12px)] lg:col-start-3 lg:w-full" : ""
                }`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#591e60] text-white shadow-[0_6px_14px_rgba(89,30,96,0.25)]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                    {specialty.icon.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </span>

                <h3 className="font-heading mt-5 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{specialty.name}</h3>
                <p className="mt-1 text-[14px] font-medium leading-[1.5] text-[#591e60]/70">{specialty.credentials}</p>
                <p className="mt-4 flex-1 text-[16px] leading-[1.6] text-[#333]">{specialty.text}</p>

                <Link
                  href={specialty.href}
                  className="btn-hover mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#591e60] px-5 text-[15px] font-semibold text-white shadow-sm transition-colors"
                >
                  {specialty.button}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
