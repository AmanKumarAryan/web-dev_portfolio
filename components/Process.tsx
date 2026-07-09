"use client";

import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { BloomTree } from "@/components/BloomTree";
import { ChapterDivider } from "@/components/ChapterDivider";
import { InkReveal, InkUnderline } from "@/components/InkReveal";

export function Process() {
  return (
    <>
      <ChapterDivider text={site.chapters.toProcess} />
      <section id="process" className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-foreground/10 bg-paper/70 p-8 soft-shadow">
              <p className="font-display text-sm text-accent-deep">
                each site begins as ink on paper
              </p>
              <BloomTree />
            </div>
          </Reveal>
          <div>
            <InkReveal
              as="h2"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              How it grows
            </InkReveal>
            <InkUnderline className="mt-3 h-[3px] w-32" />
            <p className="mt-4 max-w-xl text-pretty leading-7 text-ink-soft">
              Simple and low-risk. You see a small animated demo before you pay
              a rupee, then the final site blooms from there.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.08}>
              <div className="rounded-[1.5rem] border border-foreground/10 bg-paper/70 p-6 soft-shadow">
                <span className="font-display text-2xl font-semibold text-accent-deep">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}