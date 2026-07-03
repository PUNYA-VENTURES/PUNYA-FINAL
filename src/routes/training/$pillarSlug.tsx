import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Search, ChevronDown, ArrowRight, Award, Zap, ChevronLeft } from "lucide-react";

import { getPillarBySlug, getCoursesByPillarSlug, type Course } from "@/lib/trainingData";
import { useStore } from "@/lib/store";
import { WishlistToggleButton } from "@/components/WishlistToggleButton";

export const Route = createFileRoute("/training/$pillarSlug")({
  component: PillarPage,
  loader: async ({ params }) => {
    const pillar = getPillarBySlug(params.pillarSlug);
    const courses = getCoursesByPillarSlug(params.pillarSlug);
    return { pillar, courses };
  },
});

const COURSE_PLACEHOLDER = "/src/assets/training-hero-portrait.jpg";

function PillarPage() {
  const { pillarSlug } = useParams({ from: "/training/$pillarSlug" });
  const loaderData = Route.useLoaderData();
  const pillar = loaderData?.pillar;
  const allCourses = loaderData?.courses || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<boolean | null>(null);

  const COURSE_PLACEHOLDER = "/src/assets/training-hero-portrait.jpg";

  // Filter courses
  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDuration = !selectedDuration || course.duration.includes(selectedDuration);
    const matchesMode = !selectedMode || course.deliveryMode === selectedMode;
    const matchesLevel = !selectedLevel || course.skillLevel === selectedLevel;
    const matchesCertificate = selectedCertificate === null || course.certificate === selectedCertificate;

    return matchesSearch && matchesDuration && matchesMode && matchesLevel && matchesCertificate;
  });

  if (!pillar) {
    return (
      <div className="container-luxe py-20">
        <p className="text-navy">Pillar not found</p>
      </div>
    );
  }

  return (
    <div>
      {/* Compact Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-cream py-12 md:py-16 border-b border-navy/10"
      >
        <button
          type="button"
          onClick={() =>
            window.history.length > 1
              ? window.history.back()
              : window.location.assign("/training")
          }
          className="absolute left-6 top-20 z-20 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm transition hover:bg-navy/5 md:left-8 md:top-24"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <div className="container-luxe">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-3">
                {pillar.title}
              </h1>

              <p className="text-base leading-relaxed text-navy/70 mb-6 line-clamp-3">
                {pillar.longDescription}
              </p>

              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-navy/15 bg-white">
                <span className="text-[12px] uppercase tracking-[0.2em] text-navy/60 font-semibold">
                  {allCourses.length} Programs
                </span>
              </div>
            </motion.div>

            {/* Right Image */}
            {pillar.imageUrl && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-72 md:h-80 rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  src={pillar.imageUrl}
                  alt={pillar.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent" />
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>

      {/* Featured Programs removed per request */}

      {/* Search and Filter Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-cream py-6 md:py-8 border-b border-navy/10"
      >
        <div className="container-luxe">
          {/* Search */}
          <div className="mb-6">
            <div className="flex items-center gap-3 rounded-full border border-navy/15 bg-cream px-6 py-4 shadow-sm hover:shadow-md transition-shadow">
              <Search size={20} className="text-navy/50" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent text-base placeholder:text-navy/40 focus:outline-none"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid gap-4 md:grid-cols-4">
            {/* Duration Filter */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-navy/60 mb-3 font-semibold">
                Duration
              </p>
              <select
                value={selectedDuration || ""}
                onChange={(e) => setSelectedDuration(e.target.value || null)}
                className="w-full rounded-lg border border-navy/15 bg-cream px-4 py-3 text-sm text-navy focus:border-mustard focus:outline-none transition-colors"
              >
                <option value="">All Durations</option>
                <option value="1 day">1 day</option>
                <option value="2 days">2 days</option>
                <option value="3 days">3 days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </div>

            {/* Delivery Mode Filter */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-navy/60 mb-3 font-semibold">
                Delivery Mode
              </p>
              <select
                value={selectedMode || ""}
                onChange={(e) => setSelectedMode(e.target.value || null)}
                className="w-full rounded-lg border border-navy/15 bg-cream px-4 py-3 text-sm text-navy focus:border-mustard focus:outline-none transition-colors"
              >
                <option value="">All Modes</option>
                <option value="In-Person">In-Person</option>
                <option value="Virtual">Virtual</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Blended">Blended</option>
              </select>
            </div>

            {/* Skill Level Filter */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-navy/60 mb-3 font-semibold">
                Skill Level
              </p>
              <select
                value={selectedLevel || ""}
                onChange={(e) => setSelectedLevel(e.target.value || null)}
                className="w-full rounded-lg border border-navy/15 bg-cream px-4 py-3 text-sm text-navy focus:border-mustard focus:outline-none transition-colors"
              >
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="All Levels">All Levels</option>
              </select>
            </div>
          </div>

          {/* course count removed per design */}
        </div>
      </motion.section>

      {/* Courses Grid - Premium Collection */}
      <section className="container-luxe py-6 md:py-8 bg-cream">
        {filteredCourses.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCourses.map((course, index) => (
              <PremiumCourseCard key={course.id} course={course} index={index} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-navy/60">
              No courses match your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function FeaturedCourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group h-full"
    >
      <Link
        to="/course/$courseSlug"
        params={{ courseSlug: course.slug }}
        className="flex h-full flex-col rounded-3xl bg-white border border-navy/10 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:border-mustard/30 min-h-[480px] md:min-h-[540px]"
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden bg-navy">
          <img
            src={course.imageUrl || COURSE_PLACEHOLDER}
            alt={course.title}
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              if (target.src !== COURSE_PLACEHOLDER) target.src = COURSE_PLACEHOLDER;
            }}
            className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Featured Badge */}
          <div className="absolute top-6 right-6">
            <motion.div
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              className="inline-flex items-center gap-2 bg-mustard text-navy px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold shadow-lg"
            >
              <Zap size={14} />
              Featured
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-8 min-h-[220px]">
          <div>
            <h3 className="font-display text-2xl leading-tight text-navy mb-3 group-hover:text-mustard transition-colors line-clamp-2 break-words">
              {course.title}
            </h3>
            <p className="text-navy/70 leading-relaxed mb-6 line-clamp-3 break-words">
              {course.description}
            </p>
          </div>

          {/* Meta Information */}
          <div className="space-y-4 pt-6 border-t border-navy/10">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-navy/60 font-semibold mb-1">
                  Duration
                </p>
                <p className="text-sm font-display text-navy">{course.duration}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-navy/60 font-semibold mb-1">
                  Mode
                </p>
                <p className="text-sm font-display text-navy">{course.deliveryMode}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-navy/60 font-semibold mb-1">
                  Level
                </p>
                <p className="text-sm font-display text-navy">{course.skillLevel}</p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 justify-center">
              {course.certificate && (
                <span className="inline-flex items-center gap-1 bg-mustard/10 text-mustard px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold">
                  <Award size={12} />
                  Certificate
                </span>
              )}
              <span className="inline-flex items-center gap-1 bg-navy/10 text-navy px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold">
                {course.deliveryMode === "In-Person" ? "🎓" : course.deliveryMode === "Virtual" ? "💻" : "🔄"} {course.deliveryMode}
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <button className="mt-6 w-full flex items-center justify-center gap-2 rounded-full bg-mustard text-navy py-3 text-[12px] uppercase tracking-[0.2em] font-bold transition-all duration-500 group-hover:gap-3 hover:bg-cream shadow-lg hover:shadow-xl">
            Explore Program
            <ArrowRight size={16} />
          </button>
        </div>
      </Link>
    </motion.div>
  );
}

function PremiumCourseCard({ course, index }: { course: Course; index: number }) {
  // Extract learning areas from modules (actual training structure)
  const learningAreas: string[] = course.modules
    ? course.modules.slice(0, 3).map((m) => m.title)
    : [];

  const { isCourseWishlisted, toggleCourseWishlist } = useStore((s) => ({
    isCourseWishlisted: s.isCourseWishlisted,
    toggleCourseWishlist: s.toggleCourseWishlist,
  }));

  const isActive = isCourseWishlisted(course.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
      className="group h-full"
    >
      <Link
        to="/course/$courseSlug"
        params={{ courseSlug: course.slug }}
        className={`flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500 ${
          course.type === "signature" || course.signature
            ? "signature-card hover:-translate-y-0.5"
            : "bg-white border border-navy/8 hover:shadow-xl"
        }`}
      >
        {/* Hero Image - Generous Height */}
        <div className="relative h-80 overflow-hidden bg-navy flex-shrink-0">
          <img
            src={course.imageUrl || COURSE_PLACEHOLDER}
            alt={course.title}
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              if (target.src !== COURSE_PLACEHOLDER) target.src = COURSE_PLACEHOLDER;
            }}
            className="w-full h-full object-cover block group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          <WishlistToggleButton
            active={isActive}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              toggleCourseWishlist(course);
            }}
            ariaLabel={isActive ? "Remove course from wishlist" : "Add course to wishlist"}
          />

          {/* Soft gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />

          {/* Certificate Badge - Top Left */}
          {course.certificate && (
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/98 backdrop-blur text-navy px-3 py-1.5 rounded-full text-[11px] font-semibold shadow-md"
            >
              <Award size={14} />
              Certificate Included
            </motion.div>
          )}
        </div>

        {/* Content Area - Spacious and Hierarchical */}
        <div className="flex flex-1 flex-col justify-between p-8">
          {/* Header */}
          <div>
            {/* Program Category */}
            <p className="text-[10px] uppercase tracking-[0.25em] text-navy/50 font-semibold mb-3">
              {course.pillarTitle}
            </p>

            {/* Program Name */}
            <h3 className="font-display text-3xl text-navy leading-tight mb-4 line-clamp-2">
              {course.title}
            </h3>

            {/* Short Description */}
            <p className="text-base text-navy/70 leading-relaxed mb-6">
              {course.overview}
            </p>

            {/* Core Learning Areas */}
            {learningAreas.length > 0 && (
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-navy/60 font-semibold mb-3">
                  Core Learning Areas
                </p>
                <ul className="space-y-2">
                  {learningAreas.map((area, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-mustard mt-2.5 flex-shrink-0" />
                      <span className="text-sm text-navy font-medium">{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Program Details Footer */}
          <div className="space-y-5 pt-6 border-t border-navy/10">
            {/* Details Row */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-navy/50 font-semibold mb-1.5">
                  Duration
                </p>
                <p className="text-sm font-display text-navy font-medium">{course.duration}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-navy/50 font-semibold mb-1.5">
                  Delivery Mode
                </p>
                <p className="text-sm font-display text-navy font-medium">{course.deliveryMode}</p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full flex items-center justify-center gap-2 bg-mustard hover:bg-mustard/90 text-navy px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg">
              Explore Program
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
