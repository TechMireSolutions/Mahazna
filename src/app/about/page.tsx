import type { Metadata } from "next";
import {
  ShieldCheck,
  Network,
  ClipboardCheck,
  Layers,
  Target,
  Eye,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SafeTradeImage from "@/components/SafeTradeImage";
import SpotlightCard from "@/components/animations/SpotlightCard";
import TrustComplianceSection from "@/components/TrustComplianceSection";
import { images, whyChooseUs } from "@/data/mahaznaData";

export const metadata: Metadata = { title: "About Us" };

const icons = {
  Network,
  ClipboardCheck,
  ShieldCheck,
  Layers,
};

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Mahazna International"
        text="Connecting Pakistan’s Manufacturing to Global Markets & Sourcing Quality from China."
      />

      {/* Company Overview (2-column: text left, imagery right) */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div className="space-y-5 text-base leading-relaxed text-charcoal sm:text-lg">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
            Company Overview
          </p>
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
            Dual-corridor trade expertise headquartered in Karachi
          </h2>
          <p>
            Mahazna International is a dynamic import, export, and general
            trading enterprise headquartered in Karachi, Pakistan. Built on a
            foundation of integrity, market expertise, and multi-generational
            commitment, we serve B2B buyers, wholesalers, and industrial clients
            across the globe.
          </p>
          <p>
            Our dual-corridor model gives our clients a distinct advantage: we
            export high-demand Pakistani products—including textiles,
            eco-friendly non-woven bags, and essential commodities—to
            international markets, while maintaining a strong procurement
            network in China to import machinery and commercial goods into
            Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SafeTradeImage
            src={images.about}
            alt="Pakistani textile rolls and export fabrics"
            label="Textile Manufacturing"
            className="aspect-[3/4] rounded-xl border border-sand shadow-sm"
          />
          <SafeTradeImage
            src={images.corridor}
            alt="International container port shipping operations"
            label="Global Maritime Logistics"
            className="mt-10 aspect-[3/4] rounded-xl border border-sand shadow-sm"
          />
        </div>
      </section>

      {/* Strategic Foundation: Mission & Vision */}
      <section className="border-y border-sand bg-cream-2 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Strategic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Our Mission",
                icon: Target,
                text: "To deliver reliable, cost-effective, and transparent import/export solutions that empower our global buyers and local industrial partners to grow with confidence.",
              },
              {
                title: "Our Vision",
                icon: Eye,
                text: "To become a recognized name in international trade by combining Pakistan’s manufacturing strength with China’s industrial innovation.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-sand border-t-4 border-t-gold bg-ivory p-8 shadow-sm"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-gold/40 bg-gold-tint">
                  <c.icon className="h-6 w-6 text-gold-dark" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                  {c.title}
                </h3>
                <p className="mt-3 leading-relaxed text-charcoal">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
          Our Advantage
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink md:text-5xl">
          Why Choose Us
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((w) => {
            const ItemIcon = icons[w.icon];
            return (
              <SpotlightCard key={w.title} className="border-t-4 border-t-gold p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold-tint">
                  <ItemIcon className="h-6 w-6 text-gold-dark" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {w.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  {w.text}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <TrustComplianceSection />
    </>
  );
}
