"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect } from "react";

function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [-0.5, 0.5], [-distance, distance]);
}

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.6 });

  const titleRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const titleRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const orb1X = useParallax(smoothX, 60);
  const orb1Y = useParallax(smoothY, 40);
  const orb2X = useParallax(smoothX, -90);
  const orb2Y = useParallax(smoothY, -60);
  const orb3X = useParallax(smoothX, 30);
  const orb3Y = useParallax(smoothY, -30);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      className="scene relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />

      <motion.div
        aria-hidden
        style={{ x: orb1X, y: orb1Y }}
        className="pointer-events-none absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        style={{ x: orb2X, y: orb2Y }}
        className="pointer-events-none absolute right-[6%] top-[28%] h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        aria-hidden
        style={{ x: orb3X, y: orb3Y }}
        className="pointer-events-none absolute bottom-[10%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-lime-400/20 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          v1.0 — built with Framer Motion
        </motion.div>

        <motion.h1
          style={{
            rotateX: titleRotateX,
            rotateY: titleRotateY,
            transformPerspective: 1000,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-gradient-to-br from-cyan-200 via-fuchsia-300 to-pink-400 bg-clip-text text-6xl font-bold leading-[0.95] tracking-tighter text-transparent sm:text-7xl md:text-8xl lg:text-[9rem]"
        >
          NEON<br />
          <span className="bg-gradient-to-tr from-fuchsia-300 via-pink-400 to-amber-200 bg-clip-text text-transparent">
            STACK
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 max-w-2xl text-lg text-zinc-400 sm:text-xl"
        >
          A 3D, motion-driven frontend playground. Built with Next.js, Tailwind
          v4, and Framer Motion. Move your cursor to feel it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#features"
            className="group relative overflow-hidden rounded-full border border-cyan-400/50 bg-cyan-400/10 px-7 py-3 text-sm font-medium text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all hover:shadow-[0_0_50px_rgba(34,211,238,0.6)]"
          >
            <span className="relative z-10">Explore →</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#showcase"
            className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-medium text-zinc-200 backdrop-blur transition-colors hover:bg-white/[0.07]"
          >
            View Showcase
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 flex flex-col items-center gap-2 text-xs text-zinc-500"
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
