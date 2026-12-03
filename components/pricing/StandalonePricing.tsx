import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";
import { STANDALONE, formatUsd } from "@/config/pricing";
import DarkSectionBg from "@/components/DarkSectionBg";

// The only full list of standalone prices on the site (the service pages don't show prices), so the homepage's
// "See All Prices" link lands here. Every price comes from STANDALONE in config/pricing.ts.
// Layout: a price list with dotted leaders on a purple band, unlike any other pricing section on the site.
type PriceLine = { service: string; href?: string; price: string; note?: string };

const PER_REQUEST: PriceLine[] = [
  { service: "Eligibility check", href: "/insurance-verification-for-therapists", price: `${formatUsd(STANDALONE.eligibilityCheck)} each` },
  { service: "Full verification of benefits", price: `${formatUsd(STANDALONE.fullVob)} each` },
  { service: "Prior authorization", href: "/therapy-prior-authorization", price: `${formatUsd(STANDALONE.priorAuth)} each` },
  { service: "ABA prior authorization", price: `${formatUsd(STANDALONE.priorAuthAba)} each` },
];

const ON_RECOVERY: PriceLine[] = [
  { service: "Denial management", href: "/denial-management-for-therapists", price: `${STANDALONE.denialManagementPctOfRecovered}%`, note: "of recovered payments" },
  {
    service: "Old AR recovery",
    href: "/therapy-accounts-receivable-management",
    price: `${STANDALONE.oldArRecoveryPctOfRecovered}%`,
    note: `of recovered payments\n${formatUsd(STANDALONE.oldArProjectMinimum)} project minimum`,
  },
];

function PriceList({ title, lines }: { title: string; lines: PriceLine[] }) {
  return (
    <div className="flex h-full flex-col rounded-[16px] bg-white px-6 py-6 sm:px-8 sm:py-7 shadow-[0_20px_44px_-14px_rgba(0,0,0,0.5)]">
      <h3 className="font-heading text-[20px] font-extrabold text-[#591e60]">{title}</h3>
      <ul className="mt-4 list-none m-0 p-0 flex flex-col gap-4">
        {lines.map((line) => (
          <li key={line.service}>
            <div className="flex items-baseline gap-2">
              <span className="font-body text-[16px] font-semibold text-[#333333]">
                {line.href ? (
                  <Link href={line.href} className="underline decoration-[#d95959]/50 underline-offset-[3px] hover:text-[#d95959]">
                    {line.service}
                  </Link>
                ) : (
                  line.service
                )}
              </span>
              <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-4px] border-b-2 border-dotted border-[#591e60]/25" />
              <span className="font-heading shrink-0 text-right text-[16px] sm:text-[17px] font-extrabold text-[#d95959] max-w-[55%]">
                {line.price}
              </span>
            </div>
            {line.note && <p className="font-body mt-1 whitespace-pre-line text-right text-[13px] font-medium leading-[1.45] text-[#591e60]/75">{line.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

// SECTION 5: WHAT STANDALONE BILLING SERVICES COST (for practices not on a billing plan)
export default function StandalonePricing() {
  return (
    <section className="w-full bg-[#591e60] py-[clamp(48px,7vw,60px)] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="mx-auto max-w-[1320px] flex flex-col items-center text-center">
        <span className="font-heading bg-white text-[#591e60] border border-[#591e60] mb-3 sm:mb-4 px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
          Without a Billing Plan
        </span>

        <h2 className="font-heading max-w-[1000px] text-white text-[clamp(30px,3vw,42px)] font-extrabold tracking-tight leading-[1.15] text-balance">
          What <span className="text-[#f5a5a5]">Standalone Billing Services</span>&nbsp;Cost
        </h2>

        <p className="font-body max-w-[900px] text-[18px] leading-relaxed font-normal mt-[15px] mb-[30px] px-2 text-white/90 text-balance">
          Practices that keep billing in-house can still hand off single tasks. Each one is priced per request or as a share of
          what gets recovered, and standalone accounts carry a {formatUsd(STANDALONE.monthlyMinimum)} monthly&nbsp;minimum.
        </p>

        <div className="grid w-full max-w-[1040px] grid-cols-1 gap-6 text-left md:grid-cols-2">
          <PriceList title="Priced per Request" lines={PER_REQUEST} />
          <PriceList title="Priced on What's Recovered" lines={ON_RECOVERY} />
        </div>

        <p className="font-body mt-6 max-w-[760px] text-[15px] leading-relaxed text-white/80 text-balance">
          On a full billing plan, eligibility checks and prior authorizations move inside your&nbsp;percentage.
        </p>

        <div className="font-body mt-8 w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Quote My Standalone Services
          </Link>
        </div>
      </div>
    </section>
  );
}
