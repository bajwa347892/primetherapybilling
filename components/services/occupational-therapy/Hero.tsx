"use client";

import React, { useState } from "react";
import { formatUsPhoneNumber } from "@/utils/validation";
import { HeroActions } from "@/components/HeroActions";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { ASSESSMENT_FORM_ID } from "./ui";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";
import { FORM_PRIVACY_NOTE } from "@/components/FormPrivacyNote";

const PRACTICE_TYPES = [
  "Solo OT private practice",
  "Group OT practice (2+ OTs)",
  "Pediatric OT clinic",
  "Hand therapy clinic",
  "Multi-discipline rehab clinic (PT, OT, SLP)",
  "Mobile or home-based OT",
  "Other",
];

const FIELD_CLASS =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";

// SECTION 1: HERO
export default function Hero() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    practice: "",
    practiceType: "",
    phone: "",
    agree: false,
  });

  const { submitting, error, submitLead } = useLeadSubmit();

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
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      practice: formData.practice.trim() || "Not provided",
      message: `Free OT billing assessment request. Practice type: ${formData.practiceType || "Not provided"}.`,
      agreeTerms: formData.agree,
      source: "Occupational Therapy Hero",
    });
  };

  return (
    <section className="font-body hero-section relative overflow-hidden pt-[130px] pb-[30px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full bg-white">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
        {/* Left column: text and actions */}
        <div className="hero-content flex flex-col items-start min-w-0 pt-2 md:pt-4">
          <div className="mb-4 sm:mb-5">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Therapy-Only Billing Specialists
            </span>
          </div>

          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            Reliable <span className="text-[#d95959]">Occupational Therapy Billing Services</span> for OT and OTA&nbsp;Clinics
          </h1>

          <p className="text-[18px] leading-[1.6] text-gray-700 max-w-[740px] mb-4 sm:mb-5 mt-[15px] font-normal">
            Prime Therapy Billing&apos;s occupational therapy billing services take the full workload off your clinic, from
            benefits verification through the last payment posted. Billing covers occupational therapists (OTs), occupational
            therapy assistants (OTAs, often credentialed as COTAs), and the private practices, pediatric clinics, hand
            therapy programs and outpatient rehab teams they work in.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] text-gray-700 max-w-[740px] mb-8 sm:mb-10 font-normal">
            Most OT revenue leaks through billing details. On Medicare claims, that&apos;s a missing GO modifier or OTA time
            over 10% of a service billed without CO. It&apos;s also units counted from the schedule instead of the note, or a
            patient past the KX threshold without KX. All four get checked before a claim goes out, and denials and AR
            balances are worked to resolution. Prime Therapy Billing offers all of this at affordable pricing, starting at{" "}
            {formatPct(BILLING_RATE_MIN)} of what your clinic collects each month, with no setup&nbsp;charge.
          </p>

          <div className="w-full sm:max-w-[540px] sm:[&>.hero-button-group]:grid-cols-2! lg:max-xl:[&_.hero-call-button]:px-2! [&_.hero-call-button]:whitespace-nowrap">
            <HeroActions>
              <a
                href={`#${ASSESSMENT_FORM_ID}`}
                className="btn-hover whitespace-nowrap max-[359px]:text-[14px]! max-[359px]:px-2! lg:max-xl:px-2! bg-[#591e60] text-white font-medium text-[13px] sm:text-[14px] md:text-[14.5px] px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg shadow-sm transition-all duration-200 cursor-pointer text-center"
              >
                Get My Free Assessment
              </a>
            </HeroActions>
          </div>
        </div>

        {/* Right column: assessment form */}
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
                <clipPath id="ot-hero-form-body">
                  <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
                </clipPath>
                <clipPath id="ot-hero-form-header">
                  <path d="M966.19 236.55V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V236.55Z" />
                </clipPath>
              </defs>
              <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
              <g clipPath="url(#ot-hero-form-body)">
                <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
                <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
              </g>
              <g>
                <polygon points="966.19 236.55 995.18 268.88 995.18 236.55 966.19 236.55" fill="#b94343" />
                <polygon points="1487.99 236.55 1459 268.88 1459 236.55 1487.99 236.55" fill="#b94343" />
              </g>
              <g clipPath="url(#ot-hero-form-header)">
                <rect x="966.19" y="152.7" width="521.8" height="83.85" fill="#591e60" />
                <polygon points="966.19 152.7 966.19 236.55 1042.64 236 1093.6 152.7 966.19 152.7" fill="#d95959" />
              </g>
            </svg>

            <div className="relative z-10 grid grid-rows-[15fr_85fr]">
            <div className="w-full text-white px-[14%] py-2 flex flex-col items-center justify-center text-center">
              <h2 className="font-heading text-[18px] sm:text-[20px] lg:text-[22px] font-extrabold leading-tight">
                Free OT Billing Assessment
              </h2>
              {/* From 640px the line fits in the band at 14px; phones show it at the top of the form instead */}
              <p className="hidden sm:block text-[14px] text-gray-200 font-normal mt-1 whitespace-nowrap!">
                Your recent OT claims get checked for GO, CO, unit and KX errors.
              </p>
            </div>

            <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-5 sm:pt-6 pb-9 sm:pb-11 flex flex-col gap-3 sm:gap-3.5">
              <p className="sm:hidden text-center text-[14px] leading-snug text-[#591e60]/80">
                Your recent OT claims get checked for GO, CO, unit and KX errors.
              </p>
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="ot-full-name" className="text-[14px] font-normal text-gray-700 text-left">
                    Full name
                  </label>
                  <input
                    id="ot-full-name"
                    type="text"
                    name="fullName"
                    required
                    autoComplete="name"
                    placeholder="First and last name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={FIELD_CLASS}
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="ot-practice" className="text-[14px] font-normal text-gray-700 text-left">
                    Practice name
                  </label>
                  <input
                    id="ot-practice"
                    type="text"
                    name="practice"
                    required
                    autoComplete="organization"
                    placeholder="Practice name"
                    value={formData.practice}
                    onChange={handleInputChange}
                    className={FIELD_CLASS}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="ot-email" className="text-[14px] font-normal text-gray-700 text-left">
                  Work email
                </label>
                <input
                  id="ot-email"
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

              <div className="flex flex-col gap-1.5">
                <label htmlFor="ot-practice-type" className="text-[14px] font-normal text-gray-700 text-left">
                  Practice type
                </label>
                <select
                  id="ot-practice-type"
                  name="practiceType"
                  required
                  value={formData.practiceType}
                  onChange={handleInputChange}
                  className={formData.practiceType ? FIELD_CLASS : FIELD_CLASS.replace("text-gray-800", "text-gray-400")}
                >
                  <option value="" disabled>
                    Select your practice type
                  </option>
                  {PRACTICE_TYPES.map((type) => (
                    <option key={type} value={type} className="text-gray-800">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="ot-phone" className="text-[14px] font-normal text-gray-700 text-left">
                  Phone
                </label>
                <input
                  id="ot-phone"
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

              <div className="flex flex-wrap items-center gap-x-2.5 mt-0.5">
                <input
                  type="checkbox"
                  id="ot-agree"
                  name="agree"
                  required
                  checked={formData.agree}
                  onChange={handleInputChange}
                  className="w-4 h-4 border-gray-400 rounded focus:ring-0 cursor-pointer flex-shrink-0 accent-[#591e60]"
                />
                <label htmlFor="ot-agree" className="text-[13px] sm:text-[14px] text-gray-700 font-normal cursor-pointer select-none leading-snug">
                  I agree to the practice terms and communications policy
                </label>
              </div>

              <div className="flex flex-col items-center justify-center mt-1.5">
                <button
                  type="submit"
                  className="w-full min-h-[48px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
                  disabled={submitting}
                  aria-busy={submitting}
                >
                  {submitting ? "Sending..." : "Get My Free OT Billing Assessment"}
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
    </section>
  );
}
