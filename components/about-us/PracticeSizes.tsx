import CardIcon from "@/components/about-us/CardIcon";

// SECTION 5 — "Every Practice Size"
export default function PracticeSizes() {
  // ── Section 5: Practice Sizes Data ───────────────────────────────
  // icon: put the icon image path or link between the quotes, e.g. "/icons/billing.svg" for a file in the public folder.
  const practiceSizesData = [
    {
      title: "Solo Practices",
      desc: "One point of contact, a flat rate under a monthly collections threshold, and no minimum claim count required to start.",
      icon: "/icons/about-us-page/practice-sizes/solo-practices.webp",
    },
    {
      title: "Group Practices",
      desc: "Reporting broken out per clinician, so a group can see which provider and which payer is actually driving denials, not just a combined total.",
      icon: "/icons/about-us-page/practice-sizes/group-practices.webp",
    },
    {
      title: "Multi-Location Groups",
      desc: "One rate across every location, with Medicaid enrollment, MCO credentialing, and telehealth rules tracked separately for each state a group operates in.",
      icon: "/icons/about-us-page/practice-sizes/multi-location-groups.webp",
    },
    {
      title: "New Practices",
      desc: "Credentialing and billing set up together, so panel approvals and first claims move on the same timeline instead of one waiting on the other.",
      icon: "/icons/about-us-page/practice-sizes/new-practices.webp",
    },
  ];

  return (
    <section
      className="py-[60px] relative overflow-hidden"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto w-[92%] max-w-[1320px]">
        {/* Top Badge */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <span
            className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm"
          >
            Practice Sizes
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="text-[clamp(30px,3vw,42px)] font-extrabold text-center text-[#591e60] tracking-tight leading-[1.15]">
          <span style={{ color: "#591e60" }}>Every </span>
          <span style={{ color: "#d95959" }}>Practice Size</span>
        </h2>

        {/* Subtitle */}
        <p
          className="max-w-3xl mx-auto text-center text-[18px] leading-relaxed font-normal px-4 mt-[15px] mb-[30px]"
          style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}
        >
          Prime Therapy Billing works with practices at every stage, from a first insurance claim to a roster spread across multiple states.
        </p>

        {/* Main Content Area (Cards Grid on Left + Blob on Right) */}
        <div className="grid grid-cols-1 min-[1070px]:grid-cols-12 gap-8 min-[1070px]:gap-12 items-center max-w-6xl mx-auto">

          {/* Left Column: the four cards in one column, in the same style as the ABA page's Practice Types cards: white, no shadow,
              a purple border on the top, left and bottom that fades out towards the right, the title on the left with
              the icon on its right, then the description */}
          <div className="min-[1070px]:col-span-7">
            <div className="grid grid-cols-1 gap-6">
              {practiceSizesData.map((item, idx) => {
                return (
                  <div key={idx} className="relative w-full h-full transition-transform duration-300 hover:-translate-y-1">
                    <div className="relative h-full flex flex-col rounded-[12px] bg-white px-5 py-3 sm:px-6 sm:py-3">
                      {/* Purple border on the top, left and bottom; it fades out towards the right so the right corners blur away */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[12px] border-[3px] border-r-0 border-[#591e60]"
                        style={{
                          maskImage: "linear-gradient(to right, black 70%, transparent 100%)",
                          WebkitMaskImage: "linear-gradient(to right, black 70%, transparent 100%)",
                        }}
                      />

                      {/* Title on the left, icon on the right of it */}
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-heading text-[22px] text-[#591e60] font-extrabold leading-[1.25] tracking-tight text-left">
                          {item.title}
                        </h3>
                        <div className="-my-3 shrink-0">
                          <CardIcon src={item.icon} className="w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-1 w-full text-[16px] leading-[1.6] text-gray-700 text-left">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Practice sizes illustration */}
          <div className="hidden min-[1070px]:flex order-first min-[1070px]:order-none min-[1070px]:col-span-5 justify-center min-[1070px]:justify-end items-center relative select-none">
            <img
              src="/imgs/About-us-page/Practices%20sizes%20image%20v2.webp"
              alt="Practice sizes illustration"
              loading="lazy"
              decoding="async"
              className="relative z-10 w-[120%] max-w-[590px] h-auto translate-x-[72px] drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)] transition-transform duration-700 hover:scale-[1.01]"
            />
          </div>

        </div>

        {/* Bottom Caption Text */}
        <div className="mt-5 text-center max-w-2xl mx-auto px-4">
          <p
            className="font-body text-[12px] text-[#591e60] italic font-normal tracking-tight"
          >
            Same six services from Section 3, sized to whatever the practice actually looks like.
          </p>
        </div>

      </div>
    </section>
  );
}
