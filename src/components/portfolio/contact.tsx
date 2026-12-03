"use client";

import { PROFILE } from "@/lib/profile";
import { Reveal, Magnetic } from "./fx";

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18.92-.26 1.9-.38 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.2.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="px-5 sm:px-8 md:px-12 pt-24 sm:pt-32 pb-14 max-w-[1400px] mx-auto"
    >
      <Reveal>
        <div className="border-t rule pt-5 flex items-baseline gap-4">
          <span className="font-mono text-xs text-primary">06</span>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
            Contact
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-10 text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] leading-[0.98] max-w-4xl">
          Let&apos;s build something{" "}
          <span className="text-stroke">worth</span>{" "}
          <span className="text-primary">talking</span> about.
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
          Looking for an internship where graph databases, AI agents and the
          willingness to ship under pressure actually matter? I&apos;m one
          message away — Hyderabad, India.
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 font-medium hover:opacity-90 transition-opacity"
            >
              <span>Email me</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 hover:border-primary hover:text-primary transition-colors"
            >
              <GithubIcon />
              <span className="font-medium">GitHub</span>
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 hover:border-primary hover:text-primary transition-colors"
            >
              <LinkedinIcon />
              <span className="font-medium">LinkedIn</span>
            </a>
          </Magnetic>
        </div>
      </Reveal>

      {/* Footer */}
      <footer className="mt-28 border-t rule pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-muted-foreground">
          © 2026 Cherish Yepuru — Hyderabad, India
        </p>
        <p className="font-mono text-[11px] text-muted-foreground">
          Designed &amp; built with obsession.{" "}
          <a
            href="#top"
            className="text-primary hover:opacity-80 transition-opacity"
          >
            Back to top ↑
          </a>
        </p>
      </footer>
    </section>
  );
}
