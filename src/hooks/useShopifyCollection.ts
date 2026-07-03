import { useEffect, useState } from "react";
import { getCollectionProducts, type ShopifyProduct } from "@/lib/shopify";

export function useShopifyCollection(handle: string) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getCollectionProducts(handle)
      .then((data) => {
        if (!cancelled) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("[useShopifyCollection] error:", err);
          setError(err.message ?? "Failed to load products");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [handle]);

  return { products, loading, error };
}
