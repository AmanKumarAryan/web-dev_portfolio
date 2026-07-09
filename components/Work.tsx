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
          get. Live previews coming as the demos go live.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.work.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <a
                href={project.href}
                className="group block h-full overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-paper/75 soft-shadow transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-background">
                  <div className="absolute left-4 right-4 top-5 h-8 rounded-full border border-foreground/10 bg-paper/80" />
                  <div className="absolute left-6 top-14 h-20 w-28 rounded-2xl bg-accent/16 transition-transform duration-500 group-hover:translate-x-3 group-hover:-rotate-3" />
                  <div className="absolute right-6 top-16 h-24 w-20 rounded-full bg-accent-soft/20 transition-transform duration-500 group-hover:-translate-x-3 group-hover:rotate-6" />
                  <div className="absolute bottom-6 left-6 right-6 grid gap-2">
                    <div className="h-3 rounded-full bg-foreground/18" />
                    <div className="h-3 w-2/3 rounded-full bg-foreground/12" />
                  </div>
                  <span className="absolute left-5 top-6 text-xs font-medium text-ink-soft">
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