"use client";

import React, { useState } from "react";
import { Star, ArrowUpRight, Users, Clock, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { RESTAURANT, REVIEWS, REVIEW_TAGS } from "@/data/restaurant";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { SignatureAside } from "@/components/SignatureAside";

const DISTRIBUTION = [
  { stars: 5, pct: 81 },
  { stars: 4, pct: 12 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 1 },
];

const LEADERBOARD = [
  {
    name: "Crown Crust Pizza",
    mentions: 842,
    pct: 100,
    image: "/images/products/crown-crust-hero.jpg",
  },
  {
    name: "Spin Rolls",
    mentions: 619,
    pct: 74,
    image: "/images/products/spin-rolls.jpg",
  },
  {
    name: "Crunchy Pasta",
    mentions: 514,
    pct: 61,
    image: "/images/products/crunchi-pasta.jpg",
  },
  {
    name: "Kabab Stuffer",
    mentions: 488,
    pct: 58,
    image: "/images/products/behari-kebab.jpg",
  },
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
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Verified guest sentiment across Gujrat and Jhelum highlighting Crown
          Crust, Spin Rolls, Crunchy Pasta, and cooperative hospitality.
        </p>
      </section>

      {/* 02 / Rating Distribution */}
      <RevealSection className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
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
                <span className="w-6 font-bold text-[var(--fg)]">
                  {d.stars}★
                </span>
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
      </RevealSection>

      {/* 03 / Filterable Review Tags */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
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
      </RevealSection>

      {/* 04 / Customer Quotes */}
      <RevealSection className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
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
                <strong className="text-[var(--fg)]">{r.author}</strong> ·{" "}
                {r.tag}
              </footer>
            </blockquote>
          ))}
        </div>
      </RevealSection>

      {/* 05 / Most-Praised Dish Leaderboard */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow-index">05 / Most-Praised Dishes</p>
            <h2 className="heading-chapter mt-2 text-[var(--fg)]">
              Dish Mention Leaderboard.
            </h2>
            <div className="mt-6 space-y-4">
              {LEADERBOARD.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm font-bold text-[var(--fg)]">
                      <span>{item.name}</span>
                      <span className="text-[var(--action)]">
                        {item.mentions}+ mentions
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                      <div
                        className="h-full rounded-full bg-[var(--action)]"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <SignatureAside />
          </div>
        </div>
      </RevealSection>

      {/* 06 / 3-Metric Hospitality Proof Grid */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">06 / Service & Atmosphere</p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <HeartHandshake className="h-5 w-5 text-[var(--action)]" />
            <p className="mt-4 text-3xl font-extrabold text-[var(--fg)]">430+</p>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Guests specifically praising cooperative floor & kitchen staff.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Clock className="h-5 w-5 text-[var(--action)]" />
            <p className="mt-4 text-3xl font-extrabold text-[var(--fg)]">
              {RESTAURANT.visitStats.typicalStay}
            </p>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Average dine-in stay with fast stone-hearth turnaround.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Users className="h-5 w-5 text-[var(--action)]" />
            <p className="mt-4 text-3xl font-extrabold text-[var(--fg)]">
              2:30 AM
            </p>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Late-night family hall & takeaway open every day of the week.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 07 / Guest Rhythm Split */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[40dvh] grid-cols-1 gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 md:grid-cols-2">
          <div>
            <p className="eyebrow-index">07 / Dinner vs. Late Night</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Peak Family Hours (8 PM to 11 PM)
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              {RESTAURANT.visitStats.peakWait}. Ideal for family deals, Crown
              Crust platters, and All-You-Can-Eat tables.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">Zero-Wait Late Window</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Midnight Hearth (11:30 PM to 2:30 AM)
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Walk right in for hot Spin Rolls, Crunchy Pasta, and Zinger
              Burgers straight from the kitchen.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 08 / CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
        >
          Taste the 4.7★ Menu <ArrowUpRight className="h-4 w-4" />
        </Link>
      </RevealSection>
    </div>
  );
}
