"use client";

import { motion } from "motion/react";

export function ChapterDivider({ text }: { text: string }) {
  return (
    <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-16 text-center">
      <motion.span
        className="h-16 w-px bg-gradient-to-b from-transparent via-accent to-transparent"
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
      />
      <motion.p
        className="font-display text-lg italic leading-relaxed text-ink-soft sm:text-xl"
        initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {text}
      </motion.p>
    </div>
  );
}
