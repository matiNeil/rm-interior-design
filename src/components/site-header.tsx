"use client";

import Link from "next/link";
import { useState } from "react";
import { brand } from "@/lib/site-data";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Portfolio" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ivory/90 backdrop-blur">
      <div className="section flex h-20 items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl tracking-wide text-charcoal"
          onClick={() => setOpen(false)}
        >
          {brand.shortName}
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-widest-plus text-charcoal-soft transition-colors hover:text-bronze"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full border border-charcoal px-6 py-2.5 text-sm uppercase tracking-widest-plus transition-colors hover:border-bronze hover:text-bronze md:inline-block"
        >
          Book a Consultation
        </Link>

        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-charcoal transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-charcoal transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="section flex flex-col gap-1 border-t border-line/70 pb-6 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-sm uppercase tracking-widest-plus text-charcoal-soft"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 inline-block rounded-full border border-charcoal px-6 py-2.5 text-center text-sm uppercase tracking-widest-plus"
            onClick={() => setOpen(false)}
          >
            Book a Consultation
          </Link>
        </nav>
      )}
    </header>
  );
}
