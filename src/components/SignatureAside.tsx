import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TOP_SELLING = [
  {
    name: "Crown Crust",
    price: "From Rs 1,410",
    tag: "Kabab Rim Signature",
    image: "/images/products/crown-crust-hero.jpg",
  },
  {
    name: "Square Pizza",
    price: "From Rs 750",
    tag: "Deep Pan Cut",
    image: "/images/products/square-pizza.jpg",
  },
  {
    name: "Spin Roll",
    price: "Rs 580",
    tag: "Oven Swirl",
    image: "/images/products/spin-rolls.jpg",
  },
  {
    name: "Crunchy Pasta",
    price: "Rs 750",
    tag: "Triple Cheese",
    image: "/images/products/crunchi-pasta.jpg",
  },
];

export function SignatureAside() {
  return (
    <aside className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-6">
      <p className="eyebrow-index">Top-Selling Signatures</p>
      <h3 className="mt-2 text-xl font-extrabold text-[var(--fg)]">
        Gujrat’s Favorites
      </h3>
      <ul className="mt-5 space-y-3">
        {TOP_SELLING.map((s) => (
          <li
            key={s.name}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-3 py-2.5"
          >
            <div className="flex items-center gap-3">
              <img
                src={s.image}
                alt={s.name}
                className="h-10 w-10 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-sm font-bold text-[var(--fg)]">{s.name}</p>
                <p className="text-[11px] text-[var(--fg-muted)]">{s.tag}</p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-[var(--action)]">
              {s.price}
            </span>
          </li>
        ))}
      </ul>
      <Link
        href="/menu"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)]"
      >
        Explore Full Menu <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </aside>
  );
}
