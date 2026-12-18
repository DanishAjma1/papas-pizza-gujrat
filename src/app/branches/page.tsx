import React from "react";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";
import { BranchRoadScroll } from "@/components/story/BranchRoadScroll";
import { SignatureAside } from "@/components/SignatureAside";

export default function BranchesPage() {
  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-index">01 / Regional Network</p>
        <EaseHeading className="heading-hero mt-3 text-[var(--fg)]">
          Five Stops. One <span className="text-[var(--action)]">Hearth.</span>
        </EaseHeading>
        <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)]">
          Follow the glowing hearth road from our 1998 Gujrat Jail Chowk
          flagship through Shadiwal, Kunjah, Mangowal, and all the way to
          Jhelum.
        </p>
      </section>

      {/* 02 / Shining Scroll-Progress Road Line Across All 5 Branches */}
      <BranchRoadScroll />

      {/* 03 / Stone-Hearth Video + Signature Aside */}
      <RevealSection className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
              <video
                src="/videos/pizza-oven.mp4"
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
