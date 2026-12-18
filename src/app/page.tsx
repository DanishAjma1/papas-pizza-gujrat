import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Phone, Star, Clock } from "lucide-react";
import { MENU_ITEMS, RESTAURANT, REVIEWS, REVIEW_TAGS } from "@/data/restaurant";
import { PizzaScrollStage } from "@/components/story/PizzaScrollStage";
import { BurgerScrollStage } from "@/components/story/BurgerScrollStage";
import { CanvasVideoScrubber } from "@/components/story/CanvasVideoScrubber";
import { LetterReveal } from "@/components/story/LetterReveal";
import { HeroCrownPizza } from "@/components/story/HeroCrownPizza";
import { MenuCard } from "@/components/MenuCard";

export default function HomePage() {
  const signatureItems = MENU_ITEMS.filter((i) => i.popular).slice(0, 6);

  return (
    <>
      {/* 01 / Hero Hook (100svh) */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pt-28 pb-10 sm:px-6 lg:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 25%, color-mix(in srgb, var(--action) 14%, transparent), transparent 70%), radial-gradient(ellipse 40% 50% at 8% 82%, rgba(56, 189, 248, 0.08), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-1)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]">
              <Star className="h-3.5 w-3.5 fill-[var(--action)] text-[var(--action)]" />
              <span>
                {RESTAURANT.rating}★ ({RESTAURANT.reviewCount} Reviews) · Jinnah Rd, Gujrat
              </span>
            </div>

            <h1 className="heading-hero mt-6 max-w-5xl text-[var(--fg)]">
              <LetterReveal text="Gujrat’s Original Hearth." accentWord="Hearth." />
              <br />
              <LetterReveal text="Open Until 2:30 AM." />
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
              Since {RESTAURANT.since}, PaPa’s Pizza has fired stone-hearth Crown
              Crust Pizzas, Square Cuts, Spin Rolls, and Crunchi Pasta near Jail
              Chowk, Gharibpura.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
              >
                Explore Full Menu <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
              >
                <Phone className="h-4 w-4 text-[var(--action)]" />
                Call {RESTAURANT.phone}
              </a>
            </div>
          </div>

          {/* Signature Crown Crust Hero Spotlight with Circular Mixing Animation */}
          <HeroCrownPizza />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between text-xs uppercase tracking-widest text-[var(--fg-muted)]">
          <span>Scroll to explore the craft</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[var(--action)]" />
        </div>
      </section>

      {/* 02 / Live Signal Bar */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-1)] py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-3xl font-extrabold text-[var(--fg)]">
              {RESTAURANT.rating}★
            </p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              {RESTAURANT.reviewCount} Google Reviews
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[var(--fg)]">2:30 AM</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Late-Night Stone Hearth
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[var(--fg)]">Since ’98</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Jinnah Rd Pioneer
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[var(--action)]">
              Rs 1k-6k
            </p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Per Person · Deals Available
            </p>
          </div>
        </div>
      </section>

      {/* 03 / The Heritage */}
      <section className="relative mx-auto flex min-h-[40dvh] max-w-7xl flex-col justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 40% 60% at 95% 50%, rgba(56, 189, 248, 0.07), transparent 72%)",
          }}
        />
        <div className="relative z-10">
          <p className="eyebrow-index">03 / Since 1998</p>
          <h2 className="heading-chapter mt-3 max-w-4xl text-[var(--fg)]">
            Wood-Fired Heritage. Zero Shortcuts.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            Before late-night delivery apps existed, families and students in
            Gujrat gathered at Gharibpura for one reason: blazing stone-hearth
            crusts, kabab-stuffed rims, and generous portions served with genuine
            warmth.
          </p>
        </div>
      </section>

      {/* 03b / Frame-by-Frame Video Scrubbing */}
      <CanvasVideoScrubber />

      {/* 04 / Sticky Crown Pizza Scroll Stage */}
      <PizzaScrollStage />

      {/* 05 / Sticky Zinger Burger Scroll Stage */}
      <BurgerScrollStage />

      {/* 06 / Signature Alcoves */}
      <section className="relative overflow-hidden py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 38% 55% at 6% 40%, rgba(56, 189, 248, 0.07), transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-index">06 / Signature Alcoves</p>
              <h2 className="heading-chapter mt-3 text-[var(--fg)]">
                Gujrat’s Most Ordered.
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--action)] hover:underline"
            >
              View All 40+ Menu Items <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {signatureItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 07 / Dine-In Experiences Bento */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-1)] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="eyebrow-index">07 / Dine-In Experiences</p>
            <h2 className="heading-chapter mt-3 text-[var(--fg)]">
              All You Can Eat. Happy-Hour Feasts.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
              From Deal 1 (Small Pizza + Creamy Pasta) to unlimited dine-in
              sessions and dedicated vegetarian stone-hearth crusts, every table
              is built for sharing.
            </p>
            <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--fg-muted)]">
              <span>Daily Dining</span>
              <span className="text-[var(--action)]">·</span>
              <span>Rs 1,000-6,000</span>
              <span className="text-[var(--action)]">·</span>
              <span>Open Until 2:30 AM</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/deals"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
              >
                Explore All 7 Deals <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-3 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)]">
              <video
                src="/videos/pasta-toss.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-[4/3] w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="border-t border-[var(--border-subtle)] p-5">
                <p className="eyebrow-index">Unlimited Refills</p>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--fg)]">
                  All You Can Eat
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  Rotating stone-hearth slices, creamy pasta sides, and
                  cooperative table service.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)]">
              <img
                src="/images/products/pizza-fries.jpg"
                alt="Happy-Hour Pizza Fries and Spin Rolls"
                className="aspect-[4/3] w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="border-t border-[var(--border-subtle)] p-5">
                <p className="eyebrow-index">Afternoon & Late Night</p>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--fg)]">
                  Happy-Hour Food
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  Spin Rolls, Pizza Fries, and Oven-Baked Wings at special
                  happy-hour pricing.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)]">
              <img
                src="/images/products/cheese-lover.jpg"
                alt="Vegetarian 3-Cheese Wood-Fired Pizza"
                className="aspect-[4/3] w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="border-t border-[var(--border-subtle)] p-5">
                <p className="eyebrow-index">100% Meat-Free</p>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--fg)]">
                  Vegetarian Hearth
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  Dedicated 3-cheese blends, fresh garden toppings, and grilled
                  cheese melts.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)]">
              <img
                src="/images/products/crown-crust-hero.jpg"
                alt="450°C Stone-Fired Crown Crust Pizza"
                className="aspect-[4/3] w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="border-t border-[var(--border-subtle)] p-5">
                <p className="eyebrow-index">Blistered On Demand</p>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--fg)]">
                  450°C Stone-Fired Craft
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  24-hour cold-fermented dough baked crisp until 2:30 AM daily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 / Voices of Gujrat */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <p className="eyebrow-index">08 / 5,304+ Reviews</p>
        <h2 className="heading-chapter mt-3 text-[var(--fg)]">
          Loved Across Gujrat.
        </h2>

        <div className="mt-6 flex flex-wrap gap-2">
          {REVIEW_TAGS.map((t) => (
            <span
              key={t.label}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-1)] px-3.5 py-1.5 text-xs text-[var(--fg-muted)]"
            >
              {t.label} · <strong className="text-[var(--fg)]">{t.count}</strong>
            </span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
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

      {/* 09 / Kitchen & Dining Rhythm */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-1)] py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="eyebrow-index">09 / Typical Visit</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              {RESTAURANT.visitStats.typicalStay}
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Fast stone-hearth turnaround for families, students, and late-night groups.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">Wait Time</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Usually No Wait
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              {RESTAURANT.visitStats.peakWait}.
            </p>
          </div>
          <div>
            <p className="eyebrow-index">Hospitality</p>
            <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
              Cooperative Staff
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Consistently praised across 5,304+ Google reviews on Jinnah Road.
            </p>
          </div>
        </div>
      </section>

      {/* 10 / Resolution CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 45% 60% at 92% 15%, rgba(56, 189, 248, 0.08), transparent 70%)",
            }}
          />
          <div className="relative z-10">
            <p className="eyebrow-index">10 / Visit Tonight</p>
            <h2 className="heading-chapter mt-3 max-w-3xl text-[var(--fg)]">
              Jinnah Road’s Hearth Is Lit Until 2:30 AM.
            </h2>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-[var(--fg-muted)]">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--action)]" />
                {RESTAURANT.address}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[var(--action)]" />
                {RESTAURANT.hours}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
              >
                <Phone className="h-4 w-4" /> Call {RESTAURANT.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3.5 text-sm font-semibold text-[var(--fg)]"
              >
                Directions & Hours <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
