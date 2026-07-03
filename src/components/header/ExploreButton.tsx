import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

interface ExploreButtonProps {
  showExploreTraining: boolean;
  showExploreGifting: boolean;
  showExploreBoth: boolean;
}

export function ExploreButton({
  showExploreTraining,
  showExploreGifting,
  showExploreBoth,
}: ExploreButtonProps) {
  return (
    <>
      {/* EXPLORE TRAINING */}
      {(showExploreTraining || showExploreBoth) && (
        <Link
          to="/training"
          className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all"
        >
          <Compass className="w-3.5 h-3.5 text-[#D8A13B]" />
          Explore Training
        </Link>
      )}

      {/* EXPLORE GIFTING */}
      {showExploreBoth && (
        <Link
          to="/gifting"
          className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all"
        >
          <Compass className="w-3.5 h-3.5 text-[#D8A13B]" />
          Explore Gifting
        </Link>
      )}

      {(showExploreTraining || showExploreBoth) && <div className="h-5 w-px bg-[#D1D5DB]" />}
    </>
  );
}
