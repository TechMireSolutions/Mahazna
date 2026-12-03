"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/mahaznaData";

export default function ProductGrid() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const validInitial =
    initialParam && categories.includes(initialParam as (typeof categories)[number])
      ? initialParam
      : "All";

  const [active, setActive] = useState<string>(validInitial);

  useEffect(() => {
    if (
      initialParam &&
      categories.includes(initialParam as (typeof categories)[number])
    ) {
      setActive(initialParam);
    }
  }, [initialParam]);

  const list =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <div
        className="flex flex-wrap gap-2.5"
        role="tablist"
        aria-label="Product categories"
      >
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
              active === c
                ? "border-gold bg-gold text-ink shadow-sm"
                : "border-sand bg-ivory text-charcoal hover:border-gold-dark hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-b border-sand pb-4">
        <p className="text-sm font-medium text-charcoal" aria-live="polite">
          Showing <span className="font-bold text-ink">{list.length}</span>{" "}
          {list.length === 1 ? "product line" : "product lines"}
          {active !== "All" ? ` in ${active}` : " across all categories"}
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
