"use client";

import React, { useState } from "react";
import { formatUsPhoneNumber } from "@/utils/validation";
import { HeroActions } from "@/components/HeroActions";
import { ValidatedForm } from "@/components/ValidatedForm";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { ASSESSMENT_FORM_ID } from "@/components/services/occupational-therapy/ui";
import { DISCIPLINE_CHECKS_ID, VOB_FORM_SOURCE } from "./constants";

const DISCIPLINES = ["PT", "OT", "SLP", "ABA", "Mental health"];

const FIELD_CLASS =
  "w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400/80 focus:border-[#591e60] focus:ring-0 focus:outline-none text-[16px] transition bg-[#fdfdfd]";
const LABEL_CLASS = "text-[14px] font-normal text-gray-700 text-left";

// SECTION 1: HERO
// Same layout and clipboard form artwork as the Speech Therapy and Occupational Therapy heroes, with the free therapy VOB assessment form.
export default function Hero() {
  const [formData, setFormData] = useState({
    fullName: "",
    practice: "",
    email: "",
    phone: "",
    message: "",
  });
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [disciplineError, setDisciplineError] = useState(false);

  const { submitting, error, submitLead } = useLeadSubmit();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: formatUsPhoneNumber(value) }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDiscipline = (discipline: string) => {
    setDisciplineError(false);
    setDisciplines((prev) => (prev.includes(discipline) ? prev.filter((d) => d !== discipline) : [...prev, discipline]));
  };

  // Sends the lead to the existing contact endpoint; the thank-you page opens only after it confirms success
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disciplines.length === 0) {
      setDisciplineError(true);
      return;
    }
    void submitLead({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      practice: formData.practice.trim() || "Not provided",
      message: `Free therapy VOB assessment request. Disciplines billed: ${disciplines.join(", ")}. Message: ${
        formData.message.trim() || "Not provided"
      }.`,
      source: VOB_FORM_SOURCE,
    });
  };

  return (
    <section className="font-body hero-section relative overflow-hidden pt-[130px] pb-[30px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full bg-white">
      <div className="hero-layout max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_clamp(400px,38vw,520px)] gap-10 lg:gap-12 xl:gap-16 items-start lg:items-center relative z-10">
        {/* Left column: text and actions */}
        <div className="hero-content flex flex-col items-start min-w-0 pt-2 md:pt-4">
          <div className="mb-4 sm:mb-5 flex flex-wrap items-center gap-3">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Therapy VOB Services
            </span>
          </div>

          <h1 className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            <span className="text-[#d95959]">Insurance Verification Services</span> for Therapists: PT, OT, SLP, ABA, and Mental Health
          </h1>

          {/* Answer block */}
          <p className="text-[18px] leading-[1.6] max-w-[740px] mb-4 sm:mb-5 mt-[15px] font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Prime Therapy Billing provides insurance verification services for therapists and therapy practices, checking every
            patient&apos;s benefits before the session so claims go out against the right coverage. Our team confirms active
            coverage, remaining visits, cost-share, authorization rules, and network status for each discipline you bill. You get
            a written benefits summary for every patient, with any problem flagged before the patient arrives.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] max-w-[740px] mb-4 font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Your front desk sees &quot;active&quot; on the eligibility screen and books the visit. Weeks later, the claim denies
            because coverage ended between visits, a shared visit limit ran out, an authorization started at visit 12, or the
            clinician wasn&apos;t in network.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.6] max-w-[740px] mb-8 sm:mb-10 font-normal" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            We check what that screen doesn&apos;t show. Our therapy billing team runs the electronic eligibility check, then calls
            the payer or works its portal for visit counts, authorization triggers, Medicare KX balances, and carve-out routing. We
            re-check whenever the plan or the authorization changes, so the claim matches the coverage on the date of service.
          </p>

          <div className="w-full sm:[&>.hero-button-group]:w-auto sm:[&>.hero-button-group]:grid-cols-[auto_auto]! lg:max-xl:max-w-[540px] lg:max-xl:[&>.hero-button-group]:w-full lg:max-xl:[&>.hero-button-group]:grid-cols-1! [&_.hero-call-button]:whitespace-nowrap">
            <HeroActions>
              {/* Secondary link from the content: jumps to the discipline and payer checks table */}
              <a
                href={`#${DISCIPLINE_CHECKS_ID}`}
                className="btn-hover [--btn-hover-ring:transparent]! before:rounded-[8px] max-[359px]:text-[14px]! max-[359px]:px-2! sm:px-2! bg-[#591e60] text-white font-medium text-[13px] sm:text-[14px] md:text-[14.5px] py-2.5 sm:py-3 rounded-lg shadow-sm transition-all duration-200 cursor-pointer text-center text-balance sm:whitespace-nowrap"
              >
                See What We Check for Each Discipline
              </a>
            </HeroActions>
          </div>
        </div>

        {/* Right column: free therapy VOB assessment form */}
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
                <clipPath id="vob-hero-form-body">
                  <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" />
                </clipPath>
                <clipPath id="vob-hero-form-header">
                  <path d="M966.19 254.2V160.7A8 8 0 0 1 974.19 152.7H1479.99A8 8 0 0 1 1487.99 160.7V254.2Z" />
                </clipPath>
              </defs>
              <rect x="995.18" y="163.39" width="463.82" height="568.75" rx="8" ry="8" fill="#fff" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="1" />
              <g clipPath="url(#vob-hero-form-body)">
                <rect x="995.18" y="720.59" width="463.82" height="11.55" fill="#591e60" />
                <polygon points="995.18 720.59 995.18 732.14 1060.18 732.14 1097.11 720.59" fill="#d95959" />
              </g>
              <g>
                <polygon points="966.19 254.2 995.18 286.53 995.18 254.2 966.19 254.2" fill="#b94343" />
                <polygon points="1487.99 254.2 1459 286.53 1459 254.2 1487.99 254.2" fill="#b94343" />
              </g>
              <g clipPath="url(#vob-hero-form-header)">
                <rect x="966.19" y="152.7" width="521.8" height="101.5" fill="#591e60" />
                <polygon points="966.19 152.7 966.19 254.2 1031.5 254.2 1093.6 152.7 966.19 152.7" fill="#d95959" />
              </g>
            </svg>

            <div className="relative z-10 grid grid-rows-[18fr_82fr]">
              <div className="w-full text-white px-[8%] py-3 flex flex-col items-center justify-center gap-1.5 text-center">
                <h2 className="font-heading text-[18px] sm:text-[20px] lg:text-[22px] font-extrabold leading-tight">Free Therapy VOB Assessment</h2>
                <p className="text-[14px] leading-snug text-white/90">
                  Tell us your disciplines and top payers. We&apos;ll show you where your current checks stop and what we&apos;d verify
                  for each discipline.
                </p>
              </div>

              <ValidatedForm onSubmit={handleSubmit} className="px-[11%] sm:px-[12%] pt-6 sm:pt-7 pb-9 sm:pb-11 flex flex-col gap-3">
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="vob-full-name" className={LABEL_CLASS}>
                      Full name
                    </label>
                    <input
                      id="vob-full-name"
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
                    <label htmlFor="vob-practice" className={LABEL_CLASS}>
                      Practice name
                    </label>
                    <input
                      id="vob-practice"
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
                    <label htmlFor="vob-email" className={LABEL_CLASS}>
                      Work email
                    </label>
                    <input
                      id="vob-email"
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
                    <label htmlFor="vob-phone" className={LABEL_CLASS}>
                      Phone <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      id="vob-phone"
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

                {/* Multi-select as toggle pills; at least one is required */}
                <fieldset className="flex flex-col gap-1.5" aria-describedby={disciplineError ? "vob-disciplines-error" : undefined}>
                  <legend className={`${LABEL_CLASS} mb-1.5`}>Disciplines you bill</legend>
                  <div className="flex flex-wrap gap-2">
                    {DISCIPLINES.map((discipline) => {
                      const selected = disciplines.includes(discipline);
                      return (
                        <button
                          key={discipline}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleDiscipline(discipline)}
                          className={`min-h-[38px] rounded-full border px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                            selected
                              ? "border-[#591e60] bg-[#591e60] text-white"
                              : `bg-[#fdfdfd] text-gray-700 hover:border-[#591e60] ${disciplineError ? "border-red-600" : "border-gray-300"}`
                          }`}
                        >
                          {discipline}
                        </button>
                      );
                    })}
                  </div>
                  {disciplineError && (
                    <span id="vob-disciplines-error" role="alert" className="text-[12px] text-red-700 font-bold">
                      Select at least one discipline.
                    </span>
                  )}
                </fieldset>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="vob-message" className={LABEL_CLASS}>
                    Message <span className="text-gray-400">(optional)</span>
                  </label>
                  <textarea
                    id="vob-message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your payers or what you'd like verified. Please leave out patient names and insurance details."
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`${FIELD_CLASS} resize-none`}
                  />
                </div>

                <div className="flex flex-col items-center justify-center mt-1">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-4 py-2 flex items-center justify-center text-center rounded-lg font-semibold leading-tight shadow-md bg-[#591e60] hover:bg-[#431448] text-white text-[16px] transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-70"
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting ? "Sending..." : "Find My Verification Gaps"}
                  </button>
                  {error && (
                    <span role="alert" className="text-[12px] text-red-700 font-bold mt-2 text-center">
                      {error}
                    </span>
                  )}
                  <p className="text-[13px] text-gray-600 text-center mt-3 leading-snug">
                    Practice details only, no patient information. A therapy billing specialist replies within one business day. No
                    setup fee, no long-term contract.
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
