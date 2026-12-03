import { altFromSrc } from "@/utils/altFromSrc";
import type { ReactNode } from "react";

export type PracticeGridCard = { key: string; title: ReactNode; image: string; description: ReactNode };

// Practices We Serve cards: a still grid (no hover or reveal animation), three per row on desktop, two on tablets,
// one on phones. Every card shows its icon, title and description at once.
//
// The border: a 3px frame that runs from deep purple in the top-left corner to coral in the bottom-right, with a
// white band inside it, then the inner card in dark purple with white text.
export default function PracticeGrid({ cards }: { cards: PracticeGridCard[] }) {
  return (
    <ul className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.key} className="relative h-full">
          {/* Gradient frame */}
          <div className="h-full rounded-[19px] bg-gradient-to-br from-[#591e60] via-[#8a3a92] to-[#d95959] p-[3px] shadow-[0_10px_24px_-12px_rgba(89,30,96,0.35)]">
            {/* White band inside the frame, then the dark purple inner card */}
            <div className="flex h-full rounded-[16px] bg-white p-[6px]">
              <div className="flex w-full flex-col rounded-[12px] bg-[#591e60] px-[18px] pb-[14px] pt-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-white">{card.title}</h3>
                  <img src={card.image} alt={altFromSrc(card.image)} aria-hidden="true" loading="lazy" decoding="async" className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]" />
                </div>
                {/* Links inside a description (the OT page has some) show in white on the dark card */}
                <p className="mt-3 text-[15px] leading-[1.6] text-white/85 [&_a]:text-white">{card.description}</p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
