"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const faces = [
  {
    label: "01",
    title: "Composable",
    desc: "Each section is a self-contained motion component.",
    bg: "from-cyan-500/30 to-blue-600/30",
    border: "border-cyan-400/40",
  },
  {
    label: "02",
    title: "Performant",
    desc: "Hardware-accelerated transforms, never layout thrash.",
    bg: "from-fuchsia-500/30 to-purple-600/30",
    border: "border-fuchsia-400/40",
  },
  {
    label: "03",
    title: "Expressive",
    desc: "Springs, gestures, scroll, and viewport choreography.",
    bg: "from-lime-400/30 to-emerald-500/30",
    border: "border-lime-400/40",
  },
  {
    label: "04",
    title: "Accessible",
    desc: "Respects reduced-motion. Animation is opt-in.",
    bg: "from-pink-400/30 to-rose-500/30",
    border: "border-pink-400/40",
  },
];

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, -15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      id="showcase"
      className="scene relative mx-auto max-w-6xl px-6 py-40"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-20 max-w-2xl"
      >
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300">
          Showcase
        </span>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Scroll to{" "}
          <span className="bg-gradient-to-r from-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
            choreograph
          </span>
          .
        </h2>
        <p className="mt-4 text-zinc-400">
          Stack rotates in 3D as you scroll. Each face is independent.
        </p>
      </motion.div>

      <div className="relative h-[520px]">
        <motion.div
          style={{
            rotateX,
            rotateY,
            scale,
            opacity,
            transformPerspective: 1400,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {faces.map((face, i) => (
            <div
              key={face.label}
              style={{
                transform: `translateZ(${(i % 2 === 0 ? 1 : -1) * 40}px)`,
              }}
              className={`relative overflow-hidden rounded-2xl border ${face.border} bg-gradient-to-br ${face.bg} p-8 backdrop-blur`}
            >
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative">
                <span className="text-xs font-mono text-white/60">
                  {face.label}
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {face.title}
                </h3>
                <p className="mt-3 text-sm text-white/70">{face.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
