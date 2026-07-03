import { useStore } from "@/lib/store";

export function useWishlist() {
  return useStore((s) => ({
    wishlistData: s.wishlistData,
    isWishlisted: s.isWishlisted,
    isCourseWishlisted: s.isCourseWishlisted,
    toggleWishlist: s.toggleWishlist,
    toggleCourseWishlist: s.toggleCourseWishlist,
    removeCourseFromWishlist: s.removeCourseFromWishlist,
    totalWishlistCount: s.totalWishlistCount(),
  }));
}
