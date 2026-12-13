import React from "react";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Preserved Wood-Fired Crest Emblem */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          stroke="var(--fg)"
          strokeWidth="1.5"
        />
        <path
          d="M20 6L31 30H9L20 6Z"
          stroke="var(--action)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="18" r="2.2" fill="var(--fg)" />
        <circle cx="16.5" cy="24.5" r="1.8" fill="var(--action)" />
        <circle cx="23.5" cy="24.5" r="1.8" fill="var(--fg)" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight text-[var(--fg)]">
          PaPa’s <span className="text-[var(--action)]">Pizza</span>
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          Gujrat · Est. 1998
        </span>
      </div>
    </div>
  );
}
