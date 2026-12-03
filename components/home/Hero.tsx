"use client";

import { altFromSrc } from "@/utils/altFromSrc";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HeroActions } from "@/components/HeroActions";
import { Container, FluidSection } from "@/components/FluidLayout";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BILLING_RATE_MIN, CREDENTIALING, formatPct, formatUsd } from "@/config/pricing";

// Hero photo inside the arch. Put the file in /public (e.g. "/imgs/home/hero-therapist.webp") and set its path
// and alt text here. Until then the arch shows its background only.
const HERO_IMAGE = { src: "/imgs/home/hero-billing-specialist.webp", alt: "Therapy billing specialist reviewing a completed claim checklist on a tablet" };

type PriceBadge = {
  label: string;
  // Small word before the figure, e.g. "From"
  prefix?: string;
  value: string;
  // Shows the figure in the coral accent colour (used for prices)
  accent?: boolean;
  caption: string;
  icon: ReactNode;
  href?: string;
  // Desktop position around the arch; on phones and tablets the badges sit in a row under the buttons
  position: string;
};

// Badge icons: public/cards imgs/Hero Cards/<badge label>.webp, filling the 52px icon space (no tile behind them)
const ICON_CLASS = "h-[52px] w-[52px] object-contain";

const BADGES: PriceBadge[] = [
  {
    label: "Therapy Billing",
    prefix: "From",
    value: formatPct(BILLING_RATE_MIN),
    accent: true,
    caption: "Set by monthly collections",
    icon: <img src="/cards%20imgs/Hero%20Cards/Therapy%20Billing.webp" alt={altFromSrc("/cards%20imgs/Hero%20Cards/Therapy%20Billing.webp")} aria-hidden="true" width={52} height={52} decoding="async" className={ICON_CLASS} />,
    // The lowest rate is tier-dependent, so this badge opens the tier table
    href: "/pricing",
    position: "min-[1025px]:left-0 min-[1025px]:top-[11%]",
  },
  {
    label: "HIPAA Protected",
    value: "BAA Signed",
    caption: "Before any access",
    icon: <img src="/cards%20imgs/Hero%20Cards/HIPAA%20Protected.webp" alt={altFromSrc("/cards%20imgs/Hero%20Cards/HIPAA%20Protected.webp")} aria-hidden="true" width={52} height={52} decoding="async" className={ICON_CLASS} />,
    position: "min-[1025px]:right-0 min-[1025px]:top-[43%]",
  },
  {
    label: "Credentialing",
    prefix: "From",
    value: formatUsd(CREDENTIALING.commercial),
    accent: true,
    caption: "Per payer",
    icon: <img src="/cards%20imgs/Hero%20Cards/Credentialing.webp" alt={altFromSrc("/cards%20imgs/Hero%20Cards/Credentialing.webp")} aria-hidden="true" width={52} height={52} decoding="async" className={ICON_CLASS} />,
    href: "/insurance-credentialing-for-therapists",
    position: "min-[1025px]:left-[2%] min-[1025px]:bottom-[9%]",
  },
];

function BadgeCard({ badge }: { badge: PriceBadge }) {
  const body = (
    <>
      <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center">
        {badge.icon}
      </span>
      <span className="flex min-w-0 flex-col text-left">
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b5a72]">{badge.label}</span>
        <span className="font-heading text-[24px] font-extrabold leading-[1.15] text-[#591e60]">
          {badge.prefix ? <span className="text-[17px] font-bold">{badge.prefix} </span> : null}
          <span className={badge.accent ? "text-[#d95959]" : undefined}>{badge.value}</span>
        </span>
        <span className="font-body text-[13px] leading-tight text-[#51465e]">{badge.caption}</span>
      </span>
    </>
  );
  const cardClass =
    "flex items-center gap-3.5 rounded-[14px] border border-[#591e60]/15 bg-white px-4 py-3.5 shadow-[0_12px_32px_-12px_rgba(89,30,96,0.35)]";

  return badge.href ? (
    <Link href={badge.href} className={`${cardClass} transition-transform duration-200 hover:-translate-y-0.5`}>
      {body}
    </Link>
  ) : (
    <div className={cardClass}>{body}</div>
  );
}

// SECTION 1: HERO (ONLY H1 ON PAGE)
export default function Hero() {
  return (
    <FluidSection className="hero-section pt-[130px] pb-[30px] relative overflow-hidden bg-white border-t border-[#d95959]/40">
    <Container className="relative z-10">
      {/* Desktop: the text column gets a slightly larger share than the image and badges */}
      <div className="hero-layout grid grid-cols-1 min-[1025px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-8 sm:gap-10 items-center">

        {/* ================= LEFT CONTENT COLUMN ================= */}
        {/* On page load the badge, heading, text and buttons arrive one after another */}
        <RevealGroup onMount stagger={0.12} delay={0.1} className="hero-content flex flex-col text-center items-center min-[1025px]:text-left min-[1025px]:items-start w-full max-w-2xl min-[1000px]:max-[1025px]:max-w-[84vw] mx-auto">
          {/* Tag Badge */}
          <RevealItem preset="blurUp" className="mb-3 sm:mb-4">
            <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
              Therapy-Only Billing
            </span>
          </RevealItem>

          {/* Main H1 Heading */}
          <RevealItem as="h1" preset="blurUp" duration={0.9} className="font-heading text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight">
            <span className="text-[#d95959]">Affordable Therapy Billing Company</span>{" "}
            <span className="text-[#591e60]">for PT, OT, SLP, ABA, and Mental Health</span>{" "}
            <span className="text-[#d95959]">Practices</span>
          </RevealItem>

          {/* Lead paragraph, with the company's entity sentence (used once on the page) */}
          <RevealItem as="p" className="text-[18px] mt-[15px] font-body text-gray-700 leading-relaxed mb-3 sm:mb-4 font-normal">
            Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and
            mental health practices nationwide. It&apos;s affordable{" "}
            {/* Exact-match link: tells search engines the service page, not the homepage, owns this phrase */}
            <Link href="/services/medical-billing-therapists" className="font-semibold text-[#591e60] underline decoration-[#d95959]/50 underline-offset-[3px] hover:text-[#d95959]">
              medical billing for therapists
            </Link>
            , and every price for our therapy billing services is published up front.
          </RevealItem>

          <RevealItem as="p" className="text-[16px] md:text-[17px] font-body text-gray-700 leading-relaxed mb-5 sm:mb-6 font-normal">
            {/* Pricing rule: lead with "from" the lowest rate; full tiers live in the Pricing section and the cost FAQs */}
            Your rate starts at {formatPct(BILLING_RATE_MIN)} of monthly collections and is set by your collection volume. Eligibility
            checks and prior authorizations come included with billing, so there&apos;s no <span className="whitespace-nowrap">per-check</span> fee on your invoice.
            There&apos;s no setup fee either, and your first claims go out under your own NPI.
          </RevealItem>

          {/* CTA buttons, price link and reply note */}
          <RevealItem className="hero-actions flex flex-col gap-2 w-full min-[1025px]:[&_.hero-button-group]:max-w-[600px] min-[1000px]:max-[1025px]:max-w-[560px] items-center min-[1025px]:items-start">
            <HeroActions>
              <Link href="/contact-us"
                className="btn-hover font-body w-full sm:w-auto bg-[#591e60] hover:bg-[#45134b] active:scale-[0.98] text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-md transition-all duration-200 shadow-md hover:shadow-lg text-[15px] sm:text-[16px] cursor-pointer text-center"
              >
                Get My Billing Quote
              </Link>
            </HeroActions>
            <Link href="/pricing" className="font-body text-[15px] font-semibold text-[#591e60] underline decoration-[#d95959]/60 underline-offset-4 hover:decoration-[#d95959] pt-1">
              See All Prices
            </Link>
            <p className="font-body text-[12px] italic text-[#591e60] tracking-tight font-normal">
              A therapy billing specialist replies within one business day.
            </p>
          </RevealItem>
        </RevealGroup>

        {/* ================= RIGHT SIDE: ARCH IMAGE WITH PRICE BADGES ================= */}
        {/* Desktop: the photo sits in an arch with the badges floating around it. Phones and tablets: the arch is
            hidden and the badges sit in a row under the buttons, so the prices stay visible */}
        <Reveal onMount preset="zoomIn" delay={0.35} duration={1.1} className="w-full flex justify-center min-[1025px]:justify-end">
          <div className="relative w-full max-w-[600px] min-[1025px]:py-6">
            <div
              className="hero-media relative mx-auto hidden aspect-[4/4.8] w-[70%] overflow-hidden rounded-t-full rounded-b-[32px] min-[1025px]:block"
              style={{
                // Soft grid lines over the brand gradient
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(135deg, #efe2f2 0%, #d9bddf 50%, #b788bf 100%)",
                backgroundSize: "44px 44px, 44px 44px, 100% 100%",
              }}
            >
            </div>

            {/* Transparent cut-out illustration, larger than the arch: it stands on the arch's bottom edge and its head
                rises a little above the arch's top. Shown whole (nothing cropped) */}
            {HERO_IMAGE.src ? (
              <div className="pointer-events-none absolute bottom-6 left-1/2 hidden aspect-[1236/1273] w-[90%] -translate-x-1/2 min-[1025px]:block">
                <Image
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1025px) 540px, 1px"
                  className="object-contain object-bottom"
                />
              </div>
            ) : null}

            <RevealGroup
              as="ul"
              onMount
              stagger={0.15}
              delay={0.8}
              className="m-0 list-none p-0 flex flex-wrap justify-center gap-3 min-[1025px]:pointer-events-none min-[1025px]:absolute min-[1025px]:inset-0 min-[1025px]:block"
            >
              {BADGES.map((badge) => (
                <RevealItem
                  as="li"
                  preset="pop"
                  duration={0.6}
                  key={badge.label}
                  className={`w-full max-w-[300px] [&>*]:w-full min-[1025px]:w-auto min-[1025px]:max-w-none min-[1025px]:pointer-events-auto min-[1025px]:absolute ${badge.position}`}
                >
                  <BadgeCard badge={badge} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Reveal>

      </div>
    </Container>
    </FluidSection>
  );
}
