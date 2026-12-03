import { altFromSrc } from "@/utils/altFromSrc";
import type { ReactNode } from "react";
import CardAction from "@/components/CardAction";
import { BUSINESS_PHONE } from "@/config/contact";

export type CtaStat = { value: string; label: string; icon: string };

// The four stats every closing call-to-action shows unless a page passes its own (icons from /public/icons/cta)
const STATS: CtaStat[] = [
  { value: "500+", label: "Therapy practices", icon: "/icons/cta/therapy-practices.webp" },
  { value: "98%", label: "First-pass rate", icon: "/icons/cta/first-pass-rate.webp" },
  { value: "5 to 7 days", label: "To first claim", icon: "/icons/cta/days-to-first-claim.webp" },
  { value: "HIPAA", label: "Compliant, BAA first", icon: "/icons/cta/hipaa-baa.webp" },
];

// Illustration on the right of the card: a woman or a man holding a quote clipboard (each page picks one)
const ILLUSTRATIONS = {
  woman: "/imgs/final-cta/final-cta-woman.webp",
  man: "/imgs/final-cta/final-cta-man.webp",
};

export type FinalCtaCardProps = {
  eyebrow?: string;
  // Heading content; wrap the highlighted words in <span className="text-[#d95959]">
  heading: ReactNode;
  description: ReactNode;
  // Main button. With `href` it links there (a page or a form on the page); without it, it links to the Contact Us page
  ctaLabel: string;
  ctaHref?: string;
  // Optional small line under the buttons
  note?: ReactNode;
  // Band behind the card: none (white, the default, as on Mental Health Billing), the deep purple gradient, or the light #fbf6fa
  background?: "purple" | "light" | "none";
  // White band only: add the 60px top padding too, for a page whose section above is light (#fbf6fa), e.g. a lilac FAQ.
  // Without it the white band has no top padding and sits straight under a white section.
  padTop?: boolean;
  // Deep purple card with light text, chips and buttons (the default on every page); false gives the old white card
  dark?: boolean;
  // Which illustration stands on the right (desktop): the woman (default) or the man
  illustration?: "woman" | "man";
  // The page's own four stats in place of the default set
  stats?: CtaStat[];
};

// Phone handset
function PhoneIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// ── Closing call-to-action (last section on every page except the home page) ──
// A deep purple band with soft wave shapes, holding one white card (16px corners): on the left the eyebrow, heading,
// description, the four stats as small white chips (2 x 2) and the two buttons (coral main button, outlined call
// button); on the right the illustration over a soft lilac circle. Below 1024px the illustration is left out and the
// text block is centred. No form: the main button goes to the page's form or the Contact Us page.
export default function FinalCtaCard({ eyebrow, heading, description, ctaLabel, ctaHref, note, background = "none", padTop = false, dark = true, illustration = "woman", stats = STATS }: FinalCtaCardProps) {
  const isLight = background !== "purple";
  const bandClass =
    background === "none" ? "bg-white" : background === "light" ? "bg-[#fbf6fa]" : "bg-[linear-gradient(115deg,#2d123c_0%,#3c1a47_35%,#4d1e5e_68%,#631f7f_100%)]";
  return (
    <section className={`font-body relative w-full ${bandClass} px-4 ${background === "none" ? `z-20 ${padTop ? "pt-[60px]" : "pt-0"} pb-[60px]` : "overflow-hidden py-[60px]"} sm:px-6 md:px-8 lg:px-12 xl:px-16`}>
      {/* Soft wave shapes on the purple band (left out on the light band) */}
      {!isLight && (
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 640" preserveAspectRatio="none">
        <path d="M0 470C240 390 420 560 720 500S1180 330 1440 410V640H0Z" fill="#ffffff" opacity="0.045" />
        <path d="M0 140C260 60 520 230 780 160S1200 30 1440 90V0H0Z" fill="#ffffff" opacity="0.04" />
        <circle cx="1330" cy="560" r="230" fill="#ffffff" opacity="0.035" />
        <circle cx="90" cy="70" r="170" fill="#ffffff" opacity="0.03" />
      </svg>
      )}

      <div className={`relative mx-auto grid w-full max-w-[1320px] grid-cols-1 overflow-hidden rounded-[16px] ${dark ? "bg-[linear-gradient(115deg,#2d123c_0%,#3c1a47_35%,#4d1e5e_68%,#631f7f_100%)]" : "bg-white"} ${dark ? "shadow-[0_24px_60px_-20px_rgba(20,4,28,0.55)]" : background === "none" ? "shadow-[0_0_40px_rgba(89,30,96,0.16),0_10px_30px_-10px_rgba(89,30,96,0.22)]" : "shadow-[0_24px_60px_-20px_rgba(20,4,28,0.55)]"} lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]`}>
        {/* Background shapes inside the card (from the design mockup), all sized and placed as a share of the card so they
            scale with it: two big pale lilac shapes cut off by the bottom-left and top-right corners, two glossy purple
            balls (from 1024px, where they sit clear of the text), and two small blurred dots. On the dark card the pale
            shapes and dots are faded right down so they read as soft glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className={`absolute bottom-0 left-[-25%] aspect-square w-[59%] translate-y-[65%] rounded-full ${dark ? "opacity-[0.08]" : "opacity-60"} bg-[linear-gradient(45deg,#f7f1fc_25%,#e9dbf6_60%,#d9bdee_100%)]`} />
          <span className={`absolute right-[-10%] top-0 aspect-square w-[40%] -translate-y-[44%] rounded-full ${dark ? "opacity-[0.1]" : "opacity-60"} bg-[linear-gradient(225deg,#f4ecfb_25%,#e8d8f6_60%,#d8b8ee_100%)]`} />
          <span className={`absolute left-[57%] top-[13%] hidden aspect-square lg:block w-[21%] rounded-full ${dark ? "opacity-60" : "opacity-45"} bg-[radial-gradient(circle_at_30%_25%,#cf95e6_0%,#a265c8_40%,#8a4cb0_68%,#b07ad3_100%)] shadow-[0_18px_40px_-18px_rgba(89,30,96,0.55)]`} />
          {/* Left out on the dark card, where it showed through the see-through stat chips */}
          <span className={`absolute left-[19%] top-[57%] hidden aspect-square w-[11%] rounded-full ${dark ? "" : "lg:block"} opacity-45 bg-[radial-gradient(circle_at_30%_25%,#cf95e6_0%,#a265c8_40%,#8a4cb0_68%,#b07ad3_100%)] shadow-[0_12px_28px_-14px_rgba(89,30,96,0.55)]`} />
          <span className={`absolute left-[13.6%] top-[14%] aspect-square w-[3.4%] rounded-full bg-[#cdb1df] ${dark ? "opacity-20" : "opacity-40"} blur-[3px]`} />
          <span className={`absolute left-[63%] top-[79%] aspect-square w-[4.3%] rounded-full bg-[#cdb1df] ${dark ? "opacity-20" : "opacity-40"} blur-[3px]`} />
        </div>

        {/* Text, stats and buttons */}
        <div className="relative z-10 flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12 lg:items-start lg:py-10 lg:pl-14 lg:pr-6 lg:text-left xl:pl-20">
          {eyebrow && (
            <span
              className={`font-heading mb-4 sm:mb-5 inline-block rounded-full border px-[14px] py-[5px] text-[13px] font-semibold tracking-wide shadow-sm ${
                dark ? "border-white/40 bg-white/10 text-white" : "border-[#591e60] bg-white text-[#591e60]"
              }`}
            >
              {eyebrow}
            </span>
          )}
          {/* On the dark card the highlighted words (spans in the heading) switch to a lighter coral that reads on purple */}
          <h2
            className={`font-heading max-w-[640px] text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] tracking-tight max-lg:text-balance ${
              dark ? "text-white [&_span]:!text-[#d95959]" : "text-[#591e60]"
            }`}
          >
            {heading}
          </h2>
          <p className={`max-w-[600px] text-[16px] leading-[1.6] md:text-[18px] max-lg:text-balance mt-[15px] ${dark ? "text-white/85" : "text-[#3d2e42]"}`}>{description}</p>

          {/* Stats: 2 x 2 chips with an edge stripe (white with a purple edge; translucent with a coral edge on the dark card) */}
          <ul className="mt-6 grid w-full max-w-[520px] grid-cols-1 gap-3 min-[420px]:grid-cols-2">
            {stats.map((stat) => (
              <li
                key={stat.value}
                className={`flex items-center gap-3 rounded-[12px] border-l-4 px-3 py-2.5 text-left ${
                  dark
                    ? "border-[#d95959] bg-white/[0.08] ring-1 ring-inset ring-white/10 shadow-[0_8px_20px_-8px_rgba(10,2,16,0.6)]"
                    : "border-[#591e60] bg-white shadow-[0_8px_20px_-8px_rgba(89,30,96,0.35)]"
                }`}
              >
                <img
                  src={stat.icon}
                  alt={altFromSrc(stat.icon)}
                  loading="lazy"
                  decoding="async"
                  className={`h-11 w-11 shrink-0 object-contain ${dark ? "rounded-[10px] bg-white p-1" : "drop-shadow-[0_3px_5px_rgba(89,30,96,0.3)]"}`}
                />
                <span className="min-w-0">
                  <strong className={`font-heading block text-[18px] font-extrabold leading-tight ${dark ? "text-[#d95959]" : "text-[#d95959]"}`}>{stat.value}</strong>
                  <span className={`block text-[13px] leading-snug ${dark ? "text-white/80" : "text-[#591e60]"}`}>{stat.label}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* Buttons in a row: the main button first, the call button second (stacked on narrow phones, main button on
              top). The main button is coral with white text; on hover it fills white with coral text (the site's
              coral-button hover, see .btn-hover in globals.css) */}
          <div className="mt-6 flex w-full max-w-[340px] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <CardAction
              href={ctaHref}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#d95959] bg-[#d95959] px-6 text-[16px] font-semibold leading-none text-white cursor-pointer sm:w-auto"
            >
              {ctaLabel}
            </CardAction>
            <a
              href={BUSINESS_PHONE.href}
              className={`btn-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 px-6 text-[16px] font-semibold leading-none sm:w-auto ${
                dark ? "border-white bg-transparent text-white" : "border-[#591e60] bg-white text-[#591e60]"
              }`}
            >
              <PhoneIcon />
              Call {BUSINESS_PHONE.display}
            </a>
          </div>
          {note && <p className={`mt-4 font-body text-[12px] italic tracking-tight font-normal ${dark ? "text-white/75" : "text-[#591e60]"}`}>{note}</p>}
        </div>

        {/* Illustration (desktop), standing in front of the background shapes */}
        <div aria-hidden="true" className="relative z-10 hidden min-h-[460px] lg:block">
          <img
            src={ILLUSTRATIONS[illustration]}
            alt={altFromSrc(ILLUSTRATIONS[illustration])}
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
