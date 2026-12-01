const STEPS = [
  {
    title: "1. Within One Business Day",
    icon: "/icons/contact-us-page/after%20you%20sumit/Within%20One%20Business%20Day.webp",
    desc: "A specialist replies by email or phone, whichever you picked. Not a scheduling link. An actual person with a question about your payer mix.",
  },
  {
    title: "2. The Audit Call",
    icon: "/icons/contact-us-page/after%20you%20sumit/The%20Audit%20Call.webp",
    desc: "Twenty to thirty minutes. We go through your denials, your aging, and either your unit counts or your authorization load depending on what you bill. You leave with numbers whether or not you sign.",
  },
  {
    title: "3. A Written Quote",
    icon: "/icons/contact-us-page/after%20you%20sumit/A%20Written%20Quote.webp",
    desc: "Your rate in writing, based on your collections and claim volume. No setup fee, and nothing starts until you say so.",
  },
];

// SECTION 3: THREE STEPS, NO SALES SEQUENCE
export default function ThreeSteps() {
  return (
    <section className="py-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-white">
      <div className="max-w-[1320px] mx-auto text-center">
        {/* Top Purple Badge */}
        <div className="inline-block mb-4">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            After You Submit
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold tracking-tight text-[#591e60] leading-[1.15] mb-10 sm:mb-14">
          <span className="text-[#d95959]">Three Steps</span>,{" "}
          No Sales Sequence
        </h2>

        {/* Three equal cards: dark text on a pale panel keeps every description readable */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-6 max-w-[1100px] mx-auto">
          {STEPS.map((step) => (
            <div key={step.title} className="h-full rounded-[12px] overflow-hidden bg-white border-t-[6px] border-[#591e60] shadow-[0_6px_16px_rgba(89,30,96,0.16)] flex flex-col transition-transform duration-300 hover:-translate-y-1">
              <div className="pt-7 pb-5 px-6 flex flex-col items-center bg-white">
                <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#591e60] min-h-[2.5em] mb-4">
                  {step.title}
                </h3>
                <img
                  src={step.icon}
                  alt={`${step.title.slice(3)} icon`}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="w-24 h-24 object-contain drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]"
                />
              </div>
              <div className="flex-1 bg-[#fbf6fa] px-6 py-6">
                <p className="text-[16px] leading-[1.6] text-[#333333]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
