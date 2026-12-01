import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

// Each white card sits on a coloured block that peeks out toward the middle of the 2x2 grid.
// --ox / --oy (set on the grid) are how far the block shows past the card.
const CARD_OFFSETS = [
  { pad: "pr-[var(--ox)] pb-[var(--oy)]", block: "left-[var(--ox)] top-[var(--oy)] right-0 bottom-0 bg-[#d95959]" },
  { pad: "pl-[var(--ox)] pb-[var(--oy)]", block: "left-0 top-[var(--oy)] right-[var(--ox)] bottom-0 bg-[#591e60]" },
  { pad: "pr-[var(--ox)] pt-[var(--oy)]", block: "left-[var(--ox)] top-0 right-0 bottom-[var(--oy)] bg-[#591e60]" },
  { pad: "pl-[var(--ox)] pt-[var(--oy)]", block: "left-0 top-0 right-[var(--ox)] bottom-[var(--oy)] bg-[#d95959]" },
];

// SECTION 5: EVERY PRACTICE SIZE
export default function PracticeSizes() {
  // --- [DATA: SECTION 5 - PRACTICE SIZES] ---
  // icon: put the icon image path or link between the quotes, e.g. "/icons/billing.svg" for a file in the public folder.
  const practiceSizesData = [
    {
      title: "Center-Based Programs",
      desc: "Center sessions usually bill with POS 11 and skip EVV, but they produce the most units per client each day. BCBA and RBT units stack across the same session, so supervision has to line up on every claim. Prime Therapy Billing checks that pairing before units go out.",
      icon: "/icons/aba-therapy-page/practice%20type/Center-Based%20Programs.webp",
      // Evens out the empty space inside each image so all four icons look the same size
      iconScale: 1.14,
    },
    {
      title: "In-Home ABA",
      desc: "Home sessions bill with POS 12, and many states require an EVV record for each visit. Travel time usually isn't billable. Prime Therapy Billing matches every home visit to its EVV record before the claim transmits, so a missing check-in doesn't cost you the session.",
      icon: "/icons/aba-therapy-page/practice%20type/In-Home%20ABA.webp",
      // Evens out the empty space inside each image so all four icons look the same size
      iconScale: 1.1,
    },
    {
      title: "School and Community Settings",
      desc: "School sessions use POS 03 and other community locations use POS 99, and the authorization has to name the setting. Some payers exclude school-based ABA under the medical benefit, so coverage gets confirmed before the first school session is billed.",
      icon: "/icons/aba-therapy-page/practice%20type/School%20and%20Community%20Settings.webp",
      // Evens out the empty space inside each image so all four icons look the same size
      iconScale: 0.94,
    },
    {
      title: "Solo BCBA Practices",
      desc: "A solo BCBA has no RBT roster to manage, so the work centers on authorization renewals and payer panels. Prime Therapy Billing tracks each client's units and renewal dates, which keeps a one-clinician practice billing without gaps.",
      icon: "/icons/aba-therapy-page/practice%20type/Solo%20BCBA%20Practices.webp",
      // Evens out the empty space inside each image so all four icons look the same size
      iconScale: 0.99,
    },
  ];

  return (
    <section
      className="py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative overflow-hidden"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Top Badge */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <span
            className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm"
          >
            Practice Types
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold text-center tracking-tight leading-[1.15] max-w-[900px] mx-auto text-[#591e60] text-balance">
          {/* Three-part list of settings, approved as an exception to the no-triads rule (as on the medical billing page) */}
          <span className="text-[#d95959]">Tailored ABA Therapy Billing Services</span> for Center-Based,{" "}
          <span className="whitespace-nowrap">In&#8209;Home</span>, and School Programs
        </h2>

        {/* Subtitle */}
        <p
          className="max-w-[900px] mx-auto text-center leading-relaxed font-normal px-4 text-[18px] mt-[15px] mb-[30px] text-balance"
          style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}
        >
          Where the session happens changes what the claim needs. Center, home, school, and community sessions each carry their
          own place of service code, and home visits in many states also need an EVV record. Authorizations often have to name
          the setting too. Prime Therapy Billing sets up every claim for where care was delivered, so a well-documented session
          doesn&apos;t deny over a location detail. That holds for multi-site centers and solo BCBAs alike.
        </p>

        {/* Main Content Area (Cards Grid on Left + Blob on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-[1320px] mx-auto">

          {/* Left Column: 2x2 grid. Cards are built in CSS so they grow with their text; equal rows keep all four the same size.
              Pinned to the bottom of the row (the photo can be taller), so the caption below sits exactly 30px under the cards */}
          <div className="lg:col-span-8 xl:col-span-8 lg:self-end">
            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-6 [--ox:clamp(10px,1.2vw,15px)] [--oy:clamp(11px,1.5vw,18px)]">
              {practiceSizesData.map((item, idx) => {
                const offset = CARD_OFFSETS[idx % CARD_OFFSETS.length];

                return (
                  <div
                    key={idx}
                    className={`relative w-full h-full drop-shadow-sm transition-transform duration-300 hover:-translate-y-1 ${offset.pad}`}
                  >
                    {/* Coloured block behind the card */}
                    <div aria-hidden="true" className={`absolute rounded-[12px] ${offset.block}`} />

                    {/* Card Content */}
                    <div className="relative h-full flex flex-col items-center rounded-[12px] border border-[#d95959] bg-white px-5 py-5 sm:px-6 sm:py-6">
                      {/* Icon */}
                      <div className="flex h-12 shrink-0 justify-center items-center overflow-visible sm:h-14">
                        <div style={{ transform: `scale(${item.iconScale})` }}>
                          <CardIcon src={item.icon} className="w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
                        </div>
                      </div>

                      {/* Title: room for two lines from sm up so the dividers line up across a row */}
                      <h3 className="font-heading text-[22px] text-[#591e60] font-extrabold leading-[1.25] tracking-tight text-center mt-3 sm:min-h-[2.5em] flex items-center justify-center">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-3 w-full text-[16px] leading-[1.6] text-gray-700 text-left">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Organic Fluid Blob Graphic (shown only where it sits beside the cards) */}
          <div className="lg:col-span-4 xl:col-span-4 hidden lg:flex justify-end items-center relative select-none">
            <img
              src="/imgs/aba-therapy-page/PT%20image.webp"
              alt="ABA therapy practice specialist"
              loading="lazy"
              decoding="async"
              className="w-[120%] max-w-[560px] h-auto lg:translate-x-8 drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)] transition-transform duration-700 hover:scale-[1.01]"
            />
          </div>

        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Get a Quote for My ABA Program
          </Link>
        </div>
      </div>
    </section>
  );
}
