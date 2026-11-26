"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Menu as MenuIcon,
  Phone,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { type FormEvent, type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { MenuDialog } from "./menu-dialog";

const heroImage =
  "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/restaurant_bg.png";
const dishes = [
  {
    name: "Burrata & heirloom tomato",
    detail: "Stone fruit · basil oil · sourdough",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop",
    alt: "A candlelit table set for a slow Italian dinner",
  },
  {
    name: "Wild mushroom tagliatelle",
    detail: "Hand-cut pasta · porcini · aged pecorino",
    price: "$38",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop",
    alt: "Seasonal ingredients prepared for the evening menu",
  },
  {
    name: "Truffle wagyu ribeye",
    detail: "Wood-fired · black truffle · red wine jus",
    price: "$68",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    alt: "An intimate restaurant dining room, warmly lit",
  },
  {
    name: "Tiramisu, tableside",
    detail: "Espresso · mascarpone · dark chocolate",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
    alt: "A beautifully plated dish from the Basilico kitchen",
  },
];

const testimonials = [
  {
    quote:
      "A meal that understands the pleasure of slowing down. Every plate feels personal, every detail considered.",
    name: "Mara Ellison",
    publication: "The Dining Review",
  },
  {
    quote:
      "Basilico is a love letter to the Italian table — generous, quietly confident, and impossible to rush.",
    name: "Jonah Wells",
    publication: "City & Table",
  },
  {
    quote:
      "The kind of restaurant you keep to yourself, then bring everyone you love.",
    name: "Clara Bennett",
    publication: "Good Taste Journal",
  },
];

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

function usePageMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let frame = 0;
    let lenis: import("lenis").default | undefined;
    let context: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(
      ([gsapModule, scrollTriggerModule, lenisModule]) => {
        if (!root.current) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        lenis = new lenisModule.default({ duration: 1.15, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => {
          lenis?.raf(time);
          frame = window.requestAnimationFrame(raf);
        };
        frame = window.requestAnimationFrame(raf);

        context = gsap.context(() => {
          gsap.from(".hero-copy-line", {
            y: 42,
            opacity: 0,
            duration: 1.15,
            ease: "power3.out",
            stagger: 0.15,
            delay: 0.2,
          });
          gsap.to(".hero-video", {
            y: -12,
            duration: 4.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.from(element, {
              y: 38,
              opacity: 0,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          });
          gsap.from(".tasting-card", {
            y: 34,
            opacity: 0,
            duration: 1,
            stagger: 0.18,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".tasting-grid",
              start: "top 82%",
              once: true,
            },
          });
        }, root);
      },
    );

    return () => {
      window.cancelAnimationFrame(frame);
      lenis?.destroy();
      context?.revert();
    };
  }, [root]);
}

function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 24, stiffness: 280, mass: 0.4 });
  const smoothY = useSpring(y, { damping: 24, stiffness: 280, mass: 0.4 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 5);
      y.set(event.clientY - 5);
      setInteractive(event.target instanceof Element && Boolean(event.target.closest("a, button")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.span
      className="cursor-dot h-[10px] w-[10px] rounded-full bg-white"
      style={{ x: smoothX, y: smoothY }}
      animate={{ scale: interactive ? 1.8 : 1, opacity: interactive ? 0.75 : 0.55 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    />
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Basilico, home">
      <UtensilsCrossed className="text-gold" size={compact ? 17 : 19} strokeWidth={1.3} aria-hidden="true" />
      <span className="display-font text-[21px] tracking-[0.12em] text-white">BASILICO</span>
    </a>
  );
}

function ReservationForm() {
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setIsSending(true);

    const form = event.currentTarget;
    const values = new FormData(form);
    const reservation = {
      name: values.get("name"),
      email: values.get("email"),
      reservationDate: values.get("date"),
      reservationTime: values.get("time"),
      guests: Number(values.get("guests")),
      specialRequests: values.get("requests") || undefined,
    };

    try {
      const response = await fetch(`${apiBase}/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation),
      });
      if (!response.ok) {
        const errorBody: unknown = await response.json().catch(() => undefined);
        const message =
          typeof errorBody === "object" &&
          errorBody !== null &&
          "message" in errorBody &&
          typeof errorBody.message === "string"
            ? errorBody.message
            : "We couldn't complete your request. Please try again.";
        throw new Error(message);
      }
      form.reset();
      setStatus("Your request is with us. Our team will be in touch to confirm your table.");
    } catch (error) {
      setStatus(
        error instanceof Error && error.message
          ? error.message
          : "We couldn't reach the restaurant. Please try again in a moment.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="glass relative z-10 grid gap-5 p-6 sm:grid-cols-2 sm:p-9" onSubmit={submit}>
      <label className="grid gap-2 text-xs tracking-wide text-white/70">
        Your name
        <input className="form-control" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="First and last name" />
      </label>
      <label className="grid gap-2 text-xs tracking-wide text-white/70">
        Email address
        <input className="form-control" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
      </label>
      <label className="grid gap-2 text-xs tracking-wide text-white/70">
        Date
        <input className="form-control" name="date" type="date" required />
      </label>
      <label className="grid gap-2 text-xs tracking-wide text-white/70">
        Time
        <select className="form-control" name="time" defaultValue="" required>
          <option value="" disabled>Select a time</option>
          {["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"].map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-xs tracking-wide text-white/70">
        Guests
        <select className="form-control" name="guests" defaultValue="2" required>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
            <option key={number} value={number}>{number} {number === 1 ? "guest" : "guests"}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-xs tracking-wide text-white/70 sm:col-span-2">
        A note for our team <span className="text-white/40">(optional)</span>
        <textarea className="form-control min-h-24 resize-y" name="requests" maxLength={500} placeholder="A special occasion, dietary notes, or anything else we should know" />
      </label>
      <div className="flex flex-col items-start justify-between gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <p className="max-w-sm text-xs leading-5 text-white/45">We’ll reply personally to confirm your reservation.</p>
        <button className="inline-flex min-h-12 items-center gap-3 bg-gold px-6 text-xs font-medium tracking-[0.12em] text-[#17120d] transition hover:bg-[#edc58e] disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSending}>
          {isSending ? "SENDING REQUEST…" : "REQUEST A TABLE"}
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
      <p className="sm:col-span-2" role="status" aria-live="polite">
        {status && (
          <span className={`text-sm leading-6 ${status.startsWith("Your request") ? "text-gold" : "text-[#f1a08f]"}`}>
            {status}
          </span>
        )}
      </p>
    </form>
  );
}

export function RestaurantSite() {
  const root = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [newsletterSending, setNewsletterSending] = useState(false);
  const heroVideo = useRef<HTMLVideoElement>(null);
  usePageMotion(root);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = heroVideo.current;
    if (!video) return;

    const syncPlayback = () => {
      if (preference.matches) {
        video.pause();
      } else {
        void video.play().catch((error: unknown) => {
          console.error("The hero video could not be played.", error);
        });
      }
    };
    syncPlayback();
    preference.addEventListener("change", syncPlayback);
    return () => preference.removeEventListener("change", syncPlayback);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const testimonial = testimonials[testimonialIndex];

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterStatus("");
    setNewsletterSending(true);
    const form = event.currentTarget;
    const email = new FormData(form).get("newsletterEmail");

    try {
      const response = await fetch(`${apiBase}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        const message =
          response.status === 409
            ? "That address is already on our list."
            : "We couldn’t add you just now. Please try again.";
        throw new Error(message);
      }
      form.reset();
      setNewsletterStatus("You’re on the list. Look out for a note from Basilico.");
    } catch (error) {
      setNewsletterStatus(
        error instanceof Error && error.message
          ? error.message
          : "We couldn’t reach the restaurant. Please try again.",
      );
    } finally {
      setNewsletterSending(false);
    }
  }

  return (
    <>
      <a href="#main-content" className="sr-only z-[100] bg-gold p-3 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <CustomCursor />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.07] bg-[#070707]/75 backdrop-blur-xl">
        <div className="page-frame flex h-[76px] items-center justify-between">
          <Brand />
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
            {[
              ["The menu", "#menu"],
              ["Our story", "#story"],
              ["The experience", "#experience"],
              ["Visit", "#visit"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-[11px] tracking-[0.12em] text-white/65 transition hover:text-gold">{label}</a>
            ))}
          </nav>
          <a href="#reserve" className="hidden min-h-11 items-center border border-gold/70 px-5 text-[10px] tracking-[0.16em] text-gold transition hover:bg-gold hover:text-black sm:inline-flex">
            RESERVE A TABLE
          </a>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white lg:hidden" onClick={() => setMobileOpen((value) => !value)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close navigation" : "Open navigation"}>
            {mobileOpen ? <X size={19} aria-hidden="true" /> : <MenuIcon size={19} aria-hidden="true" />}
          </button>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav className="border-t border-white/10 bg-[#0b0b0a] px-5 py-5 lg:hidden" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">
              {[
                ["The menu", "#menu"],
                ["Our story", "#story"],
                ["The experience", "#experience"],
                ["Visit", "#visit"],
                ["Reserve a table", "#reserve"],
              ].map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMobileOpen(false)} className="block border-b border-white/[0.08] py-3.5 text-sm text-white/80">{label}</a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" ref={root} className="mx-auto max-w-[1280px] overflow-hidden">
        <section id="top" className="grain relative flex min-h-[790px] items-center overflow-hidden px-5 pb-24 pt-32 sm:min-h-[850px] sm:px-10 lg:px-16">
          <div className="absolute inset-0">
            <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover opacity-90" />
          </div>
          <div className="hero-vignette absolute inset-0" />
          <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.8fr] lg:gap-16">
            <div className="max-w-[660px]">
              <p className="hero-copy-line eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-gold" /> A little Italy, just around the corner
              </p>
              <h1 className="display-font text-[clamp(3.2rem,7.2vw,6.45rem)] leading-[0.98] tracking-[-0.045em]">
                <span className="hero-copy-line block">Crafting</span>
                <span className="hero-copy-line block gold-gradient">Exceptional</span>
                <span className="hero-copy-line block">Culinary</span>
                <span className="hero-copy-line block">Experiences.</span>
              </h1>
              <p className="hero-copy-line mt-7 max-w-[400px] text-sm leading-7 text-white/70 sm:text-[15px]">
                At Basilico, the best evenings are never hurried. Come for the food. Stay for the feeling.
              </p>
              <div className="hero-copy-line mt-9 flex flex-wrap items-center gap-5">
                <a href="#reserve" className="inline-flex min-h-12 items-center gap-3 bg-gold px-6 text-[10px] font-medium tracking-[0.15em] text-[#17120d] transition hover:bg-[#edc58e]">
                  FIND YOUR TABLE <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href="#menu" className="inline-flex min-h-12 items-center gap-2 text-[10px] tracking-[0.15em] text-white/75 transition hover:text-gold">
                  DISCOVER THE MENU <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-copy-line mt-10 text-[10px] tracking-[0.18em] text-white/55">A PLACE AT THE TABLE, EVERY EVENING FROM 5 PM</p>
            </div>

            <div className="hero-video relative mx-auto w-full max-w-[390px] lg:ml-auto">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#16120d] shadow-[0_0_60px_rgba(217,163,95,0.12)]">
                <video
                  ref={heroVideo}
                  className="h-full w-full object-cover"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={dishes[2].image}
                  aria-label="A glimpse of the Basilico kitchen"
                >
                  <source src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_food_video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/5" />
                <div className="absolute bottom-5 left-5 right-5 border border-white/15 bg-black/35 p-4 backdrop-blur-md">
                  <p className="eyebrow mb-2 text-[9px]">From the evening menu</p>
                  <p className="display-font text-xl">Truffle Wagyu Ribeye</p>
                  <p className="mt-1 text-[11px] text-white/60">Wood-fired. Finished at your table.</p>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-4 hidden h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-[#090908]/80 text-center text-[8px] uppercase leading-4 tracking-[0.18em] text-gold backdrop-blur-md sm:flex">
                Made slowly<br />served warmly
              </div>
            </div>
          </div>
          <a href="#menu" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-[9px] tracking-[0.2em] text-white/55 md:flex">
            SCROLL TO SAVOR <ArrowDown size={14} aria-hidden="true" />
          </a>
        </section>

        <section id="menu" className="section-space page-frame">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end" data-reveal>
            <div>
              <p className="eyebrow mb-4">A taste of Basilico</p>
              <h2 className="display-font max-w-xl text-4xl leading-tight sm:text-5xl">The pleasure is in the details.</h2>
            </div>
            <button ref={menuTrigger} type="button" onClick={() => setMenuOpen(true)} className="group inline-flex min-h-11 items-center gap-3 self-start border-b border-gold/60 pb-2 text-[10px] tracking-[0.15em] text-gold transition hover:border-gold sm:self-auto">
              VIEW THE FULL MENU <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dishes.map((dish, index) => (
              <article key={dish.name} className="group" data-reveal>
                <div className="image-mask relative aspect-[3/4] border border-white/10 bg-[#111]">
                  <Image src={dish.image} alt={dish.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw" className="object-cover" />
                  <span className="absolute left-4 top-4 border border-white/20 bg-black/35 px-3 py-1.5 text-[9px] tracking-[0.15em] text-white/80 backdrop-blur">0{index + 1}</span>
                </div>
                <div className="border-x border-b border-white/10 bg-white/[0.025] px-4 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="display-font text-lg leading-6">{dish.name}</h3>
                    <span className="shrink-0 text-sm text-gold">{dish.price}</span>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-white/50">{dish.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="section-space page-frame grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="relative mx-auto aspect-square w-[min(100%,440px)]" data-reveal>
            <div className="absolute inset-0 rounded-full border border-gold/35 p-3">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image src={dishes[2].image} alt="Warm light falling across the Basilico dining room" fill sizes="(max-width: 768px) 80vw, 440px" className="object-cover" />
                <div className="absolute inset-0 bg-[#070707]/10" />
              </div>
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#070707] px-5 py-2 text-[9px] tracking-[0.22em] text-gold">EST. WITH LOVE</span>
          </div>
          <div data-reveal>
            <p className="eyebrow mb-5">A note from our chef</p>
            <h2 className="display-font text-4xl leading-[1.15] sm:text-5xl">An Italian table, seen through a new lens.</h2>
            <div className="mt-7 space-y-5 text-sm leading-7 text-white/65">
              <p>
                I grew up believing that a meal is never only a meal. It is the stories that stretch between courses, the extra chair pulled close, and the last piece of bread nobody wants to take.
              </p>
              <p>
                At Basilico, we cook with the seasons and the same generous spirit I remember from home. Our ingredients travel thoughtfully; our pasta is made by hand each morning; our door is always open.
              </p>
              <p>
                I hope you leave feeling a little more at home than when you arrived.
              </p>
            </div>
            <p className="display-font mt-8 text-3xl italic text-[#bdbdbd]/80">Alexander Thorne</p>
            <p className="mt-2 text-[9px] tracking-[0.2em] text-white/45">EXECUTIVE CHEF & CO-FOUNDER</p>
          </div>
        </section>

        <section className="section-space page-frame">
          <div className="mb-12 max-w-2xl" data-reveal>
            <p className="eyebrow mb-4">The chef&apos;s table</p>
            <h2 className="display-font text-4xl leading-tight sm:text-5xl">An evening worth taking your time for.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">Seven courses, guided by the market and paired with bottles we love. A little unexpected, never overcomplicated.</p>
          </div>
          <div className="tasting-grid grid border-y border-white/10 md:grid-cols-3">
            {[
              ["01", "A first taste", "A welcome from the kitchen, with something bright and just-picked."],
              ["02", "The heart of it", "Three courses that follow the seasons from the garden to the sea."],
              ["03", "A little longer", "Something sweet, a final pour, and no reason to rush away."],
            ].map(([number, title, copy]) => (
              <article key={number} className="tasting-card border-b border-white/10 py-8 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r">
                <p className="text-xs tracking-[0.2em] text-gold">{number} <span className="ml-2 text-white/30">/ 03</span></p>
                <h3 className="display-font mt-8 text-2xl">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/55">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[10px] tracking-[0.08em] text-white/40">THE SEVEN-COURSE TASTING MENU · $125 PER GUEST · WINE PAIRING AVAILABLE</p>
        </section>

        <section id="experience" className="relative mx-5 min-h-[480px] overflow-hidden border border-white/10 sm:mx-10 lg:mx-16" data-reveal>
          <Image src={heroImage} alt="The warmly lit interior of Basilico at dusk" fill sizes="(max-width: 1280px) 100vw, 1152px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/90 via-[#070707]/45 to-[#070707]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/65 to-transparent" />
          <div className="relative flex min-h-[480px] flex-col justify-center px-7 py-12 sm:px-14 lg:px-20">
            <p className="eyebrow mb-5">Come as you are. Stay awhile.</p>
            <h2 className="display-font max-w-xl text-4xl leading-tight sm:text-6xl">A room for every kind of occasion.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">A candlelit corner for two. A long table for everyone. Or a private room, and the evening all to yourselves.</p>
            <a href="#visit" className="mt-8 inline-flex min-h-11 items-center gap-3 text-[10px] tracking-[0.15em] text-gold">EXPLORE THE EXPERIENCE <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="section-space page-frame" aria-label="Guest notes">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="eyebrow mb-6">Around the table</p>
            <div className="min-h-[255px]">
              <span className="display-font block text-6xl leading-none text-gold/70" aria-hidden="true">“</span>
              <AnimatePresence mode="wait">
                <motion.div key={testimonialIndex} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}>
                  <blockquote className="display-font mt-1 text-2xl leading-[1.5] sm:text-3xl">“{testimonial.quote}”</blockquote>
                  <p className="mt-7 text-xs tracking-[0.14em] text-gold">{testimonial.name}</p>
                  <p className="mt-2 text-[9px] tracking-[0.16em] text-white/45">{testimonial.publication}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center justify-center gap-5">
              <button type="button" onClick={() => setTestimonialIndex((index) => (index + testimonials.length - 1) % testimonials.length)} className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold" aria-label="Previous testimonial"><ChevronLeft size={18} aria-hidden="true" /></button>
              <span className="text-[10px] tracking-[0.15em] text-white/45">{String(testimonialIndex + 1).padStart(2, "0")} <span className="mx-1 text-white/20">/</span> {String(testimonials.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => setTestimonialIndex((index) => (index + 1) % testimonials.length)} className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold" aria-label="Next testimonial"><ChevronRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </section>

        <section id="reserve" className="relative section-space px-5 sm:px-10 lg:px-16">
          <div className="pointer-events-none absolute inset-x-0 top-1/3 h-[460px] bg-[radial-gradient(ellipse_at_center,rgba(201,122,43,0.11),transparent_68%)]" />
          <div className="relative z-10 mx-auto max-w-4xl">
            <div className="mb-9 text-center" data-reveal>
              <p className="eyebrow mb-4">Your evening, our pleasure</p>
              <h2 className="display-font text-4xl sm:text-5xl">We saved you a place.</h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/55">Tell us when you’re coming. We’ll take care of the rest.</p>
            </div>
            <ReservationForm />
          </div>
        </section>

        <section className="page-frame pb-28" data-reveal>
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">A visual story</p>
              <h2 className="display-font text-3xl sm:text-4xl">A little more of Basilico.</h2>
            </div>
            <span className="hidden text-[10px] tracking-[0.15em] text-white/45 sm:block">@BASILICORISTORANTE</span>
          </div>
          <div className="grid auto-rows-[145px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:grid-cols-4 sm:gap-4">
            {[dishes[2], dishes[0], dishes[3], dishes[1], dishes[0], dishes[2]].map((dish, index) => (
              <div key={`${dish.name}-${index}`} className={`image-mask relative border border-white/10 ${index === 0 || index === 5 ? "row-span-2" : ""} ${index === 1 ? "sm:col-span-2" : ""}`}>
                <Image src={dish.image} alt={`${dish.alt} — Basilico visual story`} fill sizes="(max-width: 640px) 45vw, 25vw" className="object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-black/10 transition hover:bg-transparent" />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="visit" className="border-t border-white/10 bg-[#090908]">
        <div className="page-frame grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1.1fr] lg:gap-16 lg:py-20">
          <div>
            <Brand compact />
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/55">A modern Italian table. Seasonal cooking, familiar warmth, and a little more time together.</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-xs text-white/60 transition hover:text-gold"><Camera size={16} aria-hidden="true" /> Follow along</a>
          </div>
          <div>
            <p className="eyebrow mb-5">Find us</p>
            <address className="space-y-4 text-sm not-italic leading-6 text-white/60">
              <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-gold" size={15} aria-hidden="true" /> 42 Orchard Street<br />New York, NY 10002</p>
              <a className="flex items-center gap-3 transition hover:text-gold" href="tel:+12125550148"><Phone className="text-gold" size={15} aria-hidden="true" /> +1 (212) 555-0148</a>
              <a className="flex items-center gap-3 transition hover:text-gold" href="mailto:hello@basilico.example"><Mail className="text-gold" size={15} aria-hidden="true" /> hello@basilico.example</a>
            </address>
          </div>
          <div>
            <p className="eyebrow mb-5">A note from our table</p>
            <p className="mb-4 text-sm leading-6 text-white/55">Seasonal menus, the occasional good bottle, and reasons to come by.</p>
            <form className="flex border-b border-white/25" onSubmit={subscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input id="newsletter-email" name="newsletterEmail" type="email" autoComplete="email" required maxLength={254} placeholder="Your email address" className="min-h-12 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none" />
              <button type="submit" disabled={newsletterSending} className="inline-flex min-h-12 items-center gap-2 text-[9px] tracking-[0.14em] text-gold transition hover:text-white disabled:opacity-50">{newsletterSending ? "SENDING" : "SIGN ME UP"} <ArrowRight size={14} aria-hidden="true" /></button>
            </form>
            <p className="mt-3 text-xs leading-5 text-white/60" role="status" aria-live="polite">{newsletterStatus}</p>
          </div>
        </div>
        <div className="border-t border-white/[0.08]">
          <div className="page-frame flex flex-col justify-between gap-3 py-5 text-[9px] tracking-[0.12em] text-white/40 sm:flex-row">
            <span>© {new Date().getFullYear()} BASILICO RISTORANTE. MADE WITH CARE.</span>
            <span>DINNER TUESDAY — SUNDAY · 5 PM TILL LATE</span>
          </div>
        </div>
      </footer>

      <MenuDialog open={menuOpen} onClose={closeMenu} returnFocusRef={menuTrigger} />
    </>
  );
}
