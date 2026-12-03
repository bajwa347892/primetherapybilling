import { SECTION_PADDING, SectionHeader, Accent, ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { BEFORE_APPROVAL_ID } from "./constants";

const CARDS: { title: string; text: string }[] = [
  {
    title: "Medicare's 30-Day Window",
    text: "Medicare sets your effective date at the later of your filing date or the date you started seeing patients at that location. In most cases, claims can reach back 30 days before that date. Prime times your filing so your early sessions fall inside the window.",
  },
  {
    title: "Commercial Sessions in the Gap",
    text: "Most commercial plans won't pay for sessions before the contract's effective date, and retro coverage is rare. Prime flags every session that falls in that gap. Each one can then be billed as self-pay or out-of-network, so it doesn't head to a likely denial.",
  },
  {
    title: "Self-Pay With Good Faith Estimates",
    text: "Clients paying out of pocket are owed a Good Faith Estimate under the No Surprises Act. It's due within one business day for a visit booked 3 to 9 business days out, or within three for a visit booked 10 or more out. Prime builds the estimate template and the notice your website needs.",
  },
  {
    title: "Superbills for Out-of-Network Benefits",
    text: "Some clients carry out-of-network benefits and can submit sessions to their own plan. Prime sets up a superbill with your NPI, taxonomy, diagnosis, and CPT codes, so those clients can file for reimbursement while your applications are still pending. What their plan pays back depends on their coverage.",
  },
];

// SECTION 7: BEFORE APPROVAL (anchor target of the FAQ link)
// On the light lilac band: a 2 x 2 grid of white cards (one column on phones), each with a purple border, a thick purple bar along
// the top and centred text; then the policy as a full-width card in the same style in coral, and a text link to the hero form.
export default function BeforeApproval() {
  return (
    <section id={BEFORE_APPROVAL_ID} className={`scroll-mt-24 font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="While You Wait"
          heading={
            <>
              Seeing Clients <Accent>Before Insurance Approval</Accent>, Done the Safe Way
            </>
          }
          intro="Application time doesn't have to mean an empty schedule. You can usually see clients while enrollments are pending, and how those sessions get billed depends on the payer. Prime sets up the right path for each one before your first appointment."
        />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="relative flex flex-col overflow-hidden rounded-[12px] border-2 border-[#591e60] bg-white px-6 pb-6 pt-8 text-center transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(89,30,96,0.55)] sm:px-10"
            >
              {/* Thick purple bar along the top edge */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[#591e60]" />
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{card.title}</h3>
              <p className="mx-auto mt-2 max-w-[560px] text-[16px] leading-[1.6] text-[lab(27.1134_-0.956401_-12.3224)]">{card.text}</p>
            </li>
          ))}
        </ul>

        {/* Policy card: same style as the cards above, in coral, full width with its text on the left */}
        <div className="relative mx-auto mt-6 max-w-[1040px] overflow-hidden rounded-[12px] border-2 border-[#d95959] bg-white px-6 pb-6 pt-8 sm:px-10">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[#d95959]" />
          <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">One Rule Prime Won&apos;t Bend</h3>
          <p className="mt-2 text-[16px] leading-[1.6] text-[lab(27.1134_-0.956401_-12.3224)]">
            No claim goes out under another clinician&apos;s NPI to cover the gap, even when a payer&apos;s rules might allow it.
            Every claim names the clinician who actually saw the client, which keeps your launch clean if a payer ever audits it.
          </p>
        </div>

        <p className="mt-8 text-center text-[16px] md:text-[18px] leading-[1.6]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Opening before your contracts land?{" "}
          <a href={`#${ASSESSMENT_FORM_ID}`} className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
            Ask a Specialist About Your Opening Date →
          </a>
        </p>
      </div>
    </section>
  );
}
