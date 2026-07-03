// ============================================================
// GLOBAL STORE — Wishlist + Cart (persisted to localStorage)
// ============================================================
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ShopifyProduct } from "@/lib/shopify";
import type { Course } from "@/lib/trainingData";

export type CartItem = {
  handle: string;
  id: string;
  qty: number;
};

export type WishlistGiftItem = {
  handle: string;
  id: string;
  addedAt: string;
};

type WishlistData = {
  gifts: WishlistGiftItem[];
  courses: Course[];
};

type Store = {
  // Wishlist
  wishlistData: WishlistData;
  isWishlisted: (handle: string) => boolean;
  toggleWishlist: (product: ShopifyProduct) => void;
  removeGiftFromWishlist: (handle: string) => void;
  isCourseWishlisted: (slug: string) => boolean;
  toggleCourseWishlist: (course: Course) => void;
  removeCourseFromWishlist: (slug: string) => void;
  totalWishlistCount: () => number;

  // Cart
  cart: CartItem[];
  cartCount: () => number;
  addToCart: (product: ShopifyProduct, qty?: number) => void;
  removeFromCart: (handle: string) => void;
  setQty: (handle: string, qty: number) => void;
  clearCart: () => void;

  shopifyStoreKey: string;
};

const getCurrentShopifyStoreKey = () => {
  const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN ?? "";
  const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? "";
  return `${domain}|${token}`;
};

const normalizeWishlistGiftItem = (value: unknown): WishlistGiftItem | null => {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const handle =
    typeof item.handle === "string"
      ? item.handle
      : typeof item.product === "object" && item.product !== null && typeof (item.product as any).handle === "string"
      ? (item.product as any).handle
      : null;
  const id =
    typeof item.id === "string"
      ? item.id
      : typeof item.product === "object" && item.product !== null && typeof (item.product as any).id === "string"
      ? (item.product as any).id
      : "";
  if (!handle) return null;
  return {
    handle,
    id,
    addedAt: typeof item.addedAt === "string" ? item.addedAt : new Date().toISOString(),
  };
};

const normalizeCartItem = (value: unknown): CartItem | null => {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const handle =
    typeof item.handle === "string"
      ? item.handle
      : typeof item.product === "object" && item.product !== null && typeof (item.product as any).handle === "string"
      ? (item.product as any).handle
      : null;
  const id =
    typeof item.id === "string"
      ? item.id
      : typeof item.product === "object" && item.product !== null && typeof (item.product as any).id === "string"
      ? (item.product as any).id
      : "";
  const qty = typeof item.qty === "number" ? item.qty : typeof item.quantity === "number" ? item.quantity : 1;
  if (!handle) return null;
  return {
    handle,
    id,
    qty: qty > 0 ? qty : 1,
  };
};

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      // ── Wishlist ──────────────────────────────────────────
      wishlistData: { gifts: [], courses: [] },

      isWishlisted: (handle) => get().wishlistData.gifts.some((p) => p.handle === handle),

      toggleWishlist: (product) =>
        set((s) => {
          const exists = s.wishlistData.gifts.some((p) => p.handle === product.handle);
          return {
            wishlistData: {
              ...s.wishlistData,
              gifts: exists
                ? s.wishlistData.gifts.filter((p) => p.handle !== product.handle)
                : [
                    ...s.wishlistData.gifts,
                    { handle: product.handle, id: product.id, addedAt: new Date().toISOString() },
                  ],
            },
          };
        }),

      removeGiftFromWishlist: (handle) =>
        set((s) => ({
          wishlistData: {
            ...s.wishlistData,
            gifts: s.wishlistData.gifts.filter((item) => item.handle !== handle),
          },
        })),

      isCourseWishlisted: (slug) =>
        get().wishlistData.courses.some((course) => course.slug === slug),

      toggleCourseWishlist: (course) =>
        set((s) => {
          const exists = s.wishlistData.courses.some((c) => c.slug === course.slug);
          return {
            wishlistData: {
              ...s.wishlistData,
              courses: exists
                ? s.wishlistData.courses.filter((c) => c.slug !== course.slug)
                : [...s.wishlistData.courses, course],
            },
          };
        }),

      removeCourseFromWishlist: (slug) =>
        set((s) => ({
          wishlistData: {
            ...s.wishlistData,
            courses: s.wishlistData.courses.filter((c) => c.slug !== slug),
          },
        })),

      totalWishlistCount: () =>
        get().wishlistData.gifts.length + get().wishlistData.courses.length,

      // ── Cart ──────────────────────────────────────────────
      cart: [],

      cartCount: () => get().cart.reduce((sum, i) => sum + i.qty, 0),

      addToCart: (product, qty = 1) =>
        set((s) => {
          const existing = s.cart.find((i) => i.handle === product.handle);
          if (existing) {
            return {
              cart: s.cart.map((i) =>
                i.handle === product.handle ? { ...i, qty: i.qty + qty } : i,
              ),
            };
          }
          return {
            cart: [...s.cart, { handle: product.handle, id: product.id, qty }],
          };
        }),

      removeFromCart: (handle) =>
        set((s) => ({ cart: s.cart.filter((i) => i.handle !== handle) })),

      setQty: (handle, qty) =>
        set((s) => {
          if (qty <= 0) return { cart: s.cart.filter((i) => i.handle !== handle) };
          return {
            cart: s.cart.map((i) => (i.handle === handle ? { ...i, qty } : i)),
          };
        }),

      clearCart: () => set({ cart: [] }),

      shopifyStoreKey: getCurrentShopifyStoreKey(),
    }),
    {
      name: "punya-store",
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        const persisted = persistedState as Partial<Store> | undefined;
        const storeKey = getCurrentShopifyStoreKey();
        if (!persisted) {
          return {
            wishlistData: { gifts: [], courses: [] },
            cart: [],
            shopifyStoreKey: storeKey,
          };
        }

        const persistedStoreKey = typeof persisted.shopifyStoreKey === "string" ? persisted.shopifyStoreKey : undefined;

        const courses =
          persisted.wishlistData?.courses ??
          (Array.isArray((persisted as any).courses) ? (persisted as any).courses : []);

        const rawGifts =
          persisted.wishlistData?.gifts ??
          (Array.isArray((persisted as any).wishlist) ? (persisted as any).wishlist : []);

        const gifts = Array.isArray(rawGifts)
          ? rawGifts
              .map(normalizeWishlistGiftItem)
              .filter((item): item is WishlistGiftItem => item !== null)
          : [];

        const rawCart = Array.isArray((persisted as any).cart) ? ((persisted as any).cart as unknown[]) : [];
        const cart = rawCart
          .map(normalizeCartItem)
          .filter((item): item is CartItem => item !== null);

        if (persistedStoreKey !== storeKey) {
          return {
            wishlistData: { gifts: [], courses },
            cart: [],
            shopifyStoreKey: storeKey,
          };
        }

        return {
          ...persisted,
          wishlistData: { gifts, courses },
          cart,
          shopifyStoreKey: storeKey,
        };
      },
    },
  ),
);
