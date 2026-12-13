"use client";

import React, { useState } from "react";
import { Phone, Users, Plus } from "lucide-react";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { useCart } from "@/components/CartContext";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

const PARTITIONED_DEALS = [
  {
    id: "papas-deal",
    title: "Papa’s Deal",
    price: 2640,
    items: "Master Special Pizza Large + 10 Hot Wings + 1.5L Drink",
    images: [
      "/images/products/crown-pizza.jpg",
      "/images/products/baked-wings.jpg",
    ],
  },
  {
    id: "deal-1",
    title: "Deal 1",
    price: 1450,
    items: "Regular Flavour Small Pizza + Creamy Pasta + 500ml Drink",
    images: [
      "/images/products/square-pizza.jpg",
      "/images/products/crunchi-pasta.jpg",
    ],
  },
  {
    id: "deal-4",
    title: "Deal 4",
    price: 3540,
    items: "Large Pizza + 2 Zinger Burgers + 2 Petty Burgers + 1.5L Drink",
    images: [
      "/images/products/crown-pizza.jpg",
      "/images/products/zinger-burger.jpg",
    ],
  },
  {
    id: "special-platter",
    title: "Our Special Platter",
    price: 1170,
    items: "Oven Baked Wings 6 Pcs + Spin Roll 4 Pcs + Small Fries + Dip",
    images: [
      "/images/products/baked-wings.jpg",
      "/images/products/spin-rolls.jpg",
    ],
  },
];

export default function DealsPage() {
  const [guests, setGuests] = useState(4);
  const { addItem } = useCart();
  const estimatedBudget = guests * 1450;

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Deals & Feasts</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Built for <span className="text-[var(--action)]">Sharing.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Partitioned combo deals pairing stone-hearth pizzas, crispy zinger
          burgers, spin rolls, and oven-baked wings on Jinnah Road.
        </p>
      </section>

      {/* 02 / Partitioned Multi-Dish Deal Cards */}
      <RevealSection className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">02 / Signature Combos</p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PARTITIONED_DEALS.map((deal) => {
            const menuMatch = MENU_ITEMS.find((m) => m.id === deal.id);
            return (
              <article
                key={deal.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6"
              >
                {/* Partitioned Dual-Dish Photo Grid */}
                <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
                  {deal.images.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={deal.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ))}
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-[var(--fg)]">
                      {deal.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--fg-muted)]">
                      {deal.items}
                    </p>
                  </div>
                  <span className="shrink-0 text-xl font-extrabold text-[var(--action)]">
                    Rs {deal.price.toLocaleString()}
                  </span>
                </div>

                {menuMatch && (
                  <button
                    onClick={() => addItem(menuMatch)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add {deal.title}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </RevealSection>

      {/* 03 / Interactive Group Feast Estimator */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">03 / Group Feast Estimator</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">
            Planning a Table?
          </h2>
          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <label
                htmlFor="guests"
                className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]"
              >
                <Users className="h-4 w-4 text-[var(--action)]" />
                Party Size:{" "}
                <span className="text-[var(--action)]">{guests} Guests</span>
              </label>
              <input
                id="guests"
                type="range"
                min={2}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-4 w-full accent-[var(--action)]"
              />
              <p className="mt-2 text-xs text-[var(--fg-muted)]">
                Recommended: {Math.ceil(guests / 2)} Large Crown/Square Pizzas +{" "}
                {Math.ceil(guests / 3)} Spin Rolls & Crunchi Pasta.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6">
              <p className="text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                Estimated Table Total
              </p>
              <p className="mt-2 text-4xl font-extrabold text-[var(--fg)]">
                Rs {estimatedBudget.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">
                Within typical {RESTAURANT.priceRange} range
              </p>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 04 / All You Can Eat & Happy Hour */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
            <p className="eyebrow-index">04 / All You Can Eat</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Unlimited Hearth Sessions
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Enjoy rotating slices of Papa Special, Chicken Tikka, Fajita, and
              pasta sides with cooperative table service.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
            <p className="eyebrow-index">04 / Happy-Hour Food</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Afternoon & Late-Night Specials
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Grab Spin Rolls, Pizza Fries, and Oven-Baked Wings at special
              happy-hour pricing.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 05 / Call CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <a
          href={RESTAURANT.phoneHref}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
        >
          <Phone className="h-4 w-4" /> Reserve or Order: {RESTAURANT.phone}
        </a>
      </RevealSection>
    </div>
  );
}
