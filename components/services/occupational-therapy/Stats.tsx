import StatsPanel, { type StatItem } from "@/components/StatsPanel";

const STATS: StatItem[] = [
  { stat: "98.7%", label: "Clean claim rate", desc: "" },
  { stat: "4", label: "Medicare checks per claim", desc: "" },
  { stat: "From 2.99%", label: "Of collections", desc: "" },
  { stat: "$0", label: "Setup fees", desc: "" },
];

// SECTION 2: PROOF STRIP (the shared stats panel used under every service-page hero)
export default function Stats() {
  return <StatsPanel items={STATS} animated className="font-body [&_span:empty]:hidden" />;
}
