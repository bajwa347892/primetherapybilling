import type { ReactNode } from "react";
import CardIcon from "@/components/about-us/CardIcon";

export type NumberedFeature = {
  id: number;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: ReactNode;
};

// Feature cards shared by the "Why Prime" sections (same design as the medical billing page's Why Prime cards):
// white cards with a soft shadow and a thick purple edge down the left side and along the bottom; the title on the
// left with the icon on its right, a thin coral divider, then the description. Three cards per row on desktop (two
// per row when there are exactly four, so none sits alone), two on tablets, one on phones; the last row is centred
// and cards in a row share the tallest height.
// The older styling props (iconClassName, variant, whiteCards, barInside) are still accepted but no longer change
// the look, so every page using these cards matches.
export default function NumberedFeatureCards({
  cards,
}: {
  cards: NumberedFeature[];
  iconClassName?: string;
  variant?: "default" | "medical-billing";
  whiteCards?: boolean;
  barInside?: boolean;
}) {
  // Card width: fills the row on phones, half on tablets, a third on desktop (half when there are four cards)
  const width = `w-full md:w-[calc((100%-20px)/2)] ${cards.length === 4 ? "" : "lg:w-[calc((100%-40px)/3)]"}`;

  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-wrap justify-center gap-5">
      {cards.map((card) => (
        <article
          key={card.id}
          className={`relative flex flex-col rounded-[28px] border-b-[6px] border-l-[6px] border-[#591e60] bg-white px-6 pb-7 pt-7 text-left shadow-[0_6px_16px_rgba(89,30,96,0.12)] transition-transform duration-300 hover:-translate-y-1 sm:px-8 ${width}`}
        >
          {/* Title on the left, icon on the right */}
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
              {card.title.replace(/\n/g, " ")}
            </h3>
            <CardIcon src={card.icon} className="h-14 w-14 shrink-0 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)] sm:h-16 sm:w-16" />
          </div>

          {/* Thin coral divider between the title and the text */}
          <div aria-hidden="true" className="my-4 h-px w-full bg-[#d95959]/50" />

          <p className="text-[13px] leading-[1.45] text-gray-800 sm:text-[15px] sm:leading-[1.5]">{card.description}</p>
        </article>
      ))}
    </div>
  );
}
