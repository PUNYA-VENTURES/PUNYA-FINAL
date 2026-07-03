import type { ShopifyProduct } from "@/lib/shopify";
import type { Course } from "@/lib/trainingData";

export type WishlistData = {
  gifts: ShopifyProduct[];
  courses: Course[];
};

export const WISHLIST_STORAGE_KEY = "punya-wishlist";

export function getWishlistData(): WishlistData {
  if (typeof window === "undefined") {
    return { gifts: [], courses: [] };
  }

  try {
    const stored = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!stored) return { gifts: [], courses: [] };
    return JSON.parse(stored) as WishlistData;
  } catch {
    return { gifts: [], courses: [] };
  }
}

export function setWishlistData(data: WishlistData) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(data));
}

export function isGiftWishlisted(wishlistData: WishlistData, handle: string) {
  return wishlistData.gifts.some((item) => item.handle === handle);
}

export function isCourseWishlisted(wishlistData: WishlistData, slug: string) {
  return wishlistData.courses.some((course) => course.slug === slug);
}
