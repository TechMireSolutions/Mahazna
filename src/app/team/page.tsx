import type { Metadata } from "next";
import { UserCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import SpotlightCard from "@/components/animations/SpotlightCard";
import { team } from "@/data/mahaznaData";

export const metadata: Metadata = { title: "Our Team" };

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Our Team"
        text="Mahazna International is driven by a dedicated leadership team combining decades of textile and manufacturing experience with modern global trade operations."
      />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <SpotlightCard
              key={m.name}
              className="flex h-full flex-col overflow-hidden border-t-4 border-t-gold"
            >
              {/* Clean Corporate Portrait Placeholder Frame */}
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden border-b border-sand bg-gradient-to-br from-ink via-[#22201C] to-ink px-6 text-center">
                <div
                  className="pointer-events-none absolute inset-3 rounded-lg border border-gold/30"
                  aria-hidden
                />
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-gold/10 font-display text-2xl font-bold tracking-wider text-gold shadow-inner">
                  {m.initials}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-cream/80">
                  <UserCheck className="h-3 w-3 text-gold" /> {m.department}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {m.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-gold-dark">
                  {m.role}
                </p>
                <div className="mt-4 border-t border-sand pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-charcoal/70">
                    Core Responsibilities
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                    {m.responsibilities}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </>
  );
}
