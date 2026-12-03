import DisciplineCard, { type CredentialingDiscipline } from "@/components/services/insurance-credentialing-therapists/DisciplineCard";

const CREDENTIALING_DISCIPLINES: CredentialingDiscipline[] = [
  {
    id: 1,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Behavioral%20Health%20and%20Mental%20Health%20Credentialing%20Services.webp",
    title: "Behavioral Health and Mental Health Credentialing Services",
    linkText: "Mental health billing →",
    href: "/specialities/mental-health-billing-services",
    description:
      "LCSW, LPC, LMFT, LMHC, psychologist, and PMHNP licenses each enroll differently, from supervised-hours records to collaborative practice agreements. Since January 2024, marriage and family therapists and mental health counselors can also enroll in Medicare. Each application is built for its license type, so it clears review without a correction request.",
  },
  {
    id: 2,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Applied%20Behavior%20Analysis%20(ABA).webp",
    title: "Applied Behavior Analysis (ABA) Credentialing Services",
    linkText: "ABA billing →",
    href: "/specialities/aba-therapy-billing",
    description:
      "Payers credential the BCBA first, then want the RBT and BCaBA roster before approving the full team. Certification verification and supervised fieldwork records go in with the first application. Medicaid managed care often takes longest for ABA practices, so it gets filed alongside your commercial payers from the start.",
  },
  {
    id: 3,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Physical%20Therapy%20(PT).webp",
    title: "Physical Therapy (PT) Credentialing Services",
    linkText: "Physical therapy billing →",
    href: "/specialities/physical-therapy-billing",
    description:
      "Credentialing for physical therapists runs through license verification and Medicare enrollment through PECOS. Each payer checks your service address against your NPI record, so a mismatch can send the file back. Every detail gets matched before filing, which keeps your physical therapy panels on schedule.",
  },
  {
    id: 4,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Occupational%20Therapy%20(OT)%20Credentialing%20Services.webp",
    title: "Occupational Therapy (OT) Credentialing Services",
    linkText: "Occupational therapy billing →",
    href: "/specialties/occupational-therapist",
    description:
      "Payers verify OT licensure and NBCOT certification directly at the source, so both need to match your application exactly. Medicare enrollment follows the same PECOS path as physical therapy. Each record gets checked before filing, so your occupational therapy applications move through review without a verification hold.",
  },
  {
    id: 5,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Speech-Language%20Pathology%20(SLP).webp",
    title: "Speech-Language Pathology (SLP) Credentialing Services",
    linkText: "Speech therapy billing →",
    href: "/specialties/speech-language-pathologist",
    description:
      "Payers verify SLP licensure and ASHA CCC-SLP certification at the source, and both must match the application exactly. Medicare enrollment runs through PECOS, the same as PT and OT. Each record gets checked before filing, so your speech therapy applications move forward without a request for more information.",
  },
  {
    id: 6,
    icon: "/icons/insurance-credentialing-page/by%20disipline/Multi-Disciplinary%20Group%20Credentialing%20Services.webp",
    title: "Multi-Disciplinary Group Credentialing Services",
    description:
      "A group practice credentials every clinician with every payer, then links each one to the group contract. The roster also needs updating whenever a clinician joins or leaves. Prime Therapy Billing tracks the full roster across payers, so new hires can bill in network from their effective date.",
  },
];

// SECTION 6: BY DISCIPLINE - INSURANCE CREDENTIALING FOR SIX DISCIPLINES
export default function Disciplines() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              By Discipline
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-w-4xl">
            <span className="text-[#d95959]">Specialized Insurance Credentialing</span> for Therapists in Every Discipline,{" "}
            <span className="whitespace-nowrap">From LCSW to BCBA</span>
          </h2>

          <p className="font-normal leading-[1.6] max-w-[1100px] px-2 text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Every therapy license brings its own payer requirements. An LCSW needs supervised-hours records, a BCBA needs a
            full RBT roster, and an SLP needs ASHA certification verified at the source. Prime Therapy Billing&apos;s
            credentialing specialists know each discipline&apos;s checklist before your file opens. Applications go out complete
            the first time, which speeds up payer review and gets you in network sooner.
          </p>
        </div>

        {/* Three per row on desktop, two on tablets, one on phones. Equal-height rows keep all six cards the same size */}
        <div className="mx-auto max-w-[460px] md:max-w-none grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 auto-rows-fr gap-6">
          {CREDENTIALING_DISCIPLINES.map((item) => (
            <DisciplineCard key={item.id} item={item} />
          ))}
        </div>
        <div className="text-center mt-[30px]">
          <p className="font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">Tell us your discipline and licenses, and we&apos;ll map your fastest path onto panels.</p>
        </div>
      </div>
    </section>
  );
}
