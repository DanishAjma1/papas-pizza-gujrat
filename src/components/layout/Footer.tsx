import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { RESTAURANT } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-1)] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--fg-muted)]">
              {RESTAURANT.tagline} Gujrat’s pioneer stone-hearth pizzeria on
              Jinnah Road, serving Crown Pizza, Square Cuts, Spin Rolls, and
              Crunchi Pasta until 2:30 AM.
            </p>
            <div className="mt-6 space-y-2 text-sm text-[var(--fg-muted)]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--action)]" />
                {RESTAURANT.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[var(--action)]" />
                <a href={RESTAURANT.phoneHref} className="hover:text-[var(--fg)]">
                  {RESTAURANT.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[var(--action)]" />
                {RESTAURANT.hours} · {RESTAURANT.priceRange}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow-index">Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--fg-muted)]">
                <li><Link href="/" className="hover:text-[var(--fg)]">Home</Link></li>
                <li><Link href="/menu" className="hover:text-[var(--fg)]">Full Menu</Link></li>
                <li><Link href="/story" className="hover:text-[var(--fg)]">Our Story</Link></li>
                <li><Link href="/deals" className="hover:text-[var(--fg)]">Deals & Catering</Link></li>
              </ul>
            </div>

            <div>
              <p className="eyebrow-index">Community</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--fg-muted)]">
                <li><Link href="/reviews" className="hover:text-[var(--fg)]">5,304+ Reviews</Link></li>
                <li><Link href="/contact" className="hover:text-[var(--fg)]">Visit & Directions</Link></li>
                <li>
                  <a href={RESTAURANT.phoneHref} className="hover:text-[var(--fg)]">
                    Call Kitchen
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow-index">Quick Action</p>
              <p className="mt-4 text-sm text-[var(--fg-muted)]">
                Craving late-night stone-hearth pizza?
              </p>
              <a
                href={RESTAURANT.phoneHref}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--action)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
              >
                Order Now <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Wordmark */}
        <div className="mt-16 border-t border-[var(--border-subtle)] pt-8">
          <p className="select-none text-center font-extrabold tracking-tighter text-[color-mix(in_srgb,var(--fg)_10%,transparent)] text-[clamp(3.2rem,13vw,11rem)] leading-none">
            PAPA’S PIZZA
          </p>
          <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-[var(--fg-muted)] sm:flex-row">
            <span>© {new Date().getFullYear()} {RESTAURANT.fullName}. All rights reserved.</span>
            <span>4.7★ · 5,304+ Google Reviews · Jinnah Rd, Gujrat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
