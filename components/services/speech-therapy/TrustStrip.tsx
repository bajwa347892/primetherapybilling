import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "98.7%", label: "Clean Claim Rate", desc: "Every SLP claim checked before submission" },
  { stat: "From 2.99%", label: "Transparent Pricing", desc: "One rate, no setup fee" },
  { stat: "50+", label: "EHR Systems", desc: "We bill inside the one you use" },
  { stat: "5 to 7 Days", label: "To Live Claims", desc: "From signing to your first claims" },
];

// SECTION 2: TRUST STRIP (the shared stats panel used under every service-page hero, then its source line)
export default function TrustStrip() {
  return (
    <section className="font-body w-full bg-white pb-[60px]">
      <StatsPanel items={STATS} animated className="font-body" />
      <p className="mx-auto mt-4 max-w-[1320px] px-4 text-center text-[13px] leading-[1.5] text-[#591e60]">
        Clean claim rate from Prime Therapy Billing client claims. Pricing and onboarding terms match our pricing page.
      </p>
    </section>
  );
}
