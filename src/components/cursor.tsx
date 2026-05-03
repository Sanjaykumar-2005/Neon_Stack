"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type Variant = "default" | "hover" | "text";

export function Cursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 280, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 280, damping: 28, mass: 0.5 });

  const [variant, setVariant] = useState<Variant>("default");
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.closest("a, button, [data-cursor='hover']")) {
        setVariant("hover");
      } else if (t.closest("p, h1, h2, h3, code, [data-cursor='text']")) {
        setVariant("text");
      } else {
        setVariant("default");
      }
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const sizes: Record<Variant, number> = {
    default: 36,
    hover: 64,
    text: 12,
  };
  const size = sizes[variant];

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 mix-blend-screen shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        animate={{
          width: size,
          height: size,
          scale: pressed ? 0.85 : 1,
          opacity: variant === "text" ? 0.4 : 0.9,
          borderColor:
            variant === "hover"
              ? "rgba(217,70,239,0.85)"
              : "rgba(34,211,238,0.6)",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-screen"
      />
    </>
  );
}
