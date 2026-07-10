"use client";

import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { ChapterDivider } from "@/components/ChapterDivider";
import { InkReveal, InkUnderline } from "@/components/InkReveal";

export function Work() {
  return (
    <>
      <ChapterDivider text={site.chapters.toWork} />
      <section id="work" className="relative mx-auto max-w-6xl px-6 py-16">
        <InkReveal
          as="h2"
          className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          Work in bloom
        </InkReveal>
        <InkUnderline className="mt-3 h-[3px] w-32" />
        <p className="mt-4 max-w-xl text-pretty leading-7 text-ink-soft">
          A few demo sites built to show the kind of result local businesses
          get. Tap any card to explore the live preview.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.work.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <a
                href={project.href}
                className="group block h-full overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-paper/75 soft-shadow transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-background">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={`${project.title} — live demo preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-paper/80 px-3 py-1 text-xs font-medium text-ink-soft backdrop-blur">
                    {project.niche}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-accent-deep">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{project.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}