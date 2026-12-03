import Link from "next/link";
import SectionImage from "@/components/SectionImage";
import NotchCard from "./NotchCard";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";
import { BACKLOG_CLEANUP_ID } from "./constants";

// Illustration beside the cleanup report card; shows a dashed placeholder until the link is filled in
const SECTION_IMAGE = "/imgs/accounts-receivable-management/Your%20Cleanup%20Report%20v2.webp";

const COLUMNS = [
  {
    title: "Before Your Old Access Ends",
    icon: "/cards%20imgs/Accounts%20Receivable/Catching%20Up/Before%20Your%20Old%20Access%20Ends.webp",
    text: "First, we pull every open claim and every never-billed session from your EHR and clearinghouse. Then we save each claim's payer acceptance report (the 277CA), since many payers accept it as proof of timely filing. A 999 won't do that job; it only shows the batch passed format checks.",
    color: "#591e60",
  },
  {
    title: "After We Take Over",
    icon: "/cards%20imgs/Accounts%20Receivable/Catching%20Up/After%20We%20Take%20Over.webp",
    text: "Each item lands in one of four piles: never billed, stuck with no payer answer, aged past 120 days, or denied. Deadlines set the order, and the denied pile goes to our denial team with each appeal window marked. Anything past every deadline goes on a list with its cause, and the write-off call stays yours.",
    color: "#d95959",
  },
];

// SECTION 4: BACKLOG CLEANUP (anchor target of the hero's secondary link)
// White band: header, two notched cards side by side (stacked on phones), then the cleanup report card beside an
// illustration (stacked on phones and tablets).
export default function BacklogCleanup() {
  return (
    <section id={BACKLOG_CLEANUP_ID} className={`scroll-mt-24 font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          wideIntro
          eyebrow="Catching Up"
          heading={
            <>
              <Accent>Therapy Billing Backlog Cleanup</Accent> and Old AR Recovery
            </>
          }
          intro={
            <>
              Backlogs usually trace back to one change that billing didn&apos;t keep up with. A biller quits, the practice moves to
              a new EHR, a new clinician waits months on{" "}
              <Link href="/insurance-credentialing-for-therapists" className="font-semibold underline underline-offset-2 hover:text-[#d95959]">
                credentialing
              </Link>
              , or the owner runs out of evenings to bill. Whatever caused it, the cleanup starts the same way.
            </>
          }
        />

        {/* Desktop: the two notched cards stacked in the left column; the illustration on top of the cleanup report card in
            the right column. Phones and tablets: everything in one column (cards, illustration, report card). */}
        {/* items-end: the "After We Take Over" card and the cleanup report card share one bottom line */}
        <div className="grid grid-cols-1 items-end gap-10 pt-4 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            {COLUMNS.map((column) => (
              <NotchCard key={column.title} {...column} />
            ))}
          </div>

          {/* 6px gap = the purple strip's overhang above the card, so the picture's bottom meets the strip */}
          <div className="flex flex-col gap-1.5">
            <div className="mx-auto w-full max-w-[420px]">
              <SectionImage src={SECTION_IMAGE} shape="aspect-[6/5]" fit="contain" className="object-bottom" />
            </div>

            {/* Cleanup report card with a purple strip along its top edge */}
            <div className="relative mx-auto w-full max-w-[520px] rounded-[12px] bg-[#f3eef5] px-8 pb-9 pt-10 shadow-[0_10px_24px_rgba(50,15,60,0.14)] sm:px-12">
              <span aria-hidden="true" className="absolute -top-1.5 left-8 right-14 h-3 rounded-full bg-[#591e60]" />
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">Your Cleanup Report</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#333333]">
                Once the cleanup is done, you get a report with dollars recovered, claims still open, and recommended write-offs by
                cause. It also shows the billing patterns that let the backlog build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
