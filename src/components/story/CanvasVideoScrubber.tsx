"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const TOTAL_FRAMES = 79;

export function CanvasVideoScrubber() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const badgeOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.85, 1], [0, 1, 1, 0.4]);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(4, "0");
      img.src = `/frames/hearth/frame_${num}.webp`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const drawFrame = (index: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[index];
      if (!canvas || !img || !img.complete) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = img.naturalWidth || 960;
      canvas.height = img.naturalHeight || 540;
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
      className={reduced ? "min-h-[40dvh] py-16" : "relative h-[220dvh]"}
      aria-label="Stone-Hearth Video Scroll Story"
    >
      <div
        className={
          reduced
            ? "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            : "sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-16"
        }
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 45% 60% at 92% 45%, rgba(56, 189, 248, 0.08), transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)]">
              <canvas
                ref={canvasRef}
                className="aspect-video w-full object-cover"
              />
              <motion.div
                style={reduced ? undefined : { opacity: badgeOpacity }}
                className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--action)] backdrop-blur-md"
              >
                450°C Stone Hearth · Est. 1998
              </motion.div>
            </div>
          </div>

          <motion.div
            style={reduced ? undefined : { y: textY }}
            className="lg:col-span-5"
          >
            <p className="eyebrow-index">Live Hearth Motion</p>
            <h2 className="heading-chapter mt-3 text-[var(--fg)]">
              Every Frame Fired Fresh.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--fg-muted)]">
              Scroll to scrub through our stone-hearth kitchen in real time, from
              hand-stretched 24-hour dough to blistered mozzarella pull.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
