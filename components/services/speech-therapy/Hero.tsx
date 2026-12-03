"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatUsPhoneNumber } from "@/utils/validation";
import { HeroActions } from "@/components/HeroActions";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";
import { FORM_PRIVACY_NOTE } from "@/components/FormPrivacyNote";

const PRACTICE_TYPES = [
  "Solo SLP private practice",
  "Group SLP practice (2+ SLPs)",
  "Pediatric speech and feeding clinic",
  "Multi-discipline rehab clinic (PT, OT, SLP)",
  "School-based or contract SLP services",
  "Other",
];

const BILLING_PROBLEMS = [
  "Getting ready for the 2027 codes",
  "Denied claims",
  "Slow payments or old AR",
  "Medicare rules (GN, KX, plan of care)",
  "Pediatric or dysphagia claims",
  "Credentialing",
  "Switching billing companies",
];

const FIELD_CLASS =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";
const LABEL_CLASS = "text-[14px] font-normal text-gray-700 text-left";
// A select shows its placeholder in grey until a value is picked
const selectClass = (value: string) => (value ? FIELD_CLASS : FIELD_CLASS.replace("text-gray-800", "text-gray-400"));

// SECTION 1: HERO
// Same layout and clipboard form artwork as the Occupational Therapy hero, with the SLP reimbursement review form.
export default function Hero() {
  const [formData, setFormData] = useState({
    fullName: "",
    practice: "",
    email: "",
    phone: "",
    practiceType: "",
    problem: "",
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
      message: `Free SLP reimbursement review request. Practice type: ${formData.practiceType || "Not provided"}. Biggest billing problem: ${
        formData.problem || "Not provided"
      }.`,
      agreeTerms: formData.agree,
      source: "Speech Therapy Hero",
    });
  };

  return (
    <section className="font-body hero-section relative overflow-hidden pt-[130px] pb-[30px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full bg-white">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
        {/* Left column: text and actions */}
        <div className="hero-content flex flex-col items-start min-w-0 pt-2 md:pt-4">
          <div className="mb-4 sm:mb-5 flex flex-wrap items-center gap-3">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Full-Service SLP Billing Company
            </span>
          </div>

          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            2027-Ready <span className="text-[#d95959]">Speech Therapy Billing Services</span> That Maximize SLP Reimbursement
          </h1>


          {/* Answer block */}
          <p className="text-[18px] leading-[1.6] max-w-[740px] mb-4 sm:mb-5 mt-[15px] font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing, a therapy-only billing company, provides speech therapy billing services that help
            speech-language pathology (SLP) practices collect what payers owe. Its SLP team verifies benefits, codes each
            session, submits claims with the GN modifier (the SLP plan of care code), appeals denials, recovers underpayments,
            and works accounts receivable (AR). SLP billing runs from {formatPct(BILLING_RATE_MIN)} of monthly collections, and setup costs nothing.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] max-w-[740px] mb-4 font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Your practice loses reimbursement in spots no one has time to check. A missing GN modifier, an extra 92507 unit, a
            below-contract payment, or a claim past timely filing each costs you money already earned.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] max-w-[740px] mb-8 sm:mb-10 font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            That money is still yours to collect. Every claim gets checked before submission, and each payment gets matched to
            your contract. Denials get appealed, and longer sessions get billed with every add-on unit the 2027 codes (92654 to
            92663) allow.
          </p>

          <div className="w-full sm:max-w-[540px] sm:[&>.hero-button-group]:grid-cols-2! lg:max-xl:[&_.hero-call-button]:px-2! [&_.hero-call-button]:whitespace-nowrap">
            <HeroActions>
              {/* Secondary link from the content, shown as the hero button */}
              <Link href="/pricing" className="btn-hover [--btn-hover-ring:transparent]! before:rounded-[8px] whitespace-nowrap max-[359px]:text-[14px]! max-[359px]:px-2! lg:max-xl:px-2! bg-[#591e60] text-white font-medium text-[13px] sm:text-[14px] md:text-[14.5px] px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg shadow-sm transition-all duration-200 cursor-pointer text-center">
                See SLP Billing Rates <span aria-hidden="true">→</span>
              </Link>
            </HeroActions>
            {/* Byline under the buttons, inside their box so it is the same width */}
            <p className="mt-3 font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
              Clean claim rate across Prime Therapy Billing accounts. Rates match the pricing page.
            </p>
          </div>
        </div>

        {/* Right column: reimbursement review form */}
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
                <clipPath id="slp-hero-form-body">
                  <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
                </clipPath>
                <clipPath id="slp-hero-form-header">
                  <path d="M966.19 212.9V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V212.9Z" />
                </clipPath>
              </defs>
              <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
              <g clipPath="url(#slp-hero-form-body)">
                <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
                <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
              </g>
              <g>
                <polygon points="966.19 212.9 995.18 245.23 995.18 212.9 966.19 212.9" fill="#b94343" />
                <polygon points="1487.99 212.9 1459 245.23 1459 212.9 1487.99 212.9" fill="#b94343" />
              </g>
              <g clipPath="url(#slp-hero-form-header)">
                <rect x="966.19" y="152.7" width="521.8" height="60.2" fill="#591e60" />
                <polygon points="966.19 152.7 966.19 212.9 1056.77 212.9 1093.6 152.7 966.19 152.7" fill="#d95959" />
              </g>
            </svg>

            <div className="relative z-10 grid grid-rows-[11fr_89fr]">
              <div className="w-full text-white px-[6%] py-2 flex flex-col items-center justify-center text-center">
                <h2 className="font-heading text-[18px] sm:text-[20px] lg:text-[22px] font-extrabold leading-tight">Free SLP Reimbursement Review</h2>
              </div>

              <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-6 sm:pt-7 pb-9 sm:pb-11 flex flex-col gap-3">
                {/* Too long for the band at a readable size, so it opens the form instead */}
                <p className="text-center text-[14px] leading-snug text-[#591e60]/80">
                  Your missed reimbursement gets found, and your 92507 sessions get mapped to the 2027 codes.
                </p>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="slp-full-name" className={LABEL_CLASS}>
                      Full name
                    </label>
                    <input
                      id="slp-full-name"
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
                    <label htmlFor="slp-practice" className={LABEL_CLASS}>
                      Practice name
                    </label>
                    <input
                      id="slp-practice"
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

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="slp-email" className={LABEL_CLASS}>
                      Work email
                    </label>
                    <input
                      id="slp-email"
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
                    <label htmlFor="slp-phone" className={LABEL_CLASS}>
                      Phone <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      id="slp-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      maxLength={17}
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="slp-practice-type" className={LABEL_CLASS}>
                    Practice type
                  </label>
                  <select
                    id="slp-practice-type"
                    name="practiceType"
                    required
                    value={formData.practiceType}
                    onChange={handleInputChange}
                    className={selectClass(formData.practiceType)}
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
                  <label htmlFor="slp-problem" className={LABEL_CLASS}>
                    Biggest billing problem <span className="text-gray-400">(optional)</span>
                  </label>
                  <select id="slp-problem" name="problem" value={formData.problem} onChange={handleInputChange} className={selectClass(formData.problem)}>
                    <option value="">Select your biggest billing problem</option>
                    {BILLING_PROBLEMS.map((problem) => (
                      <option key={problem} value={problem} className="text-gray-800">
                        {problem}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 mt-0.5">
                  <input
                    type="checkbox"
                    id="slp-agree"
                    name="agree"
                    required
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="w-4 h-4 border-gray-400 rounded focus:ring-0 cursor-pointer flex-shrink-0 accent-[#591e60]"
                  />
                  <label htmlFor="slp-agree" className="text-[13px] sm:text-[14px] text-gray-700 font-normal cursor-pointer select-none leading-snug">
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
                    {submitting ? "Sending..." : "Find My Missed Reimbursement"}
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
