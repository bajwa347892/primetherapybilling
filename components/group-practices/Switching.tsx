"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Eyebrow, H2, H3 } from "./shared";
import CtaBanner, { CTA_BUTTON_CLASS } from "./CtaBanner";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, formatPct } from "@/config/pricing";

const iconProps = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

type Step = { id: number; title: string; description: string; dayLabel: string; icon: ReactNode };

const STEPS: Step[] = [
  {
    id: 1,
    title: "Review and written rate",
    description: "We look at your clinicians, payers, offices, and open AR, then put your rate in writing within one business day.",
    dayLabel: "Step 1",
    icon: <img src="/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Review%20and%20written%20rate.webp" alt={altFromSrc("/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Review%20and%20written%20rate.webp")} aria-hidden="true" loading="lazy" decoding="async" className="object-contain" />,
  },
  {
    id: 2,
    title: "Access and roster check",
    description:
      "You sign a BAA and give us EHR and clearinghouse access. We confirm every clinician’s payer enrollment and NPI link to your tax ID, office by office.",
    dayLabel: "Step 2",
    icon: <img src="/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Access%20and%20roster%20check.webp" alt={altFromSrc("/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Access%20and%20roster%20check.webp")} aria-hidden="true" loading="lazy" decoding="async" className="object-contain" />,
  },
  {
    id: 3,
    title: "Payer setup",
    description: "We start ERA and EFT enrollment, load your fee schedules, and set the billing rules for each discipline in your group.",
    dayLabel: "Step 3",
    icon: <img src="/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Payer%20setup.webp" alt={altFromSrc("/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Payer%20setup.webp")} aria-hidden="true" loading="lazy" decoding="async" className="object-contain" />,
  },
  {
    id: 4,
    title: "Live claims",
    description: "Your first claims go out under Prime, and follow-up on any open AR starts the same week.",
    dayLabel: "Step 4",
    icon: <img src="/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Live%20claims.webp" alt={altFromSrc("/cards%20imgs/Group%20Practices/Switching%20to%20Prime/Live%20claims.webp")} aria-hidden="true" loading="lazy" decoding="async" className="object-contain" />,
  },
  {
    id: 5,
    title: "First clinician report",
    description: "Your first monthly report arrives, and a specialist walks you through it on a call.",
    dayLabel: "Step 5",
    icon: <img src="/cards%20imgs/Group%20Practices/Switching%20to%20Prime/First%20clinician%20report.webp" alt={altFromSrc("/cards%20imgs/Group%20Practices/Switching%20to%20Prime/First%20clinician%20report.webp")} aria-hidden="true" loading="lazy" decoding="async" className="object-contain" />,
  },
];

const PLATFORMS = ["Headway", "Alma", "Grow Therapy", "Prime"];
const COMPARISON: { row: string; values: string[] }[] = [
  { row: "Whose payer contracts", values: ["Headway’s, under its group NPI", "Alma’s, under its tax ID", "Grow’s", "Your group’s"] },
  {
    row: "What you pay",
    values: [
      "No subscription. $9.99 per session with clients found through its marketplace, rolling out by state",
      "$125 a month per clinician, or $95 a month billed annually",
      "Free to join",
      `${formatPct(BILLING_RATE_MIN)} to ${formatPct(BILLING_RATE_MAX)} of collections`,
    ],
  },
  { row: "Who sets your rates", values: ["Headway’s payer contracts", "Alma’s payer contracts", "Grow’s payer contracts", "Your contract with each payer"] },
  { row: "Pre-licensed associates", values: ["Pilot in New York and Texas only", "Fully licensed clinicians only", "Fully licensed clinicians only", "Wherever the payer allows"] },
  {
    row: "If you leave",
    values: ["Re-credential under your own tax ID", "Re-credential under your own tax ID", "Re-credential under your own tax ID", "Contracts stay with your group"],
  },
];

const EHRS = "TherapyNotes, SimplePractice, Valant, TheraNest, Tebra, WebPT, Prompt, Raintree, CentralReach, and Rethink";

// SECTION 7: HOW SWITCHING WORKS
export default function Switching() {
  // The step whose details show in the purple card; it advances on its own and jumps to any step that is clicked
  const [activeId, setActiveId] = useState(STEPS[0].id);
  const active = STEPS.find((s) => s.id === activeId) ?? STEPS[0];

  // Move to the next step every 3 seconds, looping back to the first; a click restarts the 3 seconds from the clicked step
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveId((id) => (id % STEPS.length) + 1);
    }, 3000);
    return () => clearTimeout(timer);
  }, [activeId]);

  return (
    <section id="switching" className="font-body scroll-mt-[110px] w-full bg-[#fbf6fa] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="mx-auto max-w-[900px] text-center">
          <div className="mb-4"><Eyebrow>Switching to Prime</Eyebrow></div>
          <H2 className="mb-4">How Switching Your Group&apos;s<br className="hidden sm:block" /> Billing to Prime Works, <span className="text-[#d95959]">From Review to First Report</span></H2>
          <p className="mx-auto max-w-[900px] text-[16px] leading-[1.5] text-[#591e60]">Group owners worry that switching billers will open a cash gap. A planned cutover prevents it, so no claim falls between the two billers, and clinicians keep working in the same EHR they use today.</p>
        </div>

        <ol className="relative mx-auto mt-10 grid max-w-[1320px] grid-cols-5 gap-4">
          <span className="absolute left-[10%] right-[10%] top-[106px] hidden h-[2px] bg-[#d95959] sm:block" aria-hidden="true" />
          {STEPS.map((step) => {
            const isActive = step.id === activeId;
            return <li key={step.id} className="relative flex flex-col items-center">
              <button type="button" onClick={() => setActiveId(step.id)} aria-expanded={isActive} aria-controls="switch-step-detail" aria-label={`Show step ${step.id}: ${step.title}`} className={`btn-plain no-btn-effect flex h-[78px] w-full max-w-[140px] items-center justify-center rounded-[12px] border border-[#e98585] shadow-[3px_4px_4px_rgba(0,0,0,0.22)] transition-colors [&_svg]:h-[72px] [&_svg]:w-[72px] [&_img]:h-[72px] [&_img]:w-[72px] bg-white text-[#d95959]`}>
                {step.icon}
              </button>
              <span className={`z-10 mt-3 flex h-8 w-8 items-center justify-center rounded-full font-heading text-[13px] font-bold text-white ring-4 ring-white ${isActive ? "bg-[#591e60]" : "bg-[#d95959]"}`}>{String(step.id).padStart(2, "0")}</span>
              <span className="mt-2 text-center font-heading text-[13px] font-extrabold leading-tight text-[#591e60]">{step.title}</span>
            </li>;
          })}
        </ol>

        <article id="switch-step-detail" aria-live="polite" className="mx-auto mt-5 flex min-h-[130px] max-w-[820px] items-center gap-5 rounded-[12px] bg-[#591e60] px-6 py-5 text-white sm:px-8">
          <div className="flex min-w-[105px] flex-col items-center border-r border-[#d95959]/70 pr-5 text-center">
            <span className="-my-1.5 [&_svg]:h-12 [&_svg]:w-12 [&_img]:h-12 [&_img]:w-12">{active.icon}</span>
            <strong className="mt-1 font-heading text-[26px] leading-none">{active.dayLabel}</strong>
          </div>
          <div key={active.id} className="animate-[fadeIn_0.25s_ease-out]">
            <H3 className="mb-2 text-[#e56e6e]">{active.title}</H3>
            <p className="text-[14px] leading-[1.4]">{active.description}</p>
          </div>
        </article>

        <div className="mx-auto mt-8 grid max-w-[1320px] grid-cols-1 gap-5 md:grid-cols-2">
          {["What Happens to Your Old AR", "Your EHR Stays the Same"].map((title, index) => (
            <article key={title} className="flex min-h-[145px] items-center gap-4 rounded-[12px] border-2 border-[#e98585] bg-white p-4 shadow-[3px_4px_4px_rgba(0,0,0,0.2)] sm:p-5">
              <div className="shrink-0 text-[#591e60]">
                <img src={`/cards%20imgs/Group%20Practices/Switching%20to%20Prime/${encodeURIComponent(title)}.webp`} alt={altFromSrc(`/cards%20imgs/Group%20Practices/Switching%20to%20Prime/${encodeURIComponent(title)}.webp`)} aria-hidden="true" width={44} height={44} loading="lazy" decoding="async" className="h-11 w-11 scale-[1.4] object-contain" />
              </div>
              <div><H3 className="mb-2 text-[16px] text-[#d95959]">{title}</H3><p className="text-[14px] leading-[1.5] text-[#222]">{index === 0 ? "We take over the open claims your previous biller left behind, at the same percentage as new claims. Claims closest to their timely filing limit get worked first, because those are the ones about to turn into write-offs. If your old contract includes a runout period, we coordinate the handoff so no claim falls between the two billers." : `We work inside the system you already use, including ${EHRS}. Your clinicians keep their logins and workflows, and nothing gets migrated. We bill for groups in all 50 states.`}</p></div>
            </article>
          ))}
        </div>

        {/* Platform comparison */}
        <div className="mt-12 sm:mt-14 flex flex-col">
          <H2 className="mb-3">Switching From Headway, Alma, or Grow</H2>
          {/* Fills its width instead of the site-wide balanced wrapping for paragraphs under an H2 */}
          <p className="max-w-[1100px] [text-wrap:wrap] text-[16px] md:text-[18px] leading-[1.6] text-gray-700 mb-8">
            Groups leaving a platform have one extra step. Platform payer contracts don&apos;t transfer, so each clinician gets credentialed under your group&apos;s own tax ID before the move. Here&apos;s how the setups compare as of November 2026.
          </p>

          {/* Phones (below 768px): each comparison row as its own card, so the whole comparison shows without sideways scrolling */}
          <div className="flex flex-col gap-4 md:hidden">
            {COMPARISON.map(({ row, values }) => (
              <div key={row} className="overflow-hidden rounded-[12px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
                <p className="font-heading bg-[#591e60] px-4 py-2.5 text-[16px] font-bold text-white">{row}</p>
                <dl className="flex flex-col">
                  {values.map((v, i) => (
                    <div key={PLATFORMS[i]} className="flex gap-3 px-4 py-3">
                      <dt className={`font-heading w-[96px] shrink-0 text-[14px] font-extrabold ${i === 3 ? "text-[#d95959]" : "text-[#591e60]"}`}>{PLATFORMS[i]}</dt>
                      <dd className={`text-[14px] leading-[1.5] ${i === 3 ? "font-bold text-[#591e60]" : "text-[#333333]"}`}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="hidden md:block w-full overflow-x-auto lg:overflow-x-hidden rounded-[12px] shadow-[0_4px_16px_rgba(89,30,96,0.07)]">
            <table className="w-full border-collapse text-left bg-white">
              <thead>
                <tr className="bg-[#591e60] text-white">
                  <th className="px-5 py-3" aria-label="Comparison" />
                  {PLATFORMS.map((p) => (
                    <th key={p} className={`font-heading text-[17px] font-bold px-5 py-3 ${p === "Prime" ? "bg-[#d95959]" : ""}`}>
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(({ row, values }) => (
                  <tr key={row} className="bg-white group relative transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 lg:hover:scale-[1.012] hover:bg-white hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]">
                    <th scope="row" className="font-heading px-5 py-4 text-[15px] font-extrabold text-[#591e60] align-top transition-colors duration-300 group-hover:text-[#d95959]">
                      {row}
                    </th>
                    {values.map((v, i) => (
                      <td
                        key={i}
                        className={`px-5 py-4 text-[15px] leading-[1.5] align-top ${
                          i === 3 ? "font-bold text-[#591e60]" : "text-[#333333]"
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[14px] text-gray-600">
            Platform details from Headway, Alma, and ChoosingTherapy, checked November 4, 2026. Platform terms change often.
          </p>

          {/* "See the full switching guide" links to /switch, which doesn't exist yet; add it beside the button once that page is live */}
          <CtaBanner
            className="mt-10"
            eyebrow="Free Consultation"
            button={<Link href="/contact-us" className={CTA_BUTTON_CLASS}>Get Group Practice Billing Services</Link>}
          >
            If Prime ever stops being the right fit, cancel with 30 days&apos; notice and{" "}
            <span className="text-[#d95959]">your data comes</span> with you.
          </CtaBanner>
        </div>
      </div>
    </section>
  );
}
