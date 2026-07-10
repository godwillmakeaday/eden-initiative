"use client";

import { useState } from "react";
import { brand, navLinks } from "@/lib/data";
import { LeafMark } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-canopy/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-shell items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-leaf-a bg-canopy text-fern">
            <LeafMark className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-canopy">
              EDEN INITIATIVE
            </span>
            <span className="hidden text-[11px] font-medium text-bark sm:block">
              {brand.tagline}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-leaf"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-paper shadow-card transition-all hover:-translate-y-0.5 hover:bg-sprout hover:shadow-lift"
          >
            Join the Mission
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-canopy/15 text-canopy lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-canopy/10 bg-paper px-5 pb-6 pt-3 lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink/85 hover:bg-moss hover:text-canopy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#join"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-leaf px-5 py-3 text-center text-sm font-semibold text-paper"
          >
            Join the Mission
          </a>
        </nav>
      )}
    </header>
  );
}
