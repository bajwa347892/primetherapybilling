"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { formatUsPhoneNumber } from "@/utils/validation";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { ASSESSMENT_FORM_ID, CTA_SOURCE_EVENT } from "./ui";
import { BILLING_RATE_MIN, BILLING_TIERS, formatPct } from "@/config/pricing";
import { FORM_PRIVACY_NOTE } from "@/components/FormPrivacyNote";

// One option per billing tier in config/pricing.ts
const COLLECTION_BANDS = BILLING_TIERS.map((tier) => tier.range.replace("/mo", ""));

// Offer cards in the tab that sits on top of the stats bar
const CHIPS = ["No setup fee", `Rates from ${formatPct(BILLING_RATE_MIN)}`, "No long-term contract", "BAA signed before access"];

// Fill colour of the tab panel
const TAB_BG = "#f1ecf2";
// Shadow on the right edge only: pushed right, with negative spread so nothing shows on the top, left or bottom
const RIGHT_SHADOW = "6px 0 8px -4px rgba(0, 0, 0, 0.18)";

const FIELD_CLASS =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";
const LABEL_CLASS = "text-[14px] font-normal text-gray-700 text-left";
// A select shows its placeholder in grey until a value is picked
const selectClass = (value: string) => (value ? FIELD_CLASS : FIELD_CLASS.replace("text-gray-800", "text-gray-400"));

const BODY_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 1: HERO
// Same layout and clipboard form artwork as the Speech Therapy hero, with the free psychology billing assessment form.
export default function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    psychologists: "",
    collections: "",
    evaluations: "",
    agree: false,
  });
  // Which button on the page brought the visitor to this form
  const [ctaSource, setCtaSource] = useState("Hero form");

  const { submitting, error, submitLead } = useLeadSubmit();

  useEffect(() => {
    const onCta = (event: Event) => setCtaSource(String((event as CustomEvent).detail || "Hero form"));
    window.addEventListener(CTA_SOURCE_EVENT, onCta);
    return () => window.removeEventListener(CTA_SOURCE_EVENT, onCta);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: formatUsPhoneNumber(value) }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  // Sends the lead to the existing contact endpoint; the thank-you page opens only after it confirms success
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      practice: "Not provided",
      message: `Free psychology billing assessment request. Number of psychologists: ${formData.psychologists || "Not provided"}. Monthly collections: ${
        formData.collections || "Not provided"
      }. Testing evaluations per month: ${formData.evaluations || "Not provided"}. CTA source: ${ctaSource}.`,
      agreeTerms: formData.agree,
      source: "Psychology Billing Hero",
    });
  };

  return (
    <section className="font-body hero-section relative overflow-hidden pt-[130px] pb-0 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full bg-white">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
        {/* Left column: text and actions */}
        <div className="hero-content flex flex-col items-start min-w-0 pt-2 md:pt-4">
          <div className="mb-4 sm:mb-5">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              For PhD and PsyD Psychologists
            </span>
          </div>

          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Professional <span className="text-[#d95959]">Psychology Billing Services</span> to Grow Your Testing and Therapy Revenue
          </h1>

          <p className="text-[18px] leading-[1.6] max-w-[740px] mb-4 sm:mb-5 mt-[15px] font-normal" style={BODY_COLOR}>
            Hand your testing and therapy billing to a team built for psychologists. Prime Therapy Billing&apos;s psychology billing
            services cover every battery and session you deliver, from testing authorization and coding to denial appeals and
            credentialing. Our billing experts follow each claim through to resolution, so revenue keeps coming in while you spend
            your hours testing and treating.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] max-w-[740px] mb-8 font-normal" style={BODY_COLOR}>
            Psychological testing brings in more per claim than therapy does. At CY2026 national Medicare rates, an 8- to 10-hour
            neuropsychological battery with technician administration carries an allowed amount of about $674 to $843, roughly four
            to five 60-minute sessions billed under 90837. Prime reconciles each battery&apos;s time logs and tracks approved hours
            against the authorization before submission, so the full battery reaches the payer billed correctly.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/contact-us"
              className="btn-hover [--btn-hover-ring:transparent]! inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#591e60] px-9 text-[16px] font-semibold text-white shadow-sm transition-colors"
            >
              Talk to an Expert
            </Link>
            <a
              href="#pricing"
              className="btn-hover [--btn-hover-ring:transparent]! inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-2 border-[#591e60] bg-white px-9 text-[16px] font-semibold text-[#591e60] transition-colors"
            >
              See Pricing <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right column: free assessment form */}
        <div id={ASSESSMENT_FORM_ID} className="scroll-mt-28 relative flex flex-col items-center lg:items-end justify-center w-full pt-4 sm:pt-6 lg:pt-0">
          {/* Same clipboard form artwork as the other service-page heroes */}
          <div className="relative w-full max-w-[520px] z-10">
            <svg
              viewBox="960 148 535 590"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md z-0"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="psych-hero-form-body">
                  <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
                </clipPath>
                <clipPath id="psych-hero-form-header">
                  <path d="M966.19 217.55V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V217.55Z" />
                </clipPath>
              </defs>
              <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
              <g clipPath="url(#psych-hero-form-body)">
                <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
                <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
              </g>
              <g>
                <polygon points="966.19 217.55 995.18 249.88 995.18 217.55 966.19 217.55" fill="#b94343" />
                <polygon points="1487.99 217.55 1459 249.88 1459 217.55 1487.99 217.55" fill="#b94343" />
              </g>
              <g clipPath="url(#psych-hero-form-header)">
                <rect x="966.19" y="152.7" width="521.8" height="64.85" fill="#591e60" />
                <polygon points="966.19 152.7 966.19 217.55 1054.27 217 1093.6 152.7 966.19 152.7" fill="#d95959" />
              </g>
            </svg>

            {/* Rows match the artwork: the dark band is 11.8% of the form's height, the same as the Physical Therapy form */}
            <div className="relative z-10 grid grid-rows-[11.8fr_88.2fr]">
              <div className="w-full text-white px-[8%] py-2 flex flex-col items-center justify-center text-center">
                {/* Styled text, not a heading tag */}
                <p className="font-heading text-[18px] sm:text-[20px] lg:text-[22px] font-extrabold leading-tight">Free Psychology Billing Assessment</p>
              </div>

              <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-6 sm:pt-7 pb-9 sm:pb-11 flex flex-col gap-3">
                <input type="hidden" name="cta_source" value={ctaSource} />

                {/* Description sits on the white form area, under the coloured heading box */}
                <p className="text-center text-[14px] leading-snug" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
                  Tell us about your practice, and a specialist replies within one business day.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="psych-name" className={LABEL_CLASS}>
                    Name
                  </label>
                  <input
                    id="psych-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="First and last name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={FIELD_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="psych-email" className={LABEL_CLASS}>
                      Work email
                    </label>
                    <input
                      id="psych-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="example@mail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="psych-phone" className={LABEL_CLASS}>
                      Phone
                    </label>
                    <input
                      id="psych-phone"
                      type="tel"
                      name="phone"
                      required
                      autoComplete="tel"
                      maxLength={17}
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="psych-count" className={LABEL_CLASS}>
                      Number of psychologists
                    </label>
                    <input
                      id="psych-count"
                      type="number"
                      name="psychologists"
                      required
                      min={1}
                      inputMode="numeric"
                      placeholder="e.g. 3"
                      value={formData.psychologists}
                      onChange={handleInputChange}
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="psych-evaluations" className={LABEL_CLASS}>
                      Testing evaluations per month
                    </label>
                    <input required
                      id="psych-evaluations"
                      type="number"
                      name="evaluations"
                      min={0}
                      inputMode="numeric"
                      placeholder="e.g. 10"
                      value={formData.evaluations}
                      onChange={handleInputChange}
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="psych-collections" className={LABEL_CLASS}>
                    Monthly collections
                  </label>
                  <select
                    id="psych-collections"
                    name="collections"
                    required
                    value={formData.collections}
                    onChange={handleInputChange}
                    className={selectClass(formData.collections)}
                  >
                    <option value="" disabled>
                      Select your monthly collections
                    </option>
                    {COLLECTION_BANDS.map((band) => (
                      <option key={band} value={band} className="text-gray-800">
                        {band}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 mt-0.5">
                  <input
                    type="checkbox"
                    id="psych-agree"
                    name="agree"
                    required
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="w-4 h-4 border-gray-400 rounded focus:ring-0 cursor-pointer flex-shrink-0 accent-[#591e60]"
                  />
                  <label htmlFor="psych-agree" className="text-[13px] sm:text-[14px] text-gray-700 font-normal cursor-pointer select-none leading-snug">
                    I agree to the practice terms and communications policy
                  </label>
                </div>

                <div className="flex flex-col items-center justify-center mt-1">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting ? "Sending..." : "Get My Free Assessment"}
                  </button>
                  {error && (
                    <span role="alert" className="text-[12px] text-red-700 font-bold mt-2 text-center">
                      {error}
                    </span>
                  )}
                  <p className="text-[13px] text-gray-600 text-center mt-3 leading-snug">
                    {FORM_PRIVACY_NOTE}
                  </p>
                </div>
              </ValidatedForm>
            </div>
          </div>
        </div>
      </div>

      {/* Offer tab: a folder-style tab of icon cards resting on the stats bar that follows the hero.
          The hero has no bottom padding, so the tab's lower edge meets the bar's top edge. */}
      <div className="max-w-[1320px] mx-auto mt-10 lg:mt-8 relative z-10">
        {/* Crisp edges; the only shadow falls to the right of each step */}
        <div className="flex items-end">
          <ul
            className="relative grid grid-cols-2 sm:flex gap-3 sm:gap-4 rounded-t-[28px] px-4 sm:px-8 pt-4 pb-5 w-full sm:w-auto"
            style={{ backgroundColor: TAB_BG, boxShadow: RIGHT_SHADOW }}
          >
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="flex flex-col items-start gap-2 rounded-lg bg-white px-3.5 py-3 sm:w-[clamp(112px,16vw,140px)] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              >
                <span className="font-heading text-[14px] font-bold leading-[1.25] text-[#591e60]">{chip}</span>
              </li>
            ))}
          </ul>

          {/* Lower step of the tab, joined to the cards by a concave curve. It sits above the cards' panel so that
              panel's right shadow is hidden where the two join, leaving shadow only on the exposed edge and curve. */}
          <div aria-hidden="true" className="hidden lg:block relative z-10 h-[52px] w-[min(360px,22vw)] rounded-tr-[28px]" style={{ backgroundColor: TAB_BG, boxShadow: RIGHT_SHADOW }}>
            <span
              className="absolute left-0 bottom-full h-[28px] w-[28px]"
              style={{ background: `radial-gradient(circle at top right, transparent 27.5px, ${TAB_BG} 28px)` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
