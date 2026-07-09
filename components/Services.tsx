"use client";

import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { InkReveal, InkUnderline } from "@/components/InkReveal";
import { ChapterDivider } from "@/components/ChapterDivider";
import { Icon } from "@iconify/react";

export function Services() {
  return (
    <>
      <ChapterDivider text={site.chapters.toServices} />
      <section id="services" className="relative mx-auto max-w-6xl px-6 py-16">
        <InkReveal
          as="h2"
          className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          What I craft
        </InkReveal>
        <InkUnderline className="mt-3 h-[3px] w-32" />
        <p className="mt-4 max-w-xl text-pretty leading-7 text-ink-soft">
          Practical websites for real local businesses, wrapped in motion that
          feels crafted instead of template-made.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col rounded-[1.5rem] border border-foreground/10 bg-paper/75 p-6 soft-shadow backdrop-blur transition-transform duration-300 hover:-translate-y-2">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-foreground/10 bg-background text-2xl text-accent-deep transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon icon={service.icon} width="26" />
                </div>
                <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <span className="text-accent-deep">·</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
