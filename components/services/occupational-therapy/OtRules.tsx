import type { ReactNode } from "react";
import { SECTION_PADDING, SectionHeader, Accent } from "./ui";
import DarkSectionBg from "@/components/DarkSectionBg";

const UNIT_TABLE = [
  { minutes: "8 to 22", units: 1 },
  { minutes: "23 to 37", units: 2 },
  { minutes: "38 to 52", units: 3 },
  { minutes: "53 to 67", units: 4 },
];

// Modifier rule card: white number circle over a title pill, wrapped in a thin white outline that
// runs from a coral dot across the head, curves into the body box and ends at a white dot.
function ModifierRule({ n, title, text }: { tag?: string; n?: number; title: string; text: string; graphic?: ReactNode }) {
  return (
    <article className="relative flex h-full flex-col">
      {/* Head: outline top, right and bottom, coral dot at its start */}
      <div className="relative py-3">
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[42px] right-0 rounded-r-[28px] border-[1.5px] border-l-0 border-white"
        />
        {/* hides the head's bottom line where the body's rounded corner takes over */}
        <span aria-hidden="true" className="absolute bottom-0 left-[40px] h-[2px] w-[28px] bg-[#591e60]" />
        <span
          aria-hidden="true"
          className="absolute left-[42px] top-0 h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d95959]"
        />
        <div className="relative flex min-h-[84px] items-center">
          <div className="ml-[42px] mr-[14px] flex min-h-[72px] flex-1 items-center justify-center rounded-[12px] bg-[#7d3470] py-3 pl-[56px] pr-4">
            <h3 className="font-heading text-center text-[22px] font-bold leading-[1.25] tracking-tight text-white">{title}</h3>
          </div>
          <div className="absolute left-0 top-1/2 flex h-[84px] w-[84px] -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)]">
            <span className="font-heading text-[36px] font-bold leading-none text-[#d95959]">{String(n).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      {/* Body: outline box whose right edge only shows below the white dot */}
      <div className="relative -mt-[1.5px] ml-[42px] mr-[28px] flex-1 rounded-[12px] rounded-tr-none border-[1.5px] border-white px-5 pt-6 pb-5">
        <span aria-hidden="true" className="absolute right-[-3px] top-0 bottom-[20px] w-[4.5px] bg-[#591e60]" />
        <span
          aria-hidden="true"
          className="absolute bottom-[13px] right-[-7.75px] h-[14px] w-[14px] rounded-full bg-white"
        />
        <p className="text-[16px] leading-[1.6] text-white xl:text-justify">{text}</p>
      </div>
    </article>
  );
}

// SECTION 5: OT RULES WE GET RIGHT
// Flat purple stage: the 8-minute rule as text beside a white unit chart, then the three Medicare
// modifier rules as gradient cards with a coral top bar.
export default function OtRules() {
  return (
    <section className={`font-body relative w-full ${SECTION_PADDING} text-white overflow-hidden bg-[#591e60] isolate`}>
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="relative max-w-[1320px] mx-auto">
        <SectionHeader
          dark
          eyebrow="OT Billing Rules"
          heading={
            <>
              Four Specialized <Accent>OT Rules</Accent> We Check on Every Claim
            </>
          }
          intro="OT claims follow their own Medicare rules, and general billers often treat them like PT claims with a different label. These four rules decide whether an OT claim pays correctly, and each one gets checked before a claim goes out."
        />

        {/* Rule 1: text beside the unit chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-12">
          <div className="lg:ml-5 lg:max-w-[580px]">
            {/* "01" number circle above the heading, the same circle the three cards below use */}
            <div
              aria-hidden="true"
              className="mb-4 flex h-[84px] w-[84px] items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)]"
            >
              <span className="font-heading text-[36px] font-bold leading-none text-[#d95959]">01</span>
            </div>
            <h3 className="font-heading text-[22px] font-bold leading-[1.25] tracking-tight text-[#d95959]">
              OT Billing Units and the 8-Minute Rule
            </h3>
            <p className="mt-3 text-[16px] leading-[1.6] text-white">
              Timed OT codes are billed from the minutes documented in the note, using Medicare&apos;s 8-minute rule. Some
              commercial payers count units per code instead, and those claims follow each payer&apos;s own method.
            </p>
          </div>

          <div className="w-full lg:max-w-[580px] lg:justify-self-end rounded-[12px] bg-white p-5 sm:p-7 text-[#591e60] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.5)]">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-b border-[#591e60] pb-2">
              <span className="font-heading text-[15px] sm:text-[16px] font-semibold text-[#d95959]">Total timed minutes</span>
              <span className="font-heading text-[15px] sm:text-[16px] font-semibold text-[#d95959]">Billable units</span>
            </div>
            <ul className="mt-2 flex flex-col">
              {UNIT_TABLE.map((row) => (
                <li key={row.minutes} className="grid grid-cols-[96px_minmax(0,1fr)_32px] sm:grid-cols-[120px_minmax(0,1fr)_40px] items-center gap-3 sm:gap-4 py-3">
                  <span className="text-[15px] font-semibold text-[#333333]">{row.minutes}</span>
                  <span className="grid grid-cols-4 gap-3" aria-hidden="true">
                    {[1, 2, 3, 4].map((block) => (
                      <span
                        key={block}
                        className={`h-1.5 rounded-full ${block <= row.units ? "bg-gradient-to-r from-[#591e60] to-[#a2588f]" : "bg-[#591e60]/[0.08]"}`}
                      />
                    ))}
                  </span>
                  <span className="font-heading text-right text-[18px] font-bold text-[#591e60]">{row.units}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 mx-auto grid max-w-[680px] grid-cols-1 gap-6 xl:max-w-none xl:grid-cols-3">
          {/* Rules 2 to 4: one centred column up to 1280px (three across would leave each card only a few words per line) */}
          <ModifierRule
            tag="GO"
            n={2}
            title="GO Modifier on Every Medicare Line"
            text="GO tells Medicare the service falls under an OT plan of care. It goes on every OT line, whether an OT or an OTA delivered it. PT uses GP, and speech therapy uses GN."
            graphic={
              <div className="grid grid-cols-3 gap-2 text-center" aria-hidden="true">
                {[
                  { code: "GO", label: "OT", on: true },
                  { code: "GP", label: "PT", on: false },
                  { code: "GN", label: "Speech", on: false },
                ].map((item) => (
                  <div
                    key={item.code}
                    className={`rounded-xl px-2 py-2.5 border ${item.on ? "bg-white text-[#591e60] border-white" : "border-white/15 text-white/60"}`}
                  >
                    <span className="font-heading block text-[18px] font-black leading-none">{item.code}</span>
                    <span className="mt-1 block text-[12px] font-semibold uppercase tracking-wider">{item.label}</span>
                  </div>
                ))}
              </div>
            }
          />

          <ModifierRule
            tag="CO"
            n={3}
            title="CO When OTA Time Passes 10%"
            text="Medicare requires CO alongside GO once an OTA delivers over 10% of a service, and that line is paid 15% below the full fee schedule amount. This is Medicare's 10% de minimis rule. PT's version is CQ, and the two can't be swapped. The minute split gets checked on every line an OTA touched."
            graphic={
              <div className="space-y-3" aria-hidden="true">
                <div>
                  <div className="flex justify-between text-[12px] font-semibold uppercase tracking-wider text-white/60">
                    <span>OTA share of service</span>
                    <span className="text-[#f2b1b1]">10%</span>
                  </div>
                  <div className="relative mt-1.5 h-2.5 rounded-full bg-white/10">
                    <span className="absolute inset-y-0 left-0 w-[10%] rounded-full bg-[#d95959]" />
                    <span className="absolute -top-1 bottom-[-4px] left-[10%] w-[2px] bg-white" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[12px] font-semibold uppercase tracking-wider text-white/60">
                    <span>Fee schedule paid</span>
                    <span className="text-white">85%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-white/10">
                    <span className="block h-full w-[85%] rounded-full bg-gradient-to-r from-white/70 to-white" />
                  </div>
                </div>
              </div>
            }
          />

          <ModifierRule
            tag="KX"
            n={4}
            title="KX Threshold Tracking"
            text="Medicare's yearly OT KX threshold is $2,480 in 2026, rising to $2,540 in 2027, and it's separate from the combined PT and SLP threshold. Past it, claims need KX. Each patient's running total gets tracked, so KX goes on the first claim that crosses it."
            graphic={
              <div className="flex items-center gap-3" aria-hidden="true">
                <div className="flex-1 rounded-xl border border-white/15 px-4 py-2.5">
                  <span className="block text-[12px] font-semibold uppercase tracking-wider text-white/60">2026</span>
                  <span className="font-heading block text-[22px] font-extrabold text-white">$2,480</span>
                </div>
                <svg className="h-5 w-5 shrink-0 text-[#f2b1b1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
                <div className="flex-1 rounded-xl bg-white px-4 py-2.5 text-[#591e60]">
                  <span className="block text-[12px] font-semibold uppercase tracking-wider text-[#d95959]">2027</span>
                  <span className="font-heading block text-[22px] font-extrabold">$2,540</span>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
