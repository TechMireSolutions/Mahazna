"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { company, navLinks } from "@/data/mahaznaData";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    const cleanPath = path === "/" ? "/" : path.replace(/\/$/, "");
    return href === "/" ? cleanPath === "/" : cleanPath.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-cream/90 backdrop-blur-md">
      <div className="hidden border-b border-cream/10 bg-ink text-xs text-cream/85 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">
          <p className="truncate font-medium tracking-wide text-gold">
            {company.tagline}
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              {company.email}
            </a>
            <a
              href={`tel:${company.phone}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5"
        aria-label="Main"
      >
        <Link href="/" aria-label="Mahazna International home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`border-b-2 py-1 text-sm font-medium transition-colors ${
                    active
                      ? "border-gold font-semibold text-ink"
                      : "border-transparent text-charcoal hover:border-gold-dark hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-gold-dark hover:text-white lg:inline-block"
        >
          Contact Us
        </Link>

        <button
          className="rounded-md border border-sand p-2 text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sand bg-cream px-5 pb-5 lg:hidden">
          <p className="border-b border-sand py-3 text-xs font-medium text-gold-dark">
            {company.tagline}
          </p>
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-sand py-3 text-sm font-medium ${
                    isActive(l.href) ? "font-semibold text-gold-dark" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-md bg-gold py-3 text-center text-sm font-semibold text-ink"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
