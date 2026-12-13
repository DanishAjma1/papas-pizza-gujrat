"use client";

import React, { useState } from "react";
import { Star, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RESTAURANT, REVIEWS, REVIEW_TAGS } from "@/data/restaurant";
import { EaseHeading } from "@/components/story/EaseHeading";

const DISTRIBUTION = [
  { stars: 5, pct: 81 },
  { stars: 4, pct: 12 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 1 },
];

export default function ReviewsPage() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const visibleReviews =
    selectedTag === "All"
      ? REVIEWS
      : REVIEWS.filter((r) => r.tag === selectedTag);

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Community Proof</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          {RESTAURANT.rating}★ Across{" "}
          <span className="text-[var(--action)]">{RESTAURANT.reviewCount}</span>{" "}
          Reviews.
        </EaseHeading>
      </section>

      {/* 02 / Rating Distribution */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 md:grid-cols-12">
          <div className="flex flex-col justify-center md:col-span-4">
            <p className="text-6xl font-extrabold text-[var(--fg)]">
              {RESTAURANT.rating}
            </p>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="h-4 w-4 fill-[var(--action)] text-[var(--action)]"
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-[var(--fg-muted)]">
              Based on {RESTAURANT.reviewCount} Google reviews
            </p>
          </div>
          <div className="space-y-3 md:col-span-8">
            {DISTRIBUTION.map((d) => (
              <div key={d.stars} className="flex items-center gap-3 text-xs">
                <span className="w-6 font-bold text-[var(--fg)]">{d.stars}★</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--bg)]">
                  <div
                    className="h-full rounded-full bg-[var(--action)]"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[var(--fg-muted)]">
                  {d.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Filterable Review Tags */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">03 / Most Mentioned</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag("All")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${
              selectedTag === "All"
                ? "bg-[var(--action)] text-[var(--action-fg)]"
                : "border border-[var(--border-subtle)] text-[var(--fg-muted)]"
            }`}
          >
            All
          </button>
          {REVIEW_TAGS.map((t) => (
            <button
              key={t.label}
              onClick={() => setSelectedTag(t.label)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                selectedTag === t.label
                  ? "bg-[var(--action)] text-[var(--action-fg)]"
                  : "border border-[var(--border-subtle)] bg-[var(--surface-1)] text-[var(--fg-muted)]"
              }`}
            >
              {t.label} ({t.count})
            </button>
          ))}
        </div>
      </section>

      {/* 04 / Customer Quotes */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleReviews.map((r) => (
            <blockquote
              key={r.author}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6"
            >
              <p className="text-sm leading-relaxed text-[var(--fg)]">
                “{r.quote}”
              </p>
              <footer className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--fg-muted)]">
                <strong className="text-[var(--fg)]">{r.author}</strong> · {r.tag}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 05 / Most Praised Dishes */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">05 / Top Mentions</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Crown Crust Pizza (842+), Spin Rolls (619+), and Crunchy Pasta (514+) lead guest recommendations.
          </p>
        </div>
      </section>

      {/* 06 / Service & Atmosphere */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">06 / Staff & Atmosphere</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            430+ guests specifically highlight our cooperative staff and welcoming family dining hall.
          </p>
        </div>
      </section>

      {/* 07 / Visit Insights */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">07 / Guest Rhythm</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Typical stay: {RESTAURANT.visitStats.typicalStay} · {RESTAURANT.visitStats.peakWait}.
          </p>
        </div>
      </section>

      {/* 08 / CTA */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
        >
          Taste the 4.7★ Menu <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
