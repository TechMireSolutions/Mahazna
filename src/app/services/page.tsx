import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileCheck2,
  Globe2,
  PackageCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SafeTradeImage from "@/components/SafeTradeImage";
import SpotlightCard from "@/components/animations/SpotlightCard";
import { services } from "@/data/mahaznaData";

export const metadata: Metadata = { title: "Our Services" };

const serviceIcons = {
  Globe2,
  Factory,
  ClipboardCheck,
  FileCheck2,
  PackageCheck,
};

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Trade Lifecycle Solutions"
        title="Our Services"
        text="We go beyond buying and selling—we manage the complete trade lifecycle so your shipments arrive on time and on budget."
      />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <SpotlightCard
                key={s.title}
                className="card-zoom flex h-full flex-col overflow-hidden border-t-4 border-t-gold"
              >
                <div className="relative">
                  <SafeTradeImage src={s.img} alt={s.title} className="h-48" />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-4 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
                    {String(i + 1).padStart(2, "0")} · {s.tag}
                  </span>
                  <span className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gold text-ink shadow">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-2xl font-bold text-ink">
                    {s.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal">
                    {s.text}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-sand pt-4 text-xs font-medium text-ink">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            );
          })}

          {/* Dedicated 6th Action Block for balanced 3x2 grid */}
          <div className="flex flex-col justify-between rounded-xl border border-gold/40 bg-ink p-8 text-cream shadow-sm">
            <div>
              <span className="inline-block rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                Ready to Ship?
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-cream">
                Need a tailored export or China import plan?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Share your product specs, target Incoterms (FOB/CIF/CNF), or
                factory requirements with our Karachi trade desk.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-cream"
            >
              Request Trade Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
