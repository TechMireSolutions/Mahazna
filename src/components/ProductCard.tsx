import Link from "next/link";
import SpotlightCard from "./animations/SpotlightCard";
import SafeTradeImage from "./SafeTradeImage";
import type { Product } from "@/data/mahaznaData";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <SpotlightCard className="card-zoom flex h-full flex-col overflow-hidden">
      <div className="relative">
        <SafeTradeImage src={p.img} alt={p.name} className="h-56" />
        <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
          {p.trade}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
          {p.categoryGroupLabel}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold text-ink">{p.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal">{p.desc}</p>
        <dl className="mt-4 divide-y divide-sand rounded-md border border-sand bg-cream text-xs sm:text-sm">
          {p.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 px-3 py-2">
              <dt className="shrink-0 font-semibold text-ink">{s.label}</dt>
              <dd className="text-right text-charcoal">{s.value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={`/contact?product=${encodeURIComponent(p.name)}&type=${encodeURIComponent(p.inquiryType)}`}
          className="mt-5 block rounded-md bg-gold py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-gold-dark hover:text-white"
        >
          Inquire Now
        </Link>
      </div>
    </SpotlightCard>
  );
}
