import type { ReactNode } from "react";
import Link from "next/link";
import CardIcon from "@/components/about-us/CardIcon";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import NumberedFeatureCards from "@/components/services/NumberedFeatureCards";
import { type PracticeIcon } from "@/components/services/occupational-therapy/PracticeRows";
import FlowLine from "@/components/services/occupational-therapy/FlowLine";
import RateChart from "@/components/services/occupational-therapy/RateChart";
import StatsPanel, { type StatItem } from "@/components/StatsPanel";
import { SECTION_PADDING, SectionHeader, Accent, DataTable } from "@/components/services/occupational-therapy/ui";
import { SectionCta } from "./ui";
import { SOURCE_URLS } from "./sources";
import { BILLING_RATE_MAX, BILLING_RATE_MIN, BILLING_TIERS, billingFee, formatPct, formatUsd } from "@/config/pricing";
import ProblemCards from "./ProblemCards";
import PayerCards from "./PayerCards";
import PracticeGrid from "./PracticeGrid";

const LINK = "font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]";
const H3 = "font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]";
const CARD_TEXT = "text-[16px] leading-[1.6] text-[#333333]";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

function Check({ className = "text-[#d95959]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`mt-[3px] h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

// ─── SECTION 2: PROOF STATS ─────────────────────────────────────────────────

const STATS: StatItem[] = [
  { stat: "98.7%", label: "Clean Claim Rate", desc: "Accepted on first submission" },
  { stat: "8", label: "Psychology Services", desc: "From testing evaluations to monthly reports" },
  { stat: "BAA First", label: "Before Any Access", desc: "Signed before anyone opens a record" },
  { stat: "500+", label: "Therapy Practices Billed", desc: "Across five therapy specialties" },
];

export function ProofStats() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
    </section>
  );
}

// ─── SECTION 3: PROBLEMS WE SOLVE ───────────────────────────────────────────

const PROBLEMS: { title: string; text: string }[] = [
  {
    title: "Misplaced Testing Minutes",
    text: "When administration minutes land on 96130, the claim overbills payers and invites a refund request later. Minutes left off the claim go unpaid. Prime checks each battery's time log against 96130 to 96139 with the 31-minute and 16-minute unit rules before submission, so the claim matches the hours you documented.",
  },
  {
    title: "Blocked Same-Day Sessions",
    text: "Psychologists and technicians often test the same patient on one day, yet an NCCI edit blocks 96136 and 96138 together unless the claim carries modifier 59 or the X modifier the payer requires. Our billing team adds the right modifier and keeps the two time logs apart on one claim.",
  },
  {
    title: "Testing Hours Running Out",
    text: "Commercial and Medicare Advantage plans often approve testing for a set number of hours inside a date window. Testing past either limit risks a denial of the extra hours. Prime tracks hours used against each approval and requests more time before the cap, so the battery stays within approved hours.",
  },
  {
    title: "Missing Referral Basis",
    text: "Payers need records showing a referral question and medical necessity before paying for testing. Many plans exclude school-only or vocational testing, and some limit uncomplicated ADHD testing. We confirm the referral basis and link diagnoses such as F90.2, F84.0, R41.840, or G31.84 before testing starts, so the battery stays billable.",
  },
  {
    title: "Late PECOS Enrollment",
    text: "Medicare pays a clinical psychologist only after CMS-855I enrollment in PECOS, and billing usually reaches back just 30 days before the effective date. Earlier sessions go unpaid. Prime files enrollment early and matches your NPPES taxonomy to your license, so new psychologists can bill Medicare from the first eligible date.",
  },
  {
    title: "Split Authorization Tracking",
    text: "A therapy authorization usually doesn't cover testing, and some plans route testing requests to a separate behavioral health vendor. When the two approvals sit in different spreadsheets, staff book batteries without one. Prime tracks both side by side for each patient and flags any session booked without the right approval.",
  },
];

export function ProblemsWeSolve() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Problems We Solve"
          heading={
            <>
              Costly <Accent>Psychology Billing Problems</Accent> Prime Solves
            </>
          }
          intro="Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide, including PhD and PsyD psychologists. Our psychology billing services start with the six problems below, and each card shows the fix and what it means for your practice."
        />

        <ProblemCards problems={PROBLEMS} />

        <SectionCta
          lead="After we sign a BAA, send us a few recent testing claims, and a specialist will show you which of these six problems is costing your practice." highlight="costing your practice"
          button="Check My Testing Claims"
        />
      </div>
    </section>
  );
}

// ─── SECTION 4: SERVICES ────────────────────────────────────────────────────

// `label` is the plain-text name for the card button, for a card whose title is a link.
// `href` is the related page the card's button opens; without one it goes to the Contact Us page
const SERVICES: { title: ReactNode; label?: string; href?: string; codes: string; text: ReactNode }[] = [
  {
    title: "Testing Evaluation Billing",
    codes: "96130 and 96131",
    text: "Prime bills all evaluation work: data integration, interpretation, clinical decisions, treatment planning, the written report, and feedback. 96130 covers the first hour and 96131 each added hour, from documented time.",
  },
  {
    title: "Neuropsychological Evaluation Billing",
    codes: "96132, 96133, 96116, and 96121",
    text: "Neuropsychological evaluations bill hourly under 96132 and 96133, and Prime bills the neurobehavioral status exam under 96116 and 96121. Each claim carries the diagnosis your referral supports, such as TBI.",
  },
  {
    title: "Psychologist Test Administration",
    codes: "96136 and 96137",
    text: "When you administer and score two or more tests yourself, Prime bills your testing time in 30-minute units under 96136 and 96137, on the same claim as your evaluation code.",
  },
  {
    title: "Technician Test Administration",
    codes: "96138 and 96139",
    text: "Your psychometrist's time bills under 96138 and 96139 while you supervise. Prime confirms who administered each test from the session record, since billing 96136 for technician time invites an audit.",
  },
  {
    title: "Therapy and Intake Billing",
    href: "/specialities/mental-health-billing-services",
    codes: "90791, 90832, 90834, 90837, 90846, 90847, 90853",
    text: (
      <>
        Prime bills 90791 intakes, psychotherapy under 90832, 90834, or 90837, family sessions under 90846 or 90847, 90853 groups,
        and 90785 interactive complexity. Therapy-only clinicians use our{" "}
        <Link href="/specialities/mental-health-billing-services" className={LINK}>
          mental health billing services
        </Link>
        .
      </>
    ),
  },
  {
    title: "Testing Prior Authorization",
    href: "/therapy-prior-authorization",
    codes: "Commercial, Medicaid, and Medicare Advantage",
    text: (
      <>
        Prime files testing requests with the clinical details plans want and seeks extensions early. Under CMS-0057-F, Medicare
        Advantage and Medicaid plans must decide most standard requests{" "}
        <External href={SOURCE_URLS.priorAuthRule}>within seven calendar days</External>.
      </>
    ),
  },
  {
    title: (
      <Link href="/insurance-credentialing-for-therapists" className="hover:text-[#d95959] transition-colors">
        Psychologist Credentialing
      </Link>
    ),
    label: "Psychologist Credentialing",
    href: "/insurance-credentialing-for-therapists",
    codes: "Medicare, Medicaid, and commercial panels",
    text: "Prime handles PECOS enrollment, commercial panel applications, CAQH upkeep, and revalidation for each psychologist. Some payers use a separate fee schedule for psychologists, so we check every panel assignment first.",
  },
  {
    title: "Monthly Billing Reports",
    codes: "Testing and therapy, reported separately",
    text: "Each month, you see testing and therapy side by side: first-pass rate, denial categories, authorization approvals, and days to payment. A review call with your account manager follows every report.",
  },
];

export function Services() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Testing and Therapy Billing"
          heading={
            <>
              Proven <Accent>Psychology Billing Services</Accent> for Every Test and Session
            </>
          }
          intro={`Prime Therapy Billing bills every claim type a psychology practice sends, testing and therapy alike, with rates from ${formatPct(BILLING_RATE_MIN)} of collections. Each card shows what Prime handles and what changes for your practice.`}
        />

        <HoverRevealCards
          label="Psychology billing services"
          cards={SERVICES.map((service, index) => {
            const name = service.label ?? String(service.title);
            return {
              key: index,
              title: service.title,
              label: name,
              href: service.href,
              // Card image: public/cards imgs/psychology-billing-services/services/<card name>.webp
              image: `/cards%20imgs/psychology-billing-services/services/${encodeURIComponent(name)}.webp`,
              description: (
                <>
                  <span className="font-heading mb-2 inline-flex w-fit rounded-md bg-white/15 px-2.5 py-1 text-[13px] font-bold leading-snug text-white">
                    {service.codes}
                  </span>
                  <p>{service.text}</p>
                </>
              ),
            };
          })}
        />

        <p className={`${CARD_TEXT} mx-auto mt-8 max-w-[1060px] text-center`}>
          Alongside psychology billing and coding services, every account includes eligibility and benefits checks, coordination of
          benefits, claim scrubbing, 837P submission inside each payer&apos;s timely filing limit, ERA payment posting, denial appeals
          through each payer&apos;s appeal levels, AR follow-up, and patient statements.
        </p>

        <SectionCta
          lead="Want the full list of what your rate covers? See every service included in a Prime account." highlight="every service included"
          button="See What's Included"
          href="#pricing-includes"
        />
      </div>
    </section>
  );
}

// ─── SECTION 5: PAYERS ──────────────────────────────────────────────────────

const PAYERS: { title: string; text: ReactNode }[] = [
  {
    title: "Medicare Part B Testing",
    text: (
      <>
        Medicare covers psychological testing when results shape diagnosis or treatment. Prime checks each record against your
        MAC&apos;s LCD, such as <External href={SOURCE_URLS.lcd}>WPS L34646</External>: suspected condition, referral findings, tests
        given, time, who administered them, and the report. Multi-day batteries follow the MAC&apos;s date-of-service rule and per-day
        MUE limits.
      </>
    ),
  },
  {
    title: "Commercial and Advantage Plans",
    text: "Most commercial and Medicare Advantage approvals set four limits: approved codes, maximum hours, a date window, and the rendering provider. Prime tracks all four for each evaluation and checks whether the medical plan or a behavioral health vendor such as Carelon or Optum issues the approval.",
  },
  {
    title: "Medicaid and Telehealth",
    text: (
      <>
        Medicaid testing rules change by state and managed care plan, from covered tests to approval steps, and Prime tracks them.
        Medicare lists 96130 to 96139 as <External href={SOURCE_URLS.telehealthList}>telehealth services</External>. For video
        testing, we bill POS 10 or POS 02 and add modifier 95 where payers require it.
      </>
    ),
  },
];

// Paste each card's icon link here (same order as PAYERS); until then an empty dashed slot holds its place
const PAYER_ICONS: string[] = ["/cards%20imgs/Psychology%20Billing/Medicare%20and%20Commercial%20Payers/Medicare%20Part%20B%20Testing.webp", "/cards%20imgs/Psychology%20Billing/Medicare%20and%20Commercial%20Payers/Commercial%20and%20Advantage%20Plans.webp", "/cards%20imgs/Psychology%20Billing/Medicare%20and%20Commercial%20Payers/Medicaid%20and%20Telehealth.webp"];

export function Payers() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Medicare and Commercial Payers"
          heading={
            <>
              Payer-by-Payer <Accent>Medical Billing for Psychologists</Accent>
            </>
          }
          intro="Medicare and commercial plans judge testing claims against different rulebooks, and Medicaid adds state rules on top. Prime Therapy Billing checks every claim against the payer's rulebook before it goes out, so your team doesn't have to learn them."
        />

        {/* Default: white card with rippling rings, icon, title, two lines of text and "Read more...". Clicking
            "Read more..." or the arrow shows the purple side with the full text (see PayerCards.tsx) */}
        <PayerCards cards={PAYERS.map((payer, index) => ({ ...payer, icon: PAYER_ICONS[index] ?? "" }))} />

        <SectionCta lead="Bring your payer list to a specialist, and we'll walk through what Prime checks for each plan you bill." highlight="each plan you bill" button="Review My Payer Mix" />
      </div>
    </section>
  );
}

// ─── SECTION 6: PRACTICES WE SERVE ──────────────────────────────────────────

const PRACTICES: { title: ReactNode; name: string; key: string; icon: PracticeIcon; text: string }[] = [
  {
    key: "solo",
    name: "Solo Psychologists",
    icon: "solo",
    title: "Solo Psychologists",
    text: "Billing stops competing with report writing. Prime runs your claims and testing approvals, and one account manager answers every payer question, so your evenings stay free of insurance phone calls.",
  },
  {
    key: "group",
    name: "Group Practices",
    icon: "group",
    title: (
      <Link href="/group-practices" className="hover:text-[#d95959] transition-colors">
        Group Practices
      </Link>
    ),
    text: "Prime enrolls every psychologist under your group's tax ID, and monthly reports break results out by clinician. Therapists in a mixed group bill on the same account at one rate.",
  },
  {
    key: "neuro",
    name: "Neuropsychologists",
    icon: "brain",
    title: "Neuropsychologists",
    text: "Multi-day batteries with psychometrists are routine for neuropsychologists. Prime's neuropsychology billing services split technician and psychologist time and check per-day unit limits before each claim goes out to the payer.",
  },
  {
    key: "child",
    name: "Child and Adolescent Testing",
    icon: "pediatric",
    title: "Child and Adolescent Testing",
    text: "ADHD and autism evaluations often hit educational testing exclusions. Prime ties each request to a diagnostic or treatment question and bills developmental testing under 96112 and 96113 where they fit.",
  },
  {
    key: "telehealth",
    name: "Telehealth Psychologists",
    icon: "screen",
    title: "Telehealth Psychologists",
    text: "Remote testing and therapy bill with the place-of-service code and modifier each payer requires. Prime also confirms which tests a plan accepts by video before you schedule the first session.",
  },
  {
    key: "new",
    name: "New Practices",
    icon: "new",
    title: "New Practices",
    text: "Prime files PECOS and commercial panel applications as soon as you sign on, and sets up CAQH and your NPPES taxonomy, so billing can start on your first eligible date.",
  },
];

export function PracticesWeServe() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Practices We Serve"
          heading={
            <>
              Tailored <Accent>Billing Services for Psychologists</Accent> in Every Practice Setting
            </>
          }
          intro="Prime Therapy Billing's psychologist medical billing services fit every stage, from a first solo office to a multi-location testing group. Each card shows what changes for your type of practice."
        />

        {/* Still grid of framed cards (no animation): every card shows its icon, title and description */}
        <PracticeGrid cards={PRACTICES.map((practice) => ({ key: practice.key, title: practice.title, image: `/cards%20imgs/Psychology%20Billing/Practices%20We%20Serve/${encodeURIComponent(practice.name)}.webp`, description: practice.text }))} />

        <SectionCta lead="Share your practice type and payers, and we'll send next steps for your setup." highlight="next steps for your setup" button="Get My Practice Plan" />
      </div>
    </section>
  );
}

// ─── SECTION 7: WHY PRIME ───────────────────────────────────────────────────

const REASONS: { title: string; text: ReactNode }[] = [
  {
    title: "Focused Billing Team",
    text: (
      <>
        Every claim Prime bills is a therapy claim, so your billers know 96130 to 96139 and NCCI edits. Add{" "}
        <Link href="/specialities/aba-therapy-billing" className={LINK}>
          ABA
        </Link>
        ,{" "}
        <Link href="/specialities/speech-therapy-billing-services" className={LINK}>
          speech
        </Link>
        , OT, or counseling, and those services join your account.
      </>
    ),
  },
  {
    title: "One Account Manager",
    text: "One account manager handles your testing and therapy claims and answers questions within one business day. You explain your practice once, and the same person leads every monthly review call.",
  },
  {
    title: "No New Software",
    text: "Prime works inside whatever EHR you already use, from SimplePractice and TherapyNotes to Valant and TheraNest. Your staff keeps its workflow, with no migration and no new system to learn.",
  },
  {
    title: "BAA Before Access",
    text: "Prime signs a Business Associate Agreement before anyone on our team opens a patient record. Access stays limited to the people working your account, under HIPAA rules for business associates.",
  },
];

export function WhyPrime() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Our Difference"
          heading={
            <>
              Why Psychologists Choose Prime Over <Accent>General Medical Billers</Accent>
            </>
          }
          intro="Many medical billing companies for psychologists also bill cardiology and podiatry claims. Prime Therapy Billing bills therapy practices only, so the team on your account works testing and psychotherapy rules every day."
        />

        {/* Same numbered feature cards as the other pages' Why Prime sections; paste icon links into `icon` */}
        <NumberedFeatureCards cards={REASONS.map((reason, index) => ({ id: index + 1, icon: `/cards%20imgs/Psychology%20Billing/Our%20Difference/${encodeURIComponent(reason.title)}.webp`, title: reason.title, description: reason.text }))} iconClassName="-my-1 h-12 w-12 shrink-0 sm:h-14 sm:w-14" whiteCards barInside />

        <SectionCta lead="Ask a specialist how Prime would bill your testing and therapy claims on a short intro call." highlight="short intro call" button="Schedule My Intro Call" href="/contact-us" />
      </div>
    </section>
  );
}

// ─── SECTION 8: ONBOARDING ──────────────────────────────────────────────────

const STEPS = [
  {
    title: "Free Billing Assessment",
    text: "Send us denial reports and payer totals without patient details. A specialist shows you where denials and authorization gaps are costing your practice, at no charge and with no obligation.",
  },
  {
    title: "BAA and EHR Access",
    text: "Prime signs a BAA before anyone opens a record, then connects to your current EHR. Your staff keeps its routine, and nobody re-enters patient data or learns any new software.",
  },
  {
    title: "Enrollment and Authorization Review",
    text: "We check each psychologist's enrollment and panel status with every payer, then list every open testing authorization with its remaining hours, so batteries already in progress finish inside their approval.",
  },
  {
    title: "Claims Go Live",
    text: "Clean claims start going out on the start date you pick, once onboarding is complete. Your account manager then books the first monthly review call and walks you through the early numbers.",
  },
];

const STEP_ICONS: string[] = ["/cards%20imgs/Psychology%20Billing/Onboarding/Free%20Billing%20Assessment.webp", "/cards%20imgs/Psychology%20Billing/Onboarding/BAA%20and%20EHR%20Access.webp", "/cards%20imgs/Psychology%20Billing/Onboarding/Enrollment%20and%20Authorization%20Review.webp", "/cards%20imgs/Psychology%20Billing/Onboarding/Claims%20Go%20Live.webp"];

export function Onboarding() {
  return (
    <section className={`font-body w-full bg-white ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          eyebrow="Onboarding"
          heading={
            <>
              Low-Risk Switch to Prime <Accent>Without Disrupting Your Cash Flow</Accent>
            </>
          }
          intro="Prime Therapy Billing moves your billing over in four steps, with no setup fee and no long-term contract. Claims keep going out during the handoff, and open testing authorizations stay tracked until Prime goes live."
        />

        {/* Same winding, scroll-drawn line as the speech therapy page's onboarding steps (see FlowLine). Paste each
            icon link into STEP_ICONS; until then an empty dashed slot holds its place */}
        <div className="relative max-w-[960px] mx-auto">
          <div className="hidden sm:block relative h-[200px] -mb-[5px]">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10 flex h-28 w-28 items-center justify-center rounded-[12px] bg-white shadow-[0_24px_50px_-24px_rgba(89,30,96,0.55)] border border-[#591e60]/[0.06]">
              <CardIcon src="/cards%20imgs/Psychology%20Billing/Onboarding/Onboarding%20Start.webp" alt="Psychology billing onboarding" className="h-16 w-16 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
            </div>
            <span
              aria-hidden="true"
              data-flow-start
              className="absolute left-1/2 -translate-x-[2.5px] top-28 bottom-0 w-14 border-l-[5px] border-b-[5px]"
              style={{ borderColor: "transparent", borderBottomLeftRadius: "56px" }}
            />
          </div>
          <ol id="psych-steps-line" className="flex flex-col">
            {STEPS.map((step, index) => {
              const turnRight = index % 2 === 0;
              const isFirst = index === 0;
              const isLast = index === STEPS.length - 1;
              return (
                <li key={step.title} className={`relative ${isFirst ? "" : "-mt-[5px]"}`}>
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute inset-y-0 w-14 border-y-[5px] ${turnRight ? "right-0 border-r-[5px]" : "left-0 border-l-[5px]"}`}
                    style={{
                      borderColor: "transparent",
                      ...(turnRight
                        ? { borderTopRightRadius: "56px", borderBottomRightRadius: "56px" }
                        : { borderTopLeftRadius: "56px", borderBottomLeftRadius: "56px" }),
                    }}
                  />
                  {isFirst && <span aria-hidden="true" className="hidden sm:block absolute top-0 left-[calc(50%+52px)] right-14 h-[5px]" />}
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute bottom-0 h-[5px] ${isLast ? (turnRight ? "left-0 right-14" : "left-14 right-0") : "left-14 right-14"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute z-10 top-1/2 -translate-y-1/2 h-[72px] w-4 rounded-full bg-[#d95959] ${turnRight ? "-right-[5.5px]" : "-left-[5.5px]"}`}
                  />
                  <div
                    className={`relative flex flex-row items-start sm:items-center gap-5 py-5 sm:py-7 ${
                      turnRight ? "sm:gap-16 lg:gap-20 sm:pl-10 sm:pr-24" : "sm:gap-10 sm:pr-10 sm:pl-24 sm:flex-row-reverse sm:justify-between"
                    }`}
                  >
                    <div data-flow-node className="flex h-14 w-14 sm:h-40 sm:w-40 shrink-0 items-center justify-center rounded-[12px] sm:rounded-[12px] bg-white shadow-[0_24px_50px_-28px_rgba(89,30,96,0.5)] border border-[#591e60]/[0.06]">
                      <CardIcon src={STEP_ICONS[index] ?? ""} alt={step.title} className="h-9 w-9 sm:h-28 sm:w-28 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />
                    </div>
                    <div className={`min-w-0 max-w-[560px] ${turnRight ? "" : "sm:mr-auto"}`}>
                      <span className="font-heading inline-flex items-center rounded-md bg-[#591e60] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                        Step {index + 1}
                      </span>
                      <h3 className="font-heading mt-3 sm:mt-4 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">{step.title}</h3>
                      <p className="mt-3 text-[16px] leading-[1.6] text-[#333333]">{step.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <FlowLine listId="psych-steps-line" />
        </div>

        <SectionCta lead="Pick a start date, and your account manager handles every step from there." highlight="handles every step" button="Start My Switch" />
      </div>
    </section>
  );
}

// ─── SECTION 9: PRICING ─────────────────────────────────────────────────────

// Every rate and the worked example come from config/pricing.ts
const [STARTER, GROWTH] = BILLING_TIERS;
const EXAMPLE_COLLECTIONS = 40_000;
const EXAMPLE = billingFee(EXAMPLE_COLLECTIONS);

const INCLUDES = [
  "Testing and therapy coding and claim submission",
  "Testing prior authorization and hour tracking",
  "Eligibility and benefits checks",
  "Payment posting and denial appeals",
  "AR follow-up and patient statements",
  "Monthly testing and therapy report with a review call",
  "One account manager for your practice",
];

const COMPARISON = [
  ["Testing code knowledge", "One person learning 96130 to 96139 on the job", "Billers who work therapy claims every day"],
  ["Coverage when someone is out", "Claims wait", "A team covers your account"],
  ["Billing software", "You pay for it", "Prime works in your EHR"],
  ["Code and payer rule changes", "You train for them", "Our team tracks them"],
  ["Cost when claims don't pay", "Salary paid anyway", "No percentage fee on unpaid claims"],
];

export function Pricing() {
  return (
    <section id="pricing" className={`scroll-mt-24 font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Pricing"
          heading={
            <>
              Straightforward Pricing <Accent>From {formatPct(BILLING_RATE_MIN)} of Collections</Accent>
            </>
          }
          intro={`Prime Therapy Billing charges a percentage of collections, from ${formatPct(BILLING_RATE_MAX)} under ${formatUsd(STARTER.maxCollections)} a month down to ${formatPct(BILLING_RATE_MIN)} above ${formatUsd(GROWTH.maxCollections)}, so the fee moves with your revenue. Below ${formatUsd(STARTER.maxCollections)}, a ${formatUsd(STARTER.monthlyMinimum)} monthly minimum applies. Setup is free, and there's no long-term contract.`}
        />

        {/* Same design as the speech therapy page's pricing: the rate chart beside what the rate covers, then
            in-house vs Prime with the Prime column raised as a purple card */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-center gap-x-12 gap-y-4 rounded-[16px] bg-white shadow-[0_4px_16px_rgba(89,30,96,0.07)] p-5 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
          <div className="flex flex-col gap-4">
            <RateChart label="Psychology billing rate" />
            <p className={`${CARD_TEXT} px-1`}>
              A practice collecting {formatUsd(EXAMPLE_COLLECTIONS)} a month pays {formatPct(EXAMPLE.tier.ratePct)}, or {formatUsd(EXAMPLE.fee)}. No
              percentage fee applies to claims the payer never pays.
            </p>
          </div>

          <div id="pricing-includes" className="scroll-mt-28 mt-4 lg:mt-0">
            <h3 className={H3}>What Your Rate Includes</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {INCLUDES.map((item) => (
                <li key={item} className={`flex gap-3 ${CARD_TEXT}`}>
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className={`${H3} mt-12 mb-6 text-center`}>In-House Billing vs Prime</h3>
        {/* Same table design as the insurance verification page: purple header bar, alternating rows */}
        <div className="mx-auto max-w-[1320px]">
          <DataTable headers={["What Matters", "In-House Biller", "Prime"]} rows={COMPARISON} whiteRows lastColumnBold={false} />
        </div>

        <p className="font-heading mt-8 text-center text-[18px] md:text-[20px] font-bold text-[#591e60]">
          Across Prime accounts, <span className="text-[#d95959]">98.7%</span> of claims are accepted on first submission.
        </p>

        <SectionCta
          lead="Tell us your monthly collections and payer mix, and a specialist sends your quote within one business day." highlight="within one business day"
          button="Get My Custom Quote"
        />
      </div>
    </section>
  );
}
