"use client";

import {
  motion,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";

const R = 180;
const CX = 200;
const CY = 200;
const ROTATION_MS = 8000;

const latitudes = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];
const longitudeCount = 10;
const longitudes = Array.from(
  { length: longitudeCount },
  (_, i) => (i / longitudeCount) * Math.PI,
);

function LongitudeLine({
  phase,
  time,
  color,
}: {
  phase: number;
  time: MotionValue<number>;
  color: string;
}) {
  const rx = useTransform(time, (t) =>
    Math.abs(R * Math.cos(phase + (t / ROTATION_MS) * Math.PI * 2)),
  );
  const opacity = useTransform(time, (t) => {
    const c = Math.cos(phase + (t / ROTATION_MS) * Math.PI * 2);
    return 0.35 + Math.abs(c) * 0.55;
  });
  return (
    <motion.ellipse
      cx={CX}
      cy={CY}
      rx={rx}
      ry={R}
      fill="none"
      stroke={color}
      strokeWidth={1}
      style={{ opacity }}
    />
  );
}

const dots = [
  { lat: 30, long: 0 },
  { lat: -20, long: 1.1 },
  { lat: 60, long: 2.2 },
  { lat: -45, long: 3.3 },
  { lat: 10, long: 4.4 },
  { lat: 50, long: 5.5 },
];

function OrbitDot({
  lat,
  long,
  time,
  delay,
}: {
  lat: number;
  long: number;
  time: MotionValue<number>;
  delay: number;
}) {
  const cx = useTransform(time, (t) => {
    const angle = long + (t / ROTATION_MS) * Math.PI * 2;
    const r = Math.sqrt(R * R - lat * lat);
    return CX + r * Math.cos(angle);
  });
  const cy = CY + lat;
  const opacity = useTransform(time, (t) => {
    const angle = long + (t / ROTATION_MS) * Math.PI * 2;
    return Math.max(0, Math.cos(angle)) ** 1.5;
  });
  return (
    <>
      <motion.circle
        cx={cx}
        cy={cy}
        r={3}
        fill="#22d3ee"
        style={{ opacity }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={9}
        fill="none"
        stroke="#22d3ee"
        strokeWidth={1}
        style={{ opacity }}
        animate={{ r: [3, 14, 3], opacity: [0.6, 0, 0.6] }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeOut",
          delay,
        }}
      />
    </>
  );
}

export function Globe() {
  const time = useTime();

  return (
    <section
      id="globe"
      className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-12 max-w-2xl text-center"
      >
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-lime-300">
          Global
        </span>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Lit up{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-lime-300 bg-clip-text text-transparent">
            everywhere
          </span>
          .
        </h2>
        <p className="mt-4 text-zinc-400">
          A wireframe globe rendered in pure SVG, choreographed by Framer
          Motion. No WebGL, no canvas — every line is a motion value.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-8 -z-10 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <svg
          viewBox="0 0 400 400"
          className="h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]"
          aria-hidden
        >
          <defs>
            <filter id="globe-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="sphere-fill" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.12)" />
              <stop offset="60%" stopColor="rgba(217,70,239,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          <circle cx={CX} cy={CY} r={R} fill="url(#sphere-fill)" />

          <g filter="url(#globe-glow)">
            <circle
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={1.5}
            />

            {latitudes.map((y) => {
              const rx = Math.sqrt(R * R - y * y);
              const ry = Math.max(2, Math.abs(y) * 0.08 + 4);
              return (
                <ellipse
                  key={y}
                  cx={CX}
                  cy={CY + y}
                  rx={rx}
                  ry={ry}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth={0.8}
                  opacity={0.4}
                />
              );
            })}

            {longitudes.map((phase, i) => (
              <LongitudeLine
                key={i}
                phase={phase}
                time={time}
                color={i % 2 === 0 ? "#d946ef" : "#22d3ee"}
              />
            ))}

            {dots.map((d, i) => (
              <OrbitDot
                key={i}
                lat={d.lat}
                long={d.long}
                time={time}
                delay={i * 0.4}
              />
            ))}
          </g>
        </svg>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute -left-4 top-12 hidden flex-col gap-1 text-xs font-mono text-cyan-300/70 sm:flex"
        >
          <span>52.5°N</span>
          <span className="text-zinc-500">Berlin</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute -right-4 bottom-20 hidden flex-col items-end gap-1 text-xs font-mono text-fuchsia-300/70 sm:flex"
        >
          <span>34.0°S</span>
          <span className="text-zinc-500">Sydney</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
