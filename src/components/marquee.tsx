"use client";

import { motion } from "framer-motion";

const items = [
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "TAILWIND v4",
  "FRAMER MOTION",
  "TURBOPACK",
  "SERVER COMPONENTS",
  "EDGE READY",
];

export function Marquee() {
  return (
    <section
      aria-hidden
      className="relative overflow-hidden border-y border-white/10 bg-black/30 py-8 backdrop-blur"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-black to-transparent" />

      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-6 text-2xl font-bold tracking-[0.2em] text-zinc-700 transition-colors hover:text-cyan-300 sm:text-3xl"
          >
            {item}
            <span className="text-fuchsia-500/60">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
