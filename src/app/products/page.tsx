import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ProductGrid from "./ProductGrid";

export const metadata: Metadata = { title: "Products" };

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalog"
        title="Products We Export, Import & Trade"
        text="Filter across our five core product categories—from Pakistani textiles, non-woven bags, and commodities to Chinese machinery and industrial supplies."
      />
      <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-14"><div className="shimmer h-96 rounded-xl" /></div>}>
        <ProductGrid />
      </Suspense>
    </>
  );
}
