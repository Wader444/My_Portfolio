"use client";

import { HACKATHONS, CERTS } from "@/lib/profile";
import { SectionHead } from "./text";
import { Reveal } from "./fx";

export function Record() {
  return (
    <section
      id="record"
      aria-label="Track record — hackathons and certifications"
      className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 max-w-[1400px] mx-auto"
    >
      <SectionHead index="02" label="Track Record" title="Fought in arenas." />

      <div className="mt-14">
        {HACKATHONS.map((h, i) => (
          <Reveal key={h.name} delay={i * 0.05} y={24}>
            <div className="group relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline border-t rule py-7 px-2 sm:px-4 hover:bg-[#101012] transition-colors duration-300">
              <div className="md:col-span-1 font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="md:col-span-5 text-xl sm:text-2xl font-semibold tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                {h.name}
              </h3>
              <div className="md:col-span-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary">
                  {h.result}
                </span>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-sm">
                  {h.detail}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right font-mono text-xs text-muted-foreground">
                {h.year}
              </div>
            </div>
          </Reveal>
        ))}
        <div className="border-t rule" />
      </div>

      {/* Certifications — slow marquee, pauses on hover */}
      <div className="mt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Certifications — 8 issued, Jun → Nov 2026
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden marquee-paused -mx-5 sm:-mx-8 md:-mx-12">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#0a0a0b] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#0a0a0b] to-transparent" />
            <div className="flex w-max animate-marquee gap-3">
              {[...CERTS, ...CERTS].map((cert, i) => (
                <div
                  key={`${cert.title}-${i}`}
                  className="glass rounded-full px-5 py-3 flex items-center gap-3 whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">{cert.title}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {cert.issuer} · {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
