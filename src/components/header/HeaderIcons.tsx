import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Home, Phone, Menu, X } from "lucide-react";

interface HeaderIconsProps {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function HeaderIcons({ mobileOpen, setMobileOpen }: HeaderIconsProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <IconBtn aria-label="Search">
        <Search className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
      </IconBtn>

      <IconBtn aria-label="Wishlist">
        <Heart className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
      </IconBtn>

      <IconBtn aria-label="Cart">
        <ShoppingBag className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
        <span className="absolute top-1 right-1 w-4 h-4 text-[10px] rounded-full bg-[#D8A13B] text-[#061B49] flex items-center justify-center font-medium">
          0
        </span>
      </IconBtn>

      <IconBtn aria-label="Account">
        <User className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
      </IconBtn>

      <IconBtn aria-label="Home" asChild>
        <Link to="/" className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center relative">
          <Home className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
        </Link>
      </IconBtn>

      <Link
        to="/about"
        className="hidden sm:inline-flex ml-3 text-sm text-[#374151] hover:text-[#061B49] transition-colors tracking-wide"
      >
        about
      </Link>

      <div className="ml-4">
        <IconBtn aria-label="Call">
          <a href="tel:+919513946128">
            <Phone className="w-[18px] h-[18px]" />
          </a>
        </IconBtn>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center ml-1 rounded-full hover:bg-[#EFE7DD] transition-colors"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Menu"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </div>
  );
}

function IconBtn({
  children,
  asChild,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
}) {
  if (asChild) return <>{children}</>;

  return (
    <button
      {...rest}
      className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-[#EFE7DD] transition-colors text-[#374151]"
    >
      {children}
    </button>
  );
}
