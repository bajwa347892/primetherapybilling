import ChevronSteps, { type ChevronStep } from "@/components/services/ChevronSteps";

// Step labels in place of day counts: switching timeframes are PENDING ops confirmation.
// ABA-specific details (authorizations carried over mid-span, RBT/BCBA roster, EVV links, units authorized vs billed)
// keep this distinct from the medical billing and mental health switching steps.
const TRANSITION_STEPS: ChevronStep[] = [
  {
    id: 1,
    title: "Caseload and\nPayer Review",
    icon: "/icons/aba-therapy-page/switching%20over/Caseload%20and%20Payer%20Review.webp",
    description:
      "The first call maps every client's active authorization, the RBTs and BCBAs who bill under it, and each payer you work with. Access to your practice management system and clearinghouse is all that's needed, and treatment plans keep coming from your BCBAs as before.",
    dayLabel: "Step 1",
    highlights: ["Active Authorizations", "RBT and BCBA Roster", "Payer Mix"],
  },
  {
    id: 2,
    title: "MCO Rules and\nEVV",
    icon: "/icons/aba-therapy-page/switching%20over/MCO%20Rules%20and%20EVV.webp",
    description:
      "Each MCO's claim rules, ERA and EFT routing, and payer enrollments get confirmed, and EVV links get tested where your state requires them. Billing runs inside CentralReach, Rethink, Motivity, or whichever of the 50+ supported platforms you use.",
    dayLabel: "Step 2",
    highlights: ["MCO Rules", "EVV Links", "ERA + EFT"],
  },
  {
    id: 3,
    title: "First Units Out",
    icon: "/icons/aba-therapy-page/switching%20over/First%20Units%20Out.webp",
    description:
      "Before the first units bill, every clinician's NPI, taxonomy, and credential modifier gets audited, along with each client's remaining authorized units. A denial on an early claim gets traced to its cause so the same mistake stays out of later batches.",
    dayLabel: "Step 3",
    highlights: ["NPI + Taxonomy", "Credential Modifiers", "Unit Balances"],
  },
  {
    id: 4,
    title: "Your First Numbers",
    icon: "/icons/aba-therapy-page/switching%20over/Your%20First%20Numbers.webp",
    description:
      "The first monthly report compares units authorized, units delivered, and units billed for each client, next to collections by payer. Older balances from your previous biller show up there too, as they get collected.",
    dayLabel: "Step 4",
    highlights: ["Units Authorized vs Billed", "Collections", "Recovered AR"],
  },
];

// SECTION 7: SWITCHING OVER
export default function SwitchingOver() {
  return (
    <section className="w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative z-0">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-[30px]">
          <div className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Switching Over
            </span>
          </div>

          <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60]">
            How Switching to <span className="text-[#d95959]">Outsourced ABA Billing</span> Works in Four Steps
          </h2>

          <p className="font-normal leading-[1.6] max-w-[900px] mx-auto text-[18px] mt-[15px] text-balance" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
            Changing ABA billers mid-authorization worries many owners, because sessions keep running while the switch happens.
            Prime Therapy Billing picks up inside your current practice management system, so BCBAs and RBTs carry on with the
            same session workflow. Open authorizations carry over with their unit balances, and older unpaid claims are
            recovered under your same rate.
          </p>
        </div>

        <ChevronSteps steps={TRANSITION_STEPS} className="pt-0" />
      </div>
    </section>
  );
}
