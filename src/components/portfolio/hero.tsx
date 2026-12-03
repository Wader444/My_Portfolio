"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE, NAV_LINKS } from "@/lib/profile";

const LETTERS = {
  first: "CHERISH".split(""),
  last: "YEPURU".split(""),
};

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Primary"
        className={`flex items-center gap-6 sm:gap-9 rounded-full px-5 sm:px-7 py-3 transition-all duration-500 ${
          scrolled ? "glass-strong" : "glass"
        }`}
      >
        <a
          href="#top"
          className="font-semibold tracking-tight text-sm hover:text-primary transition-colors"
        >
          CY<span className="text-primary">·</span>
        </a>
        <ul className="hidden sm:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="sm:hidden font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground"
        >
          Contact
        </a>
        <span className="hidden md:block h-3 w-px bg-border" aria-hidden="true" />
        <span className="hidden md:block font-mono text-[10px] text-muted-foreground">
          {PROFILE.location}
        </span>
      </nav>
    </motion.header>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const line = (letters: string[], base: number) => (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      {letters.map((l, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: 6 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{
            delay: 1.25 + base + i * 0.045,
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {l}
        </motion.span>
      ))}
    </span>
  );

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden"
    >
      {/* faint oversized backdrop word */}
      <motion.span
        aria-hidden="true"
        className="absolute top-[12%] left-1/2 -translate-x-1/2 text-[24vw] leading-none font-bold text-stroke select-none pointer-events-none whitespace-nowrap"
        style={{ y }}
      >
        CH·Y
      </motion.span>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 px-5 sm:px-8 md:px-12 pb-10 sm:pb-14 max-w-[1400px] mx-auto w-full"
      >
        <motion.p
          className="font-mono text-[11px] sm:text-xs tracking-[0.35em] uppercase text-primary mb-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {PROFILE.role} — {PROFILE.location}
        </motion.p>

        <h1 className="font-bold tracking-[-0.03em] leading-[0.92] text-[clamp(3.4rem,13.5vw,11.5rem)]">
          {line(LETTERS.first, 0)}
          <span className="flex items-baseline gap-[0.12em]">
            {line(LETTERS.last, 0.32)}
            <motion.span
              className="inline-block text-primary text-[0.22em] align-top"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.0, duration: 0.5, ease: "backOut" }}
            >
              ●
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <motion.p
            className="max-w-md text-muted-foreground text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {PROFILE.headline}. Building AI agents, graph-data systems and the
            occasional wearable — at {PROFILE.college}.
          </motion.p>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.3, duration: 0.7 }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-6 py-3 font-medium text-sm hover:opacity-90 transition-opacity"
            >
              See the work
              <span className="inline-block transition-transform group-hover:translate-y-0.5" aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm hover:border-primary hover:text-primary transition-colors"
            >
              Contact
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        style={{ opacity }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          Scroll
        </span>
        <div className="h-10 w-px bg-border overflow-hidden">
          <motion.span
            className="block h-4 w-px bg-primary"
            animate={{ y: [-16, 44] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
