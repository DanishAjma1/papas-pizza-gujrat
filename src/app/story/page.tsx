import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

const TIMELINE = [
  {
    year: "1998",
    title: "The First Stone Hearth in Gujrat",
    copy: "Opened on Jinnah Road near Jail Chowk, introducing authentic wood-fired pizza to Gharibpura.",
    image: "/images/products/crown-pizza.jpg",
  },
  {
    year: "2008",
    title: "Square Cuts & Crown Crust",
    copy: "Perfected our signature Square Shape Pizza and Seekh-Kabab Crown Rim—becoming a local family staple.",
    image: "/images/products/square-pizza.jpg",
  },
  {
    year: "2018",
    title: "Spin Rolls & Crunchi Pasta",
    copy: "Expanded the late-night kitchen with oven-baked Spin Rolls and triple-cheese Crunchi Pasta.",
    image: "/images/products/spin-rolls.jpg",
  },
  {
    year: "Today",
    title: "5,304+ Reviews · 4.7★ Rating",
    copy: "Still firing until 2:30 AM every night with cooperative staff and zero compromise on crust.",
    image: "/images/products/crunchi-pasta.jpg",
  },
];

const SIGNATURES = [
  { name: "Crown Crust", price: "From Rs 1,410", tag: "Kabab Rim" },
  { name: "Square Pizza", price: "From Rs 750", tag: "Deep Pan" },
  { name: "Spin Roll", price: "Rs 580", tag: "Oven Swirl" },
  { name: "Crunchy Pasta", price: "Rs 750", tag: "Triple Cheese" },
];

export default function StoryPage() {
  return (
    <div className="pt-28 pb-24">
      {/* 01 / Editorial Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Our Story</p>
        <EaseHeading className="heading-hero mt-3 max-w-4xl text-[var(--fg)]">
          Crafted With <span className="text-[var(--action)]">Fire</span> Since
          1998.
        </EaseHeading>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          {RESTAURANT.tagline} For nearly three decades, PaPa’s Pizza has been
          more than a restaurant—it is Gujrat’s late-night gathering table.
        </p>
      </section>

      {/* 02 / Philosophy */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[40dvh] grid-cols-1 gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 md:grid-cols-2 md:p-12">
          <div className="self-center">
            <p className="eyebrow-index">02 / The Hearth Standard</p>
            <h2 className="heading-chapter mt-3 text-[var(--fg)]">
              450°C Stone. 24-Hour Dough.
            </h2>
          </div>
          <p className="self-center text-base leading-relaxed text-[var(--fg-muted)]">
            Every dough ball is cold-fermented for 24 hours so the crust bakes
            light, blistered, and crisp—whether you order a classic Chicken
            Tikka, a Kabab Stuffer, or our signature Square Shape Pizza.
          </p>
        </div>
      </RevealSection>

      {/* 03 / Foundation Scroll-Story Cards + Sticky Signature Specialties Sidebar */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <p className="eyebrow-index">03 / Foundation Story</p>
            {TIMELINE.map((t) => (
              <article
                key={t.year}
                className="grid min-h-[40dvh] grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <img
                    src={t.image}
                    alt={t.title}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <span className="text-2xl font-extrabold text-[var(--action)]">
                    {t.year}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {t.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-6">
              <p className="eyebrow-index">Signature Specialties</p>
              <h3 className="mt-2 text-xl font-extrabold text-[var(--fg)]">
                What Built Our Name
              </h3>
              <ul className="mt-5 space-y-3">
                {SIGNATURES.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[var(--fg)]">
                        {s.name}
                      </p>
                      <p className="text-[11px] text-[var(--fg-muted)]">
                        {s.tag}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[var(--action)]">
                      {s.price}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/menu"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
              >
                Full Menu <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </RevealSection>

      {/* 04 / Hospitality Ethos */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[40dvh] flex-col justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">04 / People First</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
            Praised for Cooperative Staff & Fast Service
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
            Across 5,304+ Google reviews, guests consistently highlight our
            team’s hospitality, clean dining hall, and quick turnaround (typical
            visit 15 min to 1 hr).
          </p>
        </div>
      </RevealSection>

      {/* 05 / Late-Night Culture */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[40dvh] flex-col justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">05 / Open Until 2:30 AM</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Serving hot stone-hearth meals for families, students, and night
            owls near Jail Chowk.
          </p>
        </div>
      </RevealSection>

      {/* 06 / CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
        >
          Visit Us on Jinnah Rd <ArrowUpRight className="h-4 w-4" />
        </Link>
      </RevealSection>
    </div>
  );
}
