import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import ProcessAccordion from "./ProcessAccordion";

type Step = {
  title: string;
  paragraphs: string[];
  youGet: string;
  stallPoint: string;
  // Line-icon paths (24 x 24) shown in the step's ring
  icon: string[];
};

const STEPS: Step[] = [
  {
    title: "Map Your Launch",
    paragraphs: [
      "One intake call covers your license, state, opening date, and the plans your future clients carry. Before any application goes in, Prime checks which commercial panels are open for your license and area. Our team also decides whether each payer should credential you individually or under the practice, then sets the filing order.",
    ],
    youGet: "A written launch plan with your payer order and expected timelines.",
    stallPoint: "Applying to a plan whose panel is closed in your area.",
    icon: ["M9 20l-5.5-2.5V4L9 6.5m0 13.5 6-2.5M9 20V6.5m6 11 5.5 2.5V6.5L15 4m0 13.5V4M9 6.5 15 4"],
  },
  {
    title: "Build the File",
    paragraphs: [
      "Your part is a short document list: license, malpractice certificate, degree or certification, a W-9, and a bank letter for direct deposit. PMHNPs add a DEA registration. From those papers, Prime builds your entity, EIN, NPIs, and CAQH profile, and checks that every name and address matches across all of them.",
    ],
    youGet: "Active NPIs and an attested CAQH profile with payer access granted.",
    stallPoint: "A practice address on the NPI that differs from CAQH or the license.",
    icon: ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z", "m9 13 2 2 4-4"],
  },
  {
    title: "File and Follow Up",
    paragraphs: [
      "Medicare goes through PECOS, Medicaid through the state portal and then each managed care plan, and commercial plans through CAQH or their own portals. Prime logs every reference number and follows up with each payer on a set schedule. Fast replies matter, since Medicare can reject an application when requested information isn't returned within 30 days.",
    ],
    youGet: "A status update on every payer, with reference numbers and next follow-up dates.",
    stallPoint:
      "A payer request sitting unanswered in an inbox. New PT practices also get a Medicare site visit, so the office has to be open during posted hours with visible signage.",
    icon: ["M6 12 3.3 3.1A59.8 59.8 0 0 1 21.5 12 59.8 59.8 0 0 1 3.3 20.9L6 12Zm0 0h7.5"],
  },
  {
    title: "Contract and Connect",
    paragraphs: [
      "Approval letters come first, and billing still waits on four pieces from each commercial plan: the signed agreement, your effective date, your fee schedule, and your in-network listing. Prime confirms all four, then loads that payer into your EHR and clearinghouse and enrolls it for ERA and EFT.",
    ],
    youGet: "A go-live date for each payer that you can schedule clients against.",
    stallPoint: "Claims sent before the contract's effective date.",
    icon: ["M13.2 8.8a4.5 4.5 0 0 1 1.2 7.2l-4.5 4.5a4.5 4.5 0 0 1-6.4-6.4l1.8-1.7", "M10.8 15.2a4.5 4.5 0 0 1-1.2-7.2l4.5-4.5a4.5 4.5 0 0 1 6.4 6.4l-1.8 1.7"],
  },
  {
    title: "Go Live and Audit",
    paragraphs: [
      "As each payer goes live, Prime releases the claims on hold and audits your first claims for NPI, taxonomy, place of service, and modifiers before they're sent. The first remittances get reviewed line by line, so a setup error gets fixed before the next batch repeats it.",
    ],
    youGet: "A direct handoff into Prime's monthly billing, or to your in-house team.",
    stallPoint: "One setup error copied across a month of claims.",
    icon: ["M12 2.5 4.5 5.5v6c0 4.6 3.2 8.6 7.5 10 4.3-1.4 7.5-5.4 7.5-10v-6L12 2.5Z", "m8.5 12 2.5 2.5 4.5-5"],
  },
];

// Illustration for each step's open card, in step order; paste each link in, until then a dashed slot holds its place
const STEP_IMAGES = [
  "/cards%20imgs/practice%20startup/Launch%20Timeline/Map%20Your%20Launch%20(2).webp",
  "/cards%20imgs/practice%20startup/Launch%20Timeline/Build%20the%20File%20(2).webp",
  "/cards%20imgs/practice%20startup/Launch%20Timeline/File%20and%20Follow%20Up%20(2).webp",
  "/cards%20imgs/practice%20startup/Launch%20Timeline/Contract%20and%20Connect%20(2).webp",
  "/cards%20imgs/practice%20startup/Launch%20Timeline/Go%20Live%20and%20Audit%20(2).webp",
];

const DENIAL_HEADERS = ["Denial Code", "Denial", "How Prime Prevents It"];

const DENIAL_CODES = [
  { code: "CARC B7", title: "Not Eligible on That Date", line: "Each payer's effective date gets confirmed before any claim dated to it goes out." },
  { code: "CARC 242", title: "Out of Network", line: "Claims wait until each clinician shows as in network with that plan." },
  {
    code: "CARC 16, RARC N290",
    title: "Rendering Provider Missing or Invalid",
    line: "Every claim's rendering NPI is matched to the clinician the payer credentialed.",
  },
  {
    code: "CARC 109",
    title: "Wrong Payer",
    line: "Prime confirms the right plan, including Medicaid managed care and behavioral health carve-outs.",
  },
  { code: "CARC 29", title: "Filed Too Late", line: "Each payer's filing limit is tracked while held claims wait on approval." },
];

// SECTION 4: PROCESS
// The five steps as a hover accordion on the light band (see ProcessAccordion): one open white card with its number,
// illustration, title, description and the "You get" and "Stall point we catch" lines, the other steps as purple strips.
// Below it, the five denial codes in the shared table design.
export default function Process() {
  return (
    <section className={`font-body relative w-full ${SECTION_PADDING} overflow-hidden bg-[#fbf6fa]`}>
      <div className="relative max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Launch Timeline"
          heading={
            <>
              How Your <Accent>Therapy Practice Launch</Accent> Runs, Step by Step
            </>
          }
          intro="Prime Therapy Billing runs every practice launch in five steps, in the order payers check your file. Each step shows the work our team does and the stall point we catch before it costs you weeks."
        />

        <ProcessAccordion steps={STEPS.map(({ title, paragraphs, youGet, stallPoint }, index) => ({ title, paragraphs, youGet, stallPoint, image: STEP_IMAGES[index] ?? "" }))} />

        {/* Denial codes this process prevents, in the site's shared table design (same as the discipline table on this
            page): a table on tablets and desktop, one stacked card per denial on phones */}
        <div className="mt-[30px]">
          <h3 className="text-center font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
            Five New-Practice Denials This Process Is Built to Prevent
          </h3>

          <div className="mt-8 hidden md:block">
            <DataTable plain lastColumnBold={false} headers={DENIAL_HEADERS} rows={DENIAL_CODES.map((item) => [item.code, item.title, item.line])} />
          </div>

          <ul className="mt-8 flex flex-col gap-6 md:hidden">
            {DENIAL_CODES.map((item) => (
              <li key={item.code} className="overflow-hidden rounded-[12px] border border-[#591e60]/15 bg-white shadow-[0_8px_24px_rgba(89,30,96,0.08)]">
                <p className="bg-[#591e60] px-5 py-3.5 font-heading text-[20px] font-bold leading-[1.3] text-white">{item.code}</p>
                <dl className="flex flex-col gap-4 px-5 py-4 text-[16px] leading-[1.5] text-[#333]">
                  <div>
                    <dt className="font-heading text-[14px] font-bold text-[#591e60]">{DENIAL_HEADERS[1]}</dt>
                    <dd className="mt-1">{item.title}</dd>
                  </div>
                  <div>
                    <dt className="font-heading text-[14px] font-bold text-[#591e60]">{DENIAL_HEADERS[2]}</dt>
                    <dd className="mt-1">{item.line}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
