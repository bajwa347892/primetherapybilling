"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type OrangeSelectProps = {
  // The real <select> (kept visually hidden) so the form's validation and submit keep working
  children: ReactNode;
  options: readonly string[];
  value: string;
  placeholder: string;
  className: string;
};

// A dropdown whose list highlights options in the site's orange (#d95959) instead of the browser's blue.
// Picking an option sets the hidden <select> and fires its change event, so validation runs as before.
export default function OrangeSelect({ children, options, value, placeholder, className }: OrangeSelectProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // When validation focuses the hidden select, move focus to the visible button
  useEffect(() => {
    const select = wrapRef.current?.querySelector("select");
    if (!select) return;
    const forward = () => buttonRef.current?.focus();
    select.addEventListener("focus", forward);
    return () => select.removeEventListener("focus", forward);
  }, []);

  const choose = (option: string) => {
    const select = wrapRef.current?.querySelector("select");
    if (select) {
      Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set?.call(select, option);
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setOpen(false);
    buttonRef.current?.focus();
  };

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (active >= 0) choose(options[active]);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`no-btn-effect ${className} flex items-center justify-between gap-2 text-left cursor-pointer hover:border-[#591e60] ${open || value ? "border-[#591e60]" : ""}`}
      >
        <span className={`truncate ${value ? "text-[#333333]" : "text-[#7d687f]"}`}>{value || placeholder}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 shrink-0 text-[#591e60] transition-transform ${open ? "rotate-180" : ""}`} fill="currentColor">
          <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-auto rounded-[12px] border border-[#d9d5df] bg-white py-1 shadow-[0_12px_28px_rgba(40,10,48,0.14)]"
        >
          {options.map((option, i) => {
            const highlighted = i === active;
            const selected = option === value;
            return (
              <li
                key={option}
                role="option"
                aria-selected={selected}
                onPointerEnter={() => setActive(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(option)}
                className={`cursor-pointer px-4 py-2 text-[16px] ${
                  highlighted ? "bg-[#d95959] text-white" : selected ? "text-[#d95959] font-semibold" : "text-[#333333]"
                }`}
              >
                {option}
              </li>
            );
          })}
        </ul>
      )}

      {/* The hidden select, followed by the form's error message when the field is left empty */}
      {children}
    </div>
  );
}
