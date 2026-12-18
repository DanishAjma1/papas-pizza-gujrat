"use client";

import React, { useState } from "react";
import { Phone, Users, Plus, Sparkles } from "lucide-react";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { useCart } from "@/components/CartContext";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

interface DealShowcase {
  id: string;
  title: string;
  badge: string;
  price: number;
  items: string[];
  collage: { src: string; label: string }[];
  featured?: boolean;
}

const ALL_MENU_DEALS: DealShowcase[] = [
  {
    id: "papas-deal",
    title: "Papa's Deal",
    badge: "Signature Combo",
    price: 2640,
    featured: true,
    items: ["Master Special Pizza (Large)", "10 Hot Wings", "1.5 Liter Drink"],
    collage: [
      { src: "/images/products/master-special.jpg", label: "Master Special L" },
      { src: "/images/products/baked-wings.jpg", label: "10 Hot Wings" },
    ],
  },
  {
    id: "deal-1",
    title: "Deal 1",
    badge: "Best Solo / Duo",
    price: 1450,
    items: ["Regular Flavour Small Pizza", "Creamy Pasta", "500ml Drink"],
    collage: [
      { src: "/images/products/square-pizza.jpg", label: "Small Pizza" },
      { src: "/images/products/crunchi-pasta.jpg", label: "Creamy Pasta" },
    ],
  },
  {
    id: "deal-2",
    title: "Deal 2",
    badge: "Classic Combo",
    price: 1660,
    items: ["Regular Flavour Medium Pizza", "6 Hot Wings", "1 Liter Drink"],
    collage: [
      { src: "/images/products/crown-crust-hero.jpg", label: "Medium Pizza" },
      { src: "/images/products/baked-wings.jpg", label: "6 Hot Wings" },
    ],
  },
  {
    id: "deal-3",
    title: "Deal 3",
    badge: "Double Pizza",
    price: 2550,
    items: ["Regular Flavour Large Pizza", "Small Pizza", "1.5 Liter Drink"],
    collage: [
      { src: "/images/products/crown-crust-hero.jpg", label: "Large Pizza" },
      { src: "/images/products/square-pizza.jpg", label: "Small Pizza" },
    ],
  },
  {
    id: "deal-4",
    title: "Deal 4",
    badge: "Squad Feast",
    price: 3540,
    featured: true,
    items: [
      "Regular Flavour Large Pizza",
      "2 Zinger Burgers",
      "2 Petty Burgers",
      "1.5 Liter Drink",
    ],
    collage: [
      { src: "/images/products/master-special.jpg", label: "Large Pizza" },
      { src: "/images/products/zinger-burger.jpg", label: "2 Zinger + 2 Petty" },
    ],
  },
  {
    id: "papas-big-deal",
    title: "Papa's Big Deal",
    badge: "Family Pack",
    price: 3980,
    items: ["2 Large Regular Flavour Pizzas", "1 Large Fries", "1.5 Liter Drink"],
    collage: [
      { src: "/images/products/square-pizza.jpg", label: "2 Large Pizzas" },
      { src: "/images/products/pizza-fries.jpg", label: "Large Fries + 1.5L" },
    ],
  },
  {
    id: "special-platter",
    title: "Our Special Platter",
    badge: "Sharing Platter",
    price: 1170,
    items: ["6 Oven Baked Wings", "4 Spin Rolls", "1 Small Fries", "1 Dip Sauce"],
    collage: [
      { src: "/images/products/baked-wings.jpg", label: "6 Baked Wings" },
      { src: "/images/products/spin-rolls.jpg", label: "4 Spin Rolls + Dip" },
    ],
  },
];

const EXTRA_TOPPINGS = [
  { size: "S", price: 160 },
  { size: "M", price: 260 },
  { size: "L", price: 350 },
  { size: "XL", price: 430 },
  { size: "F", price: 480 },
];

export default function DealsPage() {
  const [guests, setGuests] = useState(4);
  const { addItem } = useCart();
  const estimatedBudget = guests * 1450;

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Official PaPa’s Deals</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Every Deal. <span className="text-[var(--action)]">Combined.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          All 7 official PaPa’s Pizza deals from our Gujrat and Jhelum menu,
          combining stone-hearth pizzas, crispy zinger burgers, spin rolls,
          oven-baked wings, and pasta.
        </p>
      </section>

      {/* 02 / Complete 7-Deal Visual Collage Grid */}
      <RevealSection className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow-index">02 / All 7 Menu Deals</p>
            <h2 className="heading-chapter mt-2 text-[var(--fg)]">
              Pick Your Feast.
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-1)] px-3.5 py-1.5 text-xs text-[var(--fg-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--action)]" />
            Free Delivery (Up to 3 km, Min Order Rs 800)
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ALL_MENU_DEALS.map((deal) => {
            const menuMatch = MENU_ITEMS.find((m) => m.id === deal.id);
            return (
              <article
                key={deal.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-[var(--surface-1)] p-6 transition-colors ${
                  deal.featured
                    ? "border-[var(--action)]"
                    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                {/* Combined Multi-Dish Photo Collage */}
                <div className="grid grid-cols-2 gap-2.5 overflow-hidden rounded-2xl">
                  {deal.collage.map((part, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden rounded-xl bg-[var(--bg)]"
                    >
                      <img
                        src={part.src}
                        alt={`${deal.title} - ${part.label}`}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 left-2 rounded-full bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--fg)] backdrop-blur-sm">
                        {part.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="eyebrow-index">{deal.badge}</span>
                      <h3 className="mt-1 text-2xl font-extrabold text-[var(--fg)]">
                        {deal.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--action-soft)] px-3.5 py-1.5 text-lg font-extrabold text-[var(--action)]">
                      Rs {deal.price.toLocaleString()}
                    </span>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {deal.items.map((line) => (
                      <li
                        key={line}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--fg-muted)]"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                {menuMatch && (
                  <button
                    onClick={() => addItem(menuMatch)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add {deal.title} to Bag
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </RevealSection>

      {/* 03 / Extra Toppings & Add-On Pricing */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-index">03 / Customize Any Pizza</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[var(--fg)]">
              Extra Topping Pricing
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXTRA_TOPPINGS.map((t) => (
              <span
                key={t.size}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-bold text-[var(--fg)]"
              >
                {t.size} ·{" "}
                <span className="text-[var(--action)]">Rs {t.price}</span>
              </span>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 04 / Interactive Group Feast Estimator */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">04 / Group Feast Estimator</p>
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

      {/* 05 / All You Can Eat & Happy Hour with Ambient Food Videos */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
            <video
              src="/videos/pasta-toss.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video w-full object-cover"
            />
            <div className="p-8">
              <p className="eyebrow-index">05 / All You Can Eat</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                Unlimited Hearth Sessions
              </h3>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Enjoy rotating slices of Master Special, Chicken Tikka, Fajita,
                and pasta sides with cooperative table service.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
            <video
              src="/videos/fries-crisp.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video w-full object-cover"
            />
            <div className="p-8">
              <p className="eyebrow-index">05 / Happy-Hour Food</p>
              <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                Afternoon & Late-Night Specials
              </h3>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Grab Spin Rolls, Pizza Fries, and Oven-Baked Wings at special
                happy-hour pricing.
              </p>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 06 / Call CTA */}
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
