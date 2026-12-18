"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Phone, Plus } from "lucide-react";
import { DIPS_AND_DRINKS, MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { MenuCard } from "@/components/MenuCard";
import { useCart } from "@/components/CartContext";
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

const CRUST_STYLES = [
  {
    name: "Crown Crust",
    image: "/images/products/crown-crust-hero.jpg",
    copy: "Hand-crimped star rim stuffed with char-grilled seekh kabab rollers.",
  },
  {
    name: "Square Cut",
    image: "/images/products/square-pizza.jpg",
    copy: "Deep-pan caramelized edges cut into 16 shareable squares.",
  },
  {
    name: "Stone-Hearth Round",
    image: "/images/products/master-special.jpg",
    copy: "24-hour cold-fermented dough blistered crisp at 450°C.",
  },
];

const SIZE_MATRIX = [
  { size: "S", label: "Small (1 Person)", reg: 670, spec: 730, topping: 160 },
  { size: "M", label: "Medium (2 Guests)", reg: 1160, spec: 1230, topping: 260 },
  { size: "L", label: "Large (3-4 Guests)", reg: 1750, spec: 1850, topping: 350 },
  { size: "XL", label: "Extra Large (5 Guests)", reg: 2270, spec: 2370, topping: 430 },
  { size: "F", label: "Family (6-8 Guests)", reg: 2870, spec: 2970, topping: 480 },
];

export default function MenuPage() {
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");
  const { addItem } = useCart();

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

      <div className="relative">
        {/* 02 / Sticky Interactive Filter & Search Bar */}
        <section className="sticky top-4 z-30 mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface-1)_92%,transparent)] p-4 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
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

        {/* 03 / Illuminated Product Grid (always mounted immediately) */}
        <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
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
        </section>
      </div>

      {/* 04 / Dietary & Dining Notes */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[40dvh] grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 md:grid-cols-3">
          <div>
            <p className="eyebrow-index">Vegetarian Options</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">
              3-Cheese & Fresh Veggie
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Cheese Lover 3-cheese blend, Vegetable Pizza, Cheese Stick, and
              Grilled Cheese Sandwich made fresh daily.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">All You Can Eat</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">
              Unlimited Hearth Sessions
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Ask our Jinnah Road floor team about dine-in buffet and happy-hour
              timings.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">Late-Night Kitchen</p>
            <h3 className="mt-2 text-lg font-bold text-[var(--fg)]">
              Served Hot Until 2:30 AM
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Full menu, including Zinger Burgers, Spin Rolls, and Crown
              Pizzas, available through late night.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 05 / Crust & Cut Visual Guide */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">05 / Crust & Cut Guide</p>
        <h2 className="heading-chapter mt-2 text-[var(--fg)]">
          Three Ways We Bake.
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CRUST_STYLES.map((c) => (
            <div
              key={c.name}
              className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)]"
            >
              <img
                src={c.image}
                alt={c.name}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-[var(--fg)]">{c.name}</h3>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{c.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 06 / Interactive Dips, Sauces & Cold Drinks Quick Add-On Bar */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="min-h-[40dvh] rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">06 / Dips, Slices & Cold Drinks</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">
            Complete Your Order.
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DIPS_AND_DRINKS.map((addon) => (
              <div
                key={addon.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4"
              >
                <div>
                  <p className="text-sm font-bold text-[var(--fg)]">
                    {addon.name}
                  </p>
                  <p className="text-xs font-semibold text-[var(--action)]">
                    Rs {addon.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(addon)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--action)] text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
                  aria-label={`Add ${addon.name}`}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 07 / Visual Pizza Size & Extra-Topping Matrix */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="min-h-[40dvh] rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">07 / Size & Extra Topping Guide</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">
            Pick Your Size (S to Family).
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SIZE_MATRIX.map((row) => (
              <div
                key={row.size}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5"
              >
                <span className="text-2xl font-extrabold text-[var(--action)]">
                  {row.size}
                </span>
                <p className="mt-1 text-xs font-semibold text-[var(--fg)]">
                  {row.label}
                </p>
                <div className="mt-4 space-y-1 text-xs text-[var(--fg-muted)]">
                  <p>Regular: Rs {row.reg}</p>
                  <p>Special: Rs {row.spec}</p>
                  <p>Extra Topping: +Rs {row.topping}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 08 / Contextual CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-index">08 / Ready to Order?</p>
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
