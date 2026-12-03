"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Reveal } from "./fx";

/* ------------------------------------------------------------------ */
/* WordFill — paragraph whose words ink in as you scroll.              */
/* The signature editorial scroll effect.                              */
/* ------------------------------------------------------------------ */
function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function WordFill({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"],
  });

  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return (
          <Word key={`${word}-${i}`} word={word} progress={scrollYProgress} range={[start, end]} />
        );
      })}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHead — consistent editorial section header                   */
/* ------------------------------------------------------------------ */
export function SectionHead({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <Reveal>
      <div className="border-t rule pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-primary">{index}</span>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
              {label}
            </span>
          </div>
          <span className="font-mono text-xs text-muted-foreground hidden sm:block">
            {index === "01" ? "↓ scroll" : ""}
          </span>
        </div>
        <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.02]">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
