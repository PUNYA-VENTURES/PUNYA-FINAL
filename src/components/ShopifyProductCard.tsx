import { Heart, ShoppingBag } from "lucide-react";
import { type ShopifyProduct, formatShopifyPrice } from "@/lib/shopify";
import { useStore } from "@/lib/store";
import { Link } from "@tanstack/react-router";

export function ShopifyProductCard({ product }: { product: ShopifyProduct }) {
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const liked = isWishlisted(product.handle);

  const price = product.priceRange.minVariantPrice.amount;
  const compareAt = product.compareAtPriceRange?.minVariantPrice?.amount;
  const hasDiscount = compareAt && Number(compareAt) > Number(price);

  return (
    <div className="group luxury-card overflow-hidden flex flex-col mobile-compact-card">
      {/* IMAGE */}
      <div className="relative aspect-[4/3.7] overflow-hidden bg-secondary sm:aspect-square">
        <Link to="/product/$id" params={{ id: product.handle }}>
          {product.featuredImage ? (
            <img
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              loading="lazy"
              className="w-full h-full object-cover hover-zoom-img"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
              No image
            </div>
          )}
        </Link>

        {/* Badges */}
        {!product.availableForSale && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase rounded-full bg-navy text-cream pointer-events-none">
            Sold Out
          </span>
        )}
        {hasDiscount && product.availableForSale && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase rounded-full bg-navy text-cream pointer-events-none">
            Sale
          </span>
        )}

        {/* Heart button — top right */}
        <button
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/95 backdrop-blur flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Heart
            className="w-4 h-4 transition-colors"
            fill={liked ? "#D8A13B" : "none"}
            stroke={liked ? "#D8A13B" : "currentColor"}
          />
        </button>

        {/* Add to cart — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
          <button
            disabled={!product.availableForSale}
            onClick={() => addToCart(product, 1)}
            className="w-full h-8 sm:h-10 rounded-full bg-primary text-primary-foreground text-xs font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {product.availableForSale ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>

      {/* INFO */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <Link to="/product/$id" params={{ id: product.handle }}>
          <h3 className="font-display text-lg text-primary mt-1 leading-snug hover:text-gold transition-colors">
            {product.title}
          </h3>
        </Link>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <span className="font-display text-xl text-primary">{formatShopifyPrice(price)}</span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatShopifyPrice(compareAt!)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────
export function ProductCardSkeleton() {
  return (
    <div className="luxury-card overflow-hidden flex flex-col animate-pulse">
      <div className="aspect-square bg-secondary" />
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className="h-4 bg-secondary rounded w-3/4" />
        <div className="h-4 bg-secondary rounded w-1/2" />
        <div className="mt-auto h-6 bg-secondary rounded w-1/3" />
      </div>
    </div>
  );
}
