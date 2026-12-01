"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CTA_BUTTON_CLASS } from "@/components/group-practices/CtaBanner";

type PracticeType = {
  num: string;
  title: string;
  description: string;
  reverse: boolean;
};

// Centre line of each card's outline, from the dot to the arrow, keyed by the card's drop-shadow filter number
// (1 = card 01, 2 = card 02, 3 = card 04, 4 = card 03). Each one masks its outline so the line draws itself in.
const ARC = "A32.1,28.2 0 0";
const LINE_DRAW = [
  { n: 1, order: 0, d: `M299.8,203 V47.4 ${ARC} 0 267.7,19.2 H48.37 ${ARC} 0 16.26,47.4 V215.08 ${ARC} 0 48.37,243.26 H121`, arrow: [105, 205] },
  { n: 2, order: 1, d: `M317.86,203 V47.4 ${ARC} 1 349.97,19.2 H563.92 ${ARC} 1 596.03,47.4 V215.08 ${ARC} 1 563.92,243.26 H491`, arrow: [465, 205] },
  { n: 4, order: 2, d: `M299.8,465 V307.93 ${ARC} 0 267.7,279.75 H48.37 ${ARC} 0 16.26,307.93 V475.61 ${ARC} 0 48.37,503.8 H121`, arrow: [105, 466] },
  { n: 3, order: 3, d: `M317.86,465 V307.93 ${ARC} 1 349.97,279.75 H569.3 ${ARC} 1 601.41,307.93 V475.61 ${ARC} 1 569.3,503.8 H491`, arrow: [465, 466] },
];
const DRAW_S = 2.6; // seconds each line takes to draw
const STAGGER_S = 0; // all four cards draw together, starting and finishing at the same time
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

// SECTION 5: PRACTICE TYPES
export default function PracticeTypes() {
  // Lines draw in every time the cards scroll into view, and reset (without animating) once they've fully
  // left the screen so the next visit draws them from zero again. Shown straight away for people who turn motion off.
  const cardsRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [instant, setInstant] = useState(false);
  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInstant(true);
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) {
          setInstant(false);
          setDrawn(true);
        } else if (!entry.isIntersecting) {
          setInstant(true);
          setDrawn(false);
        }
      },
      { threshold: [0, 0.3] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // --- [DATA: SECTION 5 - PRACTICE TYPES] ---
  const practiceTypes: PracticeType[] = [
    {
      num: "01",
      title: "Outpatient<br />Orthopedic",
      description:
        "Post-surgical referrals bring heavy commercial volume, and on-the-job injuries add workers' comp claims with their own fee schedules. Approved visits get tracked against each plan of care, and extensions get requested before authorization runs out.",
      reverse: false,
    },
    {
      num: "02",
      title: "Sports Medicine and<br />Performance",
      description:
        "Sports clinics often blend insured visits with cash-pay packages. Insured sessions still need exact unit counts. Performance training that isn't medically necessary stays off the claim or goes out marked non‑covered, which keeps it from becoming a denial.",
      reverse: true,
    },
    {
      num: "03",
      title: "Pediatric PT",
      description:
        "Medicaid and its managed care plans carry much of the volume in pediatric PT, often through EPSDT, and early intervention referrals add state program rules. Prior authorization comes up more often here, and each MCO sets its own requirements state by state.",
      reverse: false,
    },
    {
      num: "04",
      title: "Home Health and<br />Mobile PT",
      description:
        "Mobile visits bill with place of service 12, and travel time between homes isn't billable. When a Medicare patient is already under a home health plan of care, consolidated billing blocks separate Part B claims, so each patient's status gets checked first.",
      reverse: true,
    },
  ];

  return (
    <section className="font-body w-full bg-white py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-4 sm:mb-5">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            Practice Types
          </span>
        </div>

        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] text-[#591e60] text-center tracking-tight max-w-[1100px] max-[1025px]:max-w-[min(90%,720px)]">
          Customized <span className="text-[#d95959]">Physical Therapy Billing Services</span> for Outpatient, Sports, Pediatric, and
          Home Health&nbsp;Practices
        </h2>

        <p className="leading-[1.6] text-center max-w-[940px] font-normal text-[18px] mt-[15px]" style={{ color: "lab(27.1134 -0.956401 -12.3224)" }}>
          A clinic&apos;s referral sources decide its payer mix, and that mix shapes the billing work behind every visit. Prime
          Therapy Billing&apos;s PT specialists set up each account around your setting, from orthopedic clinics to therapists who
          treat patients at&nbsp;home.
        </p>

        <div className="relative w-full max-w-[1240px] mt-12 lg:mt-16 flex justify-start items-center">
          {/* Side image filling the space from just after the cards (which end ~760px in) to the section's
              padding, so it grows with the screen and sits as far left as it can without touching them */}
          <div className="hidden xl:block absolute left-[768px] right-[-60px] min-[1440px]:right-[-96px] top-1/2 -translate-y-1/2 pointer-events-none z-0">
            <img
              src="/imgs/physical-therapy-page/Practices%20type.webp"
              alt="Physical therapy practice types"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto rounded-[12px] object-contain drop-shadow-[0_8px_16px_rgba(89,30,96,0.22)] scale-[1.35]"
            />
          </div>

          <div ref={cardsRef} className="@container relative w-full max-w-[830px] aspect-[613.58/540.98] z-10 hidden md:block mx-auto lg:ml-0 lg:-translate-x-10 xl:-translate-x-14">
            <svg
              id="Layer_1_cards"
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 613.58 540.98"
              className="w-full h-full absolute inset-0 pointer-events-none"
            >
              <defs>
                <filter
                  id="drop-shadow-1"
                  x="112.58"
                  y="211.98"
                  width="34"
                  height="66"
                  filterUnits="userSpaceOnUse"
                >
                  <feOffset dx="4" dy="2" />
                  <feGaussianBlur result="blur" stdDeviation="2" />
                  <feFlood floodColor="#000" floodOpacity=".45" />
                  <feComposite in2="blur" operator="in" />
                  <feComposite in="SourceGraphic" />
                </filter>
                <filter
                  id="drop-shadow-2"
                  x="471.58"
                  y="213.98"
                  width="34"
                  height="66"
                  filterUnits="userSpaceOnUse"
                >
                  <feOffset dx="-3" dy="4" />
                  <feGaussianBlur result="blur-2" stdDeviation="2" />
                  <feFlood floodColor="#000" floodOpacity=".45" />
                  <feComposite in2="blur-2" operator="in" />
                  <feComposite in="SourceGraphic" />
                </filter>
                <filter
                  id="drop-shadow-3"
                  x="471.58"
                  y="474.98"
                  width="34"
                  height="66"
                  filterUnits="userSpaceOnUse"
                >
                  <feOffset dx="-3" dy="4" />
                  <feGaussianBlur result="blur-3" stdDeviation="2" />
                  <feFlood floodColor="#000" floodOpacity=".45" />
                  <feComposite in2="blur-3" operator="in" />
                  <feComposite in="SourceGraphic" />
                </filter>
                <filter
                  id="drop-shadow-4"
                  x="112.58"
                  y="472.98"
                  width="34"
                  height="66"
                  filterUnits="userSpaceOnUse"
                >
                  <feOffset dx="4" dy="2" />
                  <feGaussianBlur result="blur-4" stdDeviation="2" />
                  <feFlood floodColor="#000" floodOpacity=".45" />
                  <feComposite in2="blur-4" operator="in" />
                  <feComposite in="SourceGraphic" />
                </filter>
                {LINE_DRAW.map(({ n, order, d, arrow }) => {
                  const delay = order * STAGGER_S;
                  return (
                    <mask key={n} id={`pt-line-${n}`} maskUnits="userSpaceOnUse" x="0" y="0" width="613.58" height="540.98">
                      <path
                        d={d}
                        pathLength={1}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          strokeDasharray: 1,
                          strokeDashoffset: drawn ? 0 : 1,
                          transition: instant ? "none" : `stroke-dashoffset ${DRAW_S}s ${EASE} ${delay}s`,
                        }}
                      />
                      {/* the arrowhead fades in as the line reaches it */}
                      <rect
                        x={arrow[0]}
                        y={arrow[1]}
                        width="50"
                        height="80"
                        fill="#fff"
                        style={{
                          opacity: drawn ? 1 : 0,
                          transition: instant ? "none" : `opacity 0.5s ease-out ${delay + DRAW_S - 0.15}s`,
                        }}
                      />
                    </mask>
                  );
                })}
              </defs>

              {/* CARD 01 */}
              <g>
                <circle cx="51.11" cy="49.65" r="49.65" fill="#d95959" />
                <polygon
                  points="135.89 243.12 115.39 216.7 115.39 269.54 135.89 243.12"
                  fill="#fff"
                  filter="url(#drop-shadow-1)"
                  mask="url(#pt-line-1)"
                />
                <g mask="url(#pt-line-1)">
                  <path
                    d="M267.7,17.73H48.37c-18.67,0-33.8,13.28-33.8,29.67v167.68c0,16.39,15.13,29.67,33.8,29.67h72.3v-2.97H48.37c-16.77,0-30.42-11.98-30.42-26.7V47.4c0-14.72,13.65-26.7,30.42-26.7h219.33c16.77,0,30.42,11.98,30.42,26.7v153.39h3.38V47.4c0-16.39-15.13-29.67-33.8-29.67Z"
                    fill="#591e60"
                  />
                  <polygon
                    points="127.89 243.26 115.73 228.9 115.73 257.63 127.89 243.26"
                    fill="#591e60"
                  />
                </g>
                <circle cx="299.57" cy="196.72" r="6.18" fill="#591e60" />
                <text
                  transform="translate(31 63)"
                  fill="#fff"
                  fontFamily="system-ui, sans-serif"
                  fontSize="38"
                  fontWeight="800"
                >
                  <tspan x="0" y="0">01</tspan>
                </text>
              </g>

              {/* CARD 02 */}
              <g>
                <circle cx="563.92" cy="49.65" r="49.65" fill="#d95959" />
                <polygon
                  points="481.19 243.26 501.69 216.84 501.69 269.68 481.19 243.26"
                  fill="#fff"
                  filter="url(#drop-shadow-2)"
                  mask="url(#pt-line-2)"
                />
                <g mask="url(#pt-line-2)">
                  <path
                    d="M349.97,17.73h213.95c18.67,0,33.8,13.28,33.8,29.67v167.68c0,16.39-15.13,29.67-33.8,29.67h-72.3v-2.97h72.3c16.77,0,30.42-11.98,30.42-26.7V47.4c0-14.72-13.65-26.7-30.42-26.7h-213.95c-16.77,0-30.42,11.98-30.42,26.7v153.39h-3.38V47.4c0-16.39,15.13-29.67,33.8-29.67Z"
                    fill="#591e60"
                  />
                  <polygon
                    points="489.78 243.26 501.94 228.9 501.94 257.63 489.78 243.26"
                    fill="#591e60"
                  />
                </g>
                <circle cx="317.65" cy="196.72" r="6.18" fill="#591e60" />
                <text
                  transform="translate(541 63)"
                  fill="#fff"
                  fontFamily="system-ui, sans-serif"
                  fontSize="38"
                  fontWeight="800"
                >
                  <tspan x="0" y="0">02</tspan>
                </text>
              </g>

              {/* CARD 04 */}
              <g>
                <circle cx="563.92" cy="314.99" r="49.65" fill="#d95959" />
                <polygon
                  points="481.19 503.8 501.69 477.38 501.69 530.21 481.19 503.8"
                  fill="#fff"
                  filter="url(#drop-shadow-3)"
                  mask="url(#pt-line-3)"
                />
                <g mask="url(#pt-line-3)">
                  <path
                    d="M349.97,278.26h219.33c18.67,0,33.8,13.28,33.8,29.67v167.68c0,16.39-15.13,29.67-33.8,29.67h-72.3v-2.97h72.3c16.77,0,30.42-11.98,30.42-26.7v-167.68c0-14.72-13.65-26.7-30.42-26.7h-219.33c-16.77,0-30.42,11.98-30.42,26.7v153.39h-3.38v-153.39c0-16.39,15.13-29.67,33.8-29.67Z"
                    fill="#591e60"
                  />
                  <polygon
                    points="489.78 503.8 501.94 489.43 501.94 518.16 489.78 503.8"
                    fill="#591e60"
                  />
                </g>
                <circle cx="317.55" cy="458.34" r="6.18" fill="#591e60" />
                <text
                  transform="translate(539 328)"
                  fill="#fff"
                  fontFamily="system-ui, sans-serif"
                  fontSize="38"
                  fontWeight="800"
                >
                  <tspan x="0" y="0">04</tspan>
                </text>
              </g>

              {/* CARD 03 */}
              <g>
                <circle cx="49.65" cy="312.66" r="49.65" fill="#d95959" />
                <polygon
                  points="135.89 503.65 115.39 477.23 115.39 530.07 135.89 503.65"
                  fill="#fff"
                  filter="url(#drop-shadow-4)"
                  mask="url(#pt-line-4)"
                />
                <g mask="url(#pt-line-4)">
                  <path
                    d="M267.7,278.26H48.37c-18.67,0-33.8,13.28-33.8,29.67v167.68c0,16.39,15.13,29.67,33.8,29.67h72.3v-2.97H48.37c-16.77,0-30.42-11.98-30.42-26.7v-167.68c0-14.72,13.65-26.7,30.42-26.7h219.33c16.77,0,30.42,11.98,30.42,26.7v153.39h3.38v-153.39c0-16.39-15.13-29.67-33.8-29.67Z"
                    fill="#591e60"
                  />
                  <polygon
                    points="127.89 503.8 115.73 489.43 115.73 518.16 127.89 503.8"
                    fill="#591e60"
                  />
                </g>
                <circle cx="299.47" cy="458.34" r="6.18" fill="#591e60" />
                <text
                  transform="translate(26 328)"
                  fill="#fff"
                  fontFamily="system-ui, sans-serif"
                  fontSize="38"
                  fontWeight="800"
                >
                  <tspan x="0" y="0">03</tspan>
                </text>
              </g>
            </svg>

            <div className="absolute left-[5.5%] top-[7%] w-[40.5%] h-[37%] p-[2.2cqw] flex flex-col justify-start">
              <div className="flex items-center gap-[1.4cqw] ml-[12cqw] mb-0 min-h-[7.5cqw]">
                <h3
                  className="font-heading text-[length:clamp(13px,2.5cqw,21px)] font-extrabold leading-[1.2] text-[#591e60] tracking-tight pl-2"
                  dangerouslySetInnerHTML={{ __html: practiceTypes[0].title }}
                />
              </div>
              <p className="text-[length:clamp(10px,1.8cqw,15px)] leading-[1.45] text-gray-700 font-normal pt-[1.2cqw]">
                {practiceTypes[0].description}
              </p>
            </div>

            <div className="absolute right-[5.5%] top-[7%] w-[40.5%] h-[37%] p-[2.2cqw] flex flex-col justify-start">
              <div className="flex items-center justify-start gap-[1.4cqw] mr-[8cqw] mb-0 min-h-[8.5cqw]">
                <h3
                  className="font-heading text-[length:clamp(13px,2.5cqw,21px)] font-extrabold leading-[1.2] text-[#591e60] tracking-tight"
                  dangerouslySetInnerHTML={{ __html: practiceTypes[1].title }}
                />
              </div>
              <p className="text-[length:clamp(10px,1.8cqw,15px)] leading-[1.45] text-gray-700 font-normal pt-[1.2cqw]">
                {practiceTypes[1].description}
              </p>
            </div>

            <div className="absolute left-[5.5%] top-[55%] w-[40.5%] h-[37%] p-[2.2cqw] flex flex-col justify-start">
              <div className="flex items-center gap-[1.4cqw] ml-[12cqw] mb-0 min-h-[7.5cqw]">
                <h3
                  className="font-heading text-[length:clamp(13px,2.5cqw,21px)] font-extrabold leading-[1.2] text-[#591e60] tracking-tight pl-2"
                  dangerouslySetInnerHTML={{ __html: practiceTypes[2].title }}
                />
              </div>
              <p className="text-[length:clamp(10px,1.8cqw,15px)] leading-[1.45] text-gray-700 font-normal pt-[1.2cqw]">
                {practiceTypes[2].description}
              </p>
            </div>

            <div className="absolute right-[5.5%] top-[55%] w-[40.5%] h-[37%] p-[2.2cqw] flex flex-col justify-start">
              <div className="flex items-center justify-start gap-[1.4cqw] mr-[8cqw] mb-0 min-h-[8.5cqw]">
                <h3
                  className="font-heading text-[length:clamp(13px,2.5cqw,21px)] font-extrabold leading-[1.2] text-[#591e60] tracking-tight"
                  dangerouslySetInnerHTML={{ __html: practiceTypes[3].title }}
                />
              </div>
              <p className="text-[length:clamp(10px,1.8cqw,15px)] leading-[1.45] text-gray-700 font-normal pt-[1.2cqw]">
                {practiceTypes[3].description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-8 w-full max-w-[420px] md:hidden relative z-10 mx-auto">
            {practiceTypes.map((card) => (
              <div
                key={card.num}
                className="relative border-[2px] border-[#591e60] rounded-[12px] bg-white p-6 pt-7 shadow-sm flex flex-col"
              >
                <div
                  className={`absolute -top-5 ${
                    card.reverse ? "-right-4" : "-left-4"
                  } w-12 h-12 rounded-full bg-[#cf5959] flex items-center justify-center text-white font-extrabold text-[18px] shadow-md`}
                >
                  {card.num}
                </div>
                <div
                  className={`flex items-center gap-3 mb-3 ${
                    card.reverse ? "justify-end pr-8" : "pl-8"
                  }`}
                >
                  <h3
                    className="font-heading text-[22px] font-extrabold leading-[1.25] text-[#591e60]"
                    dangerouslySetInnerHTML={{ __html: card.title }}
                  />
                </div>
                <p className="text-[16px] leading-[1.6] text-gray-700 pt-2">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="font-body mx-auto mt-[40px] w-full max-w-[320px]">
          <Link href="/contact-us" className={CTA_BUTTON_CLASS}>
            Review My PT Payer Mix
          </Link>
        </div>
      </div>
    </section>
  );
}
