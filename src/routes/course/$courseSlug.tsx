import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Zap,
  Award,
  Sparkles,
  Briefcase,
  Layers,
  Globe,
  ShieldCheck,
  Users,
  Star,
  Trophy,
  Heart,
  ChevronLeft,
} from "lucide-react";

import {
  getCourseBySlug,
  getPillarBySlug,
  getCoursesByPillarSlug,
  getCoursePrice,
} from "@/lib/trainingData";

export const Route = createFileRoute("/course/$courseSlug")({
  component: CourseDetailsPage,
  loader: async ({ params }) => {
    const course = getCourseBySlug(params.courseSlug);
    const pillar = course ? getPillarBySlug(course.pillarSlug) : null;
    return { course, pillar };
  },
});

function CourseDetailsPage() {
  const loaderData = Route.useLoaderData();
  const course = loaderData?.course;
  const pillar = loaderData?.pillar;

  if (!course) {
    return (
      <div className="container-luxe py-20">
        <p className="text-navy">Course not found</p>
      </div>
    );
  }

  const { isCourseWishlisted, toggleCourseWishlist } = useStore((s) => ({
    isCourseWishlisted: s.isCourseWishlisted,
    toggleCourseWishlist: s.toggleCourseWishlist,
  }));

  const isWishlisted = isCourseWishlisted(course.slug);
  const coursePrice = getCoursePrice(course.slug);
  const relatedCourses = getCoursesByPillarSlug(course.pillarSlug).filter(
    (related) => related.slug !== course.slug,
  );

  const highlightCards = [
    {
      icon: Briefcase,
      title: "Why This Program",
      description:
        course.overview ||
        "An executive programme built to align people, purpose and performance with lasting business value.",
    },
    {
      icon: Award,
      title: "Business Impact",
      description:
        "Designed to strengthen performance through alignment, ownership, and measurable outcomes.",
    },
    {
      icon: Sparkles,
      title: "Expected Outcomes",
      description:
        "Participants gain renewed ownership, stronger collaboration and practical tools to sustain momentum.",
    },
  ];

  const gainCards = [
    ...course.benefits.map((benefit) => ({
      title: benefit,
      description: `Build ${benefit.toLowerCase()} through premium learning, reflection and practical application.`,
    })),
    { title: "Ownership Mindset", description: "Embed responsibility and pride across the team." },
    { title: "Alignment & Collaboration", description: "Create shared direction and stronger cross-functional trust." },
    { title: "Resilience & Adaptability", description: "Build confidence to adapt under pressure with calm control." },
  ].slice(0, 6);

  const approachCards = [
    { title: "Workshops", icon: Briefcase },
    { title: "Case Studies", icon: Sparkles },
    { title: "Group Activities", icon: Users },
    { title: "Action Planning", icon: ArrowRight },
    { title: "Assessments", icon: Star },
    { title: "Role Plays", icon: Globe },
    { title: "Interactive Learning", icon: Layers },
  ];

  const businessMetrics = [
    { label: "Improved Productivity", value: "+24%" },
    { label: "Better Collaboration", value: "+19%" },
    { label: "Higher Engagement", value: "+21%" },
    { label: "Leadership Growth", value: "+28%" },
    { label: "Stronger Accountability", value: "+22%" },
    { label: "Operational Clarity", value: "+17%" },
  ];

  const testimonials = [
    {
      quote:
        "This programme elevated our leadership conversations and created momentum across the organisation.",
      name: "Amit Verma",
      role: "HR Director",
      company: "Aurora Group",
    },
    {
      quote:
        "A premium learning experience that felt strategic, practical, and immediately relevant.",
      name: "Priya Kapoor",
      role: "Chief People Officer",
      company: "Nexa Labs",
    },
    {
      quote:
        "The training translated into action. Teams are more aligned and accountable.",
      name: "Rohan Mehta",
      role: "VP, Operations",
      company: "Skyline Partners",
    },
  ];

  const audienceIconMap: Record<string, typeof Globe> = {
    Employees: Users,
    Managers: Briefcase,
    "Team Leaders": Star,
    "Emerging Leaders": Sparkles,
    "Cross Functional Teams": Layers,
    "New Joiners": Globe,
  };

  const corporateCustomization =
    course.corporateCustomization ||
    `Tailored for ${course.pillarTitle} teams with enterprise-ready alignment.`;

  const infoCards = [
    { label: "Duration", value: course.duration, icon: Clock },
    { label: "Delivery", value: course.deliveryMode, icon: Zap },
    { label: "Certificate", value: course.certificate ? "Included" : "On Request", icon: Award },
    { label: "Corporate Customization", value: corporateCustomization, icon: Briefcase },
  ];

  const relatedRef = useRef<HTMLDivElement | null>(null);

  const scrollRelated = (direction: number) => {
    relatedRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <div className="bg-cream/95 text-navy">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-visible bg-transparent mb-16"
        style={{
          minHeight: '700px',
          backgroundImage: `url(${course.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: 'transparent'
        }}
      >
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative h-full">
          <button
            type="button"
            onClick={() =>
              window.history.length > 1
                ? window.history.back()
                : window.location.assign(`/training/${course.pillarSlug}`)
            }
            className="absolute left-6 top-28 z-30 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm transition hover:bg-navy/5 md:left-8 md:top-32"
          >
            <ChevronLeft size={16} /> Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className={`absolute left-1/2 z-20 mx-auto w-[72%] sm:w-[62%] lg:w-[48%] max-w-[720px] rounded-[24px] border shadow-[0_25px_60px_rgba(0,0,0,0.25)] backdrop-blur-[4px] -translate-x-1/2 ${
              course.type === "signature"
                ? "border-[#D4A437]/20 bg-[#F7EFE2]"
                : "border-cream/15 bg-[#14233A]/95"
            }`}
            style={{ top: '160px', width: 'min(720px, 70vw)' }}
          >
            <div className={`px-5 py-5 sm:px-6 sm:py-6 ${
              course.type === "signature" ? "text-[#14233A]" : "text-cream"
            }`}>
              <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.32em] font-semibold ${
                course.type === "signature"
                  ? "bg-[#FEF1D8] text-[#8b661f] border border-[#D4A437]/20"
                  : "bg-gold/10 text-gold border border-gold/20"
              }`}>
                {course.type === "signature" ? "⭐ Signature Punya Ventures Program" : pillar?.title?.toUpperCase() || 'EMPLOYEE ENGAGEMENT'}
              </span>

              <h1 className={`mt-3 text-3xl md:text-4xl lg:text-[42px] leading-tight tracking-tight font-semibold ${
                course.type === "signature" ? "text-[#14233A]" : "text-cream"
              }`}>
                {course.title}
              </h1>

              <div className={`mt-4 text-[28px] md:text-[30px] font-semibold tracking-tight ${
                course.type === "signature" ? "text-[#14233A]" : "text-cream"
              }`}>
                COMING SOON
                <span className={`block mt-2 text-sm font-medium uppercase tracking-[0.25em] ${
                  course.type === "signature" ? "text-[#14233A]/80" : "text-[#EAE7E1]/80"
                }`}>
                  Training enrollment will be available soon.
                </span>
              </div>

              <div className={`mt-3 flex flex-wrap items-center gap-2 text-[13px] ${
                course.type === "signature" ? "text-[#14233A]/90" : "text-cream/90"
              }`}>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${
                  course.type === "signature"
                    ? "border border-[#D4A437]/20 bg-[#FFF7E5] text-[#14233A]"
                    : "border border-cream/15 bg-white/5 text-cream"
                }`}>
                  ⏱
                  <span className="font-medium">{course.duration}</span>
                </span>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${
                  course.type === "signature"
                    ? "border border-[#D4A437]/20 bg-[#FFF7E5] text-[#14233A]"
                    : "border border-cream/15 bg-white/5 text-cream"
                }`}>
                  ⚡
                  <span className="font-medium">{course.deliveryMode}</span>
                </span>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${
                  course.type === "signature"
                    ? "border border-[#D4A437]/20 bg-[#FFF7E5] text-[#14233A]"
                    : "border border-cream/15 bg-white/5 text-cream"
                }`}>
                  🏆
                  <span className="font-medium">Certificate Included</span>
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
                <button className="whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy shadow-sm opacity-80 cursor-not-allowed transition-all min-w-[130px]">
                  COMING SOON
                </button>
                <button
                  type="button"
                  onClick={() => toggleCourseWishlist(course)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all min-w-[130px] ${isWishlisted ? "border-cream/20 bg-navy text-cream hover:bg-navy/90" : course.type === "signature" ? "border-gold/30 bg-transparent text-[#14233A] hover:bg-white/5" : "border-gold/30 bg-transparent text-white hover:bg-white/5"}`}
                  aria-pressed={isWishlisted}
                >
                  {isWishlisted ? "Remove from Liked List" : "Add to Liked List"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-cream pt-16 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20"
      >
        <div className="container-luxe">
          <div className="luxury-card overflow-hidden bg-white p-10 md:p-14">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#F0C372] mb-4">
              Overview
            </p>
            <h2 className="font-display text-5xl text-[#14233A] leading-tight">
              PROGRAMME OVERVIEW
            </h2>
            <div className="gold-divider mt-5 mb-6" />
            <p className="max-w-3xl text-[17px] leading-9 text-[#14233A]/80">
              {course.longDescription}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-10 md:py-12 lg:py-12"
      >
        <div className="container-luxe">
          <div className="mb-6 max-w-4xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#F0C372] mb-4">
              What You Will Gain
            </p>
            <h2 className="font-display text-5xl text-[#14233A] leading-tight">
              STRATEGIC OUTCOME
            </h2>
          </div>

          <div className="overflow-x-auto pb-4 md:overflow-visible">
            <div className="grid min-w-[320px] gap-5 md:grid-cols-2 lg:grid-cols-2">
              {gainCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group rounded-[28px] border border-[#14233A]/10 bg-[#F8F5EE] p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-luxury"
                >
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#14233A] text-[#F8F5EE] shadow-[0_18px_40px_rgba(20,35,58,0.15)]">
                    <Sparkles size={24} />
                  </div>
                  <h3 className="font-display text-2xl text-[#14233A] mb-4">{card.title}</h3>
                  <p className="text-[15px] leading-8 text-[#14233A]/75">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-cream py-10 md:py-12 lg:py-12"
      >
        <div className="container-luxe">
          <div className="mb-6 grid gap-5 items-start">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#F0C372] mb-4">
                Program Modules
              </p>
              <h2 className="font-display text-5xl text-[#14233A] leading-tight">
                A STRUCTURED LEARNING JOURNEY
              </h2>
            </div>
            <p className="text-[17px] leading-9 text-[#14233A]/75 max-w-2xl">
              Each module is designed to translate insight into action through practical frameworks, peer learning and leadership reflection.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {course.modules.map((module) => (
              <motion.div
                key={module.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="group rounded-[32px] border border-[#14233A]/15 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-luxury"
              >
                <div className="flex items-start gap-5 mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#F0C372] text-[#14233A] font-display text-2xl font-semibold shadow-[0_18px_40px_rgba(240,195,114,0.2)]">
                    {String(module.number).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#14233A]">{module.title}</h3>
                  </div>
                </div>
                <p className="text-[15px] leading-8 text-[#14233A]/75">{module.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-10 md:py-12 lg:py-12"
      >
        <div className="container-luxe">
          <div className="mb-6 grid gap-5 lg:grid-cols-[0.7fr_1.3fr] items-start">
            <div>
              <h2 className="font-display text-5xl text-[#14233A] leading-tight">
                IDEAL FOR
              </h2>
            </div>
            <p className="text-[17px] leading-9 text-[#14233A]/75">
              This programme is ideal for teams that are accountable for culture, engagement and measurable business outcomes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {course.idealFor.map((audience) => (
              <span
                key={audience}
                className="inline-flex items-center gap-3 rounded-full border border-[#F0C372]/40 bg-[#F8F5EE] px-5 py-3 text-[#14233A] text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-luxury"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#14233A] text-[#F8F5EE]">
                  ✓
                </span>
                {audience}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-cream py-10 md:py-12 lg:py-12"
      >
        <div className="container-luxe">
          <div className="mb-6">
            <h2 className="font-display text-5xl text-[#14233A] leading-tight">
              PROGRAMME DETAILS
            </h2>
          </div>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="group rounded-[28px] border border-[#14233A]/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
                >
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#F0C372] text-[#14233A] shadow-[0_18px_40px_rgba(240,195,114,0.2)]">
                    <Icon size={22} />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#14233A]/50 mb-3">
                    {item.label}
                  </p>
                  <p className="text-xl font-semibold text-[#14233A]">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#14233A] py-10 md:py-12 lg:py-12"
      >
        <div className="container-luxe text-[#F8F5EE]">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#F0C372] mb-4">
                Explore Related Programs
              </p>
              <h2 className="font-display text-5xl leading-tight">
                Continue your leadership journey with complementary programmes.
              </h2>
            </div>
            <div className="inline-flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollRelated(-1)}
                className="rounded-full border border-[#F8F5EE]/20 bg-[#14233A]/50 px-4 py-3 text-[#F8F5EE] transition hover:bg-[#14233A]/80"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollRelated(1)}
                className="rounded-full border border-[#F8F5EE]/20 bg-[#14233A]/50 px-4 py-3 text-[#F8F5EE] transition hover:bg-[#14233A]/80"
              >
                →
              </button>
            </div>
          </div>

          <div ref={relatedRef} className="flex gap-4 overflow-x-auto pb-3 scroll-smooth">
            {relatedCourses.slice(0, 5).map((related) => (
              <Link
                key={related.slug}
                to="/course/$courseSlug"
                params={{ courseSlug: related.slug }}
                className="group w-[320px] flex-none h-full rounded-[28px] border border-[#F8F5EE]/20 bg-[#F8F5EE] shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden rounded-t-[28px] bg-[#14233A]">
                  <img
                    src={related.imageUrl || course.imageUrl}
                    alt={related.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex h-full flex-col">
                  <div className="text-[11px] uppercase tracking-[0.32em] text-[#F0C372] mb-3">
                    {related.duration}
                  </div>
                  <h3 className="font-display text-2xl text-[#14233A] mb-3">{related.title}</h3>
                  <p className="text-[15px] leading-7 text-[#14233A]/75 mb-6 line-clamp-2">
                    {related.description}
                  </p>
                  <div className="mt-auto inline-flex items-center gap-2 text-[#14233A] font-semibold uppercase tracking-[0.18em] text-[12px]">
                    <span>Explore</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
