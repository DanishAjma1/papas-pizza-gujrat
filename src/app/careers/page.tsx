"use client";

import React, { useState } from "react";
import { Briefcase, Clock, Flame, HeartHandshake, CheckCircle2 } from "lucide-react";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { SignatureAside } from "@/components/SignatureAside";

const ROLES = [
  {
    title: "Stone-Hearth Pizzaiolo",
    type: "Full-Time · Jinnah Rd, Gujrat",
    shift: "4:00 PM - 2:30 AM",
    desc: "Hand-stretch 24-hour fermented dough, craft Crown Crust & Square Pizzas, and manage our 450°C stone hearth.",
  },
  {
    title: "Zinger & Fried Corner Chef",
    type: "Full-Time · Jinnah Rd, Gujrat",
    shift: "3:00 PM - 2:00 AM",
    desc: "Prepare crispy hand-breaded Zinger fillets, Tower Burgers, Hot Wings, and Spin Rolls to order.",
  },
  {
    title: "Front-of-House & Floor Host",
    type: "Full-Time · Dining Hall",
    shift: "1:00 PM - 11:00 PM",
    desc: "Deliver the cooperative, warm hospitality praised across 5,304+ Google reviews.",
  },
  {
    title: "Late-Night Delivery Rider",
    type: "Full-Time / Part-Time",
    shift: "6:00 PM - 2:30 AM",
    desc: "Fast, safe delivery across Gharibpura, Jail Chowk, and surrounding Gujrat sectors.",
  },
];

export default function CareersPage() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Careers at PaPa’s</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Join the <span className="text-[var(--action)]">Hearth</span> Team.
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Since 1998, our reputation on Jinnah Road has been built by people who
          care about craft, speed, and genuine hospitality.
        </p>
      </section>

      {/* 02 / Why Work Here */}
      <RevealSection className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Flame className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Learn Real Craft</h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Master 24-hour dough fermentation, stone-hearth baking, and high-volume kitchen prep.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <HeartHandshake className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Team Culture</h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Cooperative floor & kitchen teams with staff meals and performance bonuses.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
          <Clock className="h-5 w-5 text-[var(--action)]" />
          <h2 className="mt-4 text-lg font-bold text-[var(--fg)]">Flexible Shifts</h2>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Day, evening, and late-night shifts until 2:30 AM with reliable weekly schedules.
          </p>
        </div>
      </RevealSection>

      {/* 03 / Open Positions */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">03 / Open Roles</p>
        <h2 className="heading-chapter mt-2 text-[var(--fg)]">Current Openings.</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROLES.map((r) => (
            <article
              key={r.title}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--action)]">
                    {r.type}
                  </span>
                  <Briefcase className="h-4 w-4 text-[var(--fg-muted)]" />
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-[var(--fg)]">{r.title}</h3>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{r.desc}</p>
              </div>
              <p className="mt-5 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--fg-muted)]">
                Shift: <strong className="text-[var(--fg)]">{r.shift}</strong>
              </p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* 04 / Kitchen Video + Signature Aside */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] lg:col-span-8">
            <video
              src="/videos/chef-kitchen.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video w-full object-cover"
            />
          </div>
          <div className="lg:col-span-4">
            <SignatureAside />
          </div>
        </div>
      </RevealSection>

      {/* 05 / Quick Application Form */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-8 sm:p-12">
          <p className="eyebrow-index">04 / Apply Now</p>
          <h2 className="heading-chapter mt-2 text-[var(--fg)]">Send Your Details.</h2>
          {applied ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[var(--action)] bg-[var(--action-soft)] p-6">
              <CheckCircle2 className="h-5 w-5 text-[var(--action)]" />
              <p className="text-sm font-bold text-[var(--fg)]">
                Application received! Our Jinnah Road manager will reach out shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setApplied(true);
              }}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Full Name"
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
              <input
                required
                type="tel"
                placeholder="Phone Number"
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--action)] focus:outline-none"
              />
              <select
                className="sm:col-span-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] focus:border-[var(--action)] focus:outline-none"
                defaultValue="Stone-Hearth Pizzaiolo"
              >
                {ROLES.map((r) => (
                  <option key={r.title} value={r.title}>
                    {r.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="sm:col-span-2 rounded-full bg-[var(--action)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)]"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </RevealSection>
    </div>
  );
}
