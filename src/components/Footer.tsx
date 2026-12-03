import Link from "next/link";
import { Mail, MapPin, Phone, Clock, MessageCircle, Globe2 } from "lucide-react";
import Logo from "./Logo";
import { company, footerQuickLinks } from "@/data/mahaznaData";

const waLink =
  "https://wa.me/923222548132?text=Hello%20Mahazna%20International%2C%20I%20would%20like%20to%20make%20an%20inquiry";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/30 bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" aria-label="Mahazna International home" className="inline-block">
            <Logo inverted />
          </Link>
          <p className="mt-5 font-display text-lg leading-snug text-gold">
            {company.tagline}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/80">
            {company.footerAbout}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1 text-xs font-medium text-gold">
            FBR &amp; Pakistan Single Window (PSW) Registered
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-lg font-semibold text-gold">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerQuickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-cream/80 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/team" className="text-cream/80 transition-colors hover:text-gold">
                Our Team
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-lg font-semibold text-gold">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm text-cream/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{company.address}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-gold">
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${company.phone}`} className="transition-colors hover:text-gold">
                {company.phone} (Phone / WhatsApp)
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{company.hours}</span>
            </li>
            <li className="flex gap-3">
              <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={company.url} className="transition-colors hover:text-gold">
                {company.web}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-xs text-cream/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cream"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Trade Desk: {company.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
