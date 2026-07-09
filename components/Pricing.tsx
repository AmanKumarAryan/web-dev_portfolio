"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { ChapterDivider } from "@/components/ChapterDivider";
import { InkReveal, InkUnderline } from "@/components/InkReveal";

export function Pricing() {
  return (
    <>
      <ChapterDivider text={site.chapters.toPricing} />
      <section id="pricing" className="relative mx-auto max-w-6xl px-6 py-16">
        <InkReveal
          as="h2"
          className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          Honest pricing
        </InkReveal>
        <InkUnderline className="mt-3 h-[3px] w-32" />
        <p className="mt-4 max-w-xl text-pretty leading-7 text-ink-soft">
          One-time build. Domain and hosting included for the first year on
          Bloom and Garden. Renewal is annual after that.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {site.pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`flex h-full flex-col rounded-[1.5rem] border p-6 ${
                  plan.highlight
                    ? "border-accent bg-[#fff3df] soft-shadow"
                    : "border-foreground/10 bg-paper/75 soft-shadow"
                }`}
              >
                {plan.highlight && (
                  <span className="mb-3 w-fit -rotate-2 rounded-full bg-accent-deep px-3 py-1 font-display text-xs text-paper">
                    gardeners&apos; choice
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
                  {plan.price}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-foreground/80">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-0.5 text-accent-deep">·</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-6 rounded-full px-5 py-3 text-center text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                    plan.highlight
                      ? "bg-accent-deep text-paper"
                      : "border border-foreground/15 text-foreground hover:bg-foreground/5"
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}