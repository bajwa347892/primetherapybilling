import type { ReactNode } from "react";
import { CoralButton, Eyebrow, H2 } from "./shared";

const iconProps = {
  width: 34,
  height: 34,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ICONS: Record<string, ReactNode> = {
  document: (
    <svg {...iconProps}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 12h6M9 15h6M9 18h4" />
    </svg>
  ),
  calendar: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2M15 17h2" />
    </svg>
  ),
  shieldDoc: (
    <svg {...iconProps}>
      <path d="M13 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l4 4v4" />
      <path d="M8 8h5M8 12h6M8 16h3" />
      <path d="M18 13l3 1.2v2.6c0 2-1.3 3.4-3 4.2-1.7-.8-3-2.2-3-4.2v-2.6z" />
      <path d="M16.6 17.2l1 1 1.8-1.9" />
    </svg>
  ),
  users: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="18.5" cy="10" r="2.2" />
      <path d="M7 20v-1a5 5 0 0 1 10 0v1M2 19.5v-.5a3.5 3.5 0 0 1 4-3.4M22 19.5v-.5a3.5 3.5 0 0 0-4-3.4" />
    </svg>
  ),
  exit: (
    <svg {...iconProps}>
      <path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8" />
      <path d="M11 12h10M17 8l4 4-4 4" />
    </svg>
  ),
  check: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.7 2.7L16 9.8" />
    </svg>
  ),
};

const BLOCKS = [
  {
    tag: "Joining",
    title: "When a New Clinician Starts Before Credentialing Is Done",
    icons: ["document", "calendar", "shieldDoc"],
    images: ["/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Joining%201%20-%20Credentialing%20Wait.webp","/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Joining%202%20-%20Medicare%20Effective%20Date.webp","/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Joining%203%20-%20Backdated%20Approvals.webp"],
    paragraphs: [
      "A new clinician can’t bill most payers under their own NPI until each payer approves them. Commercial approvals commonly take 60 to 120 days. Billing those visits under the owner’s NPI creates a bigger problem. At most commercial payers, it misstates who rendered the service, and auditors look for exactly that.",
      "What works depends on the payer. Medicare sets the effective date from the day it receives a complete application, then allows billing up to 30 days before that. That’s why we file the Medicare enrollment and reassignment within 30 days of a clinician’s start date.",
      "Some commercial payers backdate approval to the application date, and we hold those claims until approval posts. Where a payer won’t backdate, we help you book that clinician with patients whose plans have already approved them. Medicare incident-to billing only fits narrow cases, such as an established patient with a plan of care from the billing physician.",
    ],
  },
  {
    tag: "Leaving",
    title: "When a Clinician Leaves but Stays on Your Payer Files",
    icons: ["users", "exit", "check"],
    images: ["/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Leaving%201%20-%20Reassignment%20Deadline.webp","/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Leaving%202%20-%20Unfiled%20Departure.webp","/cards%20imgs/Group%20Practices/Where%20groups%20lose%20money/Leaving%203%20-%20Confirmed%20Last%20Day.webp"],
    paragraphs: [
      "When a clinician leaves, Medicare expects the reassignment to your group ended, generally within 90 days. The window drops to 30 days if that clinician was an owner or managing employee. Commercial payers need a roster change too, often with 30 days’ notice under the contract.",
      "In many groups, nobody files anything. Claims dated after the clinician’s last day then misstate the rendering provider, and the payer can take that money back months later. An open reassignment also keeps your group tied to their Medicare enrollment, which can stall their start at the next practice.",
      "We start every filing on the confirmed last day and track each payer until it confirms the removal. Any claim dated after that day stops before it goes out.",
    ],
  },
];

// Card colours: site purple for joining, coral for leaving
const THEMES = [
  {
    border: "border-[#591e60]",
    tag: "bg-[#591e60] text-white",
    divider: "bg-[#d95959]",
    rowLine: "border-[#591e60]/25",
    dot: "bg-[#591e60]",
  },
  {
    border: "border-[#f07878]",
    tag: "bg-[#ff7b7b] text-[#3d1242]",
    divider: "bg-[#d95959]",
    rowLine: "border-[#b48cdc]/50",
    dot: "bg-[#ff7b7b]",
  },
];

// SECTION 5: JOINS AND EXITS
export default function JoinsExits() {
  return (
    <section id="group-problems" className="font-body scroll-mt-[110px] w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-3 sm:mb-4">
          <Eyebrow onTint>Where groups lose money</Eyebrow>
        </div>
        <H2 className="text-center max-w-[1000px] mb-3 sm:mb-4">
          What Happens to Billing When a Clinician <span className="text-[#d95959]">Joins or Leaves</span> Your Group
        </H2>
        <p className="max-w-[1100px] text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6] mb-10 sm:mb-14">
          Hiring and turnover are normal for a therapy group. The billing damage comes from the weeks around them, when nobody owns the payer paperwork. Both gaps are predictable, so both can be planned before they cost you.
        </p>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {BLOCKS.map((block, i) => {
            const t = THEMES[i];
            return (
              // White card with a glowing outline, slanted tag, purple title and icon rows
              <article
                key={block.title}
                className={`relative h-full rounded-[12px] border-2 bg-white p-6 sm:p-8 ${t.border}`}
              >
                {/* Small dots sitting on the outline, as in the mockup */}
                <span className={`absolute -top-[7px] right-[38%] w-3 h-3 rounded-full ${t.dot}`} aria-hidden="true" />
                <span className={`absolute -bottom-[7px] left-[30%] w-3 h-3 rounded-full ${t.dot}`} aria-hidden="true" />

                <span className={`inline-block -skew-x-12 rounded-md px-5 py-2 mb-4 ${t.tag}`}>
                  <span className="inline-block skew-x-12 font-heading text-[18px] font-extrabold uppercase tracking-wide leading-none">
                    {block.tag}
                  </span>
                </span>
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] mb-6">{block.title}</h3>

                <div>
                  {block.paragraphs.map((p, j) => (
                    <div
                      key={p.slice(0, 24)}
                      className={`flex items-start gap-4 sm:gap-5 py-5 first:pt-0 last:pb-0 ${j > 0 ? `border-t ${t.rowLine}` : ""}`}
                    >
                      <span className="shrink-0 w-16 h-16 sm:w-[72px] sm:h-[72px] text-[#591e60] flex items-center justify-center">
                        <img src={block.images[j]} alt="" aria-hidden="true" width={64} height={64} className="h-14 w-14 object-contain sm:h-16 sm:w-16" />
                      </span>
                      <span className={`shrink-0 self-stretch w-[2px] rounded-full ${t.divider}`} aria-hidden="true" />
                      <p className="text-[16px] leading-[1.6] text-[#333333]">{p}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[18px] md:text-[20px] font-heading font-bold text-[#591e60] max-w-[900px]">
          Plan the start and close the exit, and neither one turns into a write-off.
        </p>

        {/* Same banner design as the home page pricing banner: corner circles, centred statement, button in place of the pills */}
        <div className="mt-8 relative isolate w-full max-w-[1040px] mx-auto overflow-hidden bg-[#591e60] text-white rounded-[16px] px-8 md:px-14 py-10 md:py-[60px] shadow-lg flex flex-col items-center">
          {[
            "left-[-6px] top-[7%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "left-[16px] top-[30%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "left-[7px] top-[58%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "left-[-3px] top-[84%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
            "right-[-6px] top-[9%] h-[18px] w-[18px] bg-[#d95959] opacity-85",
            "right-[14px] top-[36%] h-[10px] w-[10px] bg-[#c79bcc] opacity-80",
            "right-[6px] top-[64%] h-[6px] w-[6px] bg-[#f5a5a5] opacity-90",
            "right-[-3px] top-[88%] h-[15px] w-[15px] bg-[#c79bcc] opacity-75",
          ].map((dot) => (
            <span key={dot} aria-hidden="true" className={`pointer-events-none absolute -translate-y-1/2 rounded-full md:hidden ${dot}`} />
          ))}
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-24 md:block">
            <circle cx="14" cy="22" r="14" fill="#d95959" opacity=".85" />
            <circle cx="54" cy="42" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="24" cy="104" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="10" cy="169" r="11" fill="#c79bcc" opacity=".75" />
          </svg>
          <svg aria-hidden="true" focusable="false" viewBox="0 0 96 192" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-24 md:block">
            <circle cx="82" cy="26" r="14" fill="#d95959" opacity=".85" />
            <circle cx="44" cy="64" r="8" fill="#c79bcc" opacity=".8" />
            <circle cx="72" cy="126" r="4" fill="#f5a5a5" opacity=".9" />
            <circle cx="86" cy="171" r="11" fill="#c79bcc" opacity=".75" />
          </svg>
          <div className="relative z-10 flex flex-col items-center text-center min-w-0">
            <p className="text-[20px] font-heading font-bold leading-[1.3] text-white mb-5 md:max-w-[820px]">
              Have a new hire starting or a clinician leaving soon? Send us the date and your payer list, and{" "}
              <span className="text-[#f5a5a5]">we&apos;ll map every filing before it&apos;s due.</span>
            </p>
            <CoralButton href="/contact-us">Talk to Our Credentialing Team</CoralButton>
          </div>
        </div>
      </div>
    </section>
  );
}
