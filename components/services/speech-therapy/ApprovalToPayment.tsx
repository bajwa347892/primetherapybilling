import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import { SECTION_PADDING, Eyebrow, Accent } from "@/components/services/occupational-therapy/ui";
import { CREDENTIALING, formatUsd } from "@/config/pricing";

// Paste the section image link here; until then a dashed placeholder holds its place
const SECTION_IMAGE = "/cards%20imgs/Speech%20Therapy%20Billing/From%20Approval%20to%20Payment/From%20Approval%20to%20Payment%20v2.webp";

const STEPS = [
  "Load each payer's effective date, which can reach back before the approval letter",
  "Bill the held sessions that fall inside that effective date",
  "Match ERA and EFT to your billing account, so payments post electronically from the start",
  "Confirm taxonomy 235Z00000X and group reassignment on the first claim",
];

// SECTION 5: FROM APPROVAL TO PAYMENT
// Two columns on desktop: eyebrow, heading, intro and a lilac panel listing the four same-day tasks on the left,
// the section image on the right. Stacked (text first) on phones and tablets. Then the credentialing link line.
export default function ApprovalToPayment() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-4 sm:mb-5">
              <Eyebrow onWhite={false}>From Approval to Payment</Eyebrow>
            </div>
            <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] max-lg:text-balance">
              <Accent>Gap-Free</Accent> Billing From the Day Your <Accent>New SLP Is Approved</Accent>
            </h2>
            <p
              className="max-w-[900px] text-[16px] md:text-[18px] leading-[1.6] font-normal mt-[15px]"
              style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}
            >
              Every week between a new SLP&apos;s start date and payer approval is revenue waiting to be collected. Once
              approval lands, the billing team handles four steps right away:
            </p>

            <ul className="mt-6 w-full space-y-4 rounded-[12px] bg-white p-6 text-left shadow-[0_4px_16px_rgba(89,30,96,0.07)] sm:p-8">
              {STEPS.map((step) => (
                <li key={step} className="flex gap-4 text-[16px] font-medium leading-[1.6] text-[#333333]">
                  <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-[#d95959]" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Capped below 1024px, so on tablets the image doesn't run the full width and twice the height of the list.
              Desktop: scaled up 20% with a transform, which enlarges the picture without making the section taller */}
          <div className="mx-auto w-full max-w-[560px] lg:max-w-none lg:scale-[1.2]">
            <SectionImage src={SECTION_IMAGE} shape="aspect-[4/3]" fit="contain" />
          </div>
        </div>

        <p className="mt-[30px] text-center font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
          Need your SLPs credentialed first? See how our{" "}
          <Link
            href="/insurance-credentialing-for-therapists"
            className="font-semibold text-[#d95959] underline underline-offset-4 decoration-[#d95959]/60 transition-colors hover:text-[#591e60] hover:decoration-[#591e60]/60"
          >
            insurance credentialing for therapists
          </Link>{" "}
          works, from {formatUsd(CREDENTIALING.commercial)} per commercial payer.
        </p>
      </div>
    </section>
  );
}
