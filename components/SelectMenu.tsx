"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// ── Site-wide dropdown list for form <select> fields ──────────────
// Mounted once in app/layout.tsx. The browser's own option list highlights in blue and can't be restyled, so when a
// visitor opens any single-choice <select> with a mouse or the keyboard, this shows the same options in our own list
// instead: the site's orange (#d95959) highlight and 12px rounded corners. The <select> itself is untouched (same look
// when closed, same value, validation and change events). Touch screens keep their native picker.

type Item = { label: string; value: string; disabled: boolean; selected: boolean };
type Menu = { select: HTMLSelectElement; items: Item[]; top: number; left: number; width: number; maxHeight: number; above: boolean; font: string; fontSize: string };

const ORANGE = "#d95959";

function readItems(select: HTMLSelectElement): Item[] {
  return Array.from(select.options).map((o) => ({ label: o.text, value: o.value, disabled: o.disabled, selected: o.selected && o.value !== "" }));
}

function place(select: HTMLSelectElement): Pick<Menu, "top" | "left" | "width" | "maxHeight" | "above"> {
  const r = select.getBoundingClientRect();
  const below = window.innerHeight - r.bottom - 8;
  const aboveSpace = r.top - 8;
  const above = below < 200 && aboveSpace > below;
  const maxHeight = Math.min(300, Math.max(120, above ? aboveSpace : below));
  return { top: above ? r.top - 4 : r.bottom + 4, left: r.left, width: r.width, maxHeight, above };
}

// Sets the value the way a person picking it would, so React's onChange and form validation see it
function pick(select: HTMLSelectElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set?.call(select, value);
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

const usable = (el: EventTarget | null): el is HTMLSelectElement =>
  el instanceof HTMLSelectElement && !el.multiple && el.size <= 1 && !el.disabled && el.getBoundingClientRect().width > 0;

export default function SelectMenu() {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [active, setActive] = useState(-1);
  const menuRef = useRef<Menu | null>(null);
  const activeRef = useRef(-1);
  const listRef = useRef<HTMLUListElement>(null);
  const lastPointer = useRef<string>("mouse");
  menuRef.current = menu;
  activeRef.current = active;

  const close = useCallback(() => setMenu(null), []);

  const open = useCallback((select: HTMLSelectElement) => {
    const items = readItems(select);
    const style = getComputedStyle(select);
    setMenu({ select, items, ...place(select), font: style.fontFamily, fontSize: style.fontSize });
    const current = items.findIndex((i) => i.selected);
    setActive(current >= 0 ? current : items.findIndex((i) => !i.disabled));
  }, []);

  const choose = useCallback((index: number) => {
    const m = menuRef.current;
    if (!m) return;
    const item = m.items[index];
    if (!item || item.disabled) return;
    pick(m.select, item.value);
    setMenu(null);
    m.select.focus();
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      lastPointer.current = e.pointerType;
      const m = menuRef.current;
      if (m && !listRef.current?.contains(e.target as Node) && e.target !== m.select) setMenu(null);
    };
    // Mouse press on a select: stop the browser's blue list and show ours (a second press closes it)
    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0 || lastPointer.current === "touch" || !usable(e.target)) return;
      e.preventDefault();
      const select = e.target;
      select.focus();
      if (menuRef.current?.select === select) setMenu(null);
      else open(select);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const m = menuRef.current;
      if (!m) {
        // Keys that would open the browser's list
        if (usable(e.target) && (e.key === " " || e.key === "Enter" || e.key === "F4" || (e.altKey && (e.key === "ArrowDown" || e.key === "ArrowUp")))) {
          e.preventDefault();
          open(e.target);
        }
        return;
      }
      const step = (dir: number) => {
        let i = activeRef.current;
        for (let n = 0; n < m.items.length; n++) {
          i = Math.min(m.items.length - 1, Math.max(0, i + dir));
          if (!m.items[i].disabled) break;
        }
        setActive(i);
      };
      if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(activeRef.current); }
      else if (e.key === "Escape") { e.preventDefault(); setMenu(null); m.select.focus(); }
      else if (e.key === "Tab") setMenu(null);
    };
    const onMove = () => {
      const m = menuRef.current;
      if (m) setMenu({ ...m, ...place(m.select) });
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("mousedown", onMouseDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("mousedown", onMouseDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open, choose]);

  // Keep the highlighted option in view while using the arrow keys
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!menu) return null;
  // Fixed to the viewport, so it can sit at the end of <body> and still line up under the field
  return (
    <ul
      ref={listRef}
      role="listbox"
      onScroll={(e) => e.stopPropagation()}
      style={{
        position: "fixed",
        left: menu.left,
        width: menu.width,
        maxHeight: menu.maxHeight,
        fontFamily: menu.font,
        fontSize: menu.fontSize,
        ...(menu.above ? { bottom: window.innerHeight - menu.top } : { top: menu.top }),
      }}
      className="z-[1000] overflow-auto rounded-[12px] border border-[#d9d5df] bg-white py-1.5 text-left shadow-[0_12px_28px_rgba(40,10,48,0.16)]"
    >
      {menu.items.map((item, i) => {
        const highlighted = i === active && !item.disabled;
        return (
          <li
            key={`${item.value}-${i}`}
            data-index={i}
            role="option"
            aria-selected={item.selected}
            aria-disabled={item.disabled}
            onPointerEnter={() => !item.disabled && setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
            className={`px-3 py-1.5 leading-snug ${item.disabled ? "cursor-default text-gray-400" : "cursor-pointer"} ${
              highlighted ? "text-white" : item.selected ? "font-semibold" : item.disabled ? "" : "text-[#333333]"
            }`}
            style={highlighted ? { backgroundColor: ORANGE } : item.selected ? { color: ORANGE } : undefined}
          >
            {item.label}
          </li>
        );
      })}
    </ul>
  );
}
