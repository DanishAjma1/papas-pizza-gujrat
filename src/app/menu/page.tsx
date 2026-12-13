"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Phone } from "lucide-react";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { MenuCard } from "@/components/MenuCard";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

const CATEGORIES = [
  "All",
  "Square Pizza",
  "Regular Pizza",
  "Our Special Pizza",
  "PaPa’s Deals",
  "Fried Corner",
  "Rolls & Sides",
  "Oven Baked Pasta",
  "Oven Baked Wings",
  "Sandwich",
] as const;

export default function MenuPage() {
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCat = activeCat === "All" || item.category === activeCat;
    const matchesQuery =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Page Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Full Menu</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Fired to <span className="text-[var(--action)]">Order.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Stone-hearth pizzas, kabab-stuffed crowns, square cuts, spin rolls,
          crunchi pasta, and late-night combos. {RESTAURANT.pricePerPerson}.
        </p>
      </section>

      {/* 02 / Interactive Filter & Search Bar */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeCat === cat
                    ? "bg-[var(--action)] text-[var(--action-fg)]"
                    : "border border-[var(--border-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Crown, Spin Rolls..."
              className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg)] py-2 pr-4 pl-10 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 03 / Illuminated Product Grid */}
      <RevealSection className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-[var(--fg-muted)]">
            No dishes match “{query}”. Try another category or keyword.
          </p>
        )}
      </RevealSection>

      {/* 04 / Dietary & Dining Notes */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 md:grid-cols-3">
          <div>
            <p className="eyebrow-index">Vegetarian Options</p>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Cheese Lover 3-cheese blend, Marinara Pasta, and fresh-veggie
              stone-hearth crusts available daily.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">All You Can Eat</p>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Ask our Jinnah Road floor team about dine-in buffet & happy-hour
              timings.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">Late-Night Kitchen</p>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Full menu—including Zinger Burgers, Spin Rolls, and Crown
              Pizzas—served hot until 2:30 AM.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 05 / Crust & Cut Guide */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">05 / Crust & Cut Guide</p>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <h3 className="text-lg font-bold text-[var(--fg)]">Crown Crust</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Hand-crimped rim stuffed with seekh kabab rollers.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <h3 className="text-lg font-bold text-[var(--fg)]">Square Cut</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">Deep-pan caramelized edges cut for sharing.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <h3 className="text-lg font-bold text-[var(--fg)]">Stone-Hearth Round</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">24-hour fermented dough blistered at 450°C.</p>
          </div>
        </div>
      </RevealSection>

      {/* 06 / Popular Add-Ons */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">06 / Sides & Dips</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Pair any pizza with Spin Rolls (4 pcs), Loaded Fries, or Peri-Peri Oven-Baked Wings.
          </p>
        </div>
      </RevealSection>

      {/* 07 / Pricing Transparency */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">07 / Pricing</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.pricePerPerson} · Reported by 214+ guests on Google Maps.
          </p>
        </div>
      </RevealSection>

      {/* 08 / Contextual CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-index">Ready to Order?</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Call {RESTAURANT.phone} for Pickup or Dine-In
            </h2>
          </div>
          <div className="flex gap-3">
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
            >
              <Phone className="h-3.5 w-3.5" /> Call Now
            </a>
            <Link
              href="/deals"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-3 text-xs font-semibold text-[var(--fg)]"
            >
              View Deals <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
