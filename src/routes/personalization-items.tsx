import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ShopifyProductCard, ProductCardSkeleton } from "@/components/ShopifyProductCard";
import { useShopifyCollection } from "@/hooks/useShopifyCollection";

export const Route = createFileRoute("/personalization-items")({
  head: () => ({
    meta: [
      { title: "Personalization Items — Punya Ventures" },
      {
        name: "description",
        content: "Discover personalized gifting products from our Shopify collection.",
      },
    ],
  }),
  component: PersonalizationItemsPage,
});

function PersonalizationItemsPage() {
  const { products, loading, error } = useShopifyCollection("personalization-items");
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
      <section className="bg-gradient-luxury border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Personalization</div>
          <h1 className="mt-3 font-display text-4xl lg:text-6xl text-primary">
            Personalization Items
          </h1>
          <div className="gold-divider mt-4" />
          <p className="mt-5 text-muted-foreground max-w-2xl">
            Discover personalized gifting products from our Shopify collection.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6 gap-3">
          <div className="text-sm text-muted-foreground">
            {loading ? "Loading..." : `${sorted.length} products`}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 rounded-full border border-border bg-card px-4 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {error && <div className="text-center py-10 text-destructive">{error}</div>}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : sorted.map((product) => <ShopifyProductCard key={product.id} product={product} />)}
        </div>

        {!loading && !error && sorted.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No products yet — add items to the <strong>personalization-items</strong> collection in
            Shopify Admin.
          </div>
        )}
      </div>
    </div>
  );
}
