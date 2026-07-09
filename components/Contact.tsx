import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { CatMascot } from "@/components/CatMascot";
import { ChapterDivider } from "@/components/ChapterDivider";
import { InkReveal } from "@/components/InkReveal";

export function Contact() {
  return (
    <>
      <ChapterDivider text={site.chapters.toContact} />
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-paper/80 p-10 text-center soft-shadow sm:p-16">
            <div className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-accent/12 blur-2xl" />
            <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-accent-soft/16 blur-2xl" />
            <InkReveal
              as="h2"
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Let us plant something together
            </InkReveal>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              {site.contact.note}
            </p>
            <CatMascot variant="sleep" className="mx-auto mt-8 w-36" />
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent-deep px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-1"
              >
                WhatsApp me
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="rounded-full border border-foreground/15 bg-background/70 px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-1"
              >
                {site.contact.email}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}