"use client";

import React, { useState } from "react";
import { Plus, Flame, Leaf } from "lucide-react";
import { MenuItem } from "@/data/restaurant";
import { useCart } from "@/components/CartContext";

export function MenuCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeSize = item.sizes?.[selectedIdx];
  const displayPrice = activeSize ? activeSize.price : item.price;

  const handleAdd = () => {
    addItem({
      ...item,
      id: activeSize ? `${item.id}-${activeSize.size}` : item.id,
      name: activeSize ? `${item.name} (${activeSize.size})` : item.name,
      price: displayPrice,
    });
  };

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6 transition-colors hover:border-[var(--border-strong)]">
      {/* Top-down spotlight cone */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in srgb, var(--fg) 12%, transparent), transparent 72%)",
        }}
      />

      <div className="relative z-10">
        <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--bg)]">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--fg-muted)]">
            {item.tag}
          </span>
          {item.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--action-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--action)]">
              <Flame className="h-3 w-3" /> Popular
            </span>
          )}
          {item.vegetarian && !item.popular && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
              <Leaf className="h-3 w-3" /> Veg
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[var(--fg)]">
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
          {item.description}
        </p>

        {item.sizes && item.sizes.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.sizes.map((s, idx) => (
              <button
                key={s.size}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  selectedIdx === idx
                    ? "bg-[var(--action)] text-[var(--action-fg)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {s.size} · {s.price}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
        <span className="text-lg font-extrabold text-[var(--fg)]">
          Rs {displayPrice.toLocaleString()}
        </span>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--action)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
    </article>
  );
}
