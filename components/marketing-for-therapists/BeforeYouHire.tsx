import CtaBanner from "@/components/group-practices/CtaBanner";
import { CallCtaActions } from "@/components/services/occupational-therapy/ui";
import { CONSULT_ANCHOR, Eyebrow, H2, Section } from "./shared";

const QUESTIONS = [
  {
    question: "Will you sign a BAA?",
    why: "Sharing patient data with a vendor that hasn't signed one breaks HIPAA.",
    good: "“Yes, before we see any patient data.”",
  },
  {
    question: "Who owns the website, ad accounts, and Google Business Profile?",
    why: "You keep everything if you switch vendors.",
    good: "“You do. We work inside your accounts.”",
  },
  {
    question: "Do you build campaigns from my payer list?",
    why: "Ads aimed at plans you're not in network with bring calls you can't bill.",
    good: "“Yes, targeting starts with your payers.”",
  },
  {
    question: "Where will tracking code run?",
    why: "HHS guidance says trackers on portals and booking pages can disclose PHI.",
    good: "“Never on intake or booking pages without a BAA.”",
  },
  {
    question: "How do you handle reviews and testimonials?",
    why: "Ethics codes limit asking current clients, and the FTC bans fake reviews.",
    good: "“Generic replies, no incentives, no current-client testimonials.”",
  },
  {
    question: "What do you report each month?",
    why: "Leads mean little until they book.",
    good: "“Calls, form leads, and booked first visits by channel.”",
  },
];

const COLUMNS = "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)]";

// SECTION 6: BEFORE YOU HIRE. Same scorecard design as the Group Practices page: one card, a numbered row per question.
export default function BeforeYouHire() {
  return (
    <Section id="before-you-hire" tint className="!pb-0">
      <div className="mb-3 sm:mb-4">
        <Eyebrow>Before You Hire</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        Hard Questions to Ask Any <span className="text-[#d95959]">Therapist Marketing Agency</span>
      </H2>
      <p className="max-w-[1100px] mt-[15px] mb-[30px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        Before you sign with any therapist marketing agency, ask the questions a billing team would ask. The answers show whether their campaigns will bring in patients you can see and bill.
      </p>

      <div className="w-full rounded-[12px] bg-white border border-[#ece3ee] shadow-[0_1px_2px_rgba(40,10,48,0.04),0_24px_60px_-20px_rgba(40,10,48,0.18)] overflow-hidden">
        <div className={`hidden lg:grid ${COLUMNS} gap-10 px-10 py-5 bg-[#591e60]`}>
          {["Question to ask", "Why it matters", "A good answer"].map((label) => (
            <p key={label} className="font-heading text-[14px] font-extrabold uppercase tracking-[0.14em] text-white">
              {label}
            </p>
          ))}
        </div>

        <ol>
          {QUESTIONS.map((row, i) => (
            <li key={row.question} className={`group grid grid-cols-1 ${COLUMNS} gap-4 lg:gap-10 px-5 sm:px-8 lg:px-10 py-2.5`}>
              <div className="flex items-start gap-4">
                <span className="shrink-0 w-11 h-11 rounded-full border border-[#591e60]/15 bg-white flex items-center justify-center font-heading text-[14px] font-bold text-[#591e60] transition-colors duration-300 group-hover:bg-[#591e60] group-hover:border-[#591e60] group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-[20px] font-bold leading-[1.3] tracking-tight text-[#591e60] pt-2">{row.question}</h3>
              </div>

              <div className="lg:pt-2">
                <p className="lg:hidden font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-[#591e60] mb-2">Why it matters</p>
                <p className="text-[16px] leading-[1.6] text-[#333333]">{row.why}</p>
              </div>

              <div>
                <p className="lg:hidden font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-[#591e60] mb-2">A good answer</p>
                <div className="flex items-start gap-3 rounded-[12px] rounded-tl-md bg-white px-4 py-3">
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#591e60] text-white flex items-center justify-center" aria-hidden="true">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 4.5 4.5L19 7" />
                    </svg>
                  </span>
                  <p className="text-[16px] leading-[1.6] text-[#3d2e42] italic">{row.good}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <CtaBanner className="mt-10" eyebrow="Free Consultation" aside={<CallCtaActions button="Book My Marketing Consult" href={CONSULT_ANCHOR} />}>
        Ask us these same six questions on a consult call, and <span className="text-[#d95959]">judge our answers</span> the same way.
      </CtaBanner>
    </Section>
  );
}
