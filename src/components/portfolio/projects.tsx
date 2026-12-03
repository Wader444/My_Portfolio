"use client";

import { PROJECTS } from "@/lib/profile";
import { SectionHead } from "./text";
import { Reveal } from "./fx";

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
      <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ p, large }: { p: (typeof PROJECTS)[number]; large?: boolean }) {
  return (
    <a
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex flex-col rounded-lg border rule bg-[#0d0d0f] p-6 sm:p-8 overflow-hidden transition-colors duration-300 hover:border-[#3a3a2a] ${
        large ? "h-full min-h-[320px] justify-between" : "h-full justify-between"
      }`}
    >
      {/* hover glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs text-primary">{p.index}</span>
        {p.badge && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary border border-primary/30 rounded-full px-3 py-1">
            {p.badge}
          </span>
        )}
      </div>

      <div className={large ? "" : "mt-8"}>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
          {p.tagline}
        </p>
        <h3
          className={`font-semibold tracking-tight ${
            large ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          {p.title}
        </h3>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-prose">
          {p.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-muted-foreground border rule rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
          View repo
        </span>
        <span className="text-muted-foreground group-hover:text-primary transition-colors">
          <ArrowIcon />
        </span>
      </div>
    </a>
  );
}

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-label="Projects"
      className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 max-w-[1400px] mx-auto"
    >
      <SectionHead index="03" label="Selected Work" title="Things I've shipped." />

      {/* Featured pair */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <Card p={p} large />
          </Reveal>
        ))}
      </div>

      {/* Rest */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <a
          href="https://github.com/Wader444"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors"
        >
          github.com/Wader444 — all repos
          <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
      </Reveal>
    </section>
  );
}
