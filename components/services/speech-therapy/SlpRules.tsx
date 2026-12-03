import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

const RULES = [
  {
    title: "Correct Units on 92507 and the 2027 Codes",
    text: "CPT 92507 bills one unit per session through 2026. Extra units are overclaims payers claw back. From January 1, 2027, timed codes 92654 to 92663 take over, and we bill every add-on unit your minutes earn.",
  },
  {
    title: "GN on Every Medicare Line",
    text: "Every Medicare SLP line needs GN. GP is physical therapy, and GO is occupational therapy. EHR templates that default to GP cause denials, so we check GN on every line before submission.",
  },
  {
    title: "SLPA Visits Routed to the Right Payer",
    text: "Medicare doesn't pay for SLPA (speech-language pathology assistant) services at any level of supervision, unlike PTA and OTA visits. Medicare gets billed only for sessions your licensed SLPs deliver, and SLPA visits go to plans that cover them.",
  },
];

// Rule card: frosted glass panel (white at 11% over the section background) with the coral title and white text
// centred, and a soft half-ellipse dome at the bottom (white fading to clear) carrying the large white number.
function RuleCard({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <article className="relative flex h-full flex-col items-center overflow-hidden rounded-[12px] bg-white/[0.11] px-6 pt-6 text-center">
      <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#d95959] text-balance">{title}</h3>
      <p className="mt-4 text-[16px] leading-[1.6] text-white">{text}</p>

      {/* Dome and number */}
      <div className="relative mt-auto w-[82%] max-w-[260px] pt-6 pb-[14px]">
        <span
          aria-hidden="true"
          className="block aspect-[22/5] w-full rounded-t-[50%_100%] bg-gradient-to-b from-white/[0.42] to-white/0"
        />
        <span className="font-heading absolute inset-x-0 bottom-[14px] text-[44px] font-extrabold leading-[0.8] text-white">
          {String(n).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}

// SECTION 6: SLP BILLING RULES
// Purple stage with the three rules in frosted glass cards, each with a numbered dome at the bottom.
export default function SlpRules() {
  return (
    <section
      className={`font-body relative w-full ${SECTION_PADDING} text-white overflow-hidden bg-[#591e60]`}
    >
      {/* Background, traced from the reference design and laid out on the section's real proportions (1440 x 700):
          a purple gradient with three separate shapes on it. A ring in the top-left corner and a ring in the
          bottom-right corner, each scaled to the section height and anchored to its corner, and a wave band
          across the middle that sits on top of both rings (the part of a ring that reaches the wave is hidden). */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
        <linearGradient id="slp-bg" gradientUnits="userSpaceOnUse" x1="5.9" y1="1.4" x2="1572.6" y2="376.7"><stop offset="0.000" stopColor="#2d123c"/><stop offset="0.333" stopColor="#3c1a47"/><stop offset="0.667" stopColor="#4d1e5e"/><stop offset="1.000" stopColor="#631f7f"/></linearGradient>
        <linearGradient id="slp-ring-tl" gradientUnits="userSpaceOnUse" x1="83.6" y1="16.3" x2="420" y2="81.6"><stop offset="0.000" stopColor="#351843"/><stop offset="0.333" stopColor="#3a1b47"/><stop offset="0.667" stopColor="#3f1e4c"/><stop offset="1.000" stopColor="#442150"/></linearGradient>
        <linearGradient id="slp-ring-br" gradientUnits="userSpaceOnUse" x1="1097.1" y1="290.4" x2="1370.7" y2="401"><stop offset="0.000" stopColor="#512462"/><stop offset="0.333" stopColor="#562569"/><stop offset="0.667" stopColor="#5a2370"/><stop offset="1.000" stopColor="#5f2378"/></linearGradient>
        <linearGradient id="slp-wave" gradientUnits="userSpaceOnUse" x1="110.1" y1="18.8" x2="1459.9" y2="248.5"><stop offset="0.000" stopColor="#3b1e4a"/><stop offset="0.333" stopColor="#462352"/><stop offset="0.667" stopColor="#542765"/><stop offset="1.000" stopColor="#66287f"/></linearGradient>
        <clipPath id="slp-below-wave"><path d="M-210 464.5 C-190 471.8 -126.5 496.9 -90 508.7 C-53.5 520.5 -19.5 527.9 9 535.2 C37.5 542.6 57 547.9 81 552.9 C105 557.9 129 562.1 153 565.1 C177 568 201 569.3 225 570.6 C249 571.9 273 573.2 297 572.8 C321 572.5 345 570.6 369 568.4 C393 566.2 417 563.8 441 559.6 C465 555.3 489 549.2 513 543 C537 536.7 561 529.7 585 522 C609 514.2 633 505.6 657 496.5 C681 487.5 705 478.1 729 467.8 C753 457.5 777 445.5 801 434.6 C825 423.7 849 412.8 873 402.5 C897 392.2 921 381.3 945 372.7 C969 364 993 357.4 1017 350.6 C1041 343.7 1065 336.7 1089 331.8 C1113 326.8 1137 323.6 1161 320.7 C1185 317.7 1209 314.8 1233 314.1 C1257 313.3 1281 313.9 1305 316.3 C1329 318.7 1359 324.9 1377 328.4 C1395 331.9 1387.5 330.3 1413 337.3 C1438.5 344.3 1490.5 358.1 1530 370.5 C1569.5 382.8 1610 397.2 1650 411.4 C1690 425.6 1750 448.2 1770 455.6 L1770 760 L-210 760 Z"/></clipPath>
        </defs>
        {/* Background gradient */}
        <rect fill="url(#slp-bg)" x="-20" y="-20" width="1480" height="740"/>
        {/* Ring 1: top-left corner */}
        <path fill="url(#slp-ring-tl)" fillRule="evenodd" d="M-684.6 -23.3 a561.5 561.5 0 1 0 1123.1 0 a561.5 561.5 0 1 0 -1123.1 0 Z M-399.7 8.4 a361.6 361.6 0 1 0 723.2 0 a361.6 361.6 0 1 0 -723.2 0 Z"/>
        {/* Ring 2: bottom-right corner (passes under the wave; clipped so none of it shows above the wave) */}
        <path fill="url(#slp-ring-br)" fillRule="evenodd" clipPath="url(#slp-below-wave)" d="M966.4 716.1 a586.8 586.8 0 1 0 1173.5 0 a586.8 586.8 0 1 0 -1173.5 0 Z M1082.9 693.3 a378.8 378.8 0 1 0 757.6 0 a378.8 378.8 0 1 0 -757.6 0 Z"/>
        {/* Wave band: even 147.1px width end to end, drawn last so it sits on top of both rings */}
        <path fill="url(#slp-wave)" d="M-159.1 326.4 C-152.8 328.8 -133.8 336.1 -121.1 340.9 C-108.4 345.7 -95.6 350.6 -82.9 355.3 C-70.2 359.9 -57.6 364.6 -44.8 368.7 C-31.9 372.8 -18.6 376.4 -5.6 379.9 C7.3 383.4 20.2 386.3 33.2 389.6 C46.2 392.9 59.2 396.4 72.3 399.7 C85.3 402.9 98.3 406.2 111.5 409 C124.7 411.8 138 414.3 151.3 416.3 C164.6 418.3 178.1 419.9 191.5 421.1 C205 422.4 218.7 423 232.2 423.7 C245.7 424.4 259 425.3 272.4 425.5 C285.9 425.8 299.3 425.7 312.7 425.1 C326.1 424.6 339.5 423.3 352.8 422.2 C366.1 421 379.3 419.9 392.6 418.1 C405.9 416.2 419.4 414 432.6 411.3 C445.8 408.5 458.7 405.1 471.7 401.7 C484.6 398.4 497.5 394.8 510.4 391.1 C523.2 387.3 535.9 383.3 548.6 379.1 C561.4 374.8 574.3 370.2 587 365.6 C599.7 361 612.3 356.2 624.8 351.4 C637.3 346.5 649.6 341.7 662 336.4 C674.3 331.2 686.7 325.5 698.9 319.9 C711.2 314.3 723.1 308.5 735.4 302.8 C747.7 297.2 760.1 291.6 772.5 286.1 C784.8 280.6 797.1 275.1 809.5 269.7 C821.9 264.3 834.4 258.8 846.8 253.6 C859.2 248.4 871.4 243.2 883.9 238.4 C896.5 233.7 909.1 229.3 922 225.2 C934.8 221.1 947.9 217.4 960.8 213.6 C973.8 209.8 986.6 206.1 999.7 202.6 C1012.7 199 1025.7 195.4 1038.8 192.3 C1051.9 189.2 1065.1 186.4 1078.3 184 C1091.6 181.6 1105 179.7 1118.3 177.9 C1131.6 176 1144.7 174.4 1158 172.9 C1171.3 171.4 1184.8 169.8 1198.2 168.7 C1211.6 167.7 1224.8 167.1 1238.2 166.8 C1251.6 166.5 1265.3 166.6 1278.7 167.1 C1292.1 167.6 1305.4 168.4 1318.7 169.8 C1332 171.2 1345.2 173.1 1358.4 175.3 C1371.6 177.4 1384.8 179.9 1397.9 182.6 C1411 185.3 1424.1 188.1 1437.2 191.3 C1450.2 194.6 1463.3 198.5 1476.3 202.1 C1489.2 205.6 1502.1 209.1 1515 212.7 C1527.8 216.4 1540.6 220 1553.5 223.8 C1566.3 227.7 1579.2 231.7 1592 235.8 C1604.8 239.9 1617.4 244.2 1630.2 248.6 C1643 252.9 1656 257.5 1668.8 262 C1681.6 266.5 1694.4 271 1707 275.5 C1719.7 280.1 1732.1 284.6 1744.8 289.3 C1757.6 294 1770.7 298.9 1783.3 303.6 C1795.9 308.3 1814.2 315.1 1820.3 317.4 L1770 455.6 C1750 448.2 1690 425.6 1650 411.4 C1610 397.2 1569.5 382.8 1530 370.5 C1490.5 358.1 1438.5 344.3 1413 337.3 C1387.5 330.3 1395 331.9 1377 328.4 C1359 324.9 1329 318.7 1305 316.3 C1281 313.9 1257 313.3 1233 314.1 C1209 314.8 1185 317.7 1161 320.7 C1137 323.6 1113 326.8 1089 331.8 C1065 336.7 1041 343.7 1017 350.6 C993 357.4 969 364 945 372.7 C921 381.3 897 392.2 873 402.5 C849 412.8 825 423.7 801 434.6 C777 445.5 753 457.5 729 467.8 C705 478.1 681 487.5 657 496.5 C633 505.6 609 514.2 585 522 C561 529.7 537 536.7 513 543 C489 549.2 465 555.3 441 559.6 C417 563.8 393 566.2 369 568.4 C345 570.6 321 572.5 297 572.8 C273 573.2 249 571.9 225 570.6 C201 569.3 177 568 153 565.1 C129 562.1 105 557.9 81 552.9 C57 547.9 37.5 542.6 9 535.2 C-19.5 527.9 -53.5 520.5 -90 508.7 C-126.5 496.9 -190 471.8 -210 464.5 Z"/>
      </svg>

      <div className="relative max-w-[1320px] mx-auto">
        <SectionHeader
          dark
          eyebrow="The SLP Billing Difference"
          heading={
            <>
              Three <Accent>SLP Billing Rules</Accent> General Billers Get Wrong
            </>
          }
          intro="Speech claims run on their own rules, separate from PT and OT. Prime Therapy Billing's speech therapy billing services apply all three on every claim."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RULES.map((rule, index) => (
            <RuleCard key={rule.title} n={index + 1} title={rule.title} text={rule.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
