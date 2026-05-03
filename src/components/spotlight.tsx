"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef } from "react";

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 180, damping: 25, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 25, mass: 0.4 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }
  function onLeave() {
    x.set(-500);
    y.set(-500);
  }

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, rgba(217,70,239,0.35), rgba(34,211,238,0.18) 40%, transparent 75%)`;
  const text = useMotionTemplate`radial-gradient(280px circle at ${sx}px ${sy}px, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%)`;

  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-12 max-w-2xl"
      >
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-pink-300">
          Cursor playground
        </span>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Move your mouse to{" "}
          <span className="bg-gradient-to-r from-pink-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
            reveal
          </span>
          .
        </h2>
        <p className="mt-4 text-zinc-400">
          Two motion values driving a radial gradient and a clipped text fill —
          no JS layout reads per frame.
        </p>
      </motion.div>

      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative cursor-none overflow-hidden rounded-3xl border border-white/10 bg-black p-12 sm:p-20"
      >
        <motion.div
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative grid gap-2">
          <div className="relative">
            <p className="text-3xl font-semibold leading-tight tracking-tight text-zinc-800 sm:text-5xl">
              We make pixels glow.
            </p>
            <motion.p
              aria-hidden
              style={{
                background: text,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              className="absolute inset-0 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              We make pixels glow.
            </motion.p>
          </div>

          <div className="relative">
            <p className="text-3xl font-semibold leading-tight tracking-tight text-zinc-800 sm:text-5xl">
              We choreograph perspective.
            </p>
            <motion.p
              aria-hidden
              style={{
                background: text,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              className="absolute inset-0 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              We choreograph perspective.
            </motion.p>
          </div>

          <div className="relative">
            <p className="text-3xl font-semibold leading-tight tracking-tight text-zinc-800 sm:text-5xl">
              We design with motion.
            </p>
            <motion.p
              aria-hidden
              style={{
                background: text,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              className="absolute inset-0 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              We design with motion.
            </motion.p>
          </div>
        </div>

        <p className="relative mt-12 text-xs uppercase tracking-[0.3em] text-zinc-600">
          {" "}— move cursor across surface
        </p>
      </div>
    </section>
  );
}
