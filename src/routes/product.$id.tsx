import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  createCheckout,
  getProductByHandle,
  getCollectionProducts,
  getProducts,
  formatShopifyPrice,
  type ShopifyProduct,
} from "@/lib/shopify";
import { useStore } from "@/lib/store";
import { ShopifyProductCard, ProductCardSkeleton } from "@/components/ShopifyProductCard";
import {
  Heart,
  Minus,
  Plus,
  Truck,
  Shield,
  Sparkles,
  ChevronRight,
  Star,
} from "lucide-react";

const PRODUCT_TABS = ["Overview", "Description", "Specifications", "Reviews"] as const;

type ProductTab = (typeof PRODUCT_TABS)[number];

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<ShopifyProduct[]>([]);
  const [frequentlyBoughtProducts, setFrequentlyBoughtProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [buyNowError, setBuyNowError] = useState("");
  const [activeTab, setActiveTab] = useState<ProductTab>("Overview");

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    setRelatedProducts([]);
    setFrequentlyBoughtProducts([]);
    setActiveTab("Overview");

    getProductByHandle(id)
      .then((prod) => {
        setProduct(prod);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!product) {
      return;
    }

    setSelectedImg(0);
    setSelectedVariantId(product.variants.edges[0]?.node.id ?? null);
    setRecommendationsLoading(true);

    const loadRecommendations = async () => {
      const collectionHandle = product.collections?.edges?.[0]?.node?.handle;
      const allProducts = collectionHandle
        ? await getCollectionProducts(collectionHandle, 12)
        : await getProducts(12);

      const currentTags = new Set(product.tags);
      const scored = allProducts
        .filter((p) => p.handle !== product.handle)
        .map((item) => {
          const tagScore = item.tags.reduce(
            (sum, tag) => sum + (currentTags.has(tag) ? 1 : 0),
            0
          );
          const typeScore = item.productType === product.productType ? 2 : 0;
          return { item, score: tagScore * 5 + typeScore };
        })
        .sort((a, b) => b.score - a.score);

      const sorted = scored.map((entry) => entry.item);
      setRelatedProducts(sorted.slice(0, 4));
      setFrequentlyBoughtProducts(sorted.slice(4, 8));
      setRecommendationsLoading(false);
    };

    loadRecommendations().catch((err) => {
      console.error(err);
      setRecommendationsLoading(false);
    });
  }, [product]);

  useEffect(() => {
    if (!product) {
      return;
    }

    const timeoutId = window.setTimeout(() => setShowReviews(true), 500);
    return () => window.clearTimeout(timeoutId);
  }, [product]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-secondary rounded-[32px]" />
          <div className="flex flex-col gap-4">
            <div className="h-4 bg-secondary rounded-full w-1/4" />
            <div className="h-10 bg-secondary rounded-full w-3/4" />
            <div className="h-8 bg-secondary rounded-full w-1/3" />
            <div className="h-24 bg-secondary rounded-[24px]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="font-display text-4xl text-primary mb-4">Product not found</h1>
        <p className="text-muted-foreground mb-8">
          This product may have been removed or the URL is incorrect.
        </p>
        <Link
          to="/gifting"
          className="inline-flex h-12 px-8 rounded-full bg-primary text-primary-foreground items-center text-sm font-medium hover:bg-primary/90"
        >
          Browse All Gifts
        </Link>
      </div>
    );
  }

  const productImages = product.images.edges.map((edge) => edge.node);
  const galleryImages = productImages.length
    ? productImages
    : product.featuredImage
    ? [product.featuredImage]
    : [];
  const activeImage = galleryImages[selectedImg] ?? galleryImages[0] ?? null;

  const price = product.priceRange.minVariantPrice.amount;
  const maxPrice = product.priceRange.maxVariantPrice.amount;
  const compareAt = product.compareAtPriceRange?.minVariantPrice?.amount;
  const hasDiscount = compareAt && Number(compareAt) > Number(price);
  const availabilityText = product.availableForSale ? "In stock" : "Out of stock";
  const variantRows = product.variants.edges.map(({ node }) => node);
  const selectedVariant =
    product.variants.edges.find(({ node }) => node.id === selectedVariantId)?.node ?? variantRows[0];

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-muted-foreground flex flex-wrap items-center gap-2">
        <Link to="/">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/gifting">Gifting</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary">{product.title}</span>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1.1fr_.9fr] pb-16">
        <div className="space-y-4">
          <div className="rounded-3xl overflow-hidden bg-secondary shadow-soft">
            {activeImage ? (
              <img
                src={activeImage.url}
                alt={activeImage.altText ?? product.title}
                className="w-full h-[min(560px,calc(100vw-4rem))] object-cover"
              />
            ) : (
              <div className="w-full h-96 flex items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
              {galleryImages.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedImg(index)}
                  className={`rounded-3xl overflow-hidden border-2 transition-all ${
                    selectedImg === index ? "border-gold" : "border-transparent hover:border-gold"
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.altText ?? `${product.title} image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">
            {product.productType || "Premium Product"}
          </div>
          <h1 className="font-display text-4xl lg:text-5xl text-primary leading-tight">
            {product.title}
          </h1>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl text-primary">
                    {formatShopifyPrice(price)}
                  </span>
                  {hasDiscount && (
                    <span className="text-lg text-muted-foreground line-through">
                      {formatShopifyPrice(compareAt!)}
                    </span>
                  )}
                </div>
                {Number(price) !== Number(maxPrice) && (
                  <div className="text-sm text-muted-foreground mt-1">
                    Price range: {formatShopifyPrice(price)} - {formatShopifyPrice(maxPrice)}
                  </div>
                )}
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
                <span className={product.availableForSale ? "text-emerald-600" : "text-destructive"}>
                  {availabilityText}
                </span>
                <span className="hidden sm:inline">·</span>
                <span>{product.vendor || "Vendor not specified"}</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description?.split("\n")[0] || "No product summary available."}
            </p>
          </div>

          <div className="grid gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center rounded-full border border-border overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-12 h-12 flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  value={qty}
                  min={1}
                  onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
                  className="w-20 text-center bg-transparent text-sm"
                />
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-12 flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={!product.availableForSale}
                  onClick={() => addToCart(product, qty)}
                  className="h-12 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {product.availableForSale ? "Add to Cart" : "Sold Out"}
                </button>
                <button
                  type="button"
                  aria-label="wishlist"
                  onClick={() => toggleWishlist(product)}
                  className="h-12 rounded-full border border-border bg-card text-sm font-medium text-primary hover:border-gold"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart
                      className="w-4 h-4"
                      fill={isWishlisted(product.handle) ? "#D8A13B" : "none"}
                      stroke={isWishlisted(product.handle) ? "#D8A13B" : "currentColor"}
                    />
                    {isWishlisted(product.handle) ? "Saved" : "Favorite"}
                  </span>
                </button>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-primary bg-transparent text-sm font-medium text-primary hover:bg-primary/5"
            >
              Request Proposal
            </Link>
            <button
              type="button"
              disabled={!selectedVariant?.availableForSale || buyNowLoading}
              onClick={async () => {
                if (!selectedVariant) {
                  setBuyNowError("Please select a product option before checkout.");
                  return;
                }

                setBuyNowError("");
                setBuyNowLoading(true);

                try {
                  const checkoutUrl = await createCheckout(selectedVariant.id, qty);
                  window.location.href = checkoutUrl;
                } catch (error) {
                  console.error(error);
                  setBuyNowError(
                    error instanceof Error
                      ? error.message
                      : "Unable to start checkout. Please try again."
                  );
                } finally {
                  setBuyNowLoading(false);
                }
              }}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {buyNowLoading ? "Starting checkout..." : "Buy Now"}
            </button>
            {buyNowError ? (
              <div className="text-sm text-destructive">{buyNowError}</div>
            ) : null}

            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span>Type: {product.productType || "N/A"}</span>
              <span>Vendor: {product.vendor || "N/A"}</span>
              <span>{product.tags.length} tag{product.tags.length === 1 ? "" : "s"}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: "Pan-India 5-7 days" },
              { icon: Shield, label: "Quality assured" },
              { icon: Sparkles, label: "Custom branding" },
            ].map((feature) => (
              <div key={feature.label} className="luxury-card p-4 text-center">
                <feature.icon className="w-5 h-5 text-gold mx-auto" />
                <div className="text-xs text-muted-foreground mt-2">{feature.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="luxury-card p-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3 border-b border-border pb-4">
              {PRODUCT_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                    activeTab === tab
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-primary hover:bg-secondary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {activeTab === "Overview" && (
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description || "Overview will appear here once product details are available."}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="luxury-card p-4">
                      <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Best for</h3>
                      <p className="mt-2 text-sm text-primary">
                        Premium gifting, executive rewards, corporate events, and thoughtful employee appreciation.
                      </p>
                    </div>
                    <div className="luxury-card p-4">
                      <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">What you get</h3>
                      <p className="mt-2 text-sm text-primary">
                        High-quality packaging, bespoke branding support, and product assurance from a trusted premium gifting partner.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "Description" && (
                <div className="prose prose-invert max-w-none text-muted-foreground">
                  {product.descriptionHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
                  ) : (
                    <p>{product.description || "No description available."}</p>
                  )}
                </div>
              )}

              {activeTab === "Specifications" && (
                <div className="grid gap-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="luxury-card p-6">
                      <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Core details</h3>
                      <dl className="mt-4 space-y-3 text-sm text-primary">
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted-foreground">Vendor</dt>
                          <dd>{product.vendor || "N/A"}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted-foreground">Product type</dt>
                          <dd>{product.productType || "N/A"}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted-foreground">Availability</dt>
                          <dd>{availabilityText}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted-foreground">Variants</dt>
                          <dd>{variantRows.length}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="luxury-card p-6">
                      <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Tags</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.tags.length > 0 ? (
                          product.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-muted-foreground">No tags assigned</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="luxury-card p-6">
                    <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Variant details</h3>
                    <div className="mt-4 overflow-x-auto rounded-3xl border border-border">
                      <table className="min-w-full text-left text-sm">
                        <thead className="bg-secondary text-muted-foreground text-xs uppercase tracking-[0.16em]">
                          <tr>
                            <th className="px-4 py-3">Variant</th>
                            <th className="px-4 py-3">Price</th>
                            <th className="px-4 py-3">Compare</th>
                            <th className="px-4 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {variantRows.map((variant) => (
                            <tr key={variant.id} className="border-t border-border">
                              <td className="px-4 py-3 text-sm text-primary">
                                {variant.title}
                                {variant.selectedOptions.length > 0 && (
                                  <div className="mt-1 text-xs text-muted-foreground">
                                    {variant.selectedOptions.map((option) => `${option.name}: ${option.value}`).join(", ")}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3">{formatShopifyPrice(variant.price.amount)}</td>
                              <td className="px-4 py-3 text-muted-foreground">
                                {variant.compareAtPrice ? formatShopifyPrice(variant.compareAtPrice.amount) : "—"}
                              </td>
                              <td className="px-4 py-3 text-sm text-primary">
                                {variant.availableForSale ? "Available" : "Out of stock"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {activeTab === "Reviews" && (
                <div className="space-y-6">
                  <div className="luxury-card p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xl font-display text-primary">
                          <Star className="w-5 h-5 text-gold" />
                          <span>4.8</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Average rating placeholder · 0 reviews
                        </div>
                      </div>
                      <button
                        type="button"
                        className="h-12 rounded-full bg-primary text-primary-foreground px-5 text-sm font-medium hover:bg-primary/90"
                      >
                        Write a review
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {showReviews ? (
                      [1, 2, 3].map((review) => (
                        <div key={review} className="luxury-card p-6">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl font-display text-primary">★★★★★</div>
                            <div>
                              <div className="text-sm font-semibold text-primary">Customer review title</div>
                              <div className="text-xs text-muted-foreground">Reviewed on Shopify</div>
                            </div>
                          </div>
                          <p className="mt-4 text-sm text-muted-foreground">
                            Review content placeholder. This section is ready for rating and comment integration.
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="luxury-card p-6 animate-pulse">
                        <div className="h-4 bg-secondary rounded w-3/4" />
                        <div className="mt-4 h-10 bg-secondary rounded" />
                        <div className="mt-4 h-10 bg-secondary rounded" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">
            You May Also Like
          </div>
          <h2 className="mt-2 font-display text-3xl text-primary">Customers also viewed</h2>
          <div className="gold-divider mt-3 mb-8" />

          {recommendationsLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((productItem) => (
                <ShopifyProductCard key={productItem.id} product={productItem} />
              ))}
            </div>
          )}
        </div>
      </section>

      {frequentlyBoughtProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold">
            Frequently Bought Together
          </div>
          <h2 className="mt-2 font-display text-3xl text-primary">Complete the experience</h2>
          <div className="gold-divider mt-3 mb-8" />
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-6 min-w-max">
              {frequentlyBoughtProducts.map((productItem) => (
                <div key={productItem.id} className="w-[min(260px,100%)] flex-shrink-0">
                  <ShopifyProductCard product={productItem} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
