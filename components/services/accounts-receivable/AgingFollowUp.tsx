"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import { useEffect, useState } from "react";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// icon: put each card's icon image path or link between the quotes; until then the card shows a dashed placeholder
const BUCKETS = [
  {
    title: "0 to 30 Days",
    description:
      "Rejections get fixed now, while most of the filing window is left. Accepted claims get time to process before we ask about them.",
    icon: "/cards%20imgs/Accounts%20Receivable/Ongoing%20Follow-Up/0%20to%2030%20Days.webp",
  },
  {
    title: "31 to 60 Days",
    description:
      "By day 60, we confirm each claim has a payer acceptance on file, since commercial filing limits are often 90 days from the date of service. That leaves about a month to refile any claim missing one.",
    icon: "/cards%20imgs/Accounts%20Receivable/Ongoing%20Follow-Up/31%20to%2060%20Days.webp",
  },
  {
    title: "61 to 90 Days",
    description:
      "Open claims get escalated through a provider rep where the payer has one. When one payer sits on a whole batch, we raise the batch in one escalation.",
    icon: "/cards%20imgs/Accounts%20Receivable/Ongoing%20Follow-Up/61%20to%2090%20Days.webp",
  },
  {
    title: "91 to 120 Days",
    description:
      "Claims on longer limits, like Medicare's one year from the date of service, move up before those windows close too. Open denials get checked against their appeal deadlines with our denial team.",
    icon: "/cards%20imgs/Accounts%20Receivable/Ongoing%20Follow-Up/91%20to%20120%20Days.webp",
  },
  {
    title: "Over 120 Days",
    description:
      "Claims this old still get worked if a route remains, like a Medicare reopening in the first year after the initial determination. The rest are logged with their cause, as in a backlog cleanup.",
    icon: "/cards%20imgs/Accounts%20Receivable/Ongoing%20Follow-Up/Over%20120%20Days.webp",
  },
];

// How long each card stays highlighted before the next one takes over
const ROTATE_MS = 3000;

// SECTION 5: ONGOING FOLLOW-UP BY AGING BUCKET
// Lilac band: header, then five cards (3 + 2 centred from 1280px, 2 + 2 + 1 on tablets, stacked on phones). Each card has
// its title on top, the text and icon split by a thin line, and five dots marking its place in the sequence.
// One card at a time is highlighted in purple; the highlight moves to the next card every 3 seconds, and hovering or
// tapping a card highlights it (the 3 seconds then restart from that card).
export default function AgingFollowUp() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % BUCKETS.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section className={`font-body w-full bg-[#f5eef6] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Ongoing Follow-Up"
          heading={
            <>
              Your Therapy Claims at <Accent>30, 60, 90,</Accent> and <Accent>120 Days</Accent>
            </>
          }
          intro="A claim at 20 days and a claim at 100 days need different work, so our AR follow-up changes with each aging bucket."
        />

        <ol className="mx-auto flex max-w-[1320px] flex-wrap justify-center gap-6">
          {BUCKETS.map((bucket, index) => {
            const isActive = index === active;
            return (
              <li
                key={bucket.title}
                onMouseEnter={() => {
                  setActive(index);
                  setPaused(true);
                }}
                onMouseLeave={() => setPaused(false)}
                onClick={() => setActive(index)}
                className={`flex w-full flex-col rounded-[12px] px-6 pb-5 pt-6 shadow-[4px_6px_10px_rgba(50,15,60,0.18)] transition-colors duration-300 md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] ${
                  isActive ? "bg-[#591e60]" : "bg-white"
                }`}
              >
                <h3
                  className={`font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight transition-colors duration-300 ${
                    isActive ? "text-[#d95959]" : "text-[#591e60]"
                  }`}
                >
                  {bucket.title}
                </h3>

                <div className="mt-3 flex flex-1 items-center gap-4">
                  <p
                    className={`flex-1 self-start text-[16px] leading-[1.6] transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#333333]"
                    }`}
                  >
                    {bucket.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`w-px self-stretch transition-colors duration-300 ${isActive ? "bg-[#d95959]" : "bg-[#591e60]"}`}
                  />
                  <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center">
                    {bucket.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={bucket.icon} alt={altFromSrc(bucket.icon)} loading="lazy" decoding="async" className="h-full w-full scale-[1.2] object-contain" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`h-full w-full rounded-xl border-2 border-dashed ${isActive ? "border-white/40" : "border-[#591e60]/30"}`}
                      />
                    )}
                  </div>
                </div>

                {/* Position dots: this card's dot is drawn as a pill */}
                <div className="mt-4 flex justify-end gap-1" aria-hidden="true">
                  {BUCKETS.map((_, dot) => (
                    <span
                      key={dot}
                      className={`h-2.5 rounded-full border transition-colors duration-300 ${
                        dot === index
                          ? `w-5 ${isActive ? "border-[#d95959] bg-[#d95959]" : "border-[#591e60] bg-[#591e60]"}`
                          : `w-2.5 ${isActive ? "border-white/70" : "border-[#591e60]/50"}`
                      }`}
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
