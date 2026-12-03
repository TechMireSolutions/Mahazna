import { BadgeCheck, FileCheck, Landmark, ClipboardCheck } from "lucide-react";
import SpotlightCard from "./animations/SpotlightCard";
import { compliance, credibilityStats } from "@/data/mahaznaData";

const icons = { BadgeCheck, FileCheck, Landmark, ClipboardCheck };

export default function TrustComplianceSection() {
  return (
    <section className="bg-cream-2 py-20" aria-labelledby="trust-heading">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="trust-heading" className="max-w-3xl font-display text-3xl font-bold md:text-5xl">Regulatory Compliance & Quality Assurance</h2>
        <p className="mt-4 max-w-2xl text-charcoal">Every order is documented, inspected and cleared the way customs, banks and buyers expect.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {compliance.map((c) => {
            const Icon = icons[c.icon as keyof typeof icons];
            return (
              <SpotlightCard key={c.title} className="border-t-4 border-t-gold p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-gold-tint"><Icon className="h-6 w-6 text-gold-dark" /></span>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{c.text}</p>
              </SpotlightCard>
            );
          })}
        </div>
        <dl className="mt-10 grid overflow-hidden rounded-lg bg-ink text-cream sm:grid-cols-2 lg:grid-cols-4">
          {credibilityStats.map((s) => (
            <div key={s.label} className="border-b border-cream/15 p-6 text-center last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <dd className="font-display text-2xl font-bold text-gold md:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-sm text-cream/80">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
