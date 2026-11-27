"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Car,
  ChevronLeft,
  ChevronRight,
  Coffee,
  ExternalLink,
  MapPin,
  Menu as MenuIcon,
  Phone,
  ShoppingBag,
  Star,
  Utensils,
  X,
} from "lucide-react";
import {
  type FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CAFE_INFO,
  FEATURED_PLATES,
  GUEST_REVIEWS,
  HERO_IMAGE,
  IG_HIGHLIGHTS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/amigos-data";
import { MenuDialog } from "./menu-dialog";

gsap.registerPlugin(ScrollTrigger);

const HEADER_SCROLL_OFFSET = 88;

function scrollToHash(hash: string, lenis: Lenis | null, immediate = false) {
  if (!hash || hash === "#") return;

  const normalizedHash = hash.startsWith("#") ? hash : `#${hash}`;
  let id = normalizedHash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep the raw id if the hash contains malformed escape sequences.
  }

  const target =
    id === "top" || id === "main-content" ? null : document.getElementById(id);

  if (lenis) {
    lenis.scrollTo(target ?? 0, {
      immediate,
      duration: immediate ? undefined : 1.05,
    });
    return;
  }

  const top = target
    ? Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET,
      )
    : 0;

  window.scrollTo({
    top,
    behavior:
      immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
  });
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Brand({
  compact = false,
  onDark = false,
}: {
  compact?: boolean;
  onDark?: boolean;
}) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3"
      aria-label="Amigo’s Cafe Trincomalee, home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
          onDark
            ? "border-wheat/35 bg-wheat/10 text-wheat"
            : "border-oak/45 bg-oak/10 text-oak"
        }`}
      >
        <Coffee size={compact ? 17 : 18} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`display-font text-xl tracking-[0.06em] ${
            onDark ? "text-wheat" : "text-granite"
          }`}
        >
          {CAFE_INFO.shortName}
        </span>
        <span
          className={`mono-font mt-0.5 text-[9px] uppercase tracking-[0.22em] ${
            onDark ? "text-wheat/75" : "text-granite"
          }`}
        >
          Cafe · Trinco
        </span>
      </span>
    </a>
  );
}

type ReservationErrors = {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
};

function ReservationForm() {
  const [mode, setMode] = useState<"dine-in" | "takeaway">("dine-in");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [confirmedNote, setConfirmedNote] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const timeSlots = [
    "11:30 AM",
    "12:30 PM",
    "01:30 PM",
    "03:00 PM",
    "04:30 PM",
    "06:00 PM",
    "07:30 PM",
    "08:30 PM",
    "09:30 PM",
  ];

  function validateAll(): ReservationErrors {
    const next: ReservationErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (phone.trim().length < 7) {
      next.phone = "Please enter a valid contact phone or WhatsApp number.";
    }
    if (!date) {
      next.date = "Please choose a preferred date.";
    }
    if (!time) {
      next.time = "Please select a time between 11:30 AM and 9:30 PM.";
    }
    return next;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setConfirmedNote("");
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setConfirmedNote(
      `Demo request logged for ${name.trim()} (${mode === "dine-in" ? `${guests} guests` : "Takeaway pickup"} on ${date} at ${time}). For instant confirmation at Amigo’s Cafe, call or message ${CAFE_INFO.phoneDisplay}.`,
    );
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setGuests("2");
    setNotes("");
  }

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof ReservationErrors, string] => Boolean(entry[1]),
  );

  return (
    <form
      noValidate
      className="glass-panel relative z-10 grid gap-5 rounded-2xl p-6 sm:grid-cols-2 sm:p-9"
      onSubmit={submit}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-oak/10 pb-5 sm:col-span-2">
        <div>
          <p className="text-sm font-medium text-granite">Choose your visit</p>
          <p className="text-xs text-granite">
            Reservations recommended on weekends · {CAFE_INFO.prepNote}
          </p>
        </div>
        <div
          className="inline-flex rounded-lg border border-oak/15 bg-wheat p-1"
          role="group"
          aria-label="Visit type"
        >
          <button
            type="button"
            aria-pressed={mode === "dine-in"}
            onClick={() => setMode("dine-in")}
            className={`min-h-10 rounded-md px-3.5 text-xs font-medium transition ${
              mode === "dine-in"
                ? "border border-ember bg-ember text-cta-ink"
                : "text-granite hover:text-ember"
            }`}
          >
            Dine-In Table
          </button>
          <button
            type="button"
            aria-pressed={mode === "takeaway"}
            onClick={() => setMode("takeaway")}
            className={`min-h-10 rounded-md px-3.5 text-xs font-medium transition ${
              mode === "takeaway"
                ? "border border-ember bg-ember text-cta-ink"
                : "text-granite hover:text-ember"
            }`}
          >
            Takeaway Pickup
          </button>
        </div>
      </div>

      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="reservation-error-heading"
          className="rounded-lg border border-ember/40 bg-mist p-4 text-sm sm:col-span-2"
        >
          <p
            id="reservation-error-heading"
            className="font-medium text-cta-ink"
          >
            Please check the highlighted details:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-granite">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#res-${field}`}
                  className="underline decoration-ember underline-offset-2 hover:text-ember"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-2">
        <label htmlFor="res-name" className="text-xs font-medium text-granite">
          Your name
        </label>
        <input
          id="res-name"
          className="form-control"
          name="name"
          autoComplete="name"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => {
            if (name.trim() !== "" && name.trim().length < 2) {
              setErrors((prev) => ({
                ...prev,
                name: "Please enter your name (at least 2 characters).",
              }));
            } else {
              setErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.name)}
          placeholder="First and last name"
        />
        {errors.name && (
          <p className="text-xs text-cta-ink">{errors.name}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="res-phone" className="text-xs font-medium text-granite">
          Phone or WhatsApp
        </label>
        <input
          id="res-phone"
          className="form-control"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onBlur={() => {
            if (phone.trim() !== "" && phone.trim().length < 7) {
              setErrors((prev) => ({
                ...prev,
                phone: "Please enter a valid contact phone or WhatsApp number.",
              }));
            } else {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.phone)}
          placeholder="077 000 0000"
        />
        {errors.phone && (
          <p className="text-xs text-cta-ink">{errors.phone}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="res-date" className="text-xs font-medium text-granite">
          Preferred date
        </label>
        <input
          id="res-date"
          className="form-control"
          name="date"
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            if (e.target.value) {
              setErrors((prev) => ({ ...prev, date: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.date)}
        />
        {errors.date && (
          <p className="text-xs text-cta-ink">{errors.date}</p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="res-time" className="text-xs font-medium text-granite">
          Time ({CAFE_INFO.hoursShort})
        </label>
        <select
          id="res-time"
          className="form-control"
          name="time"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            if (e.target.value) {
              setErrors((prev) => ({ ...prev, time: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.time)}
        >
          <option value="" disabled>
            Select a time
          </option>
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && (
          <p className="text-xs text-cta-ink">{errors.time}</p>
        )}
      </div>

      {mode === "dine-in" && (
        <div className="grid gap-2 sm:col-span-2">
          <label
            htmlFor="res-guests"
            className="text-xs font-medium text-granite"
          >
            Party size
          </label>
          <select
            id="res-guests"
            className="form-control"
            name="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
              <option key={num} value={String(num)}>
                {num} {num === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-2 sm:col-span-2">
        <label htmlFor="res-notes" className="text-xs font-medium text-granite">
          Order preferences or table note{" "}
          <span className="text-granite">(optional)</span>
        </label>
        <textarea
          id="res-notes"
          className="form-control min-h-24 resize-y"
          name="notes"
          maxLength={400}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Quiet corner table, Devilled Chicken Sandwich, Iced Spanish Latte, birthday brownie..."
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <p className="max-w-sm text-xs leading-5 text-granite">
          Demo reservation request — or call{" "}
          <a
            href={CAFE_INFO.phoneHref}
            className="text-granite underline decoration-oak/40 underline-offset-2 hover:text-ember"
          >
            {CAFE_INFO.phoneDisplay}
          </a>{" "}
          directly for same-day tables & delivery.
        </p>
        <button
          className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-ember px-6 text-xs font-semibold tracking-[0.12em] text-cta-ink transition hover:bg-ember hover:brightness-95 hover:text-cta-ink"
          type="submit"
        >
          {mode === "dine-in" ? "REQUEST A TABLE" : "REQUEST PICKUP"}
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="sm:col-span-2" role="status" aria-live="polite">
        {confirmedNote && (
          <p className="rounded-lg border border-oak/40 bg-wheat px-4 py-3 text-sm leading-relaxed text-granite">
            {confirmedNote}
          </p>
        )}
      </div>
    </form>
  );
}

export function RestaurantSite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogCategory, setDialogCategory] = useState<MenuCategoryId>("all");
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("all");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        opacity: 0,
        y: 22,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 20,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from("[data-bento-item]", {
        opacity: 0,
        scale: 0.96,
        y: 18,
        duration: 0.45,
        stagger: { each: 0.07, from: "center", grid: "auto" },
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#favorites",
          start: "top 80%",
          once: true,
        },
      });
    }, rootRef);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      event.preventDefault();
      setMobileOpen(false);

      const url = new URL(window.location.href);
      url.hash = hash;
      window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
      scrollToHash(hash, lenisRef.current);
    };

    const handleHashChange = () => {
      scrollToHash(window.location.hash, lenisRef.current, true);
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("hashchange", handleHashChange);

    const initialFrame = requestAnimationFrame(() => {
      if (window.location.hash) {
        scrollToHash(window.location.hash, lenisRef.current, true);
      }
    });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("hashchange", handleHashChange);
      cancelAnimationFrame(initialFrame);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const openFullMenu = (category: MenuCategoryId = "all") => {
    setDialogCategory(category);
    setMenuOpen(true);
  };

  const visibleMenuItems = useMemo(() => {
    if (activeCategory === "all") {
      return MENU_ITEMS.filter((item) => item.badge || item.image).slice(0, 6);
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentReview = GUEST_REVIEWS[reviewIndex];

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !cleaned.includes("@") || !cleaned.includes(".")) {
      setNewsletterError("Please enter a valid email address.");
      setNewsletterStatus("");
      return;
    }
    setNewsletterError("");
    setNewsletterEmail("");
    setNewsletterStatus(
      "You’re on the list (demo) — follow @amigos_trinco on Instagram for fresh specials.",
    );
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-wheat text-granite">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded bg-ember px-4 py-2.5 text-xs font-semibold text-cta-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-oak/[0.08] bg-wheat/85 backdrop-blur-xl">
        <div className="page-frame flex h-[76px] items-center justify-between gap-4">
          <Brand />

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {[
              ["Signature Plates", "#favorites"],
              ["Menu", "#menu"],
              ["The Vibe", "#vibe"],
              ["Reviews", "#reviews"],
              ["Visit & Hours", "#visit"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="inline-flex min-h-11 items-center text-xs font-medium tracking-wide text-granite transition hover:text-ember"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="hidden items-center gap-2 rounded-full border border-oak/10 bg-mist px-3 py-1.5 text-[11px] text-granite xl:inline-flex">
              <span
                className="h-2 w-2 rounded-full bg-oak"
                aria-hidden="true"
              />
              {CAFE_INFO.hoursShort}
            </span>
            <a
              href="#reserve"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ember px-4 text-xs font-semibold tracking-[0.08em] text-cta-ink transition hover:bg-ember hover:brightness-95 hover:text-cta-ink"
            >
              BOOK A TABLE
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-oak/15 bg-mist text-granite transition hover:border-ember lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <MenuIcon size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="border-t border-oak/10 bg-mist px-5 py-4 lg:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col">
                {[
                  ["Signature Plates", "#favorites"],
                  ["Menu", "#menu"],
                  ["The Vibe", "#vibe"],
                  ["Reviews", "#reviews"],
                  ["Visit & Hours", "#visit"],
                  ["Book a Table", "#reserve"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-12 items-center border-b border-oak/[0.08] text-sm text-granite transition hover:text-ember"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href={CAFE_INFO.phoneHref}
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-oak/50 text-xs font-medium text-granite"
                >
                  <Phone size={14} aria-hidden="true" />
                  Call {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="overflow-x-clip">
        {/* HERO SECTION */}
        <section
          id="top"
          className="grain bg-granite relative flex min-h-[min(92vh,860px)] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
        >
          <div className="absolute inset-0">
            <Image
              src={HERO_IMAGE}
              alt="Modern dark concrete and warm wood interior of Amigo's Cafe in Trincomalee"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
            />
          </div>
          <div className="hero-vignette absolute inset-0" />

          <div className="page-frame relative z-10 grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <div className="max-w-2xl">
              <p
                data-hero-stagger
                className="eyebrow eyebrow-on-dark mb-5 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-ember" aria-hidden="true" />
                {CAFE_INFO.addressLine1}
              </p>

              <h1
                data-hero-stagger
                className="display-font text-[clamp(2.9rem,6.5vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.03em] text-wheat"
              >
                Good Coffee.
                <span className="block amber-gradient">Great Food.</span>
                <span className="block">Good Times.</span>
              </h1>

              <p
                data-hero-stagger
                className="mt-6 max-w-xl text-base leading-relaxed text-wheat/85 sm:text-[17px]"
              >
                Your everyday coffee stop in the heart of Trincomalee. Pull up
                a chair under warm amber lights for{" "}
                <span className="text-wheat">Devilled Chicken Sandwiches</span>,{" "}
                <span className="text-wheat">Iced Spanish Lattes</span>,{" "}
                <span className="text-wheat">Creamy Alfredo Pasta</span>, and{" "}
                <span className="text-wheat">Brownie Bliss</span> — from 11 AM
                till 11 PM.
              </p>

              <div
                data-hero-stagger
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-ember px-6 text-xs font-semibold tracking-[0.12em] text-cta-ink transition hover:bg-ember hover:brightness-95 hover:text-cta-ink"
                >
                  EXPLORE THE MENU
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="#reserve"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-wheat/25 bg-mist/90 px-5 text-xs font-medium tracking-[0.1em] text-granite transition hover:border-ember hover:text-ember"
                >
                  BOOK A TABLE
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 px-3 text-xs font-medium text-wheat/85 transition hover:text-ember"
                >
                  <Phone size={14} className="text-wheat" aria-hidden="true" />
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>

              <div
                data-hero-stagger
                className="mt-10 grid grid-cols-2 gap-4 border-t border-wheat/15 pt-6 sm:grid-cols-3"
              >
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-wheat">
                    <Star
                      size={15}
                      className="fill-wheat text-wheat"
                      aria-hidden="true"
                    />
                    {CAFE_INFO.rating} Rating
                  </p>
                  <p className="mt-0.5 text-xs text-wheat/70">
                    {CAFE_INFO.reviewCount} Google reviews
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-wheat">
                    {CAFE_INFO.hoursShort}
                  </p>
                  <p className="mt-0.5 text-xs text-wheat/70">
                    Monday through Sunday
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-sm font-semibold text-wheat">
                    Dine-In · Delivery
                  </p>
                  <p className="mt-0.5 text-xs text-wheat/70">
                    Takeaway &amp; free parking
                  </p>
                </div>
              </div>
            </div>

            <div data-hero-stagger className="relative mx-auto w-full max-w-md lg:ml-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-wheat/20 bg-mist shadow-[0_24px_60px_rgba(72,56,40,0.16)]">
                <Image
                  src="/images/spanish-latte.jpg"
                  alt="Iced Spanish Latte and Choco Avalanche on the dark concrete bar at Amigo's Cafe"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wheat via-wheat/20 to-transparent" />
                <div className="glass-panel absolute inset-x-4 bottom-4 rounded-xl p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-[10px]">
                      {CAFE_INFO.handle}
                    </span>
                    <span className="mono-font rounded-full border border-oak/35 bg-oak/15 px-2.5 py-0.5 text-[10px] text-granite">
                      TRINCOMALEE
                    </span>
                  </div>
                  <p className="display-font mt-1.5 text-xl text-granite">
                    Iced Spanish Latte &amp; Choco Avalanche
                  </p>
                  <p className="mt-1 text-xs text-granite">
                    Pulled fresh on Main Street alongside cooked-to-order wraps,
                    pastas &amp; devilled classics.
                  </p>
                </div>
              </div>
              <div className="absolute -left-4 top-6 hidden rounded-xl border border-oak/35 bg-mist/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:block">
                <p className="mono-font text-[10px] uppercase tracking-wider text-granite">
                  Calm &amp; Cozy
                </p>
                <p className="text-xs font-medium text-granite">
                  280 Main Street
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO SIGNATURE SHOWCASE */}
        <section id="favorites" className="section-space page-frame">
          <div
            className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
            data-reveal
          >
            <div>
              <p className="eyebrow mb-3">On the table in Trinco</p>
              <h2 className="display-font max-w-xl text-3xl leading-tight text-oak sm:text-5xl">
                Crafted fresh, served on matte black &amp; woven rattan.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-granite">
              Every plate is cooked to order in about 20–25 minutes — from
              fiery Sri Lankan devilled sandwiches to cool passionfruit coolers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {FEATURED_PLATES.map((plate, index) => {
              const spanClass =
                index === 0
                  ? "md:col-span-3 md:row-span-2 min-h-[380px] md:min-h-[500px]"
                  : index === 1 || index === 2
                    ? "md:col-span-3 min-h-[250px]"
                    : "md:col-span-3 min-h-[270px]";

              return (
                <article
                  key={plate.id}
                  data-bento-item
                  className={`group image-mask relative overflow-hidden rounded-2xl border border-oak/12 bg-mist ${spanClass}`}
                >
                  <Image
                    src={plate.image}
                    alt={plate.alt}
                    fill
                    sizes="(max-width: 768px) 95vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wheat/95 via-wheat/45 to-wheat/10" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="mono-font rounded-full border border-oak/20 bg-wheat/75 px-3 py-1 text-[10px] uppercase tracking-wider text-granite backdrop-blur-md">
                        {plate.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => openFullMenu("all")}
                        aria-label={`View ${plate.title} on menu`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-oak/20 bg-wheat/70 text-granite backdrop-blur-md transition hover:border-ember hover:bg-ember hover:brightness-95 hover:text-cta-ink"
                      >
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="max-w-md">
                      <p className="mono-font text-[11px] uppercase tracking-wider text-granite/95">
                        {plate.subtitle}
                      </p>
                      <h3 className="display-font mt-1.5 text-2xl text-granite sm:text-3xl">
                        {plate.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-granite">
                        {plate.caption}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE MENU EXPLORER */}
        <section
          id="menu"
          className="section-space border-y border-oak/[0.08] bg-wheat"
        >
          <div className="page-frame">
            <div
              className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
              data-reveal
            >
              <div>
                <p className="eyebrow mb-3">The Menu · All Day 11 AM – 11 PM</p>
                <h2 className="display-font text-3xl text-oak sm:text-5xl">
                  From crisp paninis to Brownie Bliss.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-granite">
                  Browse by craving below or open the full searchable café
                  board. {CAFE_INFO.typicalSpend}.
                </p>
              </div>

              <button
                ref={menuTrigger}
                type="button"
                onClick={() => openFullMenu(activeCategory)}
                className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-lg border border-oak bg-oak/10 px-5 text-xs font-semibold tracking-[0.12em] text-granite transition hover:bg-ember hover:brightness-95 hover:text-cta-ink lg:self-auto"
              >
                OPEN FULL MENU BOARD
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div
              className="mb-8 flex flex-wrap gap-2.5"
              role="group"
              aria-label="Menu category filter"
            >
              {MENU_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`min-h-11 rounded-full border px-4 text-xs font-medium tracking-wide transition ${
                      isSelected
                        ? "border-ember bg-ember text-cta-ink"
                        : "border-oak/15 bg-mist text-granite hover:border-ember/60 hover:text-ember"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              layout
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleMenuItems.map((item) => (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col justify-between rounded-xl border border-oak/10 bg-mist p-5 transition hover:border-ember/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="display-font text-xl text-granite">
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span className="mono-font shrink-0 rounded-full border border-oak/40 bg-oak/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-granite">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-granite">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-oak/[0.08] pt-3.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-mist px-2.5 py-1 text-[11px] text-granite"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* THE VIBE & STORY */}
        <section id="vibe" className="section-space page-frame">
          <div
            className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
            data-reveal
          >
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-oak/25 bg-mist p-2">
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/alfredo-shakshuka.jpg"
                    alt="Creamy Alfredo pasta and sizzling Shakshuka on woven rattan placemats at Amigo's Cafe"
                    fill
                    sizes="(max-width: 1024px) 95vw, 560px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wheat/80 via-transparent to-transparent" />
                </div>
              </div>
              <div className="glass-panel mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-4 sm:mx-6 sm:-mt-10 sm:relative sm:z-10">
                <div>
                  <p className="eyebrow text-[10px]">Interior Aesthetic</p>
                  <p className="mt-0.5 text-sm font-medium text-granite">
                    Charcoal Concrete · Warm Wood · Woven Rattan
                  </p>
                </div>
                <span className="mono-font rounded-full border border-oak/35 bg-oak/10 px-3 py-1 text-[11px] text-granite">
                  Main Street, Trinco
                </span>
              </div>
            </div>

            <div>
              <p className="eyebrow mb-4">Our Atmosphere</p>
              <h2 className="display-font text-3xl leading-tight text-oak sm:text-5xl">
                A calm, modern stop in the rhythm of Trincomalee.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-granite">
                Step past the glowing{" "}
                <span className="text-granite">AMIGO’S</span> sign on Main Street
                into matte grey plaster walls, dark espresso tables, and gentle
                warm spotlighting. Guests call us one of the calmest, most
                serene spots in town — quiet enough to catch up over coffee,
                yet lively with great plates from lunch until 11 PM.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: Coffee,
                    title: "All-Day Coffee Bar",
                    detail:
                      "Spanish Lattes, cappuccinos, frappes, mango smoothies & passionfruit mojitos.",
                  },
                  {
                    icon: Utensils,
                    title: "Made To Order",
                    detail:
                      "Freshly cooked in ~20–25 min — crisp wraps, pastas, shakshuka & brownies.",
                  },
                  {
                    icon: Car,
                    title: "Easy Access",
                    detail:
                      "Free parking lot, calm indoor seating, takeaway & town delivery.",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-oak/10 bg-mist p-4"
                    >
                      <Icon
                        size={18}
                        className="text-granite"
                        aria-hidden="true"
                      />
                      <h3 className="mt-3 text-sm font-semibold text-granite">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-granite">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS & SOCIAL PROOF */}
        <section
          id="reviews"
          className="section-space border-y border-oak/[0.08] bg-wheat"
          aria-label="Guest reviews"
        >
          <div className="page-frame" data-reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-oak/35 bg-oak/10 px-4 py-1.5 text-xs font-medium text-granite">
                <Star
                  size={14}
                  className="fill-wheat text-wheat"
                  aria-hidden="true"
                />
                {CAFE_INFO.rating} Stars · {CAFE_INFO.reviewCount} Google Maps
                Reviews
              </div>
              <h2 className="display-font text-3xl text-oak sm:text-4xl">
                Loved by locals and travelers across Trinco.
              </h2>

              <div className="mt-8 min-h-[210px] rounded-2xl border border-oak/10 bg-mist/85 p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={reviewIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    aria-live="polite"
                  >
                    <p className="mono-font text-xs uppercase tracking-widest text-granite">
                      {currentReview.rating} · {currentReview.highlight}
                    </p>
                    <blockquote className="display-font mt-4 text-xl leading-relaxed text-granite sm:text-2xl">
                      “{currentReview.quote}”
                    </blockquote>
                    <p className="mt-6 text-sm font-semibold text-granite">
                      {currentReview.author}
                    </p>
                    <p className="mt-0.5 text-xs text-granite">
                      {currentReview.source}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex(
                      (i) =>
                        (i + GUEST_REVIEWS.length - 1) % GUEST_REVIEWS.length,
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-oak/15 bg-mist text-granite transition hover:border-ember hover:text-ember"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="mono-font text-xs text-granite">
                  {String(reviewIndex + 1).padStart(2, "0")} /{" "}
                  {String(GUEST_REVIEWS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex((i) => (i + 1) % GUEST_REVIEWS.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-oak/15 bg-mist text-granite transition hover:border-ember hover:text-ember"
                  aria-label="Next review"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INSTAGRAM FEED PREVIEW */}
        <section className="section-space page-frame" data-reveal>
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-3 flex items-center gap-2">
                <InstagramIcon size={14} />
                {CAFE_INFO.handle} on Instagram
              </p>
              <h2 className="display-font text-3xl text-oak sm:text-4xl">
                Fresh pours &amp; evening drops.
              </h2>
            </div>

            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-oak/20 bg-mist px-4 text-xs font-medium text-granite transition hover:border-ember hover:text-ember sm:self-auto"
            >
              Follow {CAFE_INFO.handle}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="mb-6 flex flex-wrap gap-3">
            {IG_HIGHLIGHTS.map((hl) => (
              <a
                key={hl.title}
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-3 rounded-full border border-oak/30 bg-mist px-4 py-2 text-xs transition hover:border-ember"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-oak/15 text-[10px] font-bold text-granite">
                  A
                </span>
                <span className="font-medium text-granite">{hl.title}</span>
                <span className="text-granite">· {hl.count}</span>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              {
                src: "/images/devilled-sandwich.jpg",
                label: "Devilled Sandwich",
              },
              {
                src: "/images/spanish-latte.jpg",
                label: "Spanish Latte & Choco",
              },
              {
                src: "/images/passion-mojito.jpg",
                label: "Passion Mojito & Mango",
              },
              {
                src: "/images/brownie-bliss.jpg",
                label: "Brownie Bliss",
              },
            ].map((post) => (
              <a
                key={post.label}
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="image-mask group relative aspect-[4/5] overflow-hidden rounded-xl border border-oak/10 bg-mist"
              >
                <Image
                  src={post.src}
                  alt={`${post.label} from Amigo's Cafe Instagram`}
                  fill
                  sizes="(max-width: 640px) 46vw, 24vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wheat/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-granite">
                  {post.label}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* RESERVATION / TAKEAWAY REQUEST */}
        <section
          id="reserve"
          className="section-space relative border-t border-oak/[0.08] bg-wheat"
        >
          <div className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-72 max-w-2xl rounded-full bg-ember/[0.08] blur-3xl" />
          <div className="page-frame relative z-10 max-w-4xl">
            <div className="mb-8 text-center" data-reveal>
              <p className="eyebrow mb-3">Dine-In · Takeaway · Weekend Tables</p>
              <h2 className="display-font text-3xl text-oak sm:text-5xl">
                Save your spot at Amigo’s.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-granite">
                Planning a weekend hangout or want your order ready when you
                arrive on Main Street? Send a request below or call us directly.
              </p>
            </div>
            <ReservationForm />
          </div>
        </section>
      </main>

      {/* VISIT & FOOTER */}
      <footer id="visit" className="border-t border-wheat/15 bg-granite">
        <div className="page-frame grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.95fr_1fr] lg:py-16">
          <div>
            <Brand compact onDark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-wheat/85">
              {CAFE_INFO.subtitle}. {CAFE_INFO.tagline}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CAFE_INFO.services.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center gap-1.5 rounded-full border border-oak/10 bg-mist px-3 py-1 text-[11px] text-granite"
                >
                  {service === "Takeaway" && (
                    <ShoppingBag
                      size={11}
                      className="text-wheat"
                      aria-hidden="true"
                    />
                  )}
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow eyebrow-on-dark mb-4">Visit &amp; Contact</p>
            <address className="space-y-3.5 text-sm not-italic text-wheat/85">
              <p className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-wheat"
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-medium text-wheat">
                    {CAFE_INFO.addressLine1}
                  </span>
                  <span className="text-xs text-wheat/75">
                    {CAFE_INFO.addressLine2}
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <CalendarClock
                  size={16}
                  className="shrink-0 text-wheat"
                  aria-hidden="true"
                />
                <span>{CAFE_INFO.hours}</span>
              </p>
              <a
                href={CAFE_INFO.phoneHref}
                className="flex min-h-10 items-center gap-3 text-wheat transition hover:text-ember"
              >
                <Phone
                  size={16}
                  className="shrink-0 text-wheat"
                  aria-hidden="true"
                />
                {CAFE_INFO.phoneDisplay}
              </a>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-wheat/35 bg-wheat/10 px-4 text-xs font-medium text-wheat transition hover:bg-ember hover:brightness-95 hover:text-cta-ink"
                >
                  Open in Google Maps
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-oak/15 bg-mist px-4 text-xs font-medium text-granite transition hover:border-ember"
                >
                  <InstagramIcon size={14} />
                  Instagram
                </a>
              </div>
            </address>
          </div>

          <div>
            <p className="eyebrow eyebrow-on-dark mb-4">Stay in the loop</p>
            <p className="mb-4 text-sm leading-relaxed text-wheat/85">
              New seasonal coolers, evening specials, and Trinco café updates.
            </p>
            <form
              noValidate
              className="flex flex-col gap-2.5 sm:flex-row"
              onSubmit={handleNewsletterSubmit}
            >
              <label className="sr-only" htmlFor="newsletter-email">
                Your email address
              </label>
              <input
                id="newsletter-email"
                name="newsletterEmail"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                aria-invalid={Boolean(newsletterError)}
                placeholder="you@example.com"
                className="form-control flex-1"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-xs font-semibold tracking-wider text-cta-ink transition hover:bg-ember hover:brightness-95 hover:text-cta-ink"
              >
                JOIN
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
            {newsletterError && (
              <p className="mt-2 text-xs text-wheat" role="alert">
                {newsletterError}
              </p>
            )}
            <p
              className="mt-2.5 text-xs leading-5 text-wheat/85"
              role="status"
              aria-live="polite"
            >
              {newsletterStatus}
            </p>
          </div>
        </div>

        <div className="border-t border-wheat/15">
          <div className="page-frame flex flex-col justify-between gap-3 py-5 text-xs text-wheat/75 sm:flex-row">
            <span>
              © {new Date().getFullYear()} AMIGO’S CAFE · TRINCOMALEE, SRI
              LANKA
            </span>
            <span>280 MAIN ST · OPEN DAILY 11:00 AM – 11:00 PM</span>
          </div>
        </div>
      </footer>

      <MenuDialog
        open={menuOpen}
        onClose={closeMenu}
        returnFocusRef={menuTrigger}
        category={dialogCategory}
        onCategoryChange={setDialogCategory}
      />
    </div>
  );
}
