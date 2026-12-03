"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SKILL_GROUPS, JOURNEY } from "@/lib/profile";
import { SectionHead } from "./text";
import { Reveal } from "./fx";

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 max-w-[1400px] mx-auto"
    >
      <SectionHead index="04" label="Capabilities" title="The stack, honestly." />

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.07} className={i === 0 ? "md:col-span-2 xl:col-span-1" : ""}>
            <div className="group h-full rounded-lg border rule bg-[#0d0d0f] p-6 sm:p-8 hover:border-[#3a3a2a] transition-colors duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold tracking-tight">{group.label}</h3>
                {group.weight === "core" && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                    core
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-full px-3 py-1.5 text-sm transition-colors duration-200 ${
                      group.weight === "core"
                        ? "border border-primary/25 text-foreground hover:bg-primary hover:text-primary-foreground"
                        : "border rule text-muted-foreground hover:text-foreground hover:border-[#3a3a2a]"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section
      id="journey"
      aria-label="Journey timeline"
      className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 max-w-[1400px] mx-auto"
    >
      <SectionHead index="05" label="Journey" title="2024 → now, compressed." />

      <div className="relative mt-14">
        {/* rail line that fills as you scroll */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] md:left-[calc(140px+7px)] top-2 bottom-2 w-px bg-[#1e1e21]"
        >
          <FillLine />
        </div>

        <ol className="flex flex-col gap-10">
          {JOURNEY.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05} y={28}>
              <li className="relative grid grid-cols-[24px_1fr] md:grid-cols-[140px_24px_1fr] gap-3 md:gap-6">
                {/* dot */}
                <span
                  aria-hidden="true"
                  className="relative mt-2 flex h-4 w-4 md:order-2"
                >
                  <span className="absolute inset-[3px] rounded-full bg-primary" />
                  <span className="absolute inset-0 rounded-full border border-primary/30" />
                </span>

                <time className="font-mono text-xs text-muted-foreground md:order-1 md:text-right pt-1 whitespace-nowrap">
                  {step.date}
                </time>

                <div className="md:order-3 rounded-lg border rule bg-[#0d0d0f] p-5 sm:p-6">
                  <h3 className="font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FillLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative h-full w-full origin-top">
      <motion.div
        className="h-full w-px bg-primary origin-top"
        style={{ scaleY }}
      />
    </div>
  );
}
