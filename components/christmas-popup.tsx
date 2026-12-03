"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import dynamic from "next/dynamic";
import { hasSubmittedLead } from "@/utils/leadSubmitted";

// The offer form's code downloads only when a visitor clicks the button
const ChristmasOfferForm = dynamic(() => import("@/components/christmas-offer-form"));

// Christmas offer popup. Schedule, restarted on every full load or refresh:
// it opens on the visitor's first scroll, tap, click, key press or mouse move (so the page itself shows
// first and loads fast); once closed it comes back after 15 seconds, and after that every 30 seconds after
// each close. It stops for good once the visitor sends a form.
const FIRST_OPEN_EVENTS = ["scroll", "wheel", "pointerdown", "pointermove", "touchstart", "keydown"] as const;
// The banner image is fetched quietly once the page has loaded, so it shows at once when the popup opens
const PREFETCH_MS = 1500;
const POPUP_IMAGE = "/imgs/prime%20ad%20(1).webp";
const FIRST_REOPEN_MS = 15000;
const LATER_REOPEN_MS = 30000;

export default function ChristmasPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const closeCount = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const show = useCallback(() => {
    if (hasSubmittedLead()) return;
    setOpen(true);
  }, []);

  // Plans the next showing after the popup or the offer form is closed
  const scheduleNext = useCallback(() => {
    clearTimer();
    if (hasSubmittedLead()) return;
    closeCount.current += 1;
    timer.current = setTimeout(show, closeCount.current === 1 ? FIRST_REOPEN_MS : LATER_REOPEN_MS);
  }, [show]);

  const hidden = pathname?.startsWith("/admin");

  useEffect(() => {
    if (hidden || hasSubmittedLead()) return;
    const prefetch = setTimeout(() => {
      new window.Image().src = POPUP_IMAGE;
    }, PREFETCH_MS);
    const opts = { passive: true, capture: true } as const;
    const firstOpen = () => {
      FIRST_OPEN_EVENTS.forEach((type) => window.removeEventListener(type, firstOpen, opts));
      show();
    };
    FIRST_OPEN_EVENTS.forEach((type) => window.addEventListener(type, firstOpen, opts));
    return () => {
      clearTimeout(prefetch);
      FIRST_OPEN_EVENTS.forEach((type) => window.removeEventListener(type, firstOpen, opts));
      clearTimer();
    };
  }, [hidden, show]);

  const close = useCallback(() => {
    setOpen(false);
    scheduleNext();
  }, [scheduleNext]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // The button swaps the banner for the offer form; the timer waits until the form is closed
  function openOfferForm() {
    clearTimer();
    setOpen(false);
    setFormOpen(true);
  }

  const closeForm = useCallback(() => {
    setFormOpen(false);
    scheduleNext();
  }, [scheduleNext]);

  if (hidden) return null;
  if (formOpen) return <ChristmasOfferForm onClose={closeForm} />;
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Merry Christmas: complete therapy billing services at just 1.99% (was 3.99%)"
      className="xm-popup-overlay fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4"
      onClick={close}
    >
      <div
        className="xm-popup-card relative w-full max-w-[720px] overflow-hidden rounded-[18px] shadow-2xl [container-type:inline-size]"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={POPUP_IMAGE}
          alt="Prime Therapy Billing - Merry Christmas. Get complete therapy billing services at just 1.99% (was 3.99%). Limited time offer. Free Billing Audit. Free Practice Audit. Benefits Verification, Authorization & Follow-Up, Claims & Posting, EFT & Contracts. Terms and Conditions Applied."
          width={1116}
          height={628}
          loading="eager"
          unoptimized
          sizes="(max-width: 752px) 100vw, 720px"
          className="block h-auto w-full select-none"
          draggable={false}
        />

        {/* Close button */}
        <button
          type="button"
          onClick={close}
          aria-label="Close offer"
          className="absolute right-[1.6%] top-[2.6%] flex h-[max(28px,6cqw)] w-[max(28px,6cqw)] cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#7a1020] shadow-md transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7a1020]"
        >
          <svg className="h-[40%] w-[40%]" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>

        {/* Custom button placed over the "Partner with Prime Therapy Billing Today!" button in the design */}
        <button
          type="button"
          onClick={openOfferForm}
          className="xm-popup-cta absolute flex overflow-hidden px-[2cqw] cursor-pointer items-center justify-center gap-[0.8cqw] whitespace-nowrap rounded-full border border-[#ff8a8a]/50 bg-gradient-to-b from-[#e5323f] to-[#b3121e] font-bold text-white shadow-[0_4px_10px_rgba(150,10,20,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          style={{ left: "4.4%", top: "77.9%", width: "51.8%", height: "8.9%", fontSize: "1.9cqw", borderRadius: "1.3cqw" }}
        >
          Partner with Prime Therapy Billing Today!
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <style>{`
        .xm-popup-overlay { animation: xm-fade 250ms ease-out; }
        .xm-popup-card { animation: xm-pop 350ms cubic-bezier(.2,.9,.3,1.2); }
        .xm-popup-cta { transition: transform 150ms ease, filter 150ms ease; }
        .xm-popup-cta:hover { transform: scale(1.03); filter: brightness(1.08); }
        @keyframes xm-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes xm-pop { from { opacity: 0; transform: scale(.92) } to { opacity: 1; transform: scale(1) } }
        @media (prefers-reduced-motion: reduce) {
          .xm-popup-overlay, .xm-popup-card { animation: none; }
        }
      `}</style>
    </div>
  );
}
