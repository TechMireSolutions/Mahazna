import Link from "next/link";
import { ArrowRight, BadgeCheck, Globe2, ShieldCheck } from "lucide-react";
import SplitText from "./animations/SplitText";
import BlurText from "./animations/BlurText";
import Magnet from "./animations/Magnet";
import { company, credibilityStats, images } from "@/data/mahaznaData";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      {/* Full-width background banner image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images.hero}
          alt="International container port and shipping terminal"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/50 bg-ink/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold backdrop-blur-sm sm:text-sm">
            <BadgeCheck className="h-4 w-4 shrink-0" />
            <span>FBR &amp; PSW Registered Import / Export House · Karachi, Pakistan</span>
          </div>

          <SplitText
            text="Global Trade, Built on Trust & Quality"
            className="mt-6 font-display text-4xl font-bold leading-[1.08] text-cream sm:text-5xl md:text-7xl"
          />

          <BlurText
            text="Exporting Pakistan’s finest textiles, non-woven bags, and commodities worldwide—while importing reliable machinery and essential goods from China."
            className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg md:text-xl"
            start={0.5}
          />

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnet>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-ink shadow-lg transition-colors hover:bg-cream sm:text-base"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnet>
            <Magnet>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border-2 border-cream/80 bg-ink/40 px-7 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-ink sm:text-base"
              >
                Contact Us
              </Link>
            </Magnet>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs text-cream/70 sm:text-sm">
            <Globe2 className="h-4 w-4 shrink-0 text-gold" />
            <span>{company.tagline}</span>
          </p>
        </div>

        {/* Bottom Corporate Metrics Bar */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-gold/25 bg-gold/20 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {credibilityStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-4 bg-ink/85 px-6 py-4 lg:block"
            >
              <p className="font-display text-xl font-bold text-gold md:text-2xl">
                {stat.value}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-cream/75 lg:mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 hidden items-center gap-2 text-xs text-cream/60 sm:flex">
          <ShieldCheck className="h-3.5 w-3.5 text-gold" />
          <span>Verified mills in Karachi, Faisalabad &amp; Lahore · Direct factory partners in Guangzhou, Yiwu, Ningbo &amp; Shanghai</span>
        </div>
      </div>
    </section>
  );
}
