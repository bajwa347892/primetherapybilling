"use client";

import Link from "next/link";
import { formatUsPhoneNumber } from "@/utils/validation";
import React, { useState } from "react";
import { HeroActions } from "@/components/HeroActions";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { BILLING_RATE_MIN, BILLING_TERMS, formatPct, formatUsd } from "@/config/pricing";
import FormPrivacyNote from "@/components/FormPrivacyNote";

const { perBcbaPerMonth, overageEach } = BILLING_TERMS.abaPriorAuthFairUse;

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
      source: "ABA Therapy Hero",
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
              ABA Billing Specialists
            </span>
          </div>

          {/* Once the layout stacks (1024px and below), the heading and both paragraphs share one width so the heading wraps to three lines */}
          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-[1025px]:max-w-[720px]">
            <span className="text-[#d95959]">Affordable ABA Therapy Billing Services</span> for{" "}
            <span className="whitespace-nowrap">BCBA-Led</span> Practices
          </h1>

          {/* Copy unique to this page: units and authorization balances (the ABA angle). Pricing rule: "from" the lowest rate,
              plus the ABA prior auth fair-use limit, both from config/pricing.ts */}
          <p className="text-[18px] text-gray-700 leading-[1.6] max-w-[620px] max-[1025px]:max-w-[720px] mb-3 sm:mb-4 mt-[15px] font-normal">
            Prime Therapy Billing handles ABA billing for BCBA-led practices, from the first authorization request to the posted
            payment. Each 15-minute unit gets coded to the clinician who delivered it, with the modifier the payer requires. Units
            are tracked against every client&apos;s authorization, so renewals go in before the balance runs out.
          </p>

          <p className="text-[16px] md:text-[17px] text-gray-700 leading-[1.6] max-w-[620px] max-[1025px]:max-w-[720px] mb-6 sm:mb-8 font-normal">
            Pricing opens at {formatPct(BILLING_RATE_MIN)} of the practice&apos;s monthly collections, and setup is free. Every
            BCBA gets {perBcbaPerMonth} free prior authorizations a month, with {formatUsd(overageEach)} apiece beyond that.
            Medicaid EVV checks and MCO rules get handled before a unit is&nbsp;billed.
          </p>

          {/* Button row is as wide as the paragraphs above it. From sm up the two buttons split it into equal halves */}
          <div className="w-full max-w-[620px] sm:[&>.hero-button-group]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]!">
            <HeroActions>
              <Link href="/contact-us"
                className="btn-hover bg-[#591e60] hover:bg-[#431448] text-white font-semibold text-[16px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-[3px] shadow-sm transition-all duration-200 cursor-pointer"
              >
                Get My ABA Billing Quote
              </Link>
            </HeroActions>
          </div>

          <Link href="/pricing" className="font-body text-[15px] font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-4 hover:decoration-[#d95959] mt-3">
            See All Prices
          </Link>
          <p className="font-body text-[12px] italic text-[#591e60] tracking-tight mt-2.5 font-normal">
            An ABA billing specialist replies within one business day.
          </p>
        </div>

        {/* Right Column: Form */}
        <div className="relative flex flex-col items-center lg:items-end justify-center w-full pt-4 sm:pt-6 lg:pt-0">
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
                  Get Your ABA Billing Rate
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
                    placeholder="Your number of BCBAs and monthly collections"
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
                    {submitting ? "Sending..." : "Get My ABA Billing Rate"}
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

        </div>
      </div>
    </section>
  );
}
