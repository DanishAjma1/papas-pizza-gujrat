"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Phone,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/components/CartContext";
import { RESTAURANT } from "@/data/restaurant";

const PRIMARY_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/deals", label: "Deals" },
  { href: "/contact", label: "Visit" },
];

const EXPLORE_DROPDOWN = [
  { href: "/story", label: "Our Story" },
  { href: "/branches", label: "Branches" },
  { href: "/careers", label: "Careers" },
  { href: "/reviews", label: "Reviews" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimer.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const {
    entries,
    isOpen,
    openCart,
    closeCart,
    updateQty,
    clearCart,
    totalItems,
    subtotal,
  } = useCart();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (y > 100 && y > lastY.current) {
        setHiddenOnScroll(true);
      } else {
        setHiddenOnScroll(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Compact Floating Logo Pill when Navbar Auto-Hides on Scroll Down */}
      <div
        className={`fixed top-3 left-4 z-40 transition-all duration-300 ${
          hiddenOnScroll
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <Link
          href="/"
          aria-label="PaPa's Pizza Gujrat Home"
          className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] px-3.5 py-2 backdrop-blur-md"
        >
          <BrandLogo />
        </Link>
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          hiddenOnScroll
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        } ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" aria-label="PaPa's Pizza Gujrat Home">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-[var(--action)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Dropdown Listing with Seamless Hover Bridge */}
            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                Explore{" "}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[var(--action)]" : ""
                  }`}
                />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 z-50 pt-1">
                  <div className="w-48 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-2 shadow-2xl backdrop-blur-md">
                    {EXPLORE_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                          pathname === item.href
                            ? "bg-[var(--action-soft)] font-bold text-[var(--action)]"
                            : "text-[var(--fg-muted)] hover:bg-[var(--bg)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Side: Justify-Around Centered Actions */}
          <div className="flex items-center justify-around gap-3">
            <a
              href={RESTAURANT.phoneHref}
              className="hidden items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--action)]" />
              {RESTAURANT.phone}
            </a>

            <button
              onClick={openCart}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--action)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
              aria-label={`Open order bag with ${totalItems} items`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({totalItems})</span>
            </button>

            <Link
              href="/admin"
              title="Web Administration & Support"
              aria-label="Web Administration & Support"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                pathname === "/admin"
                  ? "border-[var(--action)] text-[var(--action)]"
                  : "border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)] md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scroll-Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-[var(--action)]"
        />

        {/* Top-Right Little Action Sidebar Attached Right Below Navbar (5px gap) */}
        <div className="mx-auto flex max-w-7xl justify-end px-4 sm:px-6 lg:px-8">
          <div className="mt-[5px] hidden items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--surface-1)_90%,transparent)] px-3 py-1 text-[11px] text-[var(--fg-muted)] backdrop-blur-md sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--action)]" />
            <span>{RESTAURANT.hours}</span>
            <span className="text-[var(--border-strong)]">·</span>
            <Link href="/branches" className="hover:text-[var(--fg)]">
              Gujrat & Jhelum
            </Link>
            <span className="text-[var(--border-strong)]">·</span>
            <Link href="/careers" className="hover:text-[var(--fg)]">
              Hiring
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <BrandLogo />
              <button
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {[...PRIMARY_LINKS, ...EXPLORE_DROPDOWN, { href: "/admin", label: "Web Admin" }].map(
                (link, idx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 text-2xl font-extrabold tracking-tight text-[var(--fg)]"
                  >
                    <span className="text-xs font-bold text-[var(--action)]">
                      0{idx + 1}
                    </span>
                    <span
                      className={
                        pathname === link.href ? "text-[var(--action)]" : ""
                      }
                    >
                      {link.label}
                    </span>
                  </Link>
                )
              )}
            </nav>

            <div className="border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--fg-muted)]">
              <p>{RESTAURANT.address}</p>
              <p className="mt-1 font-semibold text-[var(--fg)]">
                {RESTAURANT.phone}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Order Bag Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--surface-1)] p-6"
              aria-label="Order Bag"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="eyebrow-index">Your Order</p>
                  <h2 className="text-xl font-bold text-[var(--fg)]">
                    PaPa’s Bag ({totalItems})
                  </h2>
                </div>
                <button
                  onClick={closeCart}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)]"
                  aria-label="Close bag"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6">
                {orderPlaced ? (
                  <div className="rounded-xl border border-[var(--action)] bg-[var(--action-soft)] p-6 text-center">
                    <p className="eyebrow-index">Order Request Ready</p>
                    <h3 className="mt-2 text-2xl font-extrabold text-[var(--fg)]">
                      Call to Confirm
                    </h3>
                    <p className="mt-2 text-sm text-[var(--fg-muted)]">
                      Tap below to place this order directly with our Jinnah
                      Road kitchen (Open until 2:30 AM).
                    </p>
                    <a
                      href={RESTAURANT.phoneHref}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-fg)]"
                    >
                      <Phone className="h-4 w-4" />
                      Call {RESTAURANT.phone}
                    </a>
                    <button
                      onClick={() => {
                        setOrderPlaced(false);
                        clearCart();
                        closeCart();
                      }}
                      className="mt-3 text-xs text-[var(--fg-muted)] underline"
                    >
                      Done
                    </button>
                  </div>
                ) : entries.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag className="h-10 w-10 text-[var(--fg-muted)]" />
                    <p className="mt-3 text-base font-semibold text-[var(--fg)]">
                      Your bag is empty
                    </p>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">
                      Add Crown Pizza, Spin Rolls, or Crunchi Pasta from the
                      menu.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {entries.map(({ item, qty }) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] p-4"
                      >
                        <div>
                          <p className="font-semibold text-[var(--fg)]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[var(--fg-muted)]">
                            Rs {item.price.toLocaleString()} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)]"
                            aria-label={`Decrease ${item.name}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-sm font-bold">
                            {qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)]"
                            aria-label={`Increase ${item.name}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {entries.length > 0 && !orderPlaced && (
                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--fg-muted)]">
                      Estimated Total
                    </span>
                    <span className="text-xl font-extrabold text-[var(--fg)]">
                      Rs {subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={clearCart}
                      className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] p-3 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      aria-label="Clear bag"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setOrderPlaced(true)}
                      className="flex-1 rounded-full bg-[var(--action)] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[var(--action-fg)] transition-colors hover:bg-[var(--action-hover)]"
                    >
                      Proceed to Order
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
