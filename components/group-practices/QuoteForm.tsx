"use client";

import React, { useState } from "react";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { formatUsPhoneNumber } from "@/utils/validation";
import OrangeSelect from "./OrangeSelect";
import { BILLING_TIERS } from "@/config/pricing";
import { FORM_PRIVACY_NOTE } from "@/components/FormPrivacyNote";

const SPECIALTIES = [
  "Physical therapy",
  "Occupational therapy",
  "Speech-language pathology",
  "ABA therapy",
  "Mental health counseling",
  "Psychology",
  "PMHNP",
  "Multi-discipline group",
];
const CLINICIAN_COUNTS = ["2 to 5", "6 to 15", "16 to 50", "More than 50"];
// One option per billing tier in config/pricing.ts ("Under $40,000", "$40,000 to $150,000", "Over $150,000")
const MONTHLY_COLLECTIONS = BILLING_TIERS.map((tier) => tier.range.replace("/mo", ""));

// Same label and input styles as the hero forms on the other service pages
const labelClass = "text-[14px] font-normal text-gray-700 text-left mb-1.5";
const fieldClass =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";

// QUOTE FORM: the clipboard form in the right column of the hero (same artwork as the other service pages)
export default function QuoteForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialty: "",
    clinicians: "",
    collections: "",
    details: "",
  });
  const [showDetails, setShowDetails] = useState(false);
  const { submitting, error, submitLead } = useLeadSubmit();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "phone" ? formatUsPhoneNumber(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      `Therapy specialty: ${formData.specialty}`,
      `Number of clinicians: ${formData.clinicians}`,
      `Monthly insurance collections: ${formData.collections}`,
      `Details: ${formData.details.trim() || "Not provided"}`,
    ].join("\n");
    void submitLead({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      practice: formData.specialty || "Not provided",
      message,
      source: "Group Practices Quote Form",
      agreeTerms: true,
    });
  };

  return (
    <div id="group-quote" className="scroll-mt-[110px] relative w-full max-w-[520px] z-10">
      {/* Clipboard artwork; it stretches with the form */}
      <svg
        viewBox="960 148 535 590"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md z-0"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="gp-form-body">
            <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
          </clipPath>
          <clipPath id="gp-form-header">
            <path d="M966.19 236.55V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V236.55Z" />
          </clipPath>
        </defs>
        <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
        <g clipPath="url(#gp-form-body)">
          <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
          <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
        </g>
        <g>
          <polygon points="966.19 236.55 995.18 268.88 995.18 236.55 966.19 236.55" fill="#b94343" />
          <polygon points="1487.99 236.55 1459 268.88 1459 236.55 1487.99 236.55" fill="#b94343" />
        </g>
        <g clipPath="url(#gp-form-header)">
          <rect x="966.19" y="152.7" width="521.8" height="83.85" fill="#591e60" />
          <polygon points="966.19 152.7 966.19 236.55 1042.64 236 1093.6 152.7 966.19 152.7" fill="#d95959" />
        </g>
      </svg>

      {/* Rows follow the artwork: the header band is the top 15% of the clipboard at any height */}
      <div className="relative z-10 grid grid-rows-[15fr_85fr]">
        <div className="w-full text-white px-[14%] py-2 flex flex-col items-center justify-center text-center">
          <h3 className="text-[18px] sm:text-[20px] lg:text-[22px] font-bold tracking-widest uppercase leading-tight font-sans">
            Free group quote
          </h3>
        </div>

        <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-5 sm:pt-7 pb-9 sm:pb-11 flex flex-col gap-3.5 sm:gap-4">
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="flex min-w-0 flex-col">
              <label htmlFor="gp-fullName" className={labelClass}>Full name</label>
              <input id="gp-fullName" type="text" name="fullName" required placeholder="Jane Smith" value={formData.fullName} onChange={handleInputChange} className={fieldClass} />
            </div>
            <div className="flex min-w-0 flex-col">
              <label htmlFor="gp-email" className={labelClass}>Work email</label>
              <input id="gp-email" type="email" name="email" required placeholder="jane@yourpractice.com" value={formData.email} onChange={handleInputChange} className={fieldClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="flex min-w-0 flex-col">
              <label htmlFor="gp-phone" className={labelClass}>Phone</label>
              <input id="gp-phone" type="tel" name="phone" required maxLength={17} placeholder="(555) 123-4567" value={formData.phone} onChange={handleInputChange} className={fieldClass} />
            </div>
            <div className="flex min-w-0 flex-col">
              <label htmlFor="gp-specialty" className={labelClass}>Therapy specialty</label>
              <OrangeSelect options={SPECIALTIES} value={formData.specialty} placeholder="Select your specialty" className={fieldClass}>
                <select id="gp-specialty" name="specialty" required tabIndex={-1} value={formData.specialty} onChange={handleInputChange} className="sr-only">
                  <option value="">Select your specialty</option>
                  {SPECIALTIES.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </OrangeSelect>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <label htmlFor="gp-clinicians" className={labelClass}>Number of clinicians</label>
              <OrangeSelect options={CLINICIAN_COUNTS} value={formData.clinicians} placeholder="Select number of clinicians" className={fieldClass}>
                <select id="gp-clinicians" name="clinicians" required tabIndex={-1} value={formData.clinicians} onChange={handleInputChange} className="sr-only">
                  <option value="">Select number of clinicians</option>
                  {CLINICIAN_COUNTS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </OrangeSelect>
            </div>
            <div className="flex flex-col mt-0.5 sm:mt-1">
              <label htmlFor="gp-collections" className={labelClass}>Monthly insurance collections</label>
              <OrangeSelect options={MONTHLY_COLLECTIONS} value={formData.collections} placeholder="Select monthly collections" className={fieldClass}>
                <select id="gp-collections" name="collections" required tabIndex={-1} value={formData.collections} onChange={handleInputChange} className="sr-only">
                  <option value="">Select monthly collections</option>
                  {MONTHLY_COLLECTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </OrangeSelect>
            </div>
            {!showDetails && (
              <div className="flex flex-col items-start">
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="btn-plain no-btn-effect text-[14px] font-semibold text-[#591e60] hover:text-[#d95959] transition-colors cursor-pointer"
                >
                  + Add details
                </button>
              </div>
            )}
          </div>

          {showDetails && (
            <div className="flex flex-col">
              <label htmlFor="gp-details" className={labelClass}>Anything we should know?</label>
              <textarea required
                id="gp-details"
                name="details"
                rows={3}
                value={formData.details}
                onChange={handleInputChange}
                placeholder="Payer mix, aging AR, new hires starting soon, or switching from another biller"
                className={`${fieldClass} resize-none`}
              />
            </div>
          )}

          <div className="flex flex-col items-center justify-center gap-2 mt-1.5">
            <button
              type="submit"
              className="w-full min-h-[46px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight tracking-wide shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Sending..." : "Get My Group Billing Quote"}
            </button>
            {error && (
              <span role="alert" className="text-[12px] text-red-700 font-bold text-center">
                {error}
              </span>
            )}
            <p className="text-[13px] sm:text-[14px] text-gray-700 leading-snug text-center">
              {FORM_PRIVACY_NOTE}
            </p>
          </div>
        </ValidatedForm>
      </div>
    </div>
  );
}
