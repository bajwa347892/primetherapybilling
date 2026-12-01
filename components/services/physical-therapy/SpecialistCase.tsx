import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { COMPANY_STATS } from "@/config/stats";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

type SpecialistNote = {
  id: number;
  title: string;
  description: string;
  // Horizontal position of the pin on the note's top edge, and which way its needle leans
  pin: string;
  pinFlipped: boolean;
};

// SECTION 4: THE SPECIALIST CASE
export default function SpecialistCase() {
  // --- [DATA: SECTION 4 - SPECIALIST NOTES] ---
  // Confirmed facts only: therapy-only billing, dedicated account manager, 24-hour credentialing filing once documents
  // are complete, rate from BILLING_RATE_MIN with $0 setup, old AR from a previous biller worked at the same rate.
  // Topics are chosen so they don't repeat the Services cards (units, KX/CQ, workers' comp and auto live there).
  const specialistNotes: SpecialistNote[] = [
    {
      id: 1,
      title: "PT Specialists on<br />Your Account",
      description:
        "Your claims go to billers who work PT accounts every day, so the 8‑minute rule and Medicare modifiers are routine for them. When a denial comes back, someone who has seen that code before handles the fix.",
      pin: "50%",
      pinFlipped: false,
    },
    {
      id: 2,
      title: "One Contact Who<br />Knows Your Clinic",
      description:
        "A dedicated account manager learns your clinic's payer mix and follows up on open claims until they pay. You reach the same person every time, so nothing has to be explained twice.",
      pin: "50%",
      pinFlipped: false,
    },
    {
      id: 3,
      title: "New PTs Credentialed In‑House",
      description:
        "Hiring another PT? The same team handles payer credentialing and files each application within 24 hours of getting your new hire's complete paperwork. That clinician starts treating insured patients sooner.",
      pin: "50%",
      pinFlipped: false,
    },
    {
      id: 4,
      title: `From ${formatPct(BILLING_RATE_MIN)} With<br />$0 to Start`,
      description:
        "One percentage covers verification, prior authorizations, appeals, and monthly reporting, with no setup fee. Claims left by a previous biller get worked at that same rate once you switch.",
      pin: "50%",
      pinFlipped: false,
    },
  ];

  return (
    <section className="font-body w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Why Prime Therapy Billing
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-center text-[#591e60] max-w-[1100px]">
          Experienced <span className="text-[#d95959]">Physical Therapy Billing Specialists</span> Who Know How PT Gets&nbsp;Paid
        </h2>

        <p className="text-center leading-[1.6] max-w-[1260px] font-normal px-2 text-[18px] mt-[15px] mb-[30px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          Prime Therapy Billing handles claims for therapy practices only, and physical therapy is one of its core specialties.
          The people working your claims already know how PT payers review unit counts and plans of care. More than{" "}
          {COMPANY_STATS.practices.replace("+", "")} therapy practices rely on that experience, and the four points below show what it
          brings your&nbsp;clinic.
        </p>

        {/* Four pinned notes, level and the same height (auto-rows-fr).
            - Under 700px: one column, with room between notes for each pin.
            - 700px to 1423px: a 2 x 2 board held to 700px wide so the notes sit together.
            - 1424px up (the first width where four columns give each note its full 310px): one row. */}
        <div className="w-full max-w-[1320px] min-[700px]:max-[1424px]:max-w-[700px] grid grid-cols-1 min-[700px]:grid-cols-2 min-[1424px]:grid-cols-4 auto-rows-fr gap-x-6 gap-y-12 justify-items-center items-stretch">
          {specialistNotes.map((note) => (
            <div
              key={note.id}
              className={`relative w-full max-w-[310px] h-full flex flex-col bg-white rounded-[12px] p-3.5 pb-4 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.3),0_4px_10px_rgba(0,0,0,0.12)] transition-[translate] duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
            >
              {/* Pin on the top edge */}
              <svg
                viewBox="0 0 46 52"
                aria-hidden="true"
                className="absolute -top-5 w-[46px] h-[52px] pointer-events-none drop-shadow-[5px_6px_4px_rgba(0,0,0,0.35)]"
                style={{ left: note.pin, transform: `translateX(-50%)${note.pinFlipped ? " scaleX(-1)" : ""}` }}
              >
                <defs>
                  <radialGradient id={`pin-head-${note.id}`} cx="38%" cy="32%" r="75%">
                    <stop offset="0%" stopColor="#ee7f7f" />
                    <stop offset="55%" stopColor="#d95959" />
                    <stop offset="100%" stopColor="#b84343" />
                  </radialGradient>
                  <linearGradient id={`pin-needle-${note.id}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2a2a31" />
                    <stop offset="55%" stopColor="#5a5a66" />
                    <stop offset="100%" stopColor="#1f1f25" />
                  </linearGradient>
                </defs>
                {/* Needle: thick where it leaves the head, a little shorter than the head is wide, tapering to a sharp point */}
                <path d="M20.6 23.6 27.4 28.6 10.5 49Z" fill={`url(#pin-needle-${note.id})`} />
                {/* Head, with a white crescent glint along its upper-left edge */}
                <circle cx="29" cy="16" r="14" fill={`url(#pin-head-${note.id})`} />
                <path d="M18.4 13.2A11 11 0 0 1 31.8 5.4 40 40 0 0 0 18.4 13.2Z" fill="#ffffff" opacity="0.95" />
              </svg>

              {/* Tall enough for two lines so the panels start level */}
              <h3
                className="font-heading text-[22px] font-extrabold text-[#d95959] leading-[1.2] tracking-tight text-center min-h-[2.5em] flex items-center justify-center pt-5 pb-3 box-content -mx-1.5"
                dangerouslySetInnerHTML={{ __html: note.title }}
              />

              <div className="flex-1 bg-[#f4edf5] rounded-[12px] px-5 py-6">
                <p className="text-[#333333] text-[16px] leading-[1.6] font-normal">
                  {note.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[360px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Connect Me With a PT Billing Specialist
          </Link>
        </div>
      </div>
    </section>
  );
}
