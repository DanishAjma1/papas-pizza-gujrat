import React from "react";
import { ShieldCheck, Phone, ArrowUpRight, Globe, Wrench, Sparkles } from "lucide-react";
import { EaseHeading } from "@/components/story/EaseHeading";
import { RevealSection } from "@/components/story/RevealSection";

export default function AdminContactPage() {
  return (
    <div className="pt-28 pb-24">
      {/* 01 / Hero */}
      <section className="mx-auto min-h-[40dvh] max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-1)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--action)]">
          <ShieldCheck className="h-4 w-4" /> Web Administration & Support
        </div>
        <EaseHeading className="heading-hero mt-4 text-[var(--fg)]">
          Zero Web <span className="text-[var(--action)]">Worries.</span>
          <br />
          I’ll Be There.
        </EaseHeading>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          You don’t need to worry about any kind of web-related issues, from
          making this full website live and managing menu/price updates to
          performance, hosting, and custom features, I’ve got you covered.
        </p>
      </section>

      {/* 02 / Direct Contact Card */}
      <RevealSection className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8">
            <p className="eyebrow-index">Developer & Admin</p>
            <h2 className="mt-3 text-2xl font-extrabold text-[var(--fg)]">
              Danish Ajmal Butt
            </h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Handle: <strong className="text-[var(--fg)]">@danishajmalnbutt</strong>
            </p>
          </div>

          <a
            href="tel:+923499342883"
            className="group rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 transition-colors hover:border-[var(--action)]"
          >
            <Phone className="h-6 w-6 text-[var(--action)]" />
            <h2 className="mt-4 text-xl font-extrabold text-[var(--fg)]">
              +92 349 9342883
            </h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              Tap to Call or WhatsApp directly
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/danishajmalnbutt"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 transition-colors hover:border-[var(--action)]"
          >
            <ArrowUpRight className="h-6 w-6 text-[var(--action)]" />
            <h2 className="mt-4 text-xl font-extrabold text-[var(--fg)]">
              LinkedIn Profile
            </h2>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              linkedin.com/in/danishajmalnbutt
            </p>
          </a>
        </div>
      </RevealSection>

      {/* 03 / What's Included */}
      <RevealSection className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Globe className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">Full Deployment</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Custom domain setup, SSL, fast static hosting, and 99.9% uptime.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Wrench className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">Ongoing Maintenance</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Instant menu, deal, and price updates whenever PaPa’s Pizza launches new items.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-1)] p-6">
            <Sparkles className="h-5 w-5 text-[var(--action)]" />
            <h3 className="mt-4 text-lg font-bold text-[var(--fg)]">Custom Features</h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Online ordering integration, WhatsApp order routing, and analytics.
            </p>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
