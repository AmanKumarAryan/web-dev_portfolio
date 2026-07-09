import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-ink-soft sm:flex-row">
        <span className="font-display">
          {site.brand} &middot; Ink & Bloom
        </span>
        <span>Built with Next.js &middot; on Vercel</span>
      </div>
    </footer>
  );
}