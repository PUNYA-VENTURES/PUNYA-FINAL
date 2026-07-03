import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/logo.png";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
      <img src={logoImg} alt="PUNYA" className="h-[48px] w-[48px] sm:h-[58px] sm:w-[58px] lg:h-[65px] lg:w-[65px]" />
    </Link>
  );
}
