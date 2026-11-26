"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { type RefObject, useEffect, useRef } from "react";

const menu = [
  {
    category: "Starters",
    note: "A first taste of the season",
    items: [
      ["Burrata & heirloom tomato", "24"],
      ["Beef carpaccio, black truffle", "28"],
      ["Wood-fired focaccia", "16"],
      ["Wild mushroom arancini", "19"],
    ],
  },
  {
    category: "Mains",
    note: "From our kitchen, with care",
    items: [
      ["Wild mushroom tagliatelle", "38"],
      ["Truffle wagyu ribeye", "68"],
      ["Roasted branzino, lemon & fennel", "52"],
      ["Saffron risotto, aged parmesan", "42"],
    ],
  },
  {
    category: "Desserts",
    note: "Something sweet to linger over",
    items: [
      ["Tiramisu, tableside", "18"],
      ["Olive oil cake, seasonal fruit", "17"],
      ["Dark chocolate budino", "19"],
    ],
  },
];

type MenuDialogProps = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export function MenuDialog({ open, onClose, returnFocusRef }: MenuDialogProps) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialog.current?.querySelectorAll<HTMLElement>(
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
      returnFocusRef.current?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#070707]/90 p-3 backdrop-blur-xl sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-title"
            ref={dialog}
            className="relative mx-auto my-2 min-h-[calc(100dvh-24px)] max-w-6xl overflow-hidden border border-white/10 bg-[#0b0b0a] sm:my-4 sm:min-h-[calc(100dvh-48px)]"
            initial={{ y: 28, scale: 0.985 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 opacity-[0.12]">
              <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#080807] via-[#080807]/95 to-[#080807]/75" />
            <div className="relative px-6 py-9 sm:px-12 sm:py-12 lg:px-20">
              <div className="flex items-start justify-between border-b border-white/10 pb-7">
                <div>
                  <p className="eyebrow mb-3">The kitchen, in season</p>
                  <h2 id="menu-title" className="display-font text-4xl sm:text-5xl">
                    Our menu
                  </h2>
                </div>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={onClose}
                  className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/80 transition hover:border-gold hover:text-gold"
                  aria-label="Close menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="grid gap-10 py-9 md:grid-cols-3 md:gap-9">
                {menu.map((group) => (
                  <div key={group.category}>
                    <p className="display-font text-3xl text-gold">{group.category}</p>
                    <p className="mt-2 text-xs tracking-wide text-white/50">{group.note}</p>
                    <ul className="mt-7 space-y-6">
                      {group.items.map(([name, price]) => (
                        <li key={name}>
                          <div className="flex items-baseline text-sm leading-6">
                            <span>{name}</span>
                            <span className="menu-dash" aria-hidden="true" />
                            <span className="text-gold">${price}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="border-t border-white/10 pt-5 text-xs leading-6 text-white/45">
                Our menu changes with the market. Please let us know about allergies or dietary
                preferences when reserving.
              </p>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
