"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Magnetic } from "./magnetic";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "#cta", label: "Get Started" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="group flex items-center gap-2">
          <span className="relative grid h-8 w-8 place-items-center rounded-md border border-cyan-400/40 bg-cyan-400/5 text-sm font-bold text-cyan-300 neon-border">
            N
          </span>
          <span className="font-semibold tracking-tight text-zinc-100">
            Neon<span className="text-fuchsia-400">.</span>Stack
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative px-4 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-cyan-400 to-fuchsia-400 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <Magnetic strength={0.5}>
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-1.5 text-sm font-medium text-fuchsia-200 shadow-[0_0_20px_rgba(217,70,239,0.35)] transition-colors hover:bg-fuchsia-500/20"
          >
            Launch
          </motion.a>
        </Magnetic>
      </nav>
    </motion.header>
  );
}
