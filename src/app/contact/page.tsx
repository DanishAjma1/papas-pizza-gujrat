"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, ChevronDown } from "lucide-react";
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
    a: "Yes—our Cheese Lover 3-cheese pizza, Marinara Pasta, and Deals (like Deal 1: Small Pizza + Creamy Pasta) are available daily alongside All-You-Can-Eat and Happy-Hour options.",
  },
  {
    q: "Is there usually a wait?",
    a: `${RESTAURANT.visitStats.peakWait}. People typically spend ${RESTAURANT.visitStats.typicalStay} here.`,
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Visit & Specialties</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Find Us on <span className="text-[var(--action)]">Jinnah Rd.</span>
        </EaseHeading>
      </section>

      {/* 02 / Location & Busy-Hours Info */}
      <section className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <MapPin className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Address</h2>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.address}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Clock className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Hours & Stay</h2>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.hours} · Typical visit {RESTAURANT.visitStats.typicalStay}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Phone className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Direct Line</h2>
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
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">03 / Table or Event Inquiry</p>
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
      </section>

      {/* 04 / Interactive FAQ Accordion */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">04 / Frequently Asked</p>
        <div className="mt-6 space-y-3">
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
      </section>

      {/* 05 / Peak Hours Guide */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">05 / Peak Hours</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.visitStats.peakWait}. Late-night hours run smoothly until 2:30 AM.
          </p>
        </div>
      </section>

      {/* 06 / Landmark Directions */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">06 / Landmark</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Located on Jinnah Rd, right near Jail Chowk in Gharibpura, Gujrat.
          </p>
        </div>
      </section>

      {/* 07 / Pricing & Dining */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8">
          <p className="eyebrow-index">07 / Dining Range</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            {RESTAURANT.pricePerPerson} · All You Can Eat · Happy-Hour Food · Vegetarian Options.
          </p>
        </div>
      </section>

      {/* 08 / One-Tap Call CTA */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <a
          href={RESTAURANT.phoneHref}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
        >
          <Phone className="h-4 w-4" /> Call {RESTAURANT.phone}
        </a>
      </section>
    </div>
  );
}
