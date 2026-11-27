"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Sparkles, X } from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/amigos-data";

type MenuDialogProps = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  category: MenuCategoryId;
  onCategoryChange: (category: MenuCategoryId) => void;
};

export function MenuDialog({
  open,
  onClose,
  returnFocusRef,
  category,
  onCategoryChange,
}: MenuDialogProps) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const returnTarget = returnFocusRef.current;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      returnTarget?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  const filteredGroups = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const groups = MENU_CATEGORIES.filter((cat) =>
      category === "all" ? cat.id !== "all" : cat.id === category,
    );

    return groups
      .map((group) => ({
        ...group,
        items: MENU_ITEMS.filter((item) => {
          if (item.category !== group.id) return false;
          if (!trimmed) return true;
          return (
            item.name.toLowerCase().includes(trimmed) ||
            item.description.toLowerCase().includes(trimmed) ||
            item.tags.some((t) => t.toLowerCase().includes(trimmed))
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [category, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-granite/70 p-3 backdrop-blur-xl sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-title"
            ref={dialogRef}
            className="relative mx-auto my-2 min-h-[calc(100dvh-24px)] max-w-6xl overflow-hidden rounded-xl border border-oak/40 bg-wheat shadow-2xl sm:my-4 sm:min-h-[calc(100dvh-48px)]"
            initial={{ y: 20, scale: 0.99 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.09]">
              <Image
                src="/images/hero-cafe.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-wheat via-wheat/95 to-wheat" />

            <div className="relative px-5 py-7 sm:px-10 sm:py-10 lg:px-14">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-oak/10 pb-6">
                <div>
                  <p className="eyebrow mb-2 flex items-center gap-2">
                    <Sparkles size={13} aria-hidden="true" />
                    {CAFE_INFO.handle} · {CAFE_INFO.hoursShort}
                  </p>
                  <h2
                    id="menu-title"
                    className="display-font text-3xl text-oak sm:text-5xl"
                  >
                    Kitchen & Coffee Bar Menu
                  </h2>
                  <p className="mt-2 text-sm text-granite">
                    {CAFE_INFO.prepNote} · {CAFE_INFO.typicalSpend}
                  </p>
                </div>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-oak/20 bg-mist text-granite transition hover:border-ember hover:text-ember"
                  aria-label="Close menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter menu by category"
                >
                  {MENU_CATEGORIES.map((cat) => {
                    const selected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onCategoryChange(cat.id)}
                        className={`min-h-11 rounded-full border px-4 text-xs font-medium tracking-wide transition ${
                          selected
                            ? "border-ember bg-ember text-cta-ink"
                            : "border-oak/15 bg-mist/70 text-granite hover:border-ember/60 hover:text-ember"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-granite"
                  />
                  <label htmlFor="dialog-menu-search" className="sr-only">
                    Search menu items
                  </label>
                  <input
                    id="dialog-menu-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search pasta, devilled, latte..."
                    className="form-control pl-10 pr-4"
                  />
                </div>
              </div>

              {filteredGroups.length === 0 ? (
                <div className="my-12 rounded-xl border border-oak/10 bg-mist/60 p-8 text-center">
                  <p className="display-font text-2xl text-granite">
                    No dishes match “{query}”
                  </p>
                  <p className="mt-2 text-sm text-granite">
                    Try another keyword or clear your search filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      onCategoryChange("all");
                    }}
                    className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-ember bg-ember px-5 text-xs font-medium tracking-wider text-cta-ink transition hover:brightness-95"
                  >
                    SHOW ALL ITEMS
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid gap-9 md:grid-cols-2">
                  {filteredGroups.map((group) => (
                    <section
                      key={group.id}
                      aria-label={group.label}
                      className="rounded-xl border border-oak/10 bg-mist p-5 sm:p-6"
                    >
                      <div className="border-b border-oak/10 pb-4">
                        <h3 className="display-font text-2xl text-granite">
                          {group.label}
                        </h3>
                        <p className="mt-1 text-xs text-granite">{group.summary}</p>
                      </div>
                      <ul className="mt-5 space-y-5">
                        {group.items.map((item) => (
                          <li
                            key={item.id}
                            className="border-b border-oak/[0.07] pb-4 last:border-b-0 last:pb-0"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-medium text-granite">
                                {item.name}
                              </span>
                              {item.badge && (
                                <span className="mono-font rounded-full border border-oak/35 bg-oak/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-granite">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-granite">
                              {item.description}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded bg-granite/[0.05] px-2 py-0.5 text-[11px] text-granite"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-oak/10 pt-5 text-xs text-granite sm:flex-row sm:items-center">
                <p>
                  Dine-in, takeaway, and local Trincomalee delivery available.
                  Please ask our team for current daily specials and prices.
                </p>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-ember bg-ember px-4 font-medium text-cta-ink transition hover:brightness-95"
                >
                  Order / Inquire · {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
