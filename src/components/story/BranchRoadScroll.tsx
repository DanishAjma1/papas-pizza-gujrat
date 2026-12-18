"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { MapPin, Phone, Clock, Truck } from "lucide-react";

const ROAD_BRANCHES = [
  {
    stop: "01",
    city: "Gujrat · Jail Chowk (Flagship)",
    badge: "Original Hearth Since 1998",
    address: "Jinnah Road, near Jail Chowk, Gharibpura, Gujrat",
    phone: "(053) 111 172 172",
    phoneHref: "tel:+9253111172172",
    hours: "Open Daily · Closes 2:30 AM",
    service: "4.7★ (5,304+ Reviews) · Dine-In, All You Can Eat & Takeaway",
  },
  {
    stop: "02",
    city: "Shadiwal Branch",
    badge: "Shadiwal Road",
    address: "Main Shadiwal Road (2 km off Hariawala Chowk towards Shadiwal)",
    phone: "+92 302 1278888",
    phoneHref: "tel:+923021278888",
    hours: "Open Daily · Late-Night Kitchen",
    service: "Full Stone-Hearth Menu, Crown Crust, Spin Rolls & Deals",
  },
  {
    stop: "03",
    city: "Kunjah Branch",
    badge: "Gujrat-Phalia Road",
    address: "Near Govt. Girls High School (GGHS), Mohalla Kattra, Kunjah",
    phone: "+92 300 2025700",
    phoneHref: "tel:+923002025700",
    hours: "Open Daily · Evening & Late-Night",
    service: "Family Dining Hall, Square Pizza, Crunchi Pasta & Takeaway",
  },
  {
    stop: "04",
    city: "Mangowal Hub",
    badge: "Sargodha Road Corridor",
    address: "Mangowal, Sargodha Road, Gujrat District",
    phone: "(053) 111 172 172",
    phoneHref: "tel:+9253111172172",
    hours: "Open Daily · Fast Regional Dispatch",
    service: "Hot Delivery & Pickup Coverage for Mangowal & Nearby Towns",
  },
  {
    stop: "05",
    city: "Jhelum Branch",
    badge: "Old G.T. Road",
    address: "Old G.T. Road, Machine Mohalla No. 2 & 3, Jhelum",
    phone: "0337-4881111 / 0337-4882222",
    phoneHref: "tel:+923374881111",
    hours: "Open Daily · Late-Night Service",
    service: "Free Home Delivery (Max 3 km, Min Order Rs 800) · Full Menu",
  },
];

export function BranchRoadScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  return (
    <section
      ref={containerRef}
      className="relative mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8"
      aria-label="PaPa's Pizza Regional Road Route"
    >
      <div className="mb-12">
        <p className="eyebrow-index">02 / Follow the Hearth Road</p>
        <h2 className="heading-chapter mt-2 text-[var(--fg)]">
          Gujrat to Jhelum. Every Stop Lit.
        </h2>
      </div>

      <div className="relative pl-10 sm:pl-16">
        {/* Base Road Track */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-3.5 w-[4px] rounded-full bg-[var(--surface-2)] sm:left-6"
        />

        {/* Dashed Highway Center Line */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-[15px] w-[2px] border-l border-dashed border-[var(--border-strong)] sm:left-[25px]"
        />

        {/* Shining Ember Scroll-Progress Road Beam */}
        <motion.div
          aria-hidden
          style={reduced ? undefined : { scaleY }}
          className="absolute top-0 bottom-0 left-3.5 w-[4px] origin-top rounded-full bg-[var(--action)] shadow-[0_0_18px_var(--action),0_0_34px_var(--action)] sm:left-6"
        />

        {/* Branch Stops Along the Road */}
        <div className="space-y-12">
          {ROAD_BRANCHES.map((b) => (
            <motion.article
              key={b.stop}
              initial={reduced ? undefined : { opacity: 0, x: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-6 sm:p-8"
            >
              {/* Shining Road Node Marker */}
              <span
                aria-hidden
                className="absolute top-8 -left-[34px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--action)] bg-[var(--bg)] shadow-[0_0_16px_var(--action)] sm:-left-[50px]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--action)]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow-index">
                  Stop {b.stop} · {b.badge}
                </span>
                <a
                  href={b.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--action)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
                >
                  <Phone className="h-3.5 w-3.5" /> {b.phone}
                </a>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-[var(--fg)] sm:text-3xl">
                {b.city}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-[var(--fg-muted)] sm:grid-cols-3">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                  <span>{b.address}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                  <span>{b.hours}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--action)]" />
                  <span>{b.service}</span>
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
