import { Heart } from "lucide-react";

type WishlistToggleButtonProps = {
  active: boolean;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  ariaLabel?: string;
};

export function WishlistToggleButton({
  active,
  onClick,
  className = "",
  ariaLabel = "Wishlist",
}: WishlistToggleButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-card/95 backdrop-blur flex items-center justify-center text-navy hover:bg-gold hover:text-navy transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      <Heart
        className="w-4 h-4 transition-colors"
        fill={active ? "#D8A13B" : "none"}
        stroke={active ? "#D8A13B" : "currentColor"}
      />
    </button>
  );
}
