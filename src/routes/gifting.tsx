import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import employeeWelcomeKitAdImg from "@/assets/employee welcome kit Ad image.jpeg";
import calendarSpecialDaysAdImg from "@/assets/Calendar special days ad image.jpeg";
import businessTechGiftsAdImg from "@/assets/Business and tech gifts ad image.jpeg";
import lifestyleWellnessAdImg from "@/assets/Lifestyle and wellness ad image.jpeg";
import { formatShopifyPrice, type ShopifyProduct } from "@/lib/shopify";
import { useShopifyCollection } from "@/hooks/useShopifyCollection";
import collWelcomeImg from "@/assets/Employee Welcome kit in employee gifts section.jpeg";
import collFestiveImg from "@/assets/coll-festive.jpg";
import diwaliImg from "@/assets/coll-leadership.jpg";
import collWellnessImg from "@/assets/coll-wellness.jpg";
import pMugImg from "@/assets/p-mug.jpg";
import pToteImg from "@/assets/p-tote.jpg";
import pJournalImg from "@/assets/p-journal.jpg";
import pPenImg from "@/assets/p-pen.jpg";
import pEarbudsImg from "@/assets/p-earbuds.jpg";
import pChocolateImg from "@/assets/p-chocolate.jpg";
import pCandleImg from "@/assets/p-candle.jpg";
import pBottleImg from "@/assets/p-bottle.jpg";
import rewardsRecognitionImg from "@/assets/Rewards-and-Recognition.jpg";
import learningimg from "@/assets/learning.jpg";
import aboutHeroImg from "@/assets/about-hero.jpg";
import aboutProductImg from "@/assets/about-product.jpg";
import deskImg from "@/assets/Desk.jpg";
import meetingsImg from "@/assets/Meetings.jpg";
import carryImg from "@/assets/Carry.jpg";
import catWellnessImg from "@/assets/cat-wellness.jpg";
import homeImg from "@/assets/Home.jpg";
import travelImg from "@/assets/Travel.jpg";
import apparelsImg from "@/assets/Apparels.jpg";
import ecoImg from "@/assets/Eco.jpg";
import foodImg from "@/assets/Food.jpg";
import stressImg from "@/assets/stress.jpg";
import physicalImg from "@/assets/Physical.jpg";
import milestoneImg from "@/assets/Milestone.jpg";
import vipImg from "@/assets/VIP.jpg";
import eventImg from "@/assets/Event.jpg";
import techImg from "@/assets/Tech.jpg";
import diwaliimg from "@/assets/diwali.png";
import calDiwali from "@/assets/diwali.png";
import calChristmas from "@/assets/Christmas.jpg";
import calNewYear from "@/assets/newyear.jpg";
import calEid from "@/assets/eid.jpg";
import calWoman from "@/assets/woman.jpg";
import calMens from "@/assets/mens.jpg";
import calBirthday from "@/assets/birthday.jpg";
import collInternationalImg from "@/assets/International gifts.jpeg";
import collCulturalImg from "@/assets/Cultural heritage in others section.jpeg";
import collDigitalImg from "@/assets/Digital rewards in others section.jpeg";

const heroSlides = [
  {
    title: "Employee Gifts",
    targetId: "employee-gifts",
    subtitle:
      "Celebrate Every Workplace Milestone. From onboarding to anniversaries and long-service recognition, discover curated employee gifts that leave a lasting impression.",
    features: [
      "Premium branded packaging",
      "Executive onboarding gifts",
      "Thoughtful welcome experiences",
    ],
    image: employeeWelcomeKitAdImg,
  },
  {
    title: "Calendar Special Days",
    targetId: "calendar-special-days",
    subtitle:
      "Meaningful gifts for every occasion curated with care for the moments that matter. Celebrate Festivals and special days with gifts that leave lasting impressions.",
    features: [
      "Seasonal premium collections",
      "Festive corporate elegance",
      "Custom gifting solutions",
    ],
    image: calendarSpecialDaysAdImg,
  },
  {
    title: "Business & Tech Gifts",
    targetId: "business-tech-gifts",
    subtitle:
      "Designed for today’s professionals, our curated collection of premium technology and business essentials combines functionality with timeless design.",
    features: [
      "Executive desk accessories",
      "Luxury tech experiences",
      "Corporate gifting mastery",
    ],
    image: businessTechGiftsAdImg,
  },
  {
    title: "Lifestyle & Wellness Gifts",
    targetId: "lifestyle-wellness-gifts",
    subtitle:
      "Gifts That Inspire Health and Happiness. Discover premium lifestyle and wellness gifts designed to promote balance, relaxation, and healthier everyday experiences.",
    features: [
      "Curated wellness collections",
      "Luxury lifestyle essentials",
      "Elegant self-care gifting",
    ],
    image: lifestyleWellnessAdImg,
  },
];
const employeeCards = [
  { label: "Employee Welcome Kit", image: collWelcomeImg },
  { label: "Rewards and Recognition", image: rewardsRecognitionImg },
  { label: "Learning and Workshops", image: learningimg },
];
const calendarCards = [
  { title: "Diwali Gifts", subtitle: "Warm luxury collections", image: calDiwali, route: "/diwali" },
  { title: "Christmas", subtitle: "Festive premium hampers", image: calChristmas, route: "/christmas" },
  { title: "New Year", subtitle: "Celebratory premium gifting", image: calNewYear, route: "/new-year" },
  { title: "Eid", subtitle: "Elegant curated sets", image: calEid, route: "/eid" },
  { title: "Women's Day", subtitle: "Empowering celebration gifts", image: calWoman, route: "/womens-day" },
  { title: "Men's Day", subtitle: "Sophisticated gifting essentials", image: calMens, route: "/mens-day" },
  { title: "Birthday's", subtitle: "Birthday luxury moments", image: calBirthday, route: "/birthdays" },
];
const businessCards = [
  { title: "Power Bank", image: pEarbudsImg },
  { title: "Desk Accessories", image: pBottleImg },
];
const techCards = [
  { title: "Wireless Charger", image: pEarbudsImg },
  { title: "Headphones", image: pChocolateImg },
];
const officeCards = [
  { title: "Desk Essentials", image: deskImg },
  { title: "Meetings & Conference Essentials", image: meetingsImg },
  { title: "Office Carry Essentials", image: carryImg },
];
const lifestyleCards = [
  { title: "Home & Living", image: homeImg },
  { title: "Travel", image: travelImg },
  { title: "Apparels", image: apparelsImg },
];
const wellnessCards = [
  { title: "Eco-friendly", image: ecoImg },
  { title: "Food & Gourmet", image: foodImg },
  { title: "De-stress Kits", image: stressImg },
  { title: "Physical Fitness Kit", image: physicalImg },
];
const valuesCards = [
  { title: "Wellness Retreat", image: aboutHeroImg },
  { title: "Gift Sets", image: aboutProductImg },
  { title: "Curated Hampers", image: pMugImg },
  { title: "Premium Rituals", image: pCandleImg },
];
const othersCollections = [
  { label: "International Gifts", image: collInternationalImg },
  { label: "Cultural Heritage Gifting", image: collCulturalImg },
  { label: "Digital Rewards", image: collDigitalImg },
];

export const Route = createFileRoute("/gifting")({
  head: () => ({
    meta: [
      { title: "Calendar Special Days — Punya Ventures" },
      {
        name: "description",
        content:
          "Luxury corporate gifting landing page for Calendar Special Days — premium hampers, employee gifting, wellness sets and personalization.",
      },
      { property: "og:title", content: "Calendar Special Days — Punya Ventures" },
      {
        property: "og:description",
        content:
          "Elegant festival gifting page for corporate gifting, employee kits, business essentials and personalized premium gifts.",
      },
    ],
  }),
  component: GiftingPage,
});

function GiftingPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused]);

  const calendarRef = useRef<HTMLDivElement | null>(null);
  const personalizationRef = useRef<HTMLDivElement | null>(null);
  const { products: personalizationProducts, loading: personalizationLoading } = useShopifyCollection(
    "personalization-items",
  );
  const [personalizationProgress, setPersonalizationProgress] = useState(0);

  const scrollCalendar = (direction: "left" | "right") => {
    if (!calendarRef.current) return;
    const offset = calendarRef.current.clientWidth * 0.8;
    calendarRef.current.scrollBy({
      left: direction === "right" ? offset : -offset,
      behavior: "smooth",
    });
  };

  const updatePersonalizationProgress = () => {
    if (!personalizationRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = personalizationRef.current;
    const maxScroll = scrollWidth - clientWidth;
    setPersonalizationProgress(maxScroll > 0 ? Math.min(1, scrollLeft / maxScroll) : 0);
  };

  const scrollPersonalization = (direction: "left" | "right") => {
    if (!personalizationRef.current) return;
    const offset = personalizationRef.current.clientWidth * 0.8;
    personalizationRef.current.scrollBy({
      left: direction === "right" ? offset : -offset,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updatePersonalizationProgress();
  }, []);

  return (
    <div className="bg-[#F7F3EE] text-foreground">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#F7F3EE]" />
        <div className="relative">
          <div
            className="relative overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <motion.div
              className="flex"
              animate={{ x: `-${activeSlide * 100}%` }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {heroSlides.map((slide) => (
                <div
                  key={slide.title}
                  className="min-w-full relative h-[320px] sm:h-[460px] md:h-[500px] lg:h-[500px] xl:h-[500px] bg-cover bg-center max-sm:h-[320px]"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute left-4 bottom-8 sm:left-8 sm:bottom-14 md:left-12 md:bottom-16 w-[min(92vw,640px)] max-w-2xl max-sm:left-3 max-sm:bottom-6 max-sm:w-[calc(100%-1.5rem)]">
                    <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-black/75 via-black/35 to-transparent p-4 sm:p-8 max-sm:p-4">
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/20 to-transparent" />
                      <div className="relative space-y-3 max-sm:space-y-2">
                        <h1 className="font-display text-4xl sm:text-5xl tracking-[-0.04em] text-white leading-tight drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]">
                          {slide.title}
                        </h1>
                        <p className="text-[10px] uppercase tracking-[0.4em] text-[#F4E6D8]">
                          SIMPLIFY. ELEVATE. ENJOY.
                        </p>
                        <p className="max-w-lg text-sm text-[#F5E5D6] leading-6 max-sm:text-[13px] max-sm:leading-6">
                          {slide.subtitle}
                        </p>
                        <a
                          href={`#${slide.targetId}`}
                          className="inline-flex items-center gap-3 rounded-full bg-[#1E2030]/95 px-5 py-2.5 text-sm font-semibold text-cream shadow-[0_18px_35px_-16px_rgba(0,0,0,0.4)] transition hover:bg-[#161820] max-sm:px-4 max-sm:py-2 max-sm:text-[13px]"
                        >
                          Explore the Collection <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
            <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#76624C] shadow-sm backdrop-blur-sm">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    index === activeSlide ? "bg-[#997D4E]" : "bg-[#D3C3A3] hover:bg-[#A09080]"
                  }`}
                  aria-label={`Show ${slide.title}`}
                  aria-current={index === activeSlide ? "true" : "false"}
                />
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 -bottom-10 flex justify-center">
            <div className="rounded-full bg-white/95 px-7 py-3 text-base font-display font-semibold text-[#2F2A25] shadow-[0_24px_60px_-32px_rgba(15,15,15,0.25)] ring-1 ring-black/5">
              Employee Gifting
            </div>
          </div>
        </div>
      </section>

      <section id="employee-gifts" className="bg-[#F7F3EE] pt-8 pb-10 max-sm:pt-7 max-sm:pb-8" style={{ scrollMarginTop: "5rem" }}>
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-5 max-sm:mb-4">
            <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.04em] text-[#241C16]">
              Employee Gifts
            </h2>
            <p className="mt-3 text-xs italic text-[#7A6A58] max-sm:mt-2">
              Curated gifting moments for every team occasion.
            </p>
          </div>
          <div className="mt-5 max-sm:mt-4">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-2 sm:px-0 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {employeeCards.map((card) => {
                const to =
                  card.label === "Employee Welcome Kit"
                    ? "/employee-welcome-kit"
                    : card.label === "Rewards and Recognition"
                      ? "/rewards-recognition"
                      : "/learning-workshops";
                return (
                  <Link
                    key={card.label}
                    to={to}
                    className="relative h-[220px] overflow-hidden rounded-[8px] bg-[#F1E7DB] shadow-[0_24px_48px_-30px_rgba(31,24,18,0.5)] block sm:h-[308px]"
                  >
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.img
                        src={card.image}
                        alt={card.label}
                        loading="eager"
                        className="h-full w-full object-cover object-center image-rendering-auto"
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.12 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute left-4 bottom-4 right-4">
                      <h3 className="mt-2 text-lg font-semibold text-white drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] leading-tight">
                        {card.label}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="calendar-special-days" className="bg-white/90 py-10 max-sm:py-8" style={{ scrollMarginTop: "5rem" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E160F]">
              Calendar special days
            </h2>
            <p className="mt-4 text-xs italic text-[#7A6A58]">
              Designed for curated moments across every corporate calendar.
            </p>
          </div>
          <div className="relative">
            <style>
              {
                ".hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } .hide-scrollbar::-webkit-scrollbar { display: none; }"
              }
            </style>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => scrollCalendar("left")}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E4D9C7] bg-white text-[#1E160F] shadow-sm transition hover:bg-[#F7F1E6]"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="overflow-hidden flex-1">
                <div
                  ref={calendarRef}
                  className="hide-scrollbar scroll-smooth flex gap-5 overflow-x-auto pb-4 pl-4 pr-4 sm:pl-6 sm:pr-6 snap-x snap-mandatory"
                >
                  {calendarCards.map((card) => (
                    <Link
                      key={card.title}
                      to={card.route}
                      className="flex-none w-[210px] sm:w-[280px] h-[260px] overflow-hidden rounded-[28px] border border-[#E4D8C5] bg-[#FFF9F2] shadow-[0_20px_40px_-28px_rgba(0,0,0,0.15)] block max-sm:w-[210px] max-sm:h-[260px]"
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full flex flex-col"
                      >
                        <div className="relative h-[170px] overflow-hidden max-sm:h-[170px]">
                          <motion.img
                            src={card.image}
                            alt={card.title}
                            loading="eager"
                            decoding="async"
                            className="h-full w-full object-cover object-center transform-gpu"
                            initial={{ scale: 1 }}
                            whileHover={{ scale: 1.12 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                        <div className="p-4 flex flex-col justify-center flex-1 max-sm:p-3">
                          <div className="mt-2 text-lg font-semibold text-[#1E160F] leading-tight">
                            {card.title}
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollCalendar("right")}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E4D9C7] bg-white text-[#1E160F] shadow-sm transition hover:bg-[#F7F1E6]"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="business-tech-gifts" className="bg-[#0B2352] py-6 text-cream max-sm:py-6" style={{ scrollMarginTop: "5rem" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-5 max-w-3xl rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center shadow-[0_20px_55px_-40px_rgba(0,0,0,0.45)] backdrop-blur-sm max-sm:mb-4">
            <h2 className="font-display text-3xl sm:text-4xl tracking-[-0.04em] text-white">
              Business Gifts and Tech Gifts
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  Business Gifts
                </h3>
              </div>
              <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-4">
                  <Link to="/milestone-gifts" className="block">
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative overflow-hidden rounded-[28px] bg-[#102957] shadow-[0_18px_45px_-30px_rgba(0,0,0,0.45)]"
                    >
                      <div
                        className="h-40 bg-cover bg-center max-sm:h-36"
                        style={{
                          backgroundImage: `url(${milestoneImg})`,
                          filter: "contrast(0.98) saturate(0.96) brightness(1.02)",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute left-5 bottom-5 right-5">
                        <h4 className="mt-2 text-lg font-semibold text-white leading-tight">
                          Milestone Gifts
                        </h4>
                      </div>
                    </motion.div>
                  </Link>
                  <Link to="/event-seminar-gifts" className="block">
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative overflow-hidden rounded-[28px] bg-[#102957] shadow-[0_18px_45px_-30px_rgba(0,0,0,0.45)]"
                    >
                      <div
                        className="h-40 bg-cover bg-center max-sm:h-36"
                        style={{
                          backgroundImage: `url(${eventImg})`,
                          filter: "contrast(0.98) saturate(0.96) brightness(1.02)",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute left-5 bottom-5 right-5">
                        <h4 className="mt-2 text-lg font-semibold text-white leading-tight">
                          Event / Seminar Gifts
                        </h4>
                      </div>
                    </motion.div>
                  </Link>
                </div>
                <Link to="/vip-executive-gifting" className="block">
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden rounded-[30px] shadow-[0_20px_50px_-32px_rgba(0,0,0,0.45)] max-sm:rounded-[24px]"
                  >
                    <div
                      className="h-[240px] bg-cover bg-center max-sm:h-[220px]"
                      style={{
                        backgroundImage: `url(${vipImg})`,
                        filter: "contrast(0.98) saturate(0.96) brightness(1.02)",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <div className="absolute left-5 bottom-5 right-5">
                      <h4 className="mt-2 text-lg font-semibold text-white leading-tight">
                        VIP & Executive Gifting
                      </h4>
                    </div>
                  </motion.div>
                </Link>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  Tech Gifts
                </h3>
              </div>
              <Link to="/tech-gifts" className="block">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden h-[300px] rounded-[30px] shadow-[0_20px_50px_-32px_rgba(0,0,0,0.45)] max-sm:h-[260px]"
                >
                  <div
                    className="h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${techImg})`,
                      filter: "contrast(0.98) saturate(0.96) brightness(1.02)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute left-5 bottom-5 right-5">
                    <h4 className="mt-2 text-lg font-semibold text-white leading-tight">
                      Tech Gifts
                    </h4>
                  </div>
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3E7D7] py-10 max-sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E160F]">
              Office And Work Essentials
            </h2>
            <p className="mt-4 text-xs italic text-[#7A6A58]">
              Designed for modern workspaces and refined productivity
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3 max-sm:gap-3">
            {officeCards.map((item) => {
              const to =
                item.title === "Desk Essentials"
                  ? "/desk-essentials"
                  : item.title === "Meetings & Conference Essentials"
                    ? "/meetings-conference-essentials"
                    : "/office-carry-essentials";
              return (
                <Link key={item.title} to={to} className="block">
                  <div className="luxury-card overflow-hidden bg-white border border-border">
                    <div className="relative h-48 overflow-hidden max-sm:h-44">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        style={{ filter: "contrast(0.98) saturate(0.95) brightness(1.02)" }}
                      />
                    </div>
                    <div className="p-4 max-sm:p-3">
                      <div className="text-lg font-semibold text-[#3F2C20]">{item.title}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="lifestyle-wellness-gifts" className="relative overflow-hidden bg-[#F7F3EE] pt-14 pb-10 max-sm:pt-12 max-sm:pb-8" style={{ scrollMarginTop: "5rem" }}>
        <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 max-sm:top-3">
          <div className="rounded-full bg-white/95 px-7 py-2.5 shadow-[0_24px_80px_-50px_rgba(0,0,0,0.22)] border border-white/70 backdrop-blur-sm">
            <h2 className="font-display text-2xl sm:text-3xl text-[#1E160F]">
              Lifestyle and Wellness
            </h2>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-10 max-sm:px-3 max-sm:pt-8">
          <div className="space-y-6 max-sm:space-y-5">
            <div className="space-y-4 max-sm:space-y-3">
              <div className="flex items-center gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#1E160F]">
                  Lifestyle and Essentials
                </h3>
                <div className="h-px flex-1 bg-[#C9B89D]/40" />
              </div>
              <div className="grid gap-3 sm:grid-cols-3 max-sm:gap-2.5">
                {lifestyleCards.map((item) => {
                  const to =
                    item.title === "Home & Living"
                      ? "/home-living"
                      : item.title === "Travel"
                        ? "/travel"
                        : "/apparels";
                  return (
                    <Link key={item.title} to={to} className="block">
                      <motion.div
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative overflow-hidden rounded-[28px] shadow-[0_20px_50px_-36px_rgba(0,0,0,0.18)]"
                      >
                        <div
                          className="h-40 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 max-sm:h-36"
                          style={{
                            backgroundImage: `url(${item.image})`,
                            filter: "contrast(0.98) saturate(0.95) brightness(1.02)",
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute left-4 bottom-4 right-4">
                          <div className="mt-2 text-lg font-semibold text-white leading-tight">
                            {item.title}
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-[#C9B89D]/30 pt-6 max-sm:pt-5">
              <div className="flex items-center gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#1E160F]">
                  Wellness and Values
                </h3>
                <div className="h-px flex-1 bg-[#C9B89D]/40" />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-4 max-sm:gap-2.5">
                {wellnessCards.map((item) => {
                  const to =
                    item.title === "Eco-friendly"
                      ? "/eco-friendly"
                      : item.title === "Food & Gourmet"
                        ? "/food-gourmet"
                        : item.title === "De-stress Kits"
                          ? "/de-stress-kits"
                          : "/physical-fitness-kit";
                  return (
                    <Link key={item.title} to={to} className="block">
                      <motion.div
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative overflow-hidden rounded-[24px] shadow-[0_16px_40px_-32px_rgba(0,0,0,0.18)]"
                      >
                        <div
                          className="h-32 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 max-sm:h-28"
                          style={{
                            backgroundImage: `url(${item.image})`,
                            filter: "contrast(0.98) saturate(0.95) brightness(1.02)",
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute left-4 bottom-4 right-4">
                          <div className="mt-2 text-lg font-semibold text-white leading-tight">
                            {item.title}
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 max-sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 max-sm:mb-4 text-center">
            <div className="mx-auto max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl text-[#1E160F]">
                Personalization Items
              </h2>
              <p className="mt-4 text-xs italic text-[#7A6A58]">
                Crafted with personal touches for memorable gifting experiences
              </p>
            </div>
          </div>
          <div className="relative">
            <style>
              {
                ".hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } .hide-scrollbar::-webkit-scrollbar { display: none; }"
              }
            </style>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => scrollPersonalization("left")}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E4D9C7] bg-white text-[#1E160F] shadow-sm transition hover:bg-[#F7F1E6]"
                aria-label="Scroll personalization left"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="overflow-hidden flex-1">
                <div
                  ref={personalizationRef}
                  onScroll={updatePersonalizationProgress}
                  className="hide-scrollbar scroll-smooth flex gap-6 overflow-x-auto pb-4 pl-4 pr-4 sm:pl-6 sm:pr-6 snap-x snap-mandatory"
                >
                  {personalizationLoading ? (
                    <div className="flex h-[360px] w-full items-center justify-center rounded-[28px] border border-[#E4D8C5] bg-[#FBF6EE] text-sm text-[#7A6A58] max-sm:h-[280px]">
                      Loading personalization items...
                    </div>
                  ) : personalizationProducts.length === 0 ? (
                    <div className="flex h-[360px] w-full items-center justify-center rounded-[28px] border border-[#E4D8C5] bg-[#FBF6EE] text-sm text-[#7A6A58] max-sm:h-[280px]">
                      No personalization items available yet.
                    </div>
                  ) : (
                    personalizationProducts.map((product: ShopifyProduct) => (
                      <div
                        key={product.id}
                        className="flex-none w-[210px] max-w-[210px] h-[280px] flex flex-col overflow-hidden rounded-[28px] border border-[#E4D8C5] bg-[#FBF6EE] shadow-[0_20px_40px_-30px_rgba(0,0,0,0.15)] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(0,0,0,0.18)] max-sm:w-[210px] max-sm:max-w-[210px] max-sm:h-[280px]"
                      >
                        <div className="h-[170px] overflow-hidden max-sm:h-[170px]">
                          <img
                            src={product.featuredImage?.url ?? ""}
                            alt={product.featuredImage?.altText ?? product.title}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between max-sm:p-3">
                          <div>
                            <div className="text-lg font-semibold text-[#3F2C20]">
                              {product.title}
                            </div>
                          </div>
                          <div className="mt-3 text-sm uppercase tracking-[0.3em] text-[#9A7B54]">
                            {formatShopifyPrice(product.priceRange.minVariantPrice.amount)}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollPersonalization("right")}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#E4D9C7] bg-white text-[#1E160F] shadow-sm transition hover:bg-[#F7F1E6]"
                aria-label="Scroll personalization right"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <Link
              to="/personalization-items"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#3F2C20] transition-colors hover:text-[#1E160F]"
            >
              View All Personalized Items <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-10 max-sm:py-8">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-5 max-sm:mb-4">
            <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.04em] text-[#241C16]">
              Others
            </h2>
            <p className="mt-3 text-xs italic text-[#7A6A58] max-sm:mt-2">
              Premium luxury collections for special moments and exclusive selections.
            </p>
          </div>
          <div className="mt-5 max-sm:mt-4">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-2 sm:px-0 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {othersCollections.map((card) => {
                const to =
                  card.label === "International Gifts"
                    ? "/international-gifts"
                    : card.label === "Cultural Heritage Gifting"
                      ? "/cultural-heritage-gifting"
                      : "/digital-rewards";
                return (
                  <Link
                    key={card.label}
                    to={to}
                    className="relative h-[220px] overflow-hidden rounded-[8px] bg-[#F1E7DB] shadow-[0_24px_48px_-30px_rgba(31,24,18,0.5)] block sm:h-[308px]"
                  >
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.img
                        src={card.image}
                        alt={card.label}
                        loading="eager"
                        className="h-full w-full object-cover object-center image-rendering-auto"
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.12 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute left-4 bottom-4 right-4">
                      <h3 className="mt-2 text-lg font-semibold text-white leading-tight">
                        {card.label}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
