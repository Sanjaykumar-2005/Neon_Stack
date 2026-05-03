"use client";

import { motion } from "framer-motion";
import { Magnetic } from "./magnetic";

export function CTA() {
  return (
    <section
      id="cta"
      className="relative mx-auto max-w-5xl px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-950 to-black px-8 py-20 text-center"
      >
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -top-1/2 left-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-[conic-gradient(from_0deg,rgba(34,211,238,0.25),rgba(217,70,239,0.25),rgba(163,230,53,0.2),rgba(34,211,238,0.25))] blur-3xl"
        />

        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-medium uppercase tracking-[0.4em] text-cyan-300"
        >
          Ready when you are
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl"
        >
          Ship something
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent neon-text">
            that glows.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-zinc-400"
        >
          Clone the repo, drop in your content, and you have a live, animated
          frontend in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic strength={0.5}>
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34,211,238,0.4), 0 0 40px rgba(217,70,239,0.3)",
                  "0 0 40px rgba(34,211,238,0.6), 0 0 80px rgba(217,70,239,0.5)",
                  "0 0 20px rgba(34,211,238,0.4), 0 0 40px rgba(217,70,239,0.3)",
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-8 py-3.5 text-sm font-semibold text-black"
            >
              <span className="relative z-10">Get Neon Stack →</span>
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
            </motion.a>
          </Magnetic>
          <a
            href="#features"
            className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-sm font-medium text-zinc-200 backdrop-blur transition-colors hover:bg-white/[0.08]"
          >
            See features
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
