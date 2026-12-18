"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const PIZZA_BEATS = [
  {
    index: "01",
    title: "24-Hour Fermented Dough",
    detail: "Hand-stretched semolina base with airy, blistered stone-hearth edges.",
  },
  {
    index: "02",
    title: "Kabab-Stuffed Crown Rim",
    detail: "Char-grilled seekh kabab rollers tucked into every hand-crimped pocket.",
  },
  {
    index: "03",
    title: "Triple Mozzarella & Peri-Peri",
    detail: "Spiced chicken tikka, smoky beef, bell peppers, and molten cheese pull.",
  },
  {
    index: "04",
    title: "450°C Stone-Hearth Bake",
    detail: "Blistered in 90 seconds, served piping hot until 2:30 AM.",
  },
];

export function PizzaScrollStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  const rotateZ = useTransform(smooth, [0, 0.5, 1], [-18, 36, 95]);
  const rotateX = useTransform(smooth, [0, 0.5, 1], [22, 6, 0]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.88, 1.08, 0.96]);

  const op1 = useTransform(smooth, [0, 0.15, 0.28], [1, 1, 0.25]);
  const op2 = useTransform(smooth, [0.22, 0.35, 0.52], [0.25, 1, 0.25]);
  const op3 = useTransform(smooth, [0.48, 0.62, 0.78], [0.25, 1, 0.25]);
  const op4 = useTransform(smooth, [0.72, 0.86, 1], [0.25, 1, 1]);
  const beatOpacities = [op1, op2, op3, op4];

  return (
    <section
      ref={trackRef}
      className={reduced ? "py-20" : "relative h-[260svh]"}
      aria-label="Anatomy of the Crown Pizza"
    >
      <div
        className={
          reduced
            ? "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex min-h-[100svh] items-center overflow-hidden py-20"
        }
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Real Studio Crown Pizza Photo */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg)] p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--action) 14%, transparent), transparent 70%)",
                }}
              />
              <motion.div
                style={
                  reduced
                    ? undefined
                    : {
                        rotateZ,
                        rotateX,
                        scale,
                        transformPerspective: 900,
                      }
                }
                className="relative z-10 h-full w-full will-change-transform"
              >
                <img
                  src="/images/products/crown-crust-hero.jpg"
                  alt="Signature Star-Shaped Crown Crust Pizza"
                  className="h-full w-full rounded-full object-cover"
                  style={{
                    maskImage:
                      "radial-gradient(circle, black 58%, transparent 96%)",
                    WebkitMaskImage:
                      "radial-gradient(circle, black 58%, transparent 96%)",
                  }}
                />
              </motion.div>
            </div>
          </div>

          {/* Right: Step-by-Step Spec Ticks */}
          <div className="lg:col-span-6">
            <p className="eyebrow-index">04 / The Crown Anatomy</p>
            <h2 className="heading-chapter mt-3 text-[var(--fg)]">
              Built in Four Fires.
            </h2>
            <div className="mt-8 space-y-5">
              {PIZZA_BEATS.map((beat, idx) => (
                <motion.div
                  key={beat.index}
                  style={reduced ? undefined : { opacity: beatOpacities[idx] }}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-5 transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tracking-widest text-[var(--action)]">
                      {beat.index}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--fg)]">
                      {beat.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--fg-muted)]">
                    {beat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
