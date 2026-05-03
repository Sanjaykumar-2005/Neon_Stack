"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Realtime 3D",
    desc: "Mouse-tracked perspective that responds to every move.",
    glow: "from-cyan-400/40 to-blue-500/40",
    accent: "text-cyan-300",
    icon: "◇",
  },
  {
    title: "Smooth Springs",
    desc: "Physics-based motion tuned for tactile feedback.",
    glow: "from-fuchsia-400/40 to-pink-500/40",
    accent: "text-fuchsia-300",
    icon: "✦",
  },
  {
    title: "Scroll Choreography",
    desc: "Sections animate in lockstep with the viewport.",
    glow: "from-lime-400/40 to-emerald-500/40",
    accent: "text-lime-300",
    icon: "❖",
  },
  {
    title: "Layered Depth",
    desc: "Parallax orbs and perspective grids for true depth.",
    glow: "from-amber-300/40 to-orange-500/40",
    accent: "text-amber-300",
    icon: "▣",
  },
  {
    title: "Neon Glow",
    desc: "Layered shadows that breathe with every interaction.",
    glow: "from-pink-400/40 to-rose-500/40",
    accent: "text-pink-300",
    icon: "✺",
  },
  {
    title: "Type-Safe Stack",
    desc: "Next.js, React 19, TypeScript, Tailwind v4.",
    glow: "from-violet-400/40 to-indigo-500/40",
    accent: "text-violet-300",
    icon: "⬡",
  },
];

function TiltCard({ feature, i }: { feature: (typeof features)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["20%", "80%"]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-7"
    >
      <motion.div
        aria-hidden
        style={{
          background: `radial-gradient(circle at ${glowX.get()} ${glowY.get()}, rgba(255,255,255,0.08), transparent 60%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br ${feature.glow} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60`}
      />

      <div
        style={{ transform: "translateZ(40px)" }}
        className={`mb-5 grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-black/40 text-2xl ${feature.accent}`}
      >
        {feature.icon}
      </div>
      <h3
        style={{ transform: "translateZ(30px)" }}
        className="text-xl font-semibold text-zinc-50"
      >
        {feature.title}
      </h3>
      <p
        style={{ transform: "translateZ(20px)" }}
        className="mt-2 text-sm leading-relaxed text-zinc-400"
      >
        {feature.desc}
      </p>
    </motion.div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      className="scene relative mx-auto max-w-6xl px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-16 max-w-2xl"
      >
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300">
          Features
        </span>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Built for{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
            motion-first
          </span>{" "}
          interfaces.
        </h2>
        <p className="mt-4 text-zinc-400">
          Every surface is interactive. Hover the cards to feel the depth.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <TiltCard key={f.title} feature={f} i={i} />
        ))}
      </div>
    </section>
  );
}
