"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import { InkUnderline } from "@/components/InkReveal";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      {/* layered ink-wash and petal backdrop */}
      <div className="ink-wash pointer-events-none absolute inset-0 z-0" />
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-accent/15 blur-3xl animate-drift" />
        <div className="absolute right-1/5 top-1/4 h-56 w-56 rounded-full bg-accent-soft/14 blur-3xl animate-float-side" />
        <div className="absolute bottom-1/4 left-2/5 h-48 w-48 rounded-full bg-gold/14 blur-3xl animate-drift" />
      </div>

      {/* gradient fade to paper at bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-gradient-to-b from-transparent to-[var(--background)]" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          <motion.span
            variants={item}
            className="rounded-full border border-foreground/15 bg-paper/80 px-4 py-1.5 text-xs font-medium tracking-wide text-ink-soft backdrop-blur"
          >
            {site.hero.eyebrow}
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl"
          >
            {site.hero.headline}
          </motion.h1>

          <InkUnderline className="mt-1 h-[4px] w-40" />

          <motion.p
            variants={item}
            className="max-w-xl text-pretty text-lg leading-8 text-ink-soft"
          >
            {site.hero.sub}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap justify-center gap-4">
            <a
              href={site.hero.ctaPrimary.href}
              className="rounded-full bg-accent-deep px-7 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-1"
            >
              {site.hero.ctaPrimary.label}
            </a>
            <a
              href={site.hero.ctaSecondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-foreground/20 bg-paper/80 px-7 py-3 text-sm font-medium text-foreground backdrop-blur transition-transform hover:-translate-y-1"
            >
              {site.hero.ctaSecondary.label}
            </a>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 flex flex-col items-center gap-1"
        >
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/50">
            Scroll
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-ink-soft/50 animate-bounce"
          >
            <path d="M5 8l5 5 5-5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
