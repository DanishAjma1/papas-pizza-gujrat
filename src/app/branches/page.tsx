import React from "react";
import { MapPin, Phone, Clock, Truck } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { SignatureAside } from "@/components/SignatureAside";

const BRANCHES = [
  {
    name: "Gujrat Flagship (Since 1998)",
    address: RESTAURANT.address,
    phone: RESTAURANT.phone,
    phoneHref: RESTAURANT.phoneHref,
    hours: RESTAURANT.hours,
    delivery: "Dine-In · Takeaway · Late-Night Hearth",
    highlight: "4.7★ (5,304+ Reviews) · Near Jail Chowk",
  },
  {
    name: "Jhelum Branch",
    address: "Gujrat PaPa’s Pizza — Jhelum",
    phone: "0337-4881111 / 0337-4882222",
    phoneHref: "tel:+923374881111",
    hours: "Open Daily · Late-Night Service",
    delivery: "Free Home Delivery (Max 3 km · Min Order Rs 800)",
    highlight: "Full Menu · Square Pizza · PaPa’s Deals",
  },
];

export default function BranchesPage() {
  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Our Branches</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Two Cities. One <span className="text-[var(--action)]">Hearth.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          From our original 1998 stone-hearth kitchen on Jinnah Road, Gujrat to
          our Jhelum branch—same recipes, same Crown Crust, same warmth.
        </p>
      </section>

      {/* 02 / Branch Cards */}
      <RevealSection className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {BRANCHES.map((b) => (
          <article
            key={b.name}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8"
          >
            <div>
              <span className="eyebrow-index">{b.highlight}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-[var(--fg)]">
                {b.name}
              </h2>
              <div className="mt-6 space-y-3 text-sm text-[var(--fg-muted)]">
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[var(--action)]" />
                  {b.address}
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[var(--action)]" />
                  {b.hours}
                </p>
                <p className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 text-[var(--action)]" />
                  {b.delivery}
                </p>
              </div>
            </div>

            <a
              href={b.phoneHref}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--action)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
            >
              <Phone className="h-3.5 w-3.5" /> Call {b.phone}
            </a>
          </article>
        ))}
      </RevealSection>

      {/* 03 / Stone-Hearth Video + Signature Aside */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
              <video
                src="/videos/pizzaInTandoor.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full object-cover"
              />
              <div className="p-8">
                <p className="eyebrow-index">03 / Consistent Across Every Table</p>
                <h2 className="heading-chapter mt-2 text-[var(--fg)]">
                  Free Home Delivery (Up to 3 km)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  Minimum order Rs 800 for free home delivery. Dine-in guests
                  enjoy All-You-Can-Eat sessions, Happy-Hour food, and
                  vegetarian options until 2:30 AM.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <SignatureAside />
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
