import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { getAllPillars, getCourseBySlug, getCoursesByPillarSlug, type Course } from "@/lib/trainingData";
import { useStore } from "@/lib/store";
import { WishlistToggleButton } from "@/components/WishlistToggleButton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Heart,
  HeartPulse,
  MessageCircle,
  GraduationCap,
  Compass,
  Trees,
  Users,
  Search,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Stethoscope,
  PenTool,
  Rocket,
  ShieldCheck,
  Flame,
  Award,
  Handshake,
  UserMinus,
  Move,
  HandHeart,
  Target,
} from "lucide-react";

import trainingHomeImg from "@/assets/traninghome.jpeg";
import engagementImg from "@/assets/training-engagement.jpg";
import wellbeingImg from "@/assets/training-wellbeing.jpg";
import leadershipImg from "@/assets/training-leadership.jpg";
import outdoorImg from "@/assets/training-outdoor.jpg";
import communicationImg from "@/assets/training-communication.jpg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Corporate Training Solutions — Punya Ventures" },
      {
        name: "description",
        content:
          "Experiential learning, leadership, wellbeing and engagement programmes for high-performance organisations.",
      },
      { property: "og:title", content: "Corporate Training — Punya Ventures" },
    ],
  }),
  component: TrainingPage,
});

/* ---------- Data ---------- */

const heroBadges = [
  { label: "Leadership", x: "-8%", y: "8%" },
  { label: "Team Building", x: "82%", y: "4%" },
  { label: "Wellbeing", x: "-12%", y: "52%" },
  { label: "Communication", x: "84%", y: "44%" },
  { label: "Coaching", x: "70%", y: "86%" },
];

const quickCategories = [
  { label: "Employee Engagement", icon: Users },
  { label: "Employee Wellbeing", icon: HeartPulse },
  { label: "Communication Skills", icon: MessageCircle },
  { label: "Soft Skills", icon: Sparkles },
  { label: "Coaching & Mentoring", icon: Compass },
  { label: "Leadership Development", icon: GraduationCap },
  { label: "Outdoor Learning", icon: Trees },
];

const pillars = getAllPillars();

const challenges = [
  {
    key: "engagement",
    title: "Low Employee Engagement",
    symptoms: ["Disengaged teams", "High attrition", "Quiet quitting"],
    solutions: ["Engagement diagnostics", "Culture sprints", "Manager enablement"],
    impact: ["+34% retention", "+22% productivity", "Higher eNPS"],
  },
  {
    key: "leadership",
    title: "Leadership Gap",
    symptoms: ["Unprepared managers", "Slow decisions", "Stalled growth"],
    solutions: ["First-time manager labs", "Executive coaching", "Decision craft"],
    impact: ["2x leader readiness", "Faster execution", "Stronger bench"],
  },
  {
    key: "wellbeing",
    title: "Burnout & Wellbeing",
    symptoms: ["Stress signals", "Absenteeism", "Low energy"],
    solutions: ["Mental fitness", "Resilience lab", "Workplace yoga"],
    impact: ["−40% absenteeism", "Calmer culture", "Sustained focus"],
  },
];

const approach = [
  { step: "Diagnose", icon: Stethoscope, body: "Listen, assess and map the real gap." },
  { step: "Design", icon: PenTool, body: "Craft programmes around your context." },
  { step: "Deliver", icon: Rocket, body: "Facilitate with rigour and warmth." },
  { step: "Sustain", icon: ShieldCheck, body: "Embed rituals, measure, reinforce." },
];

type FilterState = {
  Category: string;
  Audience: string;
  Format: string;
  query: string;
};

const filterOptions = {
  Category: [
    "Employee Engagement & Culture Building",
    "Employee Wellbeing & Resilience",
    "Communication & Interpersonal Effectiveness",
    "Soft Skills & Professional Excellence",
    "Coaching & Mentoring",
    "Leadership Development",
    "Outdoor & Experiential Learning",
  ],
  Audience: [
    "Individual Contributors",
    "Team Leaders & Managers",
    "Senior Leaders",
    "Cross-Functional Teams",
    "HR & People Professionals",
  ],
  Format: [
    "Classroom",
    "Virtual",
    "Outdoor",
    "Leadership Retreat",
    "Team Offsite",
    "Experiential Learning",
  ],
};

const categoryMap: Record<string, string> = {
  "Employee Engagement": "Employee Engagement & Culture Building",
  "Employee Wellbeing & Resilience": "Employee Wellbeing & Resilience",
  "Communication & Interpersonal Effectiveness": "Communication & Interpersonal Effectiveness",
  "Soft Skills & Professional Excellence": "Soft Skills & Professional Excellence",
  "Coaching & Mentoring": "Coaching & Mentoring",
  "Leadership Development": "Leadership Development",
  "Outdoor & Experiential Learning": "Outdoor & Experiential Learning",
  "Learning Analytics & LMS Solutions": "Learning Analytics & LMS Solutions",
};

function getCourseCategories(course: Course): string[] {
  const baseCategory = categoryMap[course.pillarTitle] ?? course.pillarTitle;
  const categories = course.categories ?? [baseCategory];
  return Array.from(new Set([baseCategory, ...categories]));
}

function getCourseFormatTags(course: Course): string[] {
  const explicitFormats = typeof course.programFormat === "string" ? [course.programFormat] : Array.isArray(course.programFormat) ? course.programFormat : [];
  const tags = new Set(explicitFormats.map((format) => format));

  if (!explicitFormats.length) {
    if (course.deliveryMode === "Virtual") {
      tags.add("Virtual");
    }
    if (course.deliveryMode === "In-Person" || course.deliveryMode === "Hybrid") {
      tags.add("Classroom");
    }

    if (course.pillarSlug === "outdoor-experiential") {
      tags.add("Outdoor");
      tags.add("Experiential Learning");
      tags.add("Team Offsite");
    }

    if (/Retreat|Leadership Retreat/i.test(course.title)) {
      tags.add("Leadership Retreat");
    }
    if (/(Team|Bonding|Collaboration|Challenge|Expedition|Offsite|Experiential|Workshop|Lab)/i.test(course.title)) {
      tags.add("Team Offsite");
      tags.add("Experiential Learning");
    }
    if (/Outdoor/i.test(course.title)) {
      tags.add("Outdoor");
    }
  }

  if (course.deliveryMode === "In-Person" && /Outdoor|Adventure|Expedition|Offsite|Lab/i.test(course.title)) {
    tags.add("Outdoor");
  }

  return Array.from(tags).filter(Boolean);
}

function matchesCourseAudience(course: Course, audienceFilter: string): boolean {
  if (!audienceFilter) return true;

  const normalized = audienceFilter.toLowerCase();
  const tags = course.idealFor.map((tag) => tag.toLowerCase());

  if (normalized === "individual contributors") {
    return tags.some((tag) => tag.includes("individual contributor") || tag.includes("anyone") || tag.includes("new team") || tag.includes("busy professionals") || tag.includes("high performers") || tag.includes("entry") || tag.includes("beginners"));
  }
  if (normalized === "team leaders & managers") {
    return tags.some((tag) => tag.includes("manager") || tag.includes("team lead") || tag.includes("team leaders") || tag.includes("supervisor"));
  }
  if (normalized === "senior leaders") {
    return tags.some((tag) => tag.includes("senior") || tag.includes("executive") || tag.includes("c-suite"));
  }
  if (normalized === "cross-functional teams") {
    return tags.some((tag) => tag.includes("cross-functional") || tag.includes("cross functional") || tag.includes("teams") || tag.includes("team"));
  }
  if (normalized === "hr & people professionals") {
    return tags.some((tag) => tag.includes("hr") || tag.includes("people") || tag.includes("wellness") || tag.includes("talent") || tag.includes("culture"));
  }

  return tags.some((tag) => tag.includes(normalized));
}

function matchesCourseFilters(course: Course, filters: FilterState): boolean {
  if (filters.Category && !getCourseCategories(course).includes(filters.Category)) {
    return false;
  }

  if (filters.Format && !getCourseFormatTags(course).includes(filters.Format)) {
    return false;
  }

  if (filters.Audience && !matchesCourseAudience(course, filters.Audience)) {
    return false;
  }

  const query = filters.query.trim().toLowerCase();
  if (query) {
    const haystack = [course.title, course.description, course.overview, course.pillarTitle].join(" ").toLowerCase();
    if (!haystack.includes(query)) {
      return false;
    }
  }

  return true;
}

const showcase = [
  {
    key: "engagement",
    label: "Employee Engagement",
    title: "Employee Engagement",
    icon: Users,
    image: engagementImg,
    headline:
      "Creating connected, motivated, and purpose-driven workplaces where employees feel valued, empowered, and inspired to collaborate, grow, and contribute their best every day.",
    body: "Empowering workplaces through meaningful engagement that inspires collaboration, trust, motivation, and growth. Creating a culture where people feel valued, connected, and driven to achieve success together.",
    pills: [
      { label: "Team Building & Team Bonding", x: "6%", y: "10%" },
      { label: "Culture Building", x: "78%", y: "4%" },
      { label: "Employee Motivation & Ownership", x: "82%", y: "32%" },
      { label: "Recognition & Appreciation", x: "4%", y: "44%" },
      { label: "Employee Experience", x: "74%", y: "62%" },
      { label: "Collaboration & Trust Building", x: "6%", y: "76%" },
    ],
  },
  {
    key: "wellbeing",
    label: "Employee Wellbeing",
    title: "Employee Wellbeing",
    icon: HeartPulse,
    image: wellbeingImg,
    headline:
      "Nurturing resilient, balanced, and energised teams through holistic wellbeing practices that honour the mind, body, and spirit of every employee.",
    body: "Programmes that build mental fitness, restore energy and protect focus — so people can perform sustainably without burning out.",
    pills: [
      { label: "Stress Management", x: "6%", y: "10%" },
      { label: "Meditation Programs", x: "78%", y: "6%" },
      { label: "Mindfulness", x: "82%", y: "34%" },
      { label: "Work Life Integration", x: "4%", y: "46%" },
      { label: "Yoga & Breathing", x: "74%", y: "64%" },
      { label: "Resilience & Recovery", x: "6%", y: "78%" },
    ],
  },
  {
    key: "communication",
    label: "Communication Skills",
    title: "Communication & Interpersonal",
    icon: MessageCircle,
    image: communicationImg,
    headline:
      "Conversations that move people, ideas and decisions forward, clarity, presence and listening as a daily craft.",
    body: "Build executive presence, navigate difficult conversations and tell stories that earn attention across cultures and contexts.",
    pills: [
      { label: "Executive Presence", x: "6%", y: "10%" },
      { label: "Storytelling at Work", x: "78%", y: "6%" },
      { label: "Active Listening", x: "82%", y: "34%" },
      { label: "Difficult Conversations", x: "4%", y: "46%" },
      { label: "Cross Cultural Fluency", x: "74%", y: "64%" },
      { label: "Influence & Persuasion", x: "6%", y: "78%" },
    ],
  },
  {
    key: "soft",
    label: "Soft Skills",
    title: "Soft Skills & Excellence",
    icon: Sparkles,
    image: communicationImg,
    headline:
      "Polished essentials for credibility, clarity and consistency, the quiet skills that compound into professional excellence.",
    body: "From personal branding to critical thinking, equip teams with the refined fundamentals of modern professional life.",
    pills: [
      { label: "Professional Effectiveness", x: "6%", y: "10%" },
      { label: "Business Etiquette", x: "78%", y: "6%" },
      { label: "Problem Solving & Decision Making", x: "82%", y: "34%" },
      { label: "Adaptability & Agility", x: "4%", y: "46%" },
      { label: "Workplace Excellence", x: "74%", y: "64%" },
      { label: "Emotional Intelligence", x: "6%", y: "78%" },
    ],
  },
  {
    key: "coaching",
    label: "Coaching & Mentoring",
    title: "Coaching & Mentoring",
    icon: Compass,
    image: leadershipImg,
    headline:
      "One to one journeys that unlock leaders and teams, confidential, structured, and quietly transformative.",
    body: "Executive coaching, peer mentoring circles and internal coach certification that build a culture of growth.",
    pills: [
      { label: "Executive Coaching", x: "6%", y: "10%" },
      { label: "Leadership Coaching", x: "78%", y: "6%" },
      { label: "Performance Coaching", x: "82%", y: "34%" },
      { label: "Career Coaching", x: "4%", y: "46%" },
      { label: "Team Coaching", x: "74%", y: "64%" },
      { label: "Mentoring Programs", x: "6%", y: "78%" },
    ],
  },
  {
    key: "leadership",
    label: "Leadership Development",
    title: "Leadership Development",
    icon: GraduationCap,
    image: leadershipImg,
    headline:
      "Considered programmes for first-time, mid and senior leaders, the leap from doer to decision-maker.",
    body: "Sharpen strategic thinking, decision craft and executive presence at every inflection point of a leader's journey.",
    pills: [
      { label: "First Time Managers", x: "6%", y: "10%" },
      { label: "Mid Career Pivot", x: "78%", y: "6%" },
      { label: "Executive Studio", x: "82%", y: "34%" },
      { label: "Strategic Thinking", x: "4%", y: "46%" },
      { label: "Decision Craft", x: "74%", y: "64%" },
      { label: "Senior Team Alignment", x: "6%", y: "78%" },
    ],
  },
  {
    key: "outdoor",
    label: "Outdoor Learning",
    title: "Outdoor & Experiential",
    icon: Trees,
    image: outdoorImg,
    headline:
      "Immersive offsites in nature that rewire teams and trust, decisions under real constraints, away from the desk.",
    body: "Trekking offsites, wilderness labs and adventure sprints that turn shared challenge into shared belief.",
    pills: [
      { label: "Leadership Retreat", x: "6%", y: "10%" },
      { label: "Wilderness Lab", x: "78%", y: "6%" },
      { label: "Trekking Offsite", x: "82%", y: "34%" },
      { label: "Adventure Sprints", x: "4%", y: "46%" },
      { label: "Trail Coaching", x: "74%", y: "64%" },
      { label: "Nature Immersion", x: "6%", y: "78%" },
    ],
  },
];

/* ---------- Page ---------- */

function TrainingPage() {
  const routerState = useRouterState();
  const isChildRouteActive = routerState.location.pathname !== "/training";
  const [filtersState, setFiltersState] = useState<FilterState>({
    Category: "",
    Audience: "",
    Format: "",
    query: "",
  });

  // If a child route is active (like /training/employee-engagement), render the child component
  if (isChildRouteActive) {
    return <Outlet />;
  }

  // Otherwise render the main training page
  return (
    <div>
      <Hero />
      <QuickCategories />
      <Pillars filters={filtersState} />
      <SignatureProgramsSection />
      <Challenges />
      <Approach />
      <Filters filters={filtersState} onChange={setFiltersState} />
      <CTA />
    </div>
  );
}

function SignatureProgramsSection() {
  const signatureCourses = getCoursesByPillarSlug("employee-wellbeing-resilience").filter(
    (course) => course.type === "signature" || course.signature,
  );

  return (
    <section className="relative overflow-hidden py-18 md:py-24">
      <div className="signature-showcase-panel relative overflow-hidden rounded-[32px] border border-white/15 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.28),_transparent_24%),linear-gradient(135deg,_#fdf2d0_0%,_#f8de86_26%,_#efc343_100%)] shadow-[0_32px_80px_-40px_rgba(236,190,60,0.25)] px-6 py-10 md:px-10 md:py-14">
        <div className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mt-4 font-display text-5xl font-semibold uppercase tracking-[0.02em] text-navy md:text-6xl">
              SIGNATURE PROGRAM
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-navy/70 md:text-base">
              Discover our flagship learning experiences designed exclusively by Punya Ventures to build resilient employees, mindful leaders and high-performing teams.
            </p>
          </div>

          <div className="mt-12 relative">
            <Carousel
              opts={{
                align: "start",
                containScroll: "trimSnaps",
                dragFree: false,
                loop: true,
                skipSnaps: false,
              }}
              className="overflow-hidden"
            >
              <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-[#E5E7EB] shadow-[0_18px_40px_-28px_rgba(0,0,0,0.22)] text-[#102A56] hover:bg-[#D8A13B]/10" />
              <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-[#E5E7EB] shadow-[0_18px_40px_-28px_rgba(0,0,0,0.22)] text-[#102A56] hover:bg-[#D8A13B]/10" />
              <CarouselContent className="flex items-stretch">
                {signatureCourses.map((course) => (
                  <CarouselItem
                    key={course.slug}
                    className="basis-auto min-w-[100%] md:min-w-[50%] lg:min-w-[33.333%]"
                  >
                    <Link
                      to="/course/$courseSlug"
                      params={{ courseSlug: course.slug }}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 cursor-pointer relative signature-card hover:-translate-y-0.5 focus-visible:ring-[#D6B24C]/70"
                      aria-label={`View course ${course.title}`}
                    >
                      <div className="relative h-[150px] overflow-hidden bg-navy/5">
                        <img
                          src={course.imageUrl || engagementImg}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-center"
                        />
                        <CourseWishlistToggle course={course} />
                      </div>
                      <div className="relative flex flex-1 flex-col justify-between p-3.5">
                        <div>
                          <span className="inline-flex items-center gap-0.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-bold mb-2 signature-card-badge">
                            ⭐ Signature
                          </span>
                          <h4 className="min-h-[3rem] overflow-hidden text-[15px] font-display leading-tight line-clamp-2 text-[#14233A]">
                            {course.title}
                          </h4>
                          <p className="mt-2 text-[12.5px] leading-5 line-clamp-2 text-[#42506A]">
                            {course.description}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-end text-[#D6B24C]">
                          <span className="text-[12px] font-semibold uppercase tracking-[0.2em]">
                            Learn More
                          </span>
                          <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" size={14} />
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/training/$pillarSlug"
              params={{ pillarSlug: "employee-wellbeing-resilience" }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-mustard px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-navy shadow-[0_16px_40px_-20px_rgba(236,190,60,0.45)] transition-all duration-300 hover:bg-mustard/90"
            >
              Explore Employee Wellbeing & Resilience Programs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseWishlistToggle({ course }: { course: Course | { slug: string } }) {
  const { isCourseWishlisted, toggleCourseWishlist } = useStore((s) => ({
    isCourseWishlisted: s.isCourseWishlisted,
    toggleCourseWishlist: s.toggleCourseWishlist,
  }));

  const active = isCourseWishlisted(course.slug);
  const resolvedCourse = "id" in course ? course : getCourseBySlug(course.slug);

  return (
    <WishlistToggleButton
      active={active}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!resolvedCourse) return;
        toggleCourseWishlist(resolvedCourse);
      }}
      ariaLabel={active ? "Remove course from wishlist" : "Add course to wishlist"}
    />
  );
}


/* ---------- Sections ---------- */

function Hero() {
  const scrollToPillars = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("training-pillars");
    if (!target) return;

    const topOffset = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 100);
    window.scrollTo({ top: topOffset, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[oklch(0.97_0.018_82)] pt-24 pb-20 md:pt-32 md:pb-24">
      <button
        type="button"
        onClick={() =>
          window.history.length > 1
            ? window.history.back()
            : window.location.assign("/")
        }
        className="absolute left-6 top-16 z-20 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/95 px-3 py-2 text-sm font-semibold text-navy shadow-sm transition hover:bg-navy/5 md:left-8 md:top-20"
      >
        <ChevronLeft size={16} /> Back
      </button>
      {/* organic blobs */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-mustard/35 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-mustard-soft/50 blur-3xl" />

      <div className="container-luxe relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow text-[3rem] md:text-[3.5rem]">Corporate Training Solutions</span>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] text-navy md:text-6xl lg:text-7xl">
            Building engaged employees, strong teams &
            <span className="text-mustard"> high performance</span> organisations.
          </h1>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-navy/65">
            Experiential learning, employee engagement, wellbeing, leadership development, coaching,
            mentoring and organisational transformation crafted for organisations that value
            depth.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="btn-ghost-luxe inline-flex items-center gap-2">
                  SIGNATURE PROGRAM
                  <ChevronDown size={14} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64">
                <DropdownMenuLabel>Signature Programmes</DropdownMenuLabel>
                {getCoursesByPillarSlug("employee-wellbeing-resilience")
                  .filter((course) => course.type === "signature" || course.signature)
                  .map((course) => (
                    <DropdownMenuItem asChild key={course.slug}>
                      <Link to="/course/$courseSlug" params={{ courseSlug: course.slug }}>
                        {course.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <a href="#training-pillars" onClick={scrollToPillars} className="btn-luxe">
              Explore Programmes <ArrowUpRight size={14} />
            </a>
            <Link to="/contact" className="btn-ghost-luxe">
              Talk to our team
            </Link>
          </div>

        </motion.div>

        {/* Right portrait + floating badges */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[480px]">
          <div className="absolute inset-6 rounded-[44%_56%_60%_40%_/_50%_45%_55%_50%] bg-mustard/70" />
          <div className="absolute inset-10 overflow-hidden rounded-[42%_58%_55%_45%_/_48%_52%_48%_52%] shadow-[0_30px_80px_-30px_rgba(14,42,71,0.45)]">
            <img
              src={trainingHomeImg}
              alt="Training hero image"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

function QuickCategories() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const total = showcase.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDirection(1);
      setActive((a) => (a + 1) % total);
    }, 4500);
    return () => clearInterval(t);
  }, [paused, total]);

  const go = (dir: number) => {
    setDirection(dir);
    setActive((a) => (a + dir + total) % total);
  };

  const current = showcase[active];

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section
      className="relative overflow-hidden bg-[oklch(0.97_0.018_82)] pt-12 pb-16 md:pt-14 md:pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-luxe">
        {/* Section heading */}
        <div className="mb-8 text-center md:mb-12">
          <h2 className="font-display text-3xl font-semibold uppercase tracking-[0.18em] text-navy md:text-4xl lg:text-[42px]">
            Explore Our Learning Ecosystem
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-navy/60 md:text-base">
            Interactive learning solutions designed to strengthen people, teams, leadership,
            wellbeing, and workplace performance.
          </p>
        </div>

        {/* Stage */}
        <div className="relative mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr_1fr]">
          {/* Left content */}
          <div className="relative min-h-[260px] lg:pr-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.key + "-left"}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-[22px] leading-snug text-navy md:text-[26px]">
                  {current.headline}
                </p>
                <p className="mt-5 text-[14px] leading-relaxed text-navy/65">{current.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center image + floating pills */}
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            {/* organic mustard shapes */}
            <div className="pointer-events-none absolute inset-[12%] rounded-full bg-mustard/70" />
            <div className="pointer-events-none absolute right-[6%] bottom-[14%] h-24 w-24 rounded-full bg-mustard-soft/70 blur-[2px]" />
            <div className="pointer-events-none absolute left-[10%] top-[8%] h-16 w-16 rounded-full bg-mustard/40" />

            <div className="absolute inset-[10%] overflow-hidden rounded-[46%_54%_52%_48%_/_48%_52%_48%_52%]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={current.key + "-img"}
                  src={current.image}
                  alt={current.title}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Bottom navy title pill */}
            <div className="absolute -bottom-6 left-1/2 w-[88%] -translate-x-1/2">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.key + "-title"}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-full bg-navy py-4 text-center font-display text-[20px] uppercase tracking-[0.18em] text-mustard shadow-[0_22px_50px_-25px_rgba(14,42,71,0.7)] md:text-[24px]"
                >
                  {current.title}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right column — progress + arrows */}
          <div className="relative flex flex-col items-end gap-6 lg:pl-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous category"
                className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 bg-cream text-navy transition-all duration-300 hover:bg-navy hover:text-cream cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next category"
                className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 bg-cream text-navy transition-all duration-300 hover:bg-navy hover:text-cream cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex w-full max-w-[220px] flex-col gap-2">
              <div className="flex justify-between text-[10px] uppercase tracking-[0.28em] text-navy/50">
                <span>{String(active + 1).padStart(2, "0")}</span>
                <span>{String(total).padStart(2, "0")}</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-navy/15">
                <motion.div
                  key={current.key + "-bar"}
                  initial={{ width: "0%" }}
                  animate={{ width: paused ? `${((active + 1) / total) * 100}%` : "100%" }}
                  transition={{ duration: paused ? 0.4 : 4.5, ease: "linear" }}
                  className="h-full bg-mustard"
                />
              </div>
              <p className="mt-2 text-right text-[11px] uppercase tracking-[0.22em] text-navy/55">
                {current.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars({ filters }: { filters: FilterState }) {
  return (
    <section id="training-pillars" className="container-luxe py-16 md:py-24 scroll-mt-28">
      <style>{".hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } .hide-scrollbar::-webkit-scrollbar { display: none; }"}</style>
      <div className="flex flex-col items-center text-center">
        <span className="eyebrow">Our Curriculum</span>
        <h2 className="mt-4 font-display text-5xl text-navy md:text-6xl text-center">
          Pillars of corporate learning
        </h2>
        <div className="divider-gold mt-6" />
      </div>

      <div className="mt-16 flex flex-col gap-10">
        {pillars.map((p, i) => {
          const visibleCourses = p.courses
            .map((slug) => getCourseBySlug(slug))
            .filter((course): course is Course => Boolean(course))
            .filter((course) => matchesCourseFilters(course, filters));

          const filteredCourses = p.slug === "employee-wellbeing-resilience"
            ? visibleCourses
            : visibleCourses.filter((course) => course.type !== "signature");

          if (!filteredCourses.length) {
            return null;
          }

          const courses = filteredCourses.map((course) => ({
            title: course.title,
            slug: course.slug,
            signature: course.type === "signature",
            imageUrl:
              course.imageUrl ??
              (i === 1
                ? wellbeingImg
                : i === 2
                ? communicationImg
                : i === 3
                ? engagementImg
                : i === 4 || i === 5
                ? leadershipImg
                : outdoorImg),
          }));

          return (
            <TrainingPillarCarousel
              key={p.title}
              pillarSlug={p.slug}
              pillarNumber={i + 1}
              pillarTitle={p.title}
              pillarDescription={p.blurb}
              courses={courses}
              index={i}
            />
          );
        })}
      </div>
    </section>
  );
}

function TrainingPillarCarousel({
  pillarSlug,
  pillarNumber,
  pillarTitle,
  pillarDescription,
  courses,
  index,
}: {
  pillarSlug: string;
  pillarNumber: number;
  pillarTitle: string;
  pillarDescription: string;
  courses: { title: string; slug: string; imageUrl: string; signature: boolean }[];
  index: number;
}) {
  const alt = index % 2 === 1;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);

  const descMap: Record<string, string> = {
    "Team Building & Team Bonding": "Strengthen collaboration, trust, and interpersonal connection.",
    "Employee Motivation & Ownership": "Develop accountability, ownership mindset, and intrinsic motivation.",
    "Culture Building": "Align behaviours with organizational values and build shared purpose.",
    "Recognition & Appreciation": "Create meaningful practices that acknowledge contributions and boost morale.",
    "Employee Experience": "Design experiences that improve engagement, retention, and belonging.",
    "Collaboration & Trust Building": "Hands-on activities to foster trust and cross-functional teamwork.",
    "Stress Management & Resilience": "In today's fast-paced work environment, employees often face increasing pressure, change, and workplace challenges. This program helps participants develop practical strategies to manage stress effectively, build emotional resilience, maintain well-being, and adapt confidently to changing situations while sustaining productivity and performance.",
    "Mindfulness & Mental Wellness": "Employee well-being is essential for sustained performance, engagement, and workplace satisfaction. This program helps participants develop mindfulness practices, strengthen mental fitness, improve focus, and cultivate positive habits that support emotional well-being, resilience, and overall workplace effectiveness.",
    "Yoga & Breathing Techniques": "This program introduces participants to simple yoga practices, breathing techniques, relaxation methods, and movement exercises that help reduce stress, improve posture, boost energy levels, and support overall health and wellness in the workplace.",
    "Meditation Programs": "Meditation is a powerful practice that supports mental clarity, emotional balance, and overall well-being. This program introduces participants to practical meditation techniques that help reduce stress, improve focus, enhance self-awareness, and create a greater sense of calm and balance",
    "Work-Life Integration": "Achieving long-term success and well-being requires balancing professional responsibilities with personal priorities. This program helps participants develop practical strategies to manage energy, build healthy habits, enhance workplace happiness, and maintain sustainable performance while creating a more fulfilling and balanced lifestyle.",
    "Workplace Wellness Initiatives": "A healthy workforce is essential for sustained productivity, engagement, and organizational success. This program helps organizations promote employee well-being through wellness initiatives that encourage healthy habits, increase health awareness, support emotional well-being, and foster a culture where wellness becomes an integral part of the workplace.",
    "Communication Excellence": "Effective communication is essential for professional success and workplace collaboration. This program helps participants develop the skills to communicate clearly, confidently, and professionally across various workplace situations through practical exercises, discussions, and real-world applications.",
    "Presentation & Public Speaking": "The ability to present ideas clearly and confidently is essential for professional success. This program helps participants develop impactful presentation and public speaking skills through practical exercises, real-world scenarios, and interactive learning experiences that enhance confidence, credibility, and audience engagement.",
    "Interpersonal Skills": "Strong interpersonal skills are essential for effective communication, collaboration, and professional success. This program helps participants build meaningful workplace relationships, enhance communication, develop empathy, and strengthen their ability to work effectively with colleagues, clients, and stakeholders across diverse environments.",
    "Conflict Resolution": "Workplace conflicts are a natural part of any organization, but when managed effectively, they can strengthen relationships and improve collaboration. This program helps participants develop the skills to address disagreements constructively, communicate effectively, and build positive solutions that support workplace harmony.",
    "Influencing Skills": "The ability to influence others effectively is a critical skill for professionals at all levels. This program helps participants develop the confidence, communication techniques, and relationship-building skills needed to gain support, inspire action, and create positive outcomes without relying solely on formal authority.",
    "Customer Communication": "Effective customer communication is essential for building trust, strengthening relationships, and delivering exceptional service experiences. This program helps participants develop the communication skills needed to interact confidently with customers, manage expectations, handle challenging situations, and create positive customer experiences that support long-term business success.",
    "Emotional Intelligence": "Emotional intelligence is essential for building strong relationships, managing workplace challenges, and enhancing professional effectiveness. This program helps participants develop self-awareness, emotional control, and interpersonal skills to navigate workplace situations with confidence and resilience.",
    "Professional Effectiveness": "Professional effectiveness is the ability to manage time, priorities, and responsibilities efficiently while consistently delivering high-quality results. This program equips participants with practical tools and techniques to improve productivity, strengthen accountability, enhance focus, and achieve personal and professional goals more effectively.",
    "Business Etiquette": "This program helps participants develop the professional behaviors, communication styles, and workplace etiquette expected in modern business environments, enabling them to represent themselves and their organizations with confidence and professionalism.",
    "Problem Solving & Decision Making": "Effective problem-solving and decision-making are essential for overcoming workplace challenges and achieving business goals. This program helps participants develop structured approaches to analyzing situations, evaluating options, and making informed decisions through practical exercises, case studies, and real-world applications.",
    "Adaptability & Agility": "In today's rapidly changing business environment, adaptability is essential for success. This program helps participants develop the mindset, resilience, and skills needed to embrace change, respond to new challenges, and thrive in evolving workplace conditions.",
    "Workplace Excellence": "Workplace excellence is achieved when individuals consistently demonstrate accountability, professionalism, discipline, and a commitment to high performance. This program helps participants develop the mindset, behaviors, and habits required to take ownership of their work, maintain professional standards, and contribute effectively to organizational success.",
    "Thrive @ Work": "Amplify energy, focus and sustained performance through wellbeing.",
    "Resilient Workforce Program": "Build collective resilience and mental fitness across teams.",
    "Mental Fitness for Peak Performance": "Manage stress and perform with clarity and agility.",
    "Mindfulness @ Work": "Applied mindfulness for calm focus and emotional balance.",
    "Corporate Mental Health & Emotional Wellbeing": "Embed mental health and emotional resilience at scale.",
    "Manager as Wellbeing Champion": "Equip managers with skills to support team wellbeing.",
    "Workplace Yoga, Meditation & Breathwork": "Embodied resilience and calm through movement and breath.",
    "Psychological Safety & Trust": "Build safer, more resilient teams through trust and inclusion.",
    "Flourishing Teams": "Help teams thrive through wellbeing, collaboration and sustained energy.",
    "Mindful Leadership": "Leadership combining presence, purpose and resilience.",
    "Executive Coaching": "Effective leadership requires strategic thinking, influence, confidence, and the ability to navigate complex challenges. This program helps leaders strengthen their leadership capabilities, enhance executive presence, and drive meaningful business impact through practical frameworks, coaching, and real-world applications.",
    "Leadership Coaching": "Effective leadership involves guiding, developing, and empowering people to achieve their full potential. This program helps leaders build essential coaching and leadership skills to improve team performance, manage challenges effectively, foster employee growth, and create a positive and high-performing work environment.",
    "Performance Coaching": "Performance coaching focuses on helping individuals unlock their potential, improve effectiveness, and achieve meaningful results. This program equips participants with practical tools and coaching techniques to enhance productivity, overcome workplace challenges, strengthen accountability, and support continuous personal and professional growth.",
    "Career Coaching": "Career growth requires clarity, continuous learning, and the confidence to navigate professional opportunities and transitions. This program helps individuals define career goals, strengthen leadership potential, and create actionable plans for long-term success through coaching, self-assessment, and practical development strategies.",
    "Mentoring Programs": "Mentoring is a powerful approach to developing talent, sharing knowledge, and preparing individuals for future growth opportunities. This program helps participants build meaningful mentoring relationships that support leadership development, career progression, knowledge transfer, and long-term organizational success.",
    "Team Coaching": "High-performing teams are built on trust, accountability, collaboration, and shared goals. This program helps teams strengthen relationships, improve communication, and enhance overall effectiveness through practical discussions, coaching, and workplace-focused learning experiences.",
    "Emerging Leaders Program": "The Emerging Leaders Program is designed to prepare high-potential employees and future leaders for greater responsibilities within the organization.",
    "First-Time Manager Development": "Transitioning from an individual contributor to a manager is a significant career milestone.",
    "Strategic Leadership": "Strategic leadership enables organizations to navigate change, seize opportunities, and achieve long-term success.",
    "Leadership Communication": "Effective communication is one of the most important leadership skills.",
    "People Leadership": "People leadership is about inspiring, developing, and empowering individuals to achieve their best while contributing to organizational success.",
    "Change Leadership": "Lead transformations and drive adoption effectively.",
    "Adventure-Based Learning": "Experiential challenges that build resilience and teamwork.",
    "Team Challenges": "Problem-solving activities to strengthen collaboration.",
    "Leadership Challenges": "High-impact tasks to develop decision-making under pressure.",
    "Outdoor Simulations": "Realistic outdoor scenarios to practise teamwork and leadership.",
    "Team Expeditions": "Extended experiential journeys for trust, coordination and learning.",
    "Resilience Development": "Build mental toughness and recovery skills for sustainable performance.",
  };

  const update = () => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;

    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft + clientWidth + 8 < scrollWidth);
    setProgress(maxScroll > 0 ? Math.round((scrollLeft / maxScroll) * 100) : 0);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    update();
    el.addEventListener("scroll", update, { passive: true });
    const obs = new ResizeObserver(update);
    obs.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      obs.disconnect();
    };
  }, [courses.length]);

  const scrollBy = (dir: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const offset = Math.round(el.clientWidth * 0.8);

    el.scrollBy({
      left: dir === "next" ? offset : -offset,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (event: any) => {
    if (event.pointerType === "touch") return;
    if ((event.target as HTMLElement).closest("a")) return;

    const el = scrollRef.current;
    if (!el) return;

    setIsDragging(true);
    dragStartX.current = event.clientX;
    dragStartScroll.current = el.scrollLeft;
    el.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: any) => {
    const el = scrollRef.current;
    if (!el || !isDragging) return;
    const delta = event.clientX - dragStartX.current;
    el.scrollLeft = dragStartScroll.current - delta;
  };

  const handlePointerUp = () => setIsDragging(false);
  const handlePointerCancel = () => setIsDragging(false);

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) {
      event.preventDefault();
      el.scrollBy({ left: event.deltaY, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-[28px] bg-navy text-cream shadow-[0_24px_60px_-40px_rgba(14,42,71,0.5)] p-6 md:p-7"
    >
      <div className="grid w-full max-w-full gap-7 lg:grid-cols-[216px_1fr] lg:items-center">
        <Link
          to="/training/$pillarSlug"
          params={{ pillarSlug }}
          className={`group flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-cream/10 bg-navy-deep/95 p-4 md:p-5 transition-all duration-300 ${alt ? "" : ""} hover:-translate-y-0.5 hover:shadow-[0_24px_70px_-44px_rgba(255,255,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard/70 focus-visible:ring-offset-4 focus-visible:ring-offset-navy`}
        >
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-mustard">
              {String(pillarNumber).padStart(2, "0")}
            </div>
            <h3 className="font-display text-[22px] leading-[1.15] text-cream md:text-[24px] group-hover:text-mustard transition-colors duration-300">
              {pillarTitle}
            </h3>
            <p className="text-[13px] leading-6 text-cream/70 group-hover:text-cream/90 transition-colors duration-300">
              {pillarDescription}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-mustard px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-navy transition-all duration-300 group-hover:bg-cream group-hover:text-navy">
              <span>Explore</span>
              <ArrowRight size={13} />
            </span>
          </div>
        </Link>

        <div
          ref={scrollRef}
          className={`hide-scrollbar scroll-smooth flex w-full max-w-full min-w-0 gap-5 overflow-x-auto pb-3 px-6 snap-x snap-mandatory ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          style={{ touchAction: "pan-y" }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onWheel={handleWheel}
        >
          {courses.map((c) => (
            <Link
              key={c.title}
              to="/course/$courseSlug"
              params={{ courseSlug: c.slug }}
              className={`group flex h-[340px] w-[200px] shrink-0 flex-col overflow-hidden rounded-3xl transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 cursor-pointer snap-start relative ${
                c.signature
                  ? "signature-card hover:-translate-y-0.5 focus-visible:ring-[#D6B24C]/70"
                  : "border border-cream/10 bg-cream shadow-[0_12px_36px_-28px_rgba(14,42,71,0.22)] hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-32px_rgba(14,42,71,0.24)] focus-visible:ring-mustard/30"
              }`}
              aria-label={`View course ${c.title}`}
            >
              {/* Metallic shine effect for signature cards */}
              <div className="relative h-[150px] overflow-hidden bg-navy/5">
                <img
                  src={c.imageUrl || engagementImg}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <CourseWishlistToggle course={c} />
              </div>
              <div className="relative flex flex-1 flex-col justify-between p-3.5">
                <div>
                  {c.signature ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-bold mb-2 signature-card-badge">
                      ⭐ Signature
                    </span>
                  ) : null}
                  <h4 className={`min-h-[3rem] overflow-hidden text-[15px] font-display leading-tight line-clamp-2 ${
                    c.signature ? "text-[#14233A]" : "text-navy"
                  }`}>
                    {c.title}
                  </h4>
                  <p className={`mt-2 text-[12.5px] leading-5 line-clamp-2 ${
                    c.signature ? "text-[#42506A]" : "text-navy/60"
                  }`}>
                    {descMap[c.title] ?? pillarDescription}
                  </p>
                </div>
                <div className={`mt-3 flex items-center justify-end ${
                  c.signature ? "text-[#D6B24C]" : "text-navy/50"
                }`}>
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={14} />
                </div>
              </div>

            </Link>
          ))}
          <div className="shrink-0 w-4" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollBy("prev")}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-cream text-navy transition-all duration-300 hover:bg-navy hover:text-cream"
            aria-label="Scroll courses left"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy("next")}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-cream text-navy transition-all duration-300 hover:bg-navy hover:text-cream"
            aria-label="Scroll courses right"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex-1">
          <div className="h-1 rounded-full bg-cream/25">
            <div className="h-full rounded-full bg-mustard transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Challenges() {
  const items = [
    { label: "Low Employee Engagement", Icon: Users },
    { label: "Workplace Stress & Burnout", Icon: Flame },
    { label: "Communication Barriers", Icon: MessageCircle },
    { label: "Leadership Development Needs", Icon: Award },
    { label: "Team Collaboration Issues", Icon: Handshake },
    { label: "High Attrition & Retention Concerns", Icon: UserMinus },
    { label: "Resistance to Change", Icon: Move },
  ];

  return (
    <section className="bg-cream/60 py-18 md:py-22">
      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* LEFT — Challenges list */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="mt-4 font-display text-4xl uppercase tracking-[0.02em] text-navy md:text-5xl">
              Common workplace
              <br />
              challenges
            </h2>
            <div className="divider-gold mt-6" />

            <ul className="mt-8 flex flex-col">
              {items.map(({ label, Icon }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex items-center gap-5 py-5 transition-colors duration-500 hover:bg-cream/85 ${i !== items.length - 1 ? "border-b border-navy/10" : ""
                    }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream ring-1 ring-navy/10 text-navy transition-all duration-500 group-hover:bg-mustard group-hover:ring-mustard group-hover:text-navy">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-[18px] leading-snug text-navy transition-colors duration-500 group-hover:text-navy md:text-[20px]">
                    {label}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto text-navy/0 transition-all duration-500 group-hover:text-mustard group-hover:translate-x-0.5"
                  />
                </motion.li>
              ))}
            </ul>

            <Link
              to="/organizational-challenges"
              className="mt-12 inline-flex items-center gap-3 rounded-full bg-navy px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-cream transition-all duration-500 hover:gap-4 hover:bg-mustard hover:text-navy"
            >
              Explore Challenges <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* RIGHT — How We Help + Difference */}
          <div className="flex flex-col gap-12">
            {[
              {
                Icon: HandHeart,
                eyebrow: "Our Philosophy",
                title: "How We Help",
                body: (
                  <>
                    <p>
                      The challenges organizations face today are interconnected, and so are the
                      solutions.
                    </p>
                    <p className="mt-5">
                      At Punya Ventures, we believe meaningful employee development requires a
                      holistic approach that nurtures every aspect of professional growth. When
                      employees are empowered with the right skills, mindset, support, and
                      opportunities to grow, organizations benefit from stronger performance,
                      healthier cultures, and more sustainable success.
                    </p>
                  </>
                ),
              },
              {
                Icon: Target,
                eyebrow: "Our Edge",
                title: "The Punya Ventures Difference",
                body: (
                  <p>
                    Punya Ventures serves as a one-stop partner for workforce development, helping
                    organizations invest in their people through a comprehensive and integrated
                    approach. Our focus is not just on delivering training programs, but on enabling
                    long-term growth for employees, teams, and organizations alike.
                  </p>
                ),
              },
            ].map(({ Icon, eyebrow, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={i === 1 ? "border-t border-navy/10 pt-12" : ""}
              >
                <div className="flex items-start gap-6">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream ring-1 ring-navy/10 text-navy">
                    <Icon size={26} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.02em] text-navy md:text-[28px]">
                      {title}
                    </h3>
                    <div className="divider-gold mt-4" />
                  </div>
                </div>
                <div className="mt-7 max-w-xl pl-0 text-[15px] leading-[1.85] text-navy/70 md:pl-[88px]">
                  {body}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="container-luxe py-18 md:py-22">
      <div className="text-center">
        <span className="eyebrow text-[1.05rem] md:text-[1.25rem] tracking-[0.28em]">Our Approach</span>
        <h2 className="mt-4 font-display text-5xl text-navy md:text-6xl text-center">
          A four step rhythm.
        </h2>
      </div>

      <div className="relative mt-12 grid gap-10 md:grid-cols-4">
        <div className="absolute top-10 left-[12%] right-[12%] hidden h-px bg-navy/15 md:block" />
        {approach.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-mustard bg-cream text-navy transition-all duration-500 hover:bg-mustard">
              <s.icon size={26} strokeWidth={1.4} />
            </div>
            <p className="mt-5 font-display text-2xl text-navy">{s.step}</p>
            <p className="mt-2 max-w-[200px] text-[13px] leading-relaxed text-navy/60">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


function Filters({
  filters,
  onChange,
}: {
  filters: FilterState;
  onChange: Dispatch<SetStateAction<FilterState>>;
}) {
  const selectedSummary = [filters.Category, filters.Audience, filters.Format].filter(Boolean).join(" · ") || "All programmes";

  return (
    <section className="bg-cream/60 py-18">
      <div className="container-luxe">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Find your programme</span>
            <h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">
              Filter the catalogue.
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-navy/15 bg-white px-5 py-3">
            <Search size={16} className="text-navy/50" />
            <input
              value={filters.query}
              onChange={(event) => onChange({ ...filters, query: event.target.value })}
              placeholder="Search programmes…"
              className="w-64 bg-transparent text-sm placeholder:text-navy/40 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {Object.entries(filterOptions).map(([group, opts]) => {
            const options = Array.isArray(opts) ? opts : [];
            return (
              <div key={group}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-navy/50">{group}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {options.map((o) => {
                    const isSelected = filters[group as keyof Omit<FilterState, "query">] === o;
                    return (
                      <button
                        key={o}
                        onClick={() => onChange({ ...filters, [group]: isSelected ? "" : o })}
                        className={`rounded-full px-5 py-2 text-[12px] uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer ${isSelected
                            ? "bg-navy text-cream"
                            : "border border-navy/15 bg-white text-navy/70 hover:border-mustard hover:text-navy"
                          }`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-between rounded-3xl bg-navy p-6 text-cream">
          <div className="flex items-center gap-4">
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 hover:bg-mustard hover:border-mustard hover:text-navy transition-all cursor-pointer">
              <ChevronLeft size={16} />
            </button>
            <p className="font-display text-2xl">{selectedSummary}</p>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 hover:bg-mustard hover:border-mustard hover:text-navy transition-all cursor-pointer">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden bg-mustard py-20">
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-mustard-soft/60 blur-3xl" />
      <div className="container-luxe relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <h2 className="font-display text-5xl leading-[1.05] text-navy md:text-6xl">
          Build a learning rhythm your people will love.
        </h2>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <Link to="/contact" className="btn-luxe">
            Book a discovery call <ArrowUpRight size={14} />
          </Link>
          <p className="text-xs uppercase tracking-[0.22em] text-navy/60 mt-2">
            talk to our team directly
          </p>
        </div>
      </div>
    </section>
  );
}
