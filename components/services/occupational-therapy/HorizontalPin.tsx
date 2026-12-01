"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// ── Sideways scroll pinned in the middle of the screen ──────────
// The row of cards sticks in the middle of the screen while the page scrolls past it, and the cards slide
// from right to left in step with the scroll. The slide is worked out from the page's scroll position
// (not from individual wheel or touch events), so it can't be skipped or left half-way however fast the
// visitor scrolls: scrolling back up slides the cards back. The section gets extra height equal to how
// far the row slides. If the visitor prefers reduced motion, or a card is taller than the screen, the
// row is simply swipeable sideways.

// How quickly the row catches up with the scroll each frame (lower = smoother, floatier)
const EASE = 0.1;

export default function HorizontalPin({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!outer || !sticky || !viewport || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let on = false;
    let distance = 0;
    let stickyTop = 0;
    let target = 0;
    let current = 0;
    let frame = 0;

    const apply = () => {
      track.style.transform = `translate3d(${-current}px, 0, 0)`;
    };

    // Glide the row towards where the scroll position says it should be
    const tick = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) current = target;
      apply();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    // Slide amount = how far the page has scrolled since the row reached the middle of the screen
    const onScroll = () => {
      if (!on) return;
      const scrolled = stickyTop - outer.getBoundingClientRect().top;
      target = Math.min(distance, Math.max(0, scrolled));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const height = sticky.offsetHeight;
      const fits = height <= window.innerHeight;
      on = fits && distance > 0;
      setEnabled(on);
      if (on) {
        stickyTop = (window.innerHeight - height) / 2;
        sticky.style.top = `${stickyTop}px`;
        outer.style.height = `${height + distance}px`;
        onScroll();
      } else {
        outer.style.height = "";
        target = current = 0;
        apply();
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(sticky);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={outerRef} className="relative">
      <div ref={stickyRef} className={enabled ? "sticky" : ""}>
        <div
          ref={viewportRef}
          className={`w-full py-4 ${enabled ? "overflow-hidden" : "overflow-x-auto snap-x snap-mandatory"}`}
        >
          <div ref={trackRef} data-no-reveal className="flex items-stretch gap-6 will-change-transform">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
