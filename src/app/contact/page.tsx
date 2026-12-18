"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  ArrowUpRight,
  Navigation,
  Users,
  Utensils,
} from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { SignatureAside } from "@/components/SignatureAside";

const FAQS = [
  {
    q: "What are your opening hours?",
    a: "We are open daily and serve hot stone-hearth pizzas, pasta, and burgers until 2:30 AM.",
  },
  {
    q: "Where is PaPa’s Pizza located in Gujrat?",
    a: "Jinnah Rd, near Jail Chowk, Gharibpura, Gujrat.",
  },
  {
    q: "Do you have vegetarian options and deals?",
    a: "Yes, our Cheese Lover 3-cheese pizza, Vegetable Pizza, and Deals (like Deal 1: Small Pizza + Creamy Pasta) are available daily alongside All-You-Can-Eat and Happy-Hour options.",
  },
  {
    q: "Is there usually a wait?",
    a: `${RESTAURANT.visitStats.peakWait}. People typically spend ${RESTAURANT.visitStats.typicalStay} here.`,
  },
];

const HOURS_LABELS = ["1p", "3p", "5p", "7p", "8p", "9p", "11p", "1a", "2a"];

const POPULAR_TIMES: Record<string, { bars: number[]; note: string }> = {
  Mon: { bars: [25, 32, 45, 68, 82, 85, 65, 42, 24], note: "Calm early evening, steady late-night crowd" },
  Tue: { bars: [22, 30, 42, 64, 78, 80, 62, 38, 22], note: "Usually no wait all evening" },
  Wed: { bars: [26, 35, 48, 70, 84, 88, 68, 45, 28], note: "Steady midweek family & student tables" },
  Thu: { bars: [28, 38, 52, 75, 88, 92, 72, 50, 32], note: "Lively pre-weekend dinner rush 8 PM to 11 PM" },
  Fri: { bars: [35, 46, 62, 86, 96, 100, 84, 62, 40], note: "Peak dinner 8 PM to 11 PM (up to 30 min wait)" },
  Sat: { bars: [38, 50, 66, 88, 98, 100, 88, 68, 44], note: "Busiest family night on Jinnah Road" },
  Sun: { bars: [34, 48, 64, 85, 95, 96, 78, 52, 30], note: "Popular Sunday family feasts & deals" },
};

const DAYS = Object.keys(POPULAR_TIMES);

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDay, setActiveDay] = useState<string>("Fri");

  const dayData = POPULAR_TIMES[activeDay];

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Visit & Concierge</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Find Us on <span className="text-[var(--action)]">Jinnah Rd.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Near Jail Chowk, Gharibpura, Gujrat. Open late until 2:30 AM for
          dine-in family halls, takeaway pickup, and regional delivery.
        </p>
      </section>

      {/* 02 / Location & Busy-Hours Info */}
      <section className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <MapPin className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Address</h2>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.address}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Clock className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">
            Hours & Stay
          </h2>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.hours} · Typical visit {RESTAURANT.visitStats.typicalStay}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Phone className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">
            Direct Line
          </h2>
          <a
            href={RESTAURANT.phoneHref}
            className="mt-1 inline-block text-sm font-semibold text-[var(--action)]"
          >
            {RESTAURANT.phone}
          </a>
        </div>
      </section>

      {/* 03 / Visit & Dining Scroll-Story Cards + Signature Aside */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <p className="eyebrow-index">03 / The Visit Experience</p>
            <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
              <video
                src="/videos/restaurant-dining.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full object-cover"
              />
            </div>
            <article className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
              <span className="eyebrow-index">01 · Landmark</span>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                Right Near Jail Chowk, Gharibpura
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Easy access from anywhere in Gujrat with dedicated family
                seating and quick takeaway pickup.
              </p>
            </article>
            <article className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
              <span className="eyebrow-index">02 · Late-Night Hearth</span>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                Hot Stone-Oven Service Until 2:30 AM
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Whether it’s a family dinner or a 1:30 AM craving, the full
                menu is fired fresh to order.
              </p>
            </article>
            <article className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
              <span className="eyebrow-index">03 · Hospitality</span>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                Cooperative Staff · Usually No Wait
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                {RESTAURANT.visitStats.peakWait}. Typical visit{" "}
                {RESTAURANT.visitStats.typicalStay}.
              </p>
            </article>
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <SignatureAside />
          </div>
        </div>
      </RevealSection>

      {/* 04 / Interactive Table / Catering Inquiry Form */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">04 / Table or Event Inquiry</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">
            Reserve a Table.
          </h2>
          {submitted ? (
            <div className="mt-6 rounded-2xl border border-[var(--action)] bg-[var(--action-soft)] p-6">
              <p className="font-bold text-[var(--fg)]">
                Request noted! For instant confirmation, call {RESTAURANT.phone}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your Name"
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
              <input
                required
                type="tel"
                placeholder="Phone Number"
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Party size, preferred time, or Deal request..."
                className="sm:col-span-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
              <button
                type="submit"
                className="sm:col-span-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </RevealSection>

      {/* 05 / Interactive Popular Times Chart */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="min-h-[40dvh] rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-index">05 / Popular Times</p>
              <h2 className="heading-chapter mt-2 text-[var(--fg)]">
                Plan Your Visit.
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                {dayData.note} · Typical stay {RESTAURANT.visitStats.typicalStay}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setActiveDay(day)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeDay === day
                      ? "bg-[var(--action)] text-[var(--action-fg)]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid h-48 grid-cols-9 items-end gap-2 sm:gap-4">
            {dayData.bars.map((val, idx) => {
              const isPeak = val >= 85;
              return (
                <div key={HOURS_LABELS[idx]} className="flex h-full flex-col items-center justify-end gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isPeak ? "bg-[var(--action)]" : "bg-[var(--surface-2)]"
                      }`}
                      style={{ height: `${val}%` }}
                      title={`${HOURS_LABELS[idx]}: ${val}% busy`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--fg-muted)]">
                    {HOURS_LABELS[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* 06 / Split Directions & Neighborhood Card */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[40dvh] grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-index">06 / Landmarks & Directions</p>
            <h2 className="heading-chapter mt-2 text-[var(--fg)]">
              Easy to Spot on Jinnah Road.
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-[var(--fg-muted)]">
              <li className="flex items-start gap-2.5">
                <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                <span>200m from Jail Chowk intersection in Gharibpura, Gujrat.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                <span>Separate family dining hall & quick takeaway counter.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                <span>Street-front parking & late-night kitchen lit until 2:30 AM.</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--fg-muted)]">
              GPS & Navigation
            </p>
            <p className="text-lg font-extrabold text-[var(--fg)]">
              {RESTAURANT.address}
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Gujrat+Papas+Pizza+Jinnah+Rd+Jail+Chowk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
            >
              Open Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </RevealSection>

      {/* 07 / Service & Dining Breakdown + FAQ */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">07 / Dining Modes & FAQ</p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Utensils className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">
              All You Can Eat
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Dine-in unlimited sessions featuring rotating stone-hearth pizzas and pasta sides.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Clock className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">
              Happy-Hour & Vegetarian
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Afternoon specials plus dedicated Cheese Lover and Vegetable Pizza options.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Users className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">
              {RESTAURANT.pricePerPerson}
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Reported by 214+ guests. Solo combos from Rs 1,450 and family feasts from Rs 3,540.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={f.q}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)]"
              >
                <button
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[var(--fg)]"
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--action)] transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open && (
                  <p className="px-5 pb-5 text-sm text-[var(--fg-muted)]">
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </RevealSection>

      {/* 08 / One-Tap Call & Branches CTA */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="eyebrow-index">08 / Order or Reserve</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[var(--fg)] sm:text-3xl">
              Call {RESTAURANT.phone} Until 2:30 AM
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3.5 text-sm font-semibold text-[var(--fg)]"
            >
              View All 5 Branches <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
