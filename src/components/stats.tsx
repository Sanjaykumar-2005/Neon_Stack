"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 60,
    suffix: "fps",
    label: "Hardware-accelerated transforms",
    color: "from-cyan-300 to-blue-400",
  },
  {
    value: 100,
    suffix: "%",
    label: "Type-safe end to end",
    color: "from-fuchsia-300 to-pink-400",
  },
  {
    value: 14,
    suffix: "kb",
    label: "Globe component, gzipped",
    color: "from-lime-300 to-emerald-400",
  },
  {
    value: 0,
    suffix: "ms",
    label: "Layout shift on hover",
    color: "from-amber-300 to-orange-400",
  },
];

function Counter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, value, mv]);

  useEffect(() => rounded.on("change", setDisplay), [rounded]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="ml-1 text-2xl text-zinc-500 sm:text-3xl">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur sm:grid-cols-4 sm:p-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="flex flex-col"
          >
            <span
              className={`bg-gradient-to-br ${s.color} bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl`}
            >
              <Counter value={s.value} suffix={s.suffix} />
            </span>
            <span className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
