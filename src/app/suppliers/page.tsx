import type { Metadata } from "next";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import SafeTradeImage from "@/components/SafeTradeImage";
import { company, hubs } from "@/data/mahaznaData";

export const metadata: Metadata = { title: "Our Suppliers" };

export default function Suppliers() {
  return (
    <>
      <PageHero
        eyebrow="Regional Supply Networks"
        title="Our Supplier Network"
        text="Strong trade depends on reliable partners. We work exclusively with vetted manufacturers and suppliers who share our commitment to quality, ethical practices, and timely delivery."
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-2">
        {[hubs.pakistan, hubs.china].map((h) => (
          <article
            key={h.title}
            className="flex flex-col overflow-hidden rounded-xl border border-sand border-t-4 border-t-gold bg-ivory shadow-sm"
          >
            <SafeTradeImage src={h.img} alt={h.title} className="aspect-[16/9]" />
            <div className="flex flex-1 flex-col p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                {h.badge}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">
                {h.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                {h.text}
              </p>

              <ul className="mt-5 space-y-3 border-t border-sand pt-5 text-sm leading-relaxed text-charcoal">
                {h.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/70">
                  Key Manufacturing &amp; Sourcing Hubs
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-3">
                  {h.cities.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-2 rounded-md border border-sand bg-cream px-4 py-2.5 text-sm font-semibold text-ink"
                    >
                      <MapPin className="h-4 w-4 shrink-0 text-gold-dark" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-ink py-16 text-center text-cream">
        <div className="mx-auto max-w-3xl px-5">
          <span className="inline-block rounded-full border border-gold/40 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
            Become a Supplier
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
            Partner With Mahazna International
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/85">
            Interested in partnering with Mahazna International? Send your
            company profile and product catalog to{" "}
            <a
              href={`mailto:${company.email}`}
              className="font-semibold text-gold underline decoration-gold/50 underline-offset-4"
            >
              {company.email}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${company.email}?subject=Supplier%20Partnership%20Profile`}
              className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-cream"
            >
              <Mail className="h-4 w-4" /> Send Profile to {company.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
