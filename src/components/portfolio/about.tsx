"use client";

import { STATS } from "@/lib/profile";
import { WordFill, SectionHead } from "./text";
import { Reveal, Counter } from "./fx";

export function About() {
  return (
    <section id="about" aria-label="About" className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 max-w-[1400px] mx-auto">
      <SectionHead index="01" label="About" title="One-line bio, zero fluff." />

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <WordFill
            className="text-2xl sm:text-3xl md:text-[2.6rem] font-medium leading-[1.28] tracking-tight"
            text="I'm a builder at Vardhaman College of Engineering who found an unfair advantage early — graph databases, AI agents and hackathon pressure. Six Neo4j certifications, Azure on top, and a Global Top 49 finish at AgentX 2026 later, I'm now looking for the internship where all of this compounds."
          />
        </div>

        <div className="lg:col-span-4 flex flex-col justify-end">
          <Reveal delay={0.15}>
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">
              GitHub bio, verbatim
            </p>
            <blockquote className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-foreground/90">
              &ldquo;I&apos;m trying to nail a good internship and willing to
              build my own brand.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </div>

      {/* Stats strip */}
      <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1e1e21] rounded-lg overflow-hidden">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="bg-[#0d0d0f]">
            <div className="p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="text-4xl sm:text-5xl font-semibold tracking-tight">
                  {stat.prefix}
                  <Counter value={stat.value} className="text-primary" />
                  {stat.suffix}
                </div>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {stat.label}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
