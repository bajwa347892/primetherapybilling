"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { BILLING_TERMS, BILLING_TIERS, billingFee, formatPct, formatUsd } from "@/config/pricing";
import DarkSectionBg from "@/components/DarkSectionBg";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;
const [STARTER] = BILLING_TIERS;

// Medical-billing-only layout: a live fee calculator on the purple band. Every figure comes from billingFee() in
// config/pricing.ts, so the calculator follows any price change. The slider stops at $300,000; above that the rate stays flat.
const MIN = 5_000;
const MAX = 300_000;
const STEP = 1_000;
const START = 60_000;

const INCLUDED = [
  `${formatUsd(BILLING_TERMS.setupFee)} setup`,
  "Eligibility checks",
  "Prior authorizations",
  "Denial follow‑up",
  "Old AR at the same rate",
  "Monthly payer report",
];

// SECTION 5B: MEDICAL BILLING PRICING (after Why Prime, whose first card leads with cost)
export default function Pricing() {
  const [collections, setCollections] = useState(START);
  const sliderId = useId();
  const { tier, fee, minimumApplies } = billingFee(collections);
  const filled = ((collections - MIN) / (MAX - MIN)) * 100;

  return (
    <section className="w-full bg-[#591e60] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Fee Calculator
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-white text-balance">
            Calculate What <span className="text-[#f5a5a5]">Medical Billing for Therapists</span> Costs Your&nbsp;Practice
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] px-2 text-[18px] mt-[15px] text-white/90 text-balance">
            Move the slider to your average monthly collections. The calculator applies Prime Therapy Billing&apos;s published rate
            for that level and shows your monthly fee, including the {formatUsd(STARTER.monthlyMinimum)} minimum for smaller&nbsp;practices.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1040px] grid-cols-1 overflow-hidden rounded-[16px] bg-white shadow-[0_20px_44px_-14px_rgba(0,0,0,0.5)] lg:grid-cols-2">
          {/* Input side */}
          <div className="flex flex-col justify-center px-6 py-7 sm:px-9 sm:py-9">
            <label htmlFor={sliderId} className="font-heading block text-[17px] font-extrabold text-[#591e60]">
              Average monthly collections
            </label>
            <p className="font-heading mt-2 text-[40px] sm:text-[46px] font-extrabold leading-none tabular-nums text-[#591e60]">
              {formatUsd(collections)}
              {collections === MAX && <span className="text-[28px]">+</span>}
            </p>
            <input
              id={sliderId}
              type="range"
              min={MIN}
              max={MAX}
              step={STEP}
              value={collections}
              onChange={(event) => setCollections(Number(event.target.value))}
              aria-valuetext={`${formatUsd(collections)} a month`}
              className="mt-6 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#d95959]"
              style={{ background: `linear-gradient(to right, #d95959 ${filled}%, #eadcea ${filled}%)` }}
            />
            <div className="mt-2 flex justify-between text-[13px] font-medium text-[#591e60]/70">
              <span>{formatUsd(MIN)}</span>
              <span>{formatUsd(MAX)}+</span>
            </div>

            {/* Tier markers: the active one is highlighted */}
            <ul className="mt-6 list-none m-0 p-0 grid grid-cols-3 gap-2">
              {BILLING_TIERS.map((item) => {
                const active = item.id === tier.id;
                return (
                  <li
                    key={item.id}
                    className={`rounded-[10px] border px-2 py-2.5 text-center transition-colors duration-200 ${active ? "border-[#d95959] bg-[#d95959] text-white" : "border-[#591e60]/15 bg-[#fbf6fa] text-[#591e60]"}`}
                  >
                    <span className="font-heading block text-[18px] font-extrabold leading-none">{formatPct(item.ratePct)}</span>
                    <span className={`mt-1 block text-[11px] sm:text-[12px] font-medium leading-[1.3] ${active ? "text-white/90" : "text-[#591e60]/70"}`}>
                      {item.range.replace("/mo", "")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Result side */}
          <div className="flex flex-col bg-[#fbf6fa] px-6 py-7 sm:px-9 sm:py-9 border-t lg:border-t-0 lg:border-l border-[#591e60]/10">
            <p className="font-heading text-[17px] font-extrabold text-[#591e60]">Your estimated monthly fee</p>
            <p aria-live="polite" className="font-heading mt-2 text-[52px] sm:text-[60px] font-extrabold leading-none tabular-nums text-[#d95959]">
              {formatUsd(fee)}
            </p>
            <p className="mt-3 text-[15px] leading-[1.55] text-[#333333]">
              {minimumApplies
                ? `The ${formatUsd(STARTER.monthlyMinimum)} monthly minimum applies at this level.`
                : `${formatPct(tier.ratePct)} of ${formatUsd(collections)} collected.`}
            </p>

            <p className="font-heading mt-6 text-[15px] font-extrabold text-[#591e60]">Inside that fee</p>
            <ul className="mt-3 list-none m-0 p-0 grid grid-cols-2 gap-x-4 gap-y-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] sm:text-[15px] leading-[1.4] text-[#333333]">
                  <svg aria-hidden="true" viewBox="0 0 12 12" className="mt-[3px] h-3.5 w-3.5 shrink-0" fill="none" stroke="#d95959" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.2 5 8.5l4.5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-[1.5] text-[#333333]/80">
              For ABA practices, each BCBA&apos;s first {perBcbaPerMonth} prior authorizations a month are free, with {formatUsd(overageEach)} charged for each extra&nbsp;request.
            </p>
          </div>
        </div>

        <div className="font-body mx-auto mt-10 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Get My Exact Billing Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
