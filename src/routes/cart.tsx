import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatShopifyPrice, getProductsByHandles } from "@/lib/shopify";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Punya Ventures" },
      { name: "description", content: "Review items in your cart and proceed to request a quote." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, setQty, removeFromCart } = useStore();
  const [cartProducts, setCartProducts] = useState<
    Array<import("@/lib/shopify").ShopifyProduct | null>
  >([]);

  useEffect(() => {
    let isCancelled = false;
    async function loadCartProducts() {
      const handles = cart.map((item) => item.handle);
      if (handles.length === 0) {
        setCartProducts([]);
        return;
      }

      const products = await getProductsByHandles(handles);
      if (isCancelled) return;

      const invalidHandles = handles.filter((handle, index) => products[index] === null);
      if (invalidHandles.length > 0) {
        invalidHandles.forEach((handle) => removeFromCart(handle));
      }

      setCartProducts(products);
    }

    loadCartProducts();
    return () => {
      isCancelled = true;
    };
  }, [cart, removeFromCart]);

  const productByHandle = new Map(
    cartProducts
      .map((product, index) => [cart[index]?.handle, product] as const)
      .filter((entry): entry is readonly [string, import("@/lib/shopify").ShopifyProduct] =>
        Boolean(entry[0] && entry[1]),
      ),
  );

  const cartDisplayItems = cart
    .map((item) => ({
      ...item,
      product: productByHandle.get(item.handle) ?? null,
    }))
    .filter(
      (item): item is typeof item & { product: import("@/lib/shopify").ShopifyProduct } =>
        item.product !== null,
    );

  const subtotal = cartDisplayItems.reduce(
    (s, i) => s + Number(i.product.priceRange.minVariantPrice.amount) * i.qty,
    0,
  );
  const visibleItemCount = cartDisplayItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
      <div className="text-xs uppercase tracking-[0.25em] text-gold">Your bag</div>
      <h1 className="mt-2 font-display text-4xl text-primary">Shopping Cart</h1>
      <div className="gold-divider mt-3 mb-8" />

      {cartDisplayItems.length === 0 ? (
        <div className="text-center py-24 luxury-card">
          <ShoppingBag className="w-10 h-10 mx-auto text-muted-foreground" />
          <div className="mt-4 font-display text-2xl text-primary">Your cart is empty</div>
          <p className="mt-2 text-muted-foreground">Discover our curated gifting catalog.</p>
          <Link
            to="/gifting"
            className="mt-6 inline-flex items-center gap-2 px-6 h-11 rounded-full bg-primary text-primary-foreground text-sm"
          >
            Browse Gifting <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          {/* Items */}
          <div className="space-y-4">
            {cartDisplayItems.map((item) => {
              const price = Number(item.product.priceRange.minVariantPrice.amount);
              return (
                <div key={item.product.handle} className="luxury-card p-4 flex gap-4 items-center">
                  {/* Thumbnail */}
                  <Link
                    to="/product/$id"
                    params={{ id: item.product.handle }}
                    className="w-24 h-24 rounded-xl overflow-hidden bg-secondary shrink-0"
                  >
                    {item.product.featuredImage ? (
                      <img
                        src={item.product.featuredImage.url}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                        No img
                      </div>
                    )}
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to="/product/$id"
                      params={{ id: item.product.handle }}
                      className="font-display text-lg text-primary hover:text-gold transition-colors"
                    >
                      {item.product.title}
                    </Link>
                    <div className="text-sm text-muted-foreground mt-1">
                      {formatShopifyPrice(String(price))} per piece
                    </div>
                  </div>

                  {/* Qty */}
                  <div className="flex items-center border border-border rounded-full">
                    <button
                      onClick={() => setQty(item.handle, item.qty - 1)}
                      className="w-9 h-9 flex items-center justify-center hover:text-primary"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      value={item.qty}
                      onChange={(e) =>
                        setQty(item.handle, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-12 text-center bg-transparent text-sm"
                    />
                    <button
                      onClick={() => setQty(item.handle, item.qty + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:text-primary"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Line total */}
                  <div className="font-display text-lg text-primary w-28 text-right">
                    {formatShopifyPrice(String(price * item.qty))}
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.handle)}
                    aria-label="Remove"
                    className="w-9 h-9 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <aside className="luxury-card p-6 h-fit sticky top-32">
            <div className="font-display text-2xl text-primary">Order Summary</div>
            <div className="gold-divider mt-2 mb-5" />

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal ({visibleItemCount} items)</span>
              <span>{formatShopifyPrice(String(subtotal))}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-muted-foreground">GST & shipping</span>
              <span className="text-muted-foreground">At quote</span>
            </div>

            <div className="border-t border-border my-4" />

            <div className="flex justify-between font-display text-xl text-primary">
              <span>Total</span>
              <span>{formatShopifyPrice(String(subtotal))}</span>
            </div>

            <Link
              to="/bulk-orders"
              className="mt-6 block text-center h-12 leading-[3rem] rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Request Quote
            </Link>
            <Link
              to="/gifting"
              className="mt-3 block text-center text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
