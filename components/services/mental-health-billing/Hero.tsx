"use client";

import Link from "next/link";
import { formatUsPhoneNumber } from "@/utils/validation";
import React, { useState } from "react";
import { HeroActions } from "@/components/HeroActions";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { BILLING_RATE_MIN, formatPct, formatUsd } from "@/config/pricing";
import FormPrivacyNote from "@/components/FormPrivacyNote";

// Per-session cost at the lowest published rate, for a $150 psychotherapy session (pricing rule: "from" the lowest rate)
const SAMPLE_SESSION = 150;
const SESSION_COST = formatUsd(Math.round(SAMPLE_SESSION * BILLING_RATE_MIN) / 100);

// SECTION 1: HERO SECTION
export default function Hero() {
  const [formData, setFormData] = useState({
    fullName: "",
    practice: "",
    email: "",
    phone: "",
    message: "",
    agree: false,
  });

  const { submitting, error, submitLead } = useLeadSubmit();

  const formatPhoneNumber = (value: string) => formatUsPhoneNumber(value);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: formatPhoneNumber(value) }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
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
      message: formData.message.trim() || "Hero form request.",
      agreeTerms: formData.agree,
      source: "Mental Health Billing Hero",
    });
  };

  return (
    <section className="hero-section relative overflow-hidden pt-[130px] pb-[30px] px-4 sm:px-6 md:px-8 lg:px-10 w-full bg-white">
      {/* The form column is sized from the viewport width, so it grows smoothly instead of jumping between breakpoints */}
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">

        {/* Left Column */}
        <div className="hero-content flex flex-col items-start pt-2 md:pt-4">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Behavioral Health Billing
            </span>
          </div>

          {/* Once the layout stacks (1024px and below), the heading and both paragraphs share one width so the heading wraps to three lines */}
          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight max-[1025px]:max-w-[720px]">
            <span className="text-[#d95959]">Affordable Mental Health Billing Services</span>{" "}
            <span className="text-[#591e60]">
              for LCSWs, LPCs, LMFTs, Psychologists, and PMHNPs
            </span>
          </h1>

          {/* Copy unique to this page: the session-level view of billing (minute-based codes, carve-outs, parity), not the
              medical billing page's all-specialty angle */}
          <p className="text-[18px] text-gray-700 leading-[1.6] max-w-[620px] max-[1025px]:max-w-[720px] mb-3 sm:mb-4 mt-[15px] font-normal">
            Prime Therapy Billing handles mental health billing for solo therapists and behavioral health groups, from the
            eligibility check to the posted payment. Each session gets the psychotherapy code its documented minutes support,
            such as 90837 at 53 minutes or more. Claims go to the company that actually manages the plan&apos;s behavioral
            health benefits.
          </p>

          <p className="text-[16px] md:text-[17px] text-gray-700 leading-[1.6] max-w-[620px] max-[1025px]:max-w-[720px] mb-6 sm:mb-8 font-normal">
            Rates start at {formatPct(BILLING_RATE_MIN)} of monthly collections, about {SESSION_COST} on a{" "}
            {formatUsd(SAMPLE_SESSION)} session, with no setup fee. Prior authorizations for intensive outpatient and extra
            sessions come included. Parity denials get appealed with the MHPAEA evidence a payer has to answer.
          </p>

          {/* Button row is capped so the buttons do not stretch across the whole column. From xl up, where the column is wide enough, the first button is sized to its long label and the call button takes the rest; below that the two share the row equally */}
          <div className="w-full max-w-[620px] md:max-[1025px]:[&>.hero-button-group]:grid-cols-[auto_minmax(0,1fr)]! xl:[&>.hero-button-group]:grid-cols-[auto_minmax(0,1fr)]!">
            <HeroActions>
              <Link href="/contact-us"
                className="btn-hover bg-[#591e60] hover:bg-[#431448] text-white font-semibold text-[16px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-[3px] shadow-sm transition-all duration-200 cursor-pointer"
              >
                Get My Mental Health Billing Quote
              </Link>
            </HeroActions>
          </div>

          <Link href="/pricing" className="font-body text-[15px] font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-4 hover:decoration-[#d95959] mt-3">
            See All Prices
          </Link>

          {/* Side-by-side layout only; once the hero stacks (1024px and below) this line is shown under the form instead */}
          <p className="max-[1025px]:hidden font-body text-[12px] italic text-[#591e60] tracking-tight mt-2.5 font-normal">
            A mental health billing specialist replies within one business day.
          </p>
        </div>

        {/* Right Column: Form */}
        <div className="relative flex flex-col items-center lg:items-end justify-center w-full pt-4 sm:pt-6 lg:pt-0 lg:-translate-y-1">
          <div className="relative w-full max-w-[520px] z-10">
            <svg
              viewBox="960 148 535 590"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md z-0"
            >
              <defs>
                <clipPath id="hero-form-body">
                  <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
                </clipPath>
                <clipPath id="hero-form-header">
                  <path d="M966.19 217.55V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V217.55Z" />
                </clipPath>
              </defs>
              <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
              <g clipPath="url(#hero-form-body)">
                <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
                <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
              </g>
              <g>
                <polygon points="966.19 217.55 995.18 249.88 995.18 217.55 966.19 217.55" fill="#b94343" />
                <polygon points="1487.99 217.55 1459 249.88 1459 217.55 1487.99 217.55" fill="#b94343" />
              </g>
              <g clipPath="url(#hero-form-header)">
                <rect x="966.19" y="152.7" width="521.8" height="64.85" fill="#591e60" />
                <polygon points="966.19 152.7 966.19 217.55 1054.27 217 1093.6 152.7 966.19 152.7" fill="#d95959" />
              </g>
            </svg>

            {/* Rows follow the artwork: the header band is the top 11.8% of the clipboard at any height */}
            <div className="relative z-10 grid grid-rows-[11.8fr_88.2fr]">
              <div className="w-full text-white px-[14%] py-2 flex flex-col items-center justify-center text-center">
                <h3 className="text-[18px] sm:text-[20px] lg:text-[22px] font-bold tracking-widest uppercase leading-tight font-sans">
                  Get Your Billing Rate
                </h3>
              </div>

              <ValidatedForm
                onSubmit={handleSubmit}
                className="px-[11%] sm:px-[12%] pt-4 sm:pt-5 pb-7 sm:pb-8 flex flex-col gap-3 sm:gap-3.5"
              >
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label className="text-[14px] font-normal text-gray-700 text-left">
                      Full name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="First and last name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label className="text-[14px] font-normal text-gray-700 text-left">
                      Practice Name
                    </label>
                    <input
                      type="text"
                      name="practice"
                      required
                      placeholder="Practice name"
                      value={formData.practice}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-normal text-gray-700 text-left">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@mail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-normal text-gray-700 text-left">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength={17}
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-normal text-gray-700 text-left">
                    Message
                  </label>
                  <textarea required
                    rows={3}
                    name="message"
                    placeholder="Your license type and monthly collections"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]"
                  />
                </div>

                <div className="flex items-start gap-x-2.5 mt-0.5">
                  <input
                    type="checkbox"
                    id="agree"
                    name="agree"
                    required
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="mt-0.5 w-4 h-4 text-[#591e60] border-gray-400 rounded focus:ring-0 cursor-pointer flex-shrink-0 accent-[#591e60]"
                  />
                  <label
                    htmlFor="agree"
                    className="min-w-0 flex-1 text-left text-[13px] text-gray-700 font-normal cursor-pointer leading-snug"
                  >
                    I agree to receive communications from Prime Therapy Billing. See our{" "}
                    <a href="/privacy-policy" className="font-medium text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">Privacy Policy</a>.
                  </label>
                </div>

                <div className="flex flex-col items-center justify-center mt-1.5 min-h-[48px]">
                  <button
                    type="submit"
                    className="w-full min-h-[46px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight tracking-wide shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting ? "Sending..." : "Get My Billing Rate"}
                  </button>
                  {error && (
                    <span role="alert" className="text-[12px] text-red-700 font-bold mt-2 text-center">
                      {error}
                    </span>
                  )}
                  <FormPrivacyNote />
                </div>
              </ValidatedForm>
            </div>
          </div>

          <p className="hidden max-[1025px]:block relative z-10 font-body text-[12px] italic text-[#591e60] tracking-tight mt-4 font-normal">
            A mental health billing specialist replies within one business day.
          </p>
        </div>
      </div>
    </section>
  );
}
