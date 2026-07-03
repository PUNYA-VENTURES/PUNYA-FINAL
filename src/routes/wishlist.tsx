import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatShopifyPrice, getProductsByHandles } from "@/lib/shopify";
import { getCourseImageUrl } from "@/lib/trainingData";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — Punya Ventures" },
      { name: "description", content: "Items you have liked from our curated gifting catalog." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const {
    wishlistData,
    toggleWishlist,
    toggleCourseWishlist,
    removeCourseFromWishlist,
    addToCart,
    removeGiftFromWishlist,
  } = useStore((s) => ({
    wishlistData: s.wishlistData,
    toggleWishlist: s.toggleWishlist,
    toggleCourseWishlist: s.toggleCourseWishlist,
    removeCourseFromWishlist: s.removeCourseFromWishlist,
    addToCart: s.addToCart,
    removeGiftFromWishlist: s.removeGiftFromWishlist,
  }));
  const [activeTab, setActiveTab] = useState<"gifts" | "courses">("gifts");
  const [giftProducts, setGiftProducts] = useState<import("@/lib/shopify").ShopifyProduct[]>([]);
  const [isLoadingGifts, setIsLoadingGifts] = useState(false);

  const giftItems = wishlistData.gifts;
  const courseItems = wishlistData.courses;

  useEffect(() => {
    let isCancelled = false;
    async function loadGiftProducts() {
      const handles = giftItems.map((item) => item.handle);
      if (handles.length === 0) {
        setGiftProducts([]);
        return;
      }

      setIsLoadingGifts(true);
      const products = await getProductsByHandles(handles);
      if (isCancelled) return;

      const validProducts = products
        .map((product, index) => ({ product, handle: handles[index] }))
        .filter(
          (entry): entry is { product: import("@/lib/shopify").ShopifyProduct; handle: string } =>
            entry.product !== null,
        );

      if (validProducts.length !== handles.length) {
        const invalidHandles = handles.filter((handle, index) => products[index] === null);
        invalidHandles.forEach((handle) => removeGiftFromWishlist(handle));
      }

      setGiftProducts(validProducts.map((entry) => entry.product));
      setIsLoadingGifts(false);
    }

    loadGiftProducts();
    return () => {
      isCancelled = true;
    };
  }, [giftItems, removeGiftFromWishlist]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
      <div className="flex items-center justify-between gap-6 mb-4">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold">Saved for later</div>
          <h1 className="mt-1 font-display text-4xl text-primary">Your Wishlist</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("gifts")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeTab === "gifts" ? "bg-primary text-primary-foreground" : "bg-white text-primary border border-border"}`}
          >
            Gifts
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("courses")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeTab === "courses" ? "bg-primary text-primary-foreground" : "bg-white text-primary border border-border"}`}
          >
            Courses
          </button>
        </div>
      </div>

      <div className="gold-divider mb-6" />

      {(activeTab === "gifts" ? giftItems.length : courseItems.length) === 0 ? (
        <div className="text-center py-24 luxury-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
            <Heart className="w-8 h-8" />
          </div>
          <div className="mt-4 font-display text-2xl text-primary">
            {activeTab === "gifts" ? "No favourites yet" : "No saved courses yet"}
          </div>
          <p className="mt-2 text-muted-foreground">
            {activeTab === "gifts"
              ? "Tap the heart on any product to save it here."
              : "Tap the heart on any learning experience to save it here."}
          </p>
          <Link
            to={activeTab === "gifts" ? "/gifting" : "/training"}
            className="mt-6 inline-flex items-center gap-2 px-6 h-11 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 transition-all"
          >
            {activeTab === "gifts" ? "Browse Gifting" : "Browse Training"}{" "}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : activeTab === "gifts" ? (
        <>
          <p className="text-sm text-muted-foreground mb-6">
            {giftProducts.length} item{giftProducts.length !== 1 ? "s" : ""} saved
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {giftProducts.map((p) => {
              const price = p.priceRange.minVariantPrice.amount;
              const compareAt = p.compareAtPriceRange?.minVariantPrice?.amount;
              const hasDiscount = compareAt && Number(compareAt) > Number(price);

              return (
                <div key={p.handle} className="luxury-card overflow-hidden flex flex-col group">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-secondary">
                    <Link to="/product/$id" params={{ id: p.handle }}>
                      {p.featuredImage ? (
                        <img
                          src={p.featuredImage.url}
                          alt={p.featuredImage.altText ?? p.title}
                          className="w-full h-full object-cover hover-zoom-img"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                          No image
                        </div>
                      )}
                    </Link>

                    {/* Remove from wishlist */}
                    <button
                      onClick={() => toggleWishlist(p)}
                      aria-label="Remove from wishlist"
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/95 backdrop-blur flex items-center justify-center hover:bg-destructive hover:text-white transition-all shadow-sm"
                    >
                      <Heart className="w-4 h-4" fill="#D8A13B" stroke="#D8A13B" />
                    </button>

                    {!p.availableForSale && (
                      <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase rounded-full bg-navy text-cream">
                        Sold Out
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-5 flex-1 flex flex-col">
                    <Link to="/product/$id" params={{ id: p.handle }}>
                      <h3 className="font-display text-lg text-primary leading-snug hover:text-gold transition-colors">
                        {p.title}
                      </h3>
                    </Link>

                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-display text-xl text-primary">
                        {formatShopifyPrice(price)}
                      </span>
                      {hasDiscount && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatShopifyPrice(compareAt!)}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        disabled={!p.availableForSale}
                        onClick={() => addToCart(p, 1)}
                        className="flex-1 h-10 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center gap-2 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {p.availableForSale ? "Add to Cart" : "Sold Out"}
                      </button>
                      <button
                        onClick={() => toggleWishlist(p)}
                        aria-label="Remove"
                        className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-destructive hover:text-destructive text-muted-foreground transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-6">
            {courseItems.length} course{courseItems.length !== 1 ? "s" : ""} saved
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseItems.map((course) => (
              <div key={course.slug} className="luxury-card overflow-hidden flex flex-col group">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <Link to="/course/$courseSlug" params={{ courseSlug: course.slug }}>
                    <img
                      src={course.imageUrl || getCourseImageUrl(course.slug)}
                      alt={course.title}
                      className="w-full h-full object-cover hover-zoom-img"
                    />
                  </Link>

                  <button
                    onClick={() => removeCourseFromWishlist(course.slug)}
                    aria-label="Remove course from wishlist"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/95 backdrop-blur flex items-center justify-center hover:bg-destructive hover:text-white transition-all shadow-sm"
                  >
                    <Heart className="w-4 h-4" fill="#D8A13B" stroke="#D8A13B" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <Link to="/course/$courseSlug" params={{ courseSlug: course.slug }}>
                    <h3 className="font-display text-lg text-primary leading-snug hover:text-gold transition-colors">
                      {course.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground line-clamp-3">
                    {course.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-navy/60">
                    <span>{course.duration}</span>
                    <span>{course.deliveryMode}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link
                      to="/course/$courseSlug"
                      params={{ courseSlug: course.slug }}
                      className="flex-1 h-10 rounded-full border border-border bg-white text-sm font-semibold text-primary flex items-center justify-center hover:bg-primary/5 transition-colors"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => toggleCourseWishlist(course)}
                      className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                      aria-label="Remove course from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
