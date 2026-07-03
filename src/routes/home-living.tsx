import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ShopifyProductCard, ProductCardSkeleton } from "@/components/ShopifyProductCard";
import { useShopifyCollection } from "@/hooks/useShopifyCollection";

export const Route = createFileRoute("/home-living")({
  head: () => ({
    meta: [
      { title: "Home & Living — Punya Ventures" },
      {
        name: "description",
        content: "Elegant home decor and living essentials for a refined lifestyle.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  const { products, loading, error } = useShopifyCollection("home-living");
  const [sort, setSort] = useState("featured");

  const sorted = useMemo(() => {
    if (sort === "low")
      return [...products].sort(
        (a, b) =>
          Number(a.priceRange.minVariantPrice.amount) - Number(b.priceRange.minVariantPrice.amount),
      );
    if (sort === "high")
      return [...products].sort(
        (a, b) =>
          Number(b.priceRange.minVariantPrice.amount) - Number(a.priceRange.minVariantPrice.amount),
      );
    return products;
  }, [products, sort]);

  return (
    <div>
      <section className="bg-gradient-luxury border-b border-border mobile-compact-section">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Lifestyle & Wellness</div>
          <h1 className="mt-2 font-display text-[2.25rem] sm:text-4xl lg:text-6xl text-primary">Home & Living</h1>
          <div className="gold-divider mt-3" />
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
            Elegant home decor and living essentials for a refined lifestyle.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12">
        <div className="flex items-center justify-between mb-3 sm:mb-5 gap-3">
          <div className="text-sm text-muted-foreground">
            {loading ? "Loading..." : `${sorted.length} products`}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-9 sm:h-10 rounded-full border border-border bg-card px-3 sm:px-4 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {error && <div className="text-center py-10 text-destructive">{error}</div>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 mobile-compact-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : sorted.map((p) => <ShopifyProductCard key={p.id} product={p} />)}
        </div>

        {!loading && !error && sorted.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No products yet — add items to the <strong>home-living</strong> collection in Shopify
            Admin.
          </div>
        )}
      </div>
    </div>
  );
}
