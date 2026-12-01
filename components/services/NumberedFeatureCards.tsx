import type { ReactNode } from "react";
import CardIcon from "@/components/about-us/CardIcon";

export type NumberedFeature = {
  id: number;
  // Paste the image link here; until then an empty dashed slot holds its place
  icon: string;
  title: string;
  description: ReactNode;
};

// Feature cards shared by the "Why Prime" sections: a grid of soft lilac (or white) cards, each with a coral bar
// on its top edge that swaps sides from card to card, then the icon and title on one line and the description under
// them. Three cards per row on desktop (two per row when there are exactly four, so none sits alone), two on
// tablets, one on phones; the last row is centred and cards in a row share the tallest height.
export default function NumberedFeatureCards({
  cards,
  iconClassName = "h-10 w-10 shrink-0 sm:h-12 sm:w-12",
  variant = "default",
  whiteCards = false,
  barInside = false,
}: {
  cards: NumberedFeature[];
  iconClassName?: string;
  variant?: "default" | "medical-billing";
  // White card background instead of the soft lilac (default variant only)
  whiteCards?: boolean;
  // Coral top bar sits inside the card, hanging from its top edge, instead of poking out above it (default variant only)
  barInside?: boolean;
}) {
  const medical = variant === "medical-billing";
  // Card width: fills the row on phones, half on tablets, a third on desktop (half when there are four cards)
  const width = `w-full md:w-[calc((100%-20px)/2)] ${cards.length === 4 ? "" : "lg:w-[calc((100%-40px)/3)]"}`;

  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-wrap justify-center gap-5">
      {cards.map((card, index) => {
        const barOnLeft = index % 2 === 1;

        const bar = medical
          ? `top-0 h-2 w-[24%] rounded-b-md ${barOnLeft ? "left-5 sm:left-7" : "right-5 sm:right-7"}`
          : `h-[9px] w-[24%] min-w-[90px] ${
              barInside
                ? `top-0 rounded-b-[6px] ${barOnLeft ? "left-8" : "right-8"}`
                : `-top-[5px] ${barOnLeft ? "left-6 rounded-tl-[9px]" : "right-6 rounded-tr-[9px]"}`
            }`;

        return (
          <article
            key={card.id}
            className={`relative flex flex-col rounded-[12px] px-5 py-5 text-left transition-transform duration-300 hover:-translate-y-1 sm:px-8 sm:py-6 lg:px-7 ${width} ${
              medical
                ? "overflow-hidden bg-[#f4edf4] shadow-[0_8px_10px_rgba(0,0,0,0.28)]"
                : `${whiteCards ? "bg-white" : "bg-[#f4edf4]"} shadow-[5px_7px_12px_rgba(0,0,0,0.28)]`
            }`}
          >
            {/* Coral bar on the top edge */}
            <span aria-hidden="true" className={`absolute bg-[#d95959] ${bar}`} />

            {/* Icon and title on one line, description under them */}
            <div className={`flex items-center ${medical ? "mb-1.5 gap-2 sm:mb-2 sm:gap-3" : "gap-3"}`}>
              <CardIcon src={card.icon} className={iconClassName} />
              <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
                {card.title.replace(/\n/g, " ")}
              </h3>
            </div>
            <p
              className={
                medical
                  ? "text-[13px] leading-[1.45] text-gray-800 sm:text-[15px] sm:leading-[1.5]"
                  : "mt-2 text-[16px] font-normal leading-[1.6] text-gray-700"
              }
            >
              {card.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}
