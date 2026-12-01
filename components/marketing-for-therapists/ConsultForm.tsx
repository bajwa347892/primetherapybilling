"use client";

import React, { useState } from "react";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { formatUsPhoneNumber } from "@/utils/validation";
import { BUSINESS_PHONE } from "@/config/contact";
import OrangeSelect from "@/components/group-practices/OrangeSelect";
import { CONSULT_ID } from "./shared";

const DISCIPLINES = [
  "Physical therapy",
  "Occupational therapy",
  "Speech-language pathology",
  "ABA therapy",
  "Mental health",
  "Multi-discipline",
];

// Same label and input styles as the other hero clipboard forms
const labelClass = "text-[14px] font-normal text-gray-700 text-left mb-1.5";
const fieldClass =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";

// CONSULT FORM: the clipboard form in the right column of the hero (same artwork as the other service pages)
export default function ConsultForm() {
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", discipline: "", website: "" });
  const [hasWebsite, setHasWebsite] = useState<"" | "Yes" | "No">("");
  const [websiteError, setWebsiteError] = useState(false);
  const { submitting, error, submitLead } = useLeadSubmit();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "phone" ? formatUsPhoneNumber(value) : value }));
  };

  const chooseWebsite = (answer: "Yes" | "No") => {
    setHasWebsite(answer);
    setWebsiteError(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!hasWebsite) {
      setWebsiteError(true);
      return;
    }
    const message = [
      `Discipline: ${formData.discipline}`,
      `Has a website: ${hasWebsite}`,
      `Website address: ${hasWebsite === "Yes" ? formData.website.trim() || "Not provided" : "None"}`,
    ].join("\n");
    void submitLead({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      practice: formData.discipline || "Not provided",
      message,
      source: "Marketing for Therapists Consult Form",
      agreeTerms: true,
    });
  };

  const choiceClass = (active: boolean) =>
    `btn-plain no-btn-effect flex-1 min-h-[44px] rounded-lg border text-[16px] font-semibold transition-colors cursor-pointer ${
      active ? "bg-[#591e60] border-[#591e60] text-white" : "bg-[#fdfdfd] border-gray-300 text-[#591e60] hover:border-[#591e60]"
    }`;

  return (
    <div id={CONSULT_ID} className="scroll-mt-[110px] relative w-full max-w-[520px] z-10">
      {/* Clipboard artwork; it stretches with the form */}
      <svg viewBox="960 148 535 590" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md z-0" aria-hidden="true">
        <defs>
          <clipPath id="mkt-form-body">
            <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
          </clipPath>
          <clipPath id="mkt-form-header">
            <path d="M966.19 236.55V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V236.55Z" />
          </clipPath>
        </defs>
        <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
        <g clipPath="url(#mkt-form-body)">
          <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
          <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
        </g>
        <g>
          <polygon points="966.19 236.55 995.18 268.88 995.18 236.55 966.19 236.55" fill="#b94343" />
          <polygon points="1487.99 236.55 1459 268.88 1459 236.55 1487.99 236.55" fill="#b94343" />
        </g>
        <g clipPath="url(#mkt-form-header)">
          <rect x="966.19" y="152.7" width="521.8" height="83.85" fill="#591e60" />
          <polygon points="966.19 152.7 966.19 236.55 1042.64 236 1093.6 152.7 966.19 152.7" fill="#d95959" />
        </g>
      </svg>

      {/* Rows follow the artwork: the header band is the top 15% of the clipboard at any height */}
      <div className="relative z-10 grid grid-rows-[15fr_85fr]">
        <div className="w-full text-white px-[14%] py-2 flex flex-col items-center justify-center text-center">
          {/* Styled text, not a heading tag (per the page spec) */}
          <p className="hero-form-heading text-[17px] sm:text-[19px] lg:text-[20px] font-bold tracking-wide uppercase leading-tight font-sans">
            Get Booked Sessions You Can Bill
          </p>
        </div>

        <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-5 sm:pt-7 pb-9 sm:pb-11 flex flex-col gap-3.5 sm:gap-4">
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            <div className="flex min-w-0 flex-col">
              <label htmlFor="mkt-fullName" className={labelClass}>Your name</label>
              <input id="mkt-fullName" type="text" name="fullName" required placeholder="Jane Smith" value={formData.fullName} onChange={handleInputChange} className={fieldClass} />
            </div>
            <div className="flex min-w-0 flex-col">
              <label htmlFor="mkt-email" className={labelClass}>Work email</label>
              <input id="mkt-email" type="email" name="email" required placeholder="jane@yourpractice.com" value={formData.email} onChange={handleInputChange} className={fieldClass} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            <div className="flex min-w-0 flex-col">
              <label htmlFor="mkt-phone" className={labelClass}>Phone</label>
              <input id="mkt-phone" type="tel" name="phone" maxLength={17} placeholder="(555) 123-4567" value={formData.phone} onChange={handleInputChange} className={fieldClass} />
            </div>
            <div className="flex min-w-0 flex-col">
              <label htmlFor="mkt-discipline" className={labelClass}>Your discipline</label>
              <OrangeSelect options={DISCIPLINES} value={formData.discipline} placeholder="Select discipline" className={fieldClass}>
                <select id="mkt-discipline" name="discipline" required tabIndex={-1} value={formData.discipline} onChange={handleInputChange} className="sr-only">
                  <option value="">Select discipline</option>
                  {DISCIPLINES.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </OrangeSelect>
            </div>
          </div>

          {/* Website question: two buttons; the address field appears only after "Yes" */}
          <fieldset className="flex flex-col">
            <legend className={labelClass}>Do you have a website?</legend>
            <div className="flex gap-3" role="radiogroup" aria-label="Do you have a website?">
              {(["Yes", "No"] as const).map((answer) => (
                <button
                  key={answer}
                  type="button"
                  role="radio"
                  aria-checked={hasWebsite === answer}
                  onClick={() => chooseWebsite(answer)}
                  className={choiceClass(hasWebsite === answer)}
                >
                  {answer}
                </button>
              ))}
            </div>
            {websiteError && (
              <span role="alert" className="mt-1.5 text-[12px] font-bold text-red-700">
                Please choose Yes or No.
              </span>
            )}
          </fieldset>

          {hasWebsite === "Yes" && (
            <div className="flex flex-col">
              <label htmlFor="mkt-website" className={labelClass}>Website address</label>
              <input id="mkt-website" type="text" inputMode="url" name="website" placeholder="yourpractice.com" value={formData.website} onChange={handleInputChange} className={fieldClass} />
            </div>
          )}

          <div className="flex flex-col items-center justify-center gap-2 mt-1.5">
            <button
              type="submit"
              className="w-full min-h-[46px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight tracking-wide shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Sending..." : "Book My Marketing Consult"}
            </button>
            {error && (
              <span role="alert" className="text-[12px] text-red-700 font-bold text-center">
                {error}
              </span>
            )}
            <p className="text-[13px] sm:text-[14px] text-gray-700 leading-snug text-center">
              Please don&apos;t include any patient information in this form. A therapy billing specialist replies within one business day. Prefer the phone? Call{" "}
              <a href={BUSINESS_PHONE.href} className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959] whitespace-nowrap">
                {BUSINESS_PHONE.display}
              </a>
              .
            </p>
          </div>
        </ValidatedForm>
      </div>
    </div>
  );
}
