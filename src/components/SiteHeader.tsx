"use client";

import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Search, ShoppingBag, Heart, Menu, X, Home, Compass, Phone } from "lucide-react";
import logoImg from "@/assets/logo.png";
import { useAuth } from "@/hooks/useAuth";
import { AuthDialog } from "@/components/header/AuthDialog";
import { UserMenu } from "@/components/header/UserMenu";

type SiteNavItem = {
  label: string;
  to?: string;
  children?: SiteNavItem[];
};

const secondaryLinks: SiteNavItem[] = [
  {
    label: "Employee Gifts",
    children: [
      { label: "Employee Welcome Kit", to: "/employee-welcome-kit" },
      { label: "Rewards & Recognition", to: "/rewards-recognition" },
      { label: "Learning & Workshops", to: "/learning-workshops" },
    ],
  },
  {
    label: "Calendar Special Days",
    children: [
      { label: "Diwali", to: "/diwali" },
      { label: "Christmas", to: "/christmas" },
      { label: "Eid", to: "/eid" },
      { label: "New Year", to: "/new-year" },
      { label: "Women's Day", to: "/womens-day" },
      { label: "Men's Day", to: "/mens-day" },
      { label: "Birthday", to: "/birthdays" },
    ],
  },
  {
    label: "Business & Tech Gifts",
    children: [
      { label: "VIP and Executive Gifting", to: "/vip-executive-gifting" },
      { label: "Milestone Gifts", to: "/milestone-gifts" },
      { label: "Seminar Gifts", to: "/event-seminar-gifts" },
      { label: "Tech Gifts", to: "/tech-gifts" },
    ],
  },
  {
    label: "Office & Work Essentials",
    children: [
      { label: "Desk Essentials", to: "/desk-essentials" },
      { label: "Meeting and Conference Essentials", to: "/meetings-conference-essentials" },
      { label: "Office Carry Essentials", to: "/office-carry-essentials" },
    ],
  },
  {
    label: "Lifestyle & Wellness",
    children: [
      { label: "Home & Living", to: "/home-living" },
      { label: "Travel", to: "/travel" },
      { label: "Apparels", to: "/apparels" },
      { label: "Eco Friendly Items", to: "/eco-friendly" },
      { label: "Food and Gourmet", to: "/food-gourmet" },
      { label: "De Stress Gift Items", to: "/de-stress-kits" },
      { label: "Physical Fitness", to: "/physical-fitness-kit" },
    ],
  },
  {
    label: "Personalization Items",
    to: "/personalization-items",
  },
  {
    label: "Others",
    children: [
      { label: "International Gifts", to: "/international-gifts" },
      { label: "Cultural Heritage Gifting", to: "/cultural-heritage-gifting" },
      { label: "Digital Rewards", to: "/digital-rewards" },
    ],
  },
];

const trainingLinks = [
  {
    label: "Engagement",
    children: [
      { label: "Team Building & Team Bonding", to: "/course/team-building-bonding" },
      { label: "Employee Recognition Programs", to: "/course/recognition-appreciation" },
      { label: "Workplace Culture Building", to: "/course/culture-building" },
      { label: "Employee Motivation Workshops", to: "/course/employee-motivation-ownership" },
      { label: "Collaboration & Trust Building", to: "/course/collaboration-trust-building" },
    ],
  },
  {
    label: "Wellbeing",
    children: [
      { label: "Stress Management & Resilience", to: "/course/stress-management-resilience" },
      { label: "Work-Life Integration", to: "/course/work-life-integration" },
      { label: "Mindfulness & Mental Wellness", to: "/course/mindfulness-mental-wellness" },
      { label: "Meditation Programs", to: "/course/meditation-programs" },
      { label: "Workplace Wellness Initiatives", to: "/course/workplace-wellness-initiatives" },
    ],
  },
  {
    label: "Communication",
    children: [
      { label: "Communication Excellence", to: "/course/communication-excellence" },
      { label: "Interpersonal Effectiveness", to: "/course/interpersonal-skills" },
      { label: "Active Listening Skills", to: "/course/conflict-resolution" },
      { label: "Business Communication", to: "/course/presentation-public-speaking" },
      { label: "Workplace Collaboration", to: "/course/customer-communication" },
    ],
  },
  {
    label: "Soft Skills",
    children: [
      { label: "Professional Excellence", to: "/course/professional-effectiveness" },
      { label: "Time Management", to: "/course/adaptability-agility" },
      { label: "Critical Thinking", to: "/course/problem-solving-decision-making" },
      { label: "Problem Solving", to: "/course/workplace-excellence" },
      { label: "Personal Productivity", to: "/course/emotional-intelligence" },
    ],
  },
  {
    label: "Coaching",
    children: [
      { label: "Coaching Skills for Managers", to: "/course/performance-coaching" },
      { label: "Mentoring Excellence", to: "/course/mentoring-programs" },
      { label: "Feedback Conversations", to: "/course/leadership-coaching" },
      { label: "Performance Coaching", to: "/course/career-coaching" },
      { label: "Employee Development", to: "/course/team-coaching" },
    ],
  },
  {
    label: "Leadership",
    children: [
      { label: "Emerging Leaders Program", to: "/course/emerging-leaders-program" },
      { label: "Leadership Excellence", to: "/course/strategic-leadership" },
      { label: "Strategic Leadership", to: "/course/people-leadership" },
      { label: "Executive Presence", to: "/course/leadership-communication" },
      { label: "Leading High-Performance Teams", to: "/course/executive-coaching" },
    ],
  },
  {
    label: "Outdoor",
    children: [
      { label: "Outdoor Team Building", to: "/course/adventure-based-learning" },
      { label: "Adventure Learning Programs", to: "/course/team-challenges" },
      { label: "Leadership Retreats", to: "/course/outdoor-leadership-labs" },
      { label: "Team Offsites", to: "/course/problem-solving-expeditions" },
      { label: "Experiential Learning Workshops", to: "/course/experiential-workshops" },
    ],
  },
  {
    label: "Challenges",
    to: "/organizational-challenges",
    children: [],
  },
  {
    label: "SIGNATURE PROGRAM",
    children: [
      { label: "Thrive @ Work", to: "/course/thrive-at-work" },
      { label: "Flourishing Teams", to: "/course/flourishing-teams" },
      { label: "Resilient Workforce Program", to: "/course/resilient-workforce-program" },
      { label: "Mental Fitness for Peak Performance", to: "/course/mental-fitness-for-peak-performance" },
      { label: "Mindfulness @ Work", to: "/course/mindfulness-at-work" },
      { label: "Workplace Yoga, Meditation & Breathwork", to: "/course/workplace-yoga-meditation-breathwork" },
      { label: "Corporate Mental Health & Emotional Wellbeing", to: "/course/corporate-mental-health-emotional-wellbeing" },
      { label: "Manager as Wellbeing Champion", to: "/course/manager-as-wellbeing-champion" },
      { label: "Mindful Leadership", to: "/course/mindful-leadership" },
      { label: "Psychological Safety & Trust", to: "/course/psychological-safety-trust" },
    ],
  },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const wishlistCount = useStore((s) => s.totalWishlistCount());
  const cart = useStore((s) => s.cart);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const giftingPaths = [
    "/gifting",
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
    "/personalization-items",
    "/international-gifts",
    "/cultural-heritage-gifting",
    "/digital-rewards",
    "/diwali",
    "/christmas",
    "/eid",
    "/new-year",
    "/womens-day",
    "/mens-day",
    "/birthdays",
  ];

  const isGiftingPage = giftingPaths.some((p) => pathname.startsWith(p));
  const showNavLinks = isGiftingPage;
  const showExploreTraining = isGiftingPage;
  const showExploreGifting = pathname.startsWith("/training");
  const showExploreBoth = pathname.startsWith("/about") || pathname.startsWith("/privacy-policy");
  const showTrainingLinks = pathname.startsWith("/training") || pathname.startsWith("/course");
  const isHome = pathname === "/";
  const isCoursePage = pathname.startsWith("/course");
  const showSecondaryNavbar = showNavLinks || showExploreGifting || showExploreBoth || showTrainingLinks;

  const [authOpen, setAuthOpen] = useState(false);
  const { user, isLoading, error, signInWithGoogle, signInWithEmail, signInWithPhone, signOut } = useAuth();

  return (
    <>
      {/* TOP BLUE STRIP */}
      {!isHome && !isCoursePage && (
        <div className="bg-[#061B49] text-[#F7F3EE] text-[11px] py-2 text-center px-4 font-light tracking-[0.2em] uppercase">
          PAN-INDIA DELIVERY · CUSTOM BRANDING · BULK CORPORATE ORDERS
        </div>
      )}

      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 page-fade">
        <div
          className="rounded-b-[28px] overflow-visible border-b border-[#E8E1D8] shadow-sm"
          style={{
            background: '#F7F3EE'
          }}
        >
          {/* TOP ROW */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* LOGO */}
              <div className="flex items-center gap-3">
                <Link to="/" className="flex items-center gap-3 group">
                  <img src={logoImg} alt="PUNYA" className="h-[65px] w-[65px]" />
                </Link>
              </div>

              {/* RIGHT ICONS */}
              <div className="flex items-center gap-1 sm:gap-2">
                <IconBtn aria-label="Search">
                  <Search className="w-[18px] h-[18px]" />
                </IconBtn>

                <IconBtn aria-label="Wishlist" asChild>
                  <Link
                    to="/wishlist"
                    className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#EFE7DD] transition-colors text-[#374151]"
                  >
                    <Heart
                      className="w-[18px] h-[18px]"
                      fill={wishlistCount > 0 ? "#D8A13B" : "none"}
                      stroke={wishlistCount > 0 ? "#D8A13B" : "currentColor"}
                    />
                    {wishlistCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 text-[10px] rounded-full bg-[#D8A13B] text-[#061B49] flex items-center justify-center font-medium">
                        {wishlistCount > 9 ? "9+" : wishlistCount}
                      </span>
                    )}
                  </Link>
                </IconBtn>

                <IconBtn aria-label="Cart" asChild>
                  <Link
                    to="/cart"
                    className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#EFE7DD] transition-colors text-[#374151]"
                  >
                    <ShoppingBag className="w-[18px] h-[18px]" />
                    <span className="absolute top-1 right-1 w-4 h-4 text-[10px] rounded-full bg-[#D8A13B] text-[#061B49] flex items-center justify-center font-medium">
                      {cartCount > 9 ? "9+" : cartCount}
                    </span>
                  </Link>
                </IconBtn>

                <UserMenu
                  user={user}
                  onSignOut={async () => {
                    await signOut();
                  }}
                  onOpenAuth={() => setAuthOpen(true)}
                />

                <IconBtn aria-label="Home" asChild>
                  <Link to="/" className="w-10 h-10 flex items-center justify-center relative">
                    <Home className="w-[18px] h-[18px]" />
                  </Link>
                </IconBtn>

                <Link
                  to="/about"
                  className="hidden sm:inline-flex ml-3 text-sm text-[#374151] hover:text-[#061B49] transition-colors tracking-wide rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  about
                </Link>
                <div className="ml-4">
                  <IconBtn aria-label="Contact Us" asChild>
                    <Link
                      to="/contact#contact-form"
                      title="Contact Us"
                      className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#EFE7DD] transition-colors text-[#374151]"
                    >
                      <Phone className="w-[18px] h-[18px]" />
                    </Link>
                  </IconBtn>
                </div>
                <AuthDialog
                  open={authOpen}
                  onOpenChange={setAuthOpen}
                  signInWithGoogle={signInWithGoogle}
                  signInWithEmail={signInWithEmail}
                  signInWithPhone={signInWithPhone}
                  isLoading={isLoading}
                  error={error}
                />
                {/* MOBILE MENU BUTTON */}
                <button
                  className="lg:hidden w-10 h-10 flex items-center justify-center ml-1 rounded-full hover:bg-[#EFE7DD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label="Menu"
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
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
                <div className="flex items-center h-12">
                  {/* EXPLORE TRAINING */}
                  {(showExploreTraining || showExploreBoth) && (
                    <Link
                      to="/training"
                      className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all mr-4"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#D8A13B]" />
                      Explore Training
                    </Link>
                  )}

                  {/* EXPLORE GIFTING */}
                  {showExploreBoth && (
                    <Link
                      to="/gifting"
                      className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all mr-4"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#D8A13B]" />
                      Explore Gifting
                    </Link>
                  )}

                  {(showExploreTraining || showExploreBoth) && (
                    <div className="h-5 w-px bg-[#D1D5DB] mr-4" />
                  )}

                  {/* GIFTING NAV LINKS */}
                  {showNavLinks && (
                    <nav className="flex items-center gap-7 text-[13px] mr-auto ml-8">
                      {secondaryLinks.map((item) => {
                        const hasChildren = item.children?.length > 0;

                        return (
                          <div key={item.label} className="relative group">
                            {hasChildren ? (
                              <button className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1">
                                {item.label}
                              </button>
                            ) : (
                              <Link
                                to={item.to ?? "/gifting"}
                                className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1"
                              >
                                {item.label}
                              </Link>
                            )}

                            {hasChildren && (
                              <div className="absolute left-0 top-full mt-2 min-w-[280px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl hidden group-hover:block z-[9999]">
                                <div className="py-2">
                                  {item.children!.map((child) => {
                                    const childHasChildren = child.children?.length > 0;

                                    return childHasChildren ? (
                                      <div key={child.label} className="relative group">
                                        <button className="flex w-full items-center justify-between px-4 py-2 text-sm text-[#4B5563] hover:bg-[#F7F3EE] hover:text-[#061B49] cursor-pointer">
                                          {child.label}
                                          <span>▶</span>
                                        </button>

                                        <div className="absolute left-full top-0 ml-1 min-w-[300px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl hidden group-hover:block">
                                          <div className="py-2">
                                            {child.children!.map((subChild) => (
                                              <Link
                                                key={subChild.label}
                                                to={subChild.to ?? "/gifting"}
                                                className="block px-4 py-2 text-sm text-[#4B5563] hover:bg-[#F7F3EE] hover:text-[#061B49]"
                                              >
                                                {subChild.label}
                                              </Link>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      <Link
                                        key={child.label}
                                        to={child.to ?? "/gifting"}
                                        className="block px-4 py-2 text-sm text-[#4B5563] hover:bg-[#F7F3EE] hover:text-[#061B49]"
                                      >
                                        {child.label}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </nav>
                  )}

                  {/* TRAINING NAV LINKS */}
                  {showTrainingLinks && (
                    <nav className="flex items-center gap-7 text-[13px] mr-auto ml-8">
                      {trainingLinks.map((item) => (
                        <div key={item.label} className="relative group">
                          {"to" in item && item.children.length === 0 ? (
                            <Link
                              to={item.to}
                              className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1"
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <button className="text-[#4B5563] hover:text-[#061B49] transition-colors tracking-wide py-1">
                              {item.label}
                            </button>
                          )}

                          {item.children && item.children.length > 0 && (
                            <div className="absolute left-0 top-full mt-2 min-w-[280px] bg-white border border-[#E5E7EB] rounded-xl shadow-xl hidden group-hover:block z-[9999]">
                              <div className="py-2">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.to}
                                    to={child.to}
                                    className="block px-4 py-2 text-sm text-[#4B5563] hover:bg-[#F7F3EE] hover:text-[#061B49] cursor-pointer"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </nav>
                  )}

                  {/* RIGHT BUTTON */}
                  {(showExploreGifting || showTrainingLinks) && (
                    <Link
                      to="/gifting"
                      className="inline-flex items-center gap-2 px-5 h-9 rounded-md bg-[#102A56] text-white text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-90 transition-all"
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

                {showNavLinks &&
                  secondaryLinks.map((item) => (
                    <div key={item.label} className="border-b border-[#E5E7EB] py-3">
                      {item.to ? (
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="block text-sm text-[#374151] hover:text-[#061B49]"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <div className="text-sm font-semibold text-[#374151]">{item.label}</div>
                      )}

                      {item.children?.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to ?? "/gifting"}
                          onClick={() => setMobileOpen(false)}
                          className="mt-2 block pl-4 text-sm text-[#374151] hover:text-[#061B49]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ))}

                {showTrainingLinks && (
                  <div className="border-b border-[#E5E7EB] py-3">
                    {trainingLinks.map((item) => (
                      <div key={item.label}>
                        {item.to ? (
                          <Link
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="block text-sm text-[#374151] hover:text-[#061B49]"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <div className="text-sm font-semibold text-[#374151]">{item.label}</div>
                        )}
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => setMobileOpen(false)}
                            className="mt-2 block pl-4 text-sm text-[#374151] hover:text-[#061B49]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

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
      className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#EFE7DD] transition-colors text-[#374151]"
    >
      {children}
    </button>
  );
}
