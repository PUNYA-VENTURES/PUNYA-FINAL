import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Compass } from "lucide-react";
import { Logo } from "./Logo";
import { ExploreButton } from "./ExploreButton";
import { HeaderIcons } from "./HeaderIcons";
import { Navbar, secondaryLinks } from "./Navbar";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const giftingPaths = [
    "/product",
    "/employee-welcome-kit",
    "/rewards-recognition",
    "/learning-workshops",
    "/milestone-gifts",
    "/vip-executive-gifting",
    "/event-seminar-gifts",
    "/tech-gifts",
    "/desk-essentials",
    "/meetings-conference-essentials",
    "/office-carry-essentials",
    "/home-living",
    "/travel",
    "/apparels",
    "/eco-friendly",
    "/food-gourmet",
    "/de-stress-kits",
    "/physical-fitness-kit",
    "/build-your-kit",
  ];

  const trainingPaths = [
    "/training",
    "/course",
    "/training/employee-engagement",
    "/training/employee-wellbeing-resilience",
    "/training/communication-effectiveness",
    "/training/soft-skills-excellence",
    "/training/coaching-mentoring",
    "/training/leadership-development",
    "/training/outdoor-experiential",
  ];

  const isMainGiftingPage = pathname === "/gifting";
  const isProductOrCategoryPage = giftingPaths.some((p) => pathname.startsWith(p));
  const isTrainingPage = trainingPaths.some((p) => pathname.startsWith(p));
  const showExploreTraining = isMainGiftingPage || isProductOrCategoryPage;
  const showExploreGifting = pathname.startsWith("/training");
  const showExploreBoth = pathname.startsWith("/about");
  const showNavLinks = isMainGiftingPage;
  const showTrainingLinks = isTrainingPage;
  const showSecondaryNavbar = showExploreTraining || showExploreGifting || showExploreBoth || showTrainingLinks;
  const isHome = pathname === "/";

  return (
    <>
      {/* TOP BLUE STRIP */}
      {!isHome && (
        <div className="bg-[#061B49] text-[#F7F3EE] text-[11px] py-2 text-center px-4 font-light tracking-[0.2em] uppercase">
          PAN-INDIA DELIVERY · CUSTOM BRANDING · BULK CORPORATE ORDERS
        </div>
      )}

      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="bg-[#F7F3EE] rounded-b-[20px] sm:rounded-b-[28px] overflow-visible border-b border-[#E8E1D8] shadow-sm">
          {/* TOP ROW */}
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14 sm:h-16">
              {/* LOGO */}
              <Logo />

              {/* RIGHT ICONS */}
              <HeaderIcons mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
            </div>
          </div>

          {/* SECONDARY NAVBAR */}
          <div
            className={`hidden lg:block overflow-visible transition-all duration-500 ease-out ${
              showSecondaryNavbar
                ? "max-h-20 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-t border-[#E5E7EB] bg-transparent">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-12 gap-4">
                  <ExploreButton
                    showExploreTraining={showExploreTraining}
                    showExploreGifting={showExploreGifting}
                    showExploreBoth={showExploreBoth}
                  />

                  {/* NAV LINKS */}
                  <Navbar showNavLinks={showNavLinks} showTrainingLinks={showTrainingLinks} />

                  {/* RIGHT BUTTON */}
                  {showExploreGifting && (
                    <Link
                      to="/gifting"
                      className="ml-auto inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#D8A13B]" />
                      Explore Gifting
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE MENU */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-[#E5E7EB] bg-[#F7F3EE] animate-fade-in">
              <div className="px-4 py-4 flex flex-col">
                {showExploreTraining && (
                  <Link
                    to="/training"
                    onClick={() => setMobileOpen(false)}
                    className="mb-2 inline-flex justify-center items-center gap-2 px-5 h-10 rounded-md bg-[#102A56] text-white text-xs uppercase tracking-[0.2em]"
                  >
                    <Compass className="w-4 h-4 text-[#D8A13B]" />
                    Explore Training
                  </Link>
                )}

                {secondaryLinks.map((l) => {
                  const to = "to" in l ? l.to : "/gifting";
                  return (
                    <Link
                      key={l.label}
                      to={to}
                      onClick={() => setMobileOpen(false)}
                      className="py-3 border-b border-[#E5E7EB] text-sm text-[#374151] hover:text-[#061B49] block"
                    >
                      {l.label}
                    </Link>
                  );
                })}

                <Link
                  to="/bulk-orders"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex justify-center px-5 h-11 items-center rounded-full bg-[#102A56] text-white text-sm"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
export { SiteHeader as Header };
