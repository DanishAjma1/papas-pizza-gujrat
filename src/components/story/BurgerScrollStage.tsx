"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const TOTAL_FRAMES = 245;

const BURGER_SPECS = [
  {
    index: "01",
    title: "Toasted Brioche Crown",
    detail: "Butter-seared sesame bun engineered to hold late-night heat.",
  },
  {
    index: "02",
    title: "Double Melted Cheddar",
    detail: "Two aged cheddar slices draped over the crispy fillet.",
  },
  {
    index: "03",
    title: "Crunchy Spiced Zinger Fillet",
    detail: "Hand-breaded whole thigh fillet, shatteringly crisp outside, juicy inside.",
  },
  {
    index: "04",
    title: "Smoky House Mayo & Crisp Lettuce",
    detail: "Signature garlic-pepper emulsion on chilled iceberg crunch.",
  },
];

export function BurgerScrollStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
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

  const op1 = useTransform(smooth, [0, 0.15, 0.3], [1, 1, 0.35]);
  const op2 = useTransform(smooth, [0.22, 0.38, 0.55], [0.35, 1, 0.35]);
  const op3 = useTransform(smooth, [0.48, 0.65, 0.8], [0.35, 1, 0.35]);
  const op4 = useTransform(smooth, [0.72, 0.88, 1], [0.35, 1, 1]);
  const specOps = [op1, op2, op3, op4];

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(4, "0");
      img.src = `/frames/burger/frame_${num}.webp`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const drawFrame = (index: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[index];
      if (!canvas || !img || !img.complete) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = img.naturalWidth || 1080;
      canvas.height = img.naturalHeight || 608;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    imgs[0].onload = () => drawFrame(0);

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(latest * (TOTAL_FRAMES - 1)))
      );
      requestAnimationFrame(() => drawFrame(frameIdx));
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section
      ref={trackRef}
      className={reduced ? "relative min-h-[40dvh] py-20" : "relative h-[280dvh]"}
      aria-label="Zinger Burger Stack Breakdown"
    >
      <div
        className={
          reduced
            ? "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-20"
        }
      >
        {/* Full-Bleed Scroll-Scrubbed Background Video Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle Left-to-Right Scrim for Transparent Content Legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[color-mix(in_srgb,var(--bg)_86%,transparent)] via-[color-mix(in_srgb,var(--bg)_48%,transparent)] to-transparent"
        />

        {/* Side Content with Transparent / Translucent Backdrop */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="eyebrow-index">05 / The Zinger Stack</p>
            <h2 className="heading-chapter mt-3 text-[var(--fg)]">
              Stacked for Crunch.
            </h2>
            <div className="mt-8 space-y-3.5">
              {BURGER_SPECS.map((spec, idx) => (
                <motion.div
                  key={spec.index}
                  style={reduced ? undefined : { opacity: specOps[idx] }}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg)_45%,transparent)] p-4 backdrop-blur-md"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tracking-widest text-[var(--action)]">
                      {spec.index}
                    </span>
                    <h3 className="text-base font-bold text-[var(--fg)] sm:text-lg">
                      {spec.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[var(--fg-muted)] sm:text-sm">
                    {spec.detail}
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
