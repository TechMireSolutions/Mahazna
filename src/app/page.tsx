import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Ship, Factory } from "lucide-react";
import Hero from "@/components/Hero";
import TrustComplianceSection from "@/components/TrustComplianceSection";
import QuickQuoteSection from "@/components/QuickQuoteSection";
import SpotlightCard from "@/components/animations/SpotlightCard";
import Magnet from "@/components/animations/Magnet";
import SafeTradeImage from "@/components/SafeTradeImage";
import Icon from "@/components/Icon";
import {
  categorySummaries,
  hubs,
  images,
  pillars,
} from "@/data/mahaznaData";

export default function Home() {
  const strip = [
    "FBR Registered",
    "PSW Registered",
    "Form-E Documentation",
    "Pre-Shipment Inspection",
    "Pakistan ↔ China Corridor",
    "FOB / CIF / CNF",
  ];

  return (
    <>
      <Hero />

      {/* Credential Marquee */}
      <section
        className="overflow-hidden border-y border-gold/25 bg-cream-2 py-3.5 text-ink"
        aria-label="Credentials"
      >
        <div className="marquee-track">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
            <span
              key={i}
              className="mx-8 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-charcoal"
            >
              {s}
              <span className="ml-16 text-gold-dark" aria-hidden>
                ◆
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* Quick Intro Section */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Karachi, Pakistan · Import, Export &amp; General Trading
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
              Your Strategic Partner in International Trade
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal">
              Based in Karachi, Pakistan, Mahazna International bridges global
              buyers with verified manufacturers. Whether you are sourcing
              export-grade textiles and eco-friendly packaging from Pakistan or
              importing industrial machinery and raw materials from China, we
              manage sourcing, quality control, and logistics under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-ink"
              >
                About Mahazna International <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-md border border-sand bg-ivory px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold-dark"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-xl border border-sand border-t-4 border-t-gold bg-ivory p-6 shadow-sm">
              <Ship className="h-7 w-7 text-gold-dark" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Pakistan Exports
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Export-grade textiles, non-woven bags, and agro/industrial
                commodities shipped worldwide.
              </p>
            </div>
            <div className="rounded-xl border border-sand border-t-4 border-t-ink bg-ivory p-6 shadow-sm sm:mt-6">
              <Factory className="h-7 w-7 text-gold-dark" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                China Imports
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                Vetted machinery, spare parts, raw materials, and commercial
                goods imported directly from China.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Trade Pillars */}
      <section className="border-y border-sand bg-cream-2 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Core Trade Pillars
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
              End-to-end execution across four pillars
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <SpotlightCard
                key={p.title}
                className="card-zoom flex flex-col border-t-4 border-t-gold"
              >
                <div className="relative">
                  <SafeTradeImage src={p.img} alt={p.title} className="h-44" />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-4 top-3 rounded bg-ink/80 px-2.5 py-1 text-xs font-bold text-gold backdrop-blur-sm">
                    {p.num} · {p.focusArea}
                  </span>
                  <Icon
                    name={p.icon}
                    className="absolute bottom-3 left-4 h-6 w-6 text-gold"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal">
                    {p.text}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Category Grid */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Product Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-5xl">
              Four core trade categories
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold-dark"
          >
            Browse full catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categorySummaries.map((cat) => (
            <SpotlightCard
              key={cat.title}
              className="card-zoom flex h-full flex-col"
            >
              <SafeTradeImage
                src={cat.img}
                alt={cat.title}
                className="h-52"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  {cat.corridor}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                  {cat.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal">
                  {cat.desc}
                </p>
                <Link
                  href={`/products?category=${encodeURIComponent(cat.category)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-dark"
                >
                  View products <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="bg-ink py-20 text-cream">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                <Globe2 className="h-4 w-4" /> Global Reach · Dual-Corridor Advantage
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
                Connecting Pakistan’s manufacturing to global markets &amp; China’s industry to Pakistan
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-cream/80 md:text-base">
                From our Karachi headquarters, we coordinate container exports to
                global buyers while managing verified factory procurement from
                China’s top manufacturing hubs.
              </p>
            </div>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-xl border border-gold/30">
            <SafeTradeImage
              src={images.corridor}
              alt="International maritime freight terminal connecting Pakistan and China"
              className="aspect-[16/7] min-h-64"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent"
              aria-hidden
            />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-2xl font-bold text-gold">
                  Karachi ↔ Global Ports &amp; Chinese Hubs
                </p>
                <p className="text-sm text-cream/85">
                  Single-point accountability from factory inspection to port clearance
                </p>
              </div>
              <Link
                href="/suppliers"
                className="rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-cream"
              >
                Explore Supplier Network
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[hubs.pakistan, hubs.china].map((hub) => (
              <div
                key={hub.title}
                className="rounded-xl border border-gold/25 bg-white/5 p-7 backdrop-blur-sm"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-gold">
                  {hub.badge}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-cream">
                  {hub.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  {hub.text}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-cream/90">
                  {hub.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {hub.cities.map((city) => (
                    <span
                      key={city}
                      className="rounded-full border border-gold/30 bg-ink/60 px-3.5 py-1 text-xs font-semibold text-gold"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustComplianceSection />
      <QuickQuoteSection />

      <section className="mx-auto max-w-4xl px-5 text-center">
        <h2 className="font-display text-3xl font-bold text-ink md:text-5xl">
          Have a sourcing inquiry or export requirement?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-charcoal">
          Share your product specifications, target volume, or machinery requirements and receive a prompt quotation from our Karachi trade desk.
        </p>
        <div className="mt-8">
          <Magnet>
            <Link
              href="/contact"
              className="inline-block rounded-md bg-gold px-8 py-4 font-semibold text-ink transition-colors hover:bg-gold-dark hover:text-white"
            >
              Contact Our Trade Desk
            </Link>
          </Magnet>
        </div>
      </section>
    </>
  );
}
