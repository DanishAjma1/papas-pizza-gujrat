"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export function HeroCrownPizza() {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[460px]">
      <div className="relative aspect-square w-full p-4">
        {/* Ambient Ember Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--action) 18%, transparent), transparent 72%)",
          }}
        />

        {/* Counter-Rotating Dashed Orbital Halo + Orbiting Ember Dot */}
        <motion.div
          aria-hidden
          animate={reduced ? undefined : { rotate: -360 }}
          transition={
            reduced
              ? undefined
              : { duration: 40, ease: "linear", repeat: Infinity }
          }
          className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-[var(--border-strong)] will-change-transform"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--action)] shadow-[0_0_12px_var(--action)]" />
        </motion.div>

        {/* Circular Orbital Mixing Motion Wrapper */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [0, 12, 0, -12, 0],
                  y: [-12, 0, 12, 0, -12],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 9, ease: "linear", repeat: Infinity }
          }
          className="relative z-10 h-full w-full will-change-transform"
        >
          {/* Continuous Slow Rotation + Subtle Breathing Scale */}
          <motion.div
            animate={
              reduced
                ? undefined
                : {
                    rotate: 360,
                    scale: [1, 1.04, 1],
                  }
            }
            transition={
              reduced
                ? undefined
                : {
                    rotate: { duration: 28, ease: "linear", repeat: Infinity },
                    scale: { duration: 6, ease: "easeInOut", repeat: Infinity },
                  }
            }
            className="h-full w-full will-change-transform"
          >
            <img
              src="/images/products/crown-crust-hero.jpg"
              alt="PaPa’s Signature Star-Shaped Crown Crust Pizza"
              className="h-full w-full rounded-full object-cover"
              style={{
                maskImage:
                  "radial-gradient(circle, black 60%, transparent 96%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black 60%, transparent 96%)",
              }}
            />
          </motion.div>
        </motion.div>

        <div className="absolute right-4 bottom-6 z-20 rounded-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface-1)_90%,transparent)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--fg)] backdrop-blur-md">
          Signature: <span className="text-[var(--action)]">Crown Crust</span>
        </div>
      </div>
    </div>
  );
}
