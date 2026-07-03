import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import heroCarousel1 from "@/assets/3ed5946d-5921-44d0-92ae-608ec4d5f9e8.png";
import heroCarousel2 from "@/assets/b8671b1d-a98b-406e-ae9f-679ec46e97be.png";
import heroCarousel3 from "@/assets/45c8e39a-ae7f-48d1-bc8e-a80e837500c3.png";

export function HeroSection() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const heroCarouselImages = [heroCarousel1, heroCarousel2, heroCarousel3];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % heroCarouselImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [heroCarouselImages.length]);

  return (
    <section className="relative">
      <div className="relative h-[250px] sm:h-[320px] md:h-[380px] lg:h-[560px] overflow-hidden mobile-compact-hero">
        {/* Background Carousel */}
        <div className="absolute inset-0 w-full h-full">
          {heroCarouselImages.map((imageUrl, index) => (
            <motion.img
              key={index}
              src={imageUrl}
              alt="Corporate gifting experience"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1 }}
              animate={{
                opacity: index === activeImageIndex ? 1 : 0,
                scale: index === activeImageIndex ? 1.05 : 1,
              }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/55 via-navy/20 to-transparent" />
        <div className="leaf-shadow absolute inset-0 opacity-50" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-start lg:items-center pt-4 sm:pt-6 lg:pt-0">
          <div className="bg-navy/85 backdrop-blur-md text-cream rounded-xl p-4 sm:p-6 lg:p-9 max-w-xl shadow-luxury border border-cream/10 animate-fade-up">
            <div className="text-[20px] tracking-[0.32em] text-gold uppercase">Punya Ventures</div>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2.6rem] leading-[1.05] tracking-tight">
              CORPORATE GIFTING AND
              <br />
              TRAINING SOLUTIONS
            </h1>
            <div className="gold-divider mt-4" />
            <p className="mt-4 text-cream/80 text-[13px] sm:text-[14px] leading-[1.6] font-light max-w-md">
              Premium gifting and transformational training that enhance engagement and elevate
              workplace relationships.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
              <Link
                to="/gifting"
                className="group inline-flex items-center gap-2 px-4 sm:px-6 h-10 sm:h-11 rounded-md bg-gradient-gold text-navy text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase hover:opacity-95 transition-all"
              >
                Explore Gifting{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/training"
                className="group inline-flex items-center gap-2 px-4 sm:px-6 h-10 sm:h-11 rounded-md bg-gradient-gold text-navy text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase hover:opacity-95 transition-all"
              >
                Explore Training
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
