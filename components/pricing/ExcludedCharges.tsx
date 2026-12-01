import { altFromSrc } from "@/utils/altFromSrc";
import { BILLING_TERMS, formatUsd } from "@/config/pricing";

// Per-authorization charges (ABA pays past the BCBA allowance) and termination fees (30-day cancellation is
// PENDING ops confirmation) were removed on 2026-11-26. Add termination back once ops confirms the term.
const primeInvoiceCharges = [
  {
    id: 1,
    title: 'Setup Fees',
    icon: '/icons/pricing-page/no%20hidden%20costs/1%20Setup%20Fees.webp',
    description: `Onboarding and account setup cost ${formatUsd(BILLING_TERMS.setupFee)}.`,
  },
  {
    id: 2,
    title: 'Per-Verification Charges',
    icon: '/icons/pricing-page/no%20hidden%20costs/2%20Per-Verification%20Charges.webp',
    description: 'Eligibility checks are part of the rate at every tier, however many you run.',
  },
  {
    id: 4,
    title: 'Statement Fees',
    icon: '/icons/pricing-page/no%20hidden%20costs/4%20Statement%20Fees.webp',
    description: 'Patient statements go out on your billing cycle with no per‑statement charge.',
  },
  {
    id: 5,
    title: 'Monthly Platform Fees',
    icon: '/icons/pricing-page/no%20hidden%20costs/5%20Monthly%20Platform%20Fees.webp',
    description: "There's no software or portal fee on top of your rate.",
  },
];

// SECTION 6: FEES THAT NEVER APPEAR ON YOUR INVOICE
export default function ExcludedCharges() {
  return (
    <section className="w-full bg-white py-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col items-center">
      <div className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
        Off Your Invoice
      </div>

      <h2 className="font-heading max-w-[1100px] text-[#591e60] text-[clamp(30px,3vw,42px)] font-extrabold tracking-tight leading-[1.15] text-center text-balance">
        Fees That Never Appear on <span className="text-[#d95959]">Your&nbsp;Invoice</span>
      </h2>

      <p className="font-body max-w-[900px] text-center text-[18px] leading-relaxed font-normal mt-[15px] mb-10 sm:mb-14 px-2 text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
        Your monthly invoice shows the billing percentage and, for ABA practices, any authorizations past the allowance. These
        four charges never appear on&nbsp;it.
      </p>

      <div className="w-full max-w-[860px] grid grid-cols-1 sm:grid-cols-2 gap-y-8 sm:gap-y-10 gap-x-[30px] px-2 justify-items-center">
        {primeInvoiceCharges.map((charge) => (
          <div
            key={charge.id}
            className="relative h-[160px] w-full max-w-[400px] transition-transform duration-300 hover:-translate-y-1.5"
          >
            <div className="absolute -top-2.5 inset-x-0 h-10 bg-[#591e60] rounded-t-[28px] z-0" />
            <div className="relative z-10 h-full bg-white rounded-[12px] p-5 flex items-center gap-4 text-left shadow-[0_12px_26px_rgba(50,15,60,0.13)]">
              <img
                src={charge.icon}
                alt={altFromSrc(charge.icon)}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 object-contain drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]"
              />

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-[clamp(19px,6vw,22px)] text-[#591e60] font-bold tracking-tight mb-1">
                  {charge.title}
                </h3>

                <p className="font-body text-gray-700 text-[14px] md:text-[16px] font-normal leading-relaxed">
                  {charge.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
