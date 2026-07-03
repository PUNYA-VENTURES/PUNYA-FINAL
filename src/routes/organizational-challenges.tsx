import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Handshake,
  Award,
  Flame,
  MessageCircle,
  UserMinus,
  Move,
  CheckCircle2,
  Plus,
  Minus,
  ShieldCheck,
} from "lucide-react";

import heroImg from "@/assets/training-hero-portrait.jpg";

export const Route = createFileRoute("/organizational-challenges")({
  head: () => ({
    meta: [
      {
        title: "Organizational Challenges We Solve — Punya Ventures",
      },
      {
        name: "description",
        content:
          "From employee engagement to leadership gaps, burnout, and change resistance — Punya Ventures designs interventions that create sustainable transformation.",
      },
      {
        property: "og:title",
        content: "Organizational Challenges We Solve — Punya Ventures",
      },
      {
        property: "og:description",
        content:
          "Diagnosing root causes and designing customized interventions for engagement, leadership, collaboration, wellbeing, culture and performance.",
      },
    ],
  }),
  component: OrganizationalChallengesPage,
});

type Challenge = {
  key: string;
  number: string;
  Icon: typeof Users;
  title: string;
  symptoms: string[];
  solutions: string[];
  impact: string[];
};

const challenges: Challenge[] = [
  {
    key: "engagement",
    number: "01",
    Icon: Users,
    title: "Low Employee Engagement",
    symptoms: [
      "Employees are disengaged and unmotivated",
      "Low participation in organizational initiatives",
      "High absenteeism",
      "Reduced ownership and accountability",
      "Declining morale",
    ],
    solutions: [
      "Employee Engagement Programs",
      "Team Building & Team Bonding",
      "Recognition & Appreciation Workshops",
      "Culture Building Interventions",
      "Employee Experience Programs",
      "Motivation & Ownership Workshops",
    ],
    impact: [
      "Higher engagement",
      "Increased productivity",
      "Stronger retention",
      "Improved workplace morale",
    ],
  },
  {
    key: "collaboration",
    number: "02",
    Icon: Handshake,
    title: "Weak Team Collaboration",
    symptoms: [
      "Departmental silos",
      "Poor communication",
      "Lack of trust",
      "Conflicts between teams",
      "Reduced collaboration",
    ],
    solutions: [
      "Team Building Programs",
      "Team Coaching",
      "Cross-Functional Collaboration Workshops",
      "Trust Building Interventions",
      "Communication Skills Programs",
      "Experiential Learning Activities",
    ],
    impact: [
      "Better teamwork",
      "Faster decision-making",
      "Improved collaboration",
      "Stronger workplace relationships",
    ],
  },
  {
    key: "leadership",
    number: "03",
    Icon: Award,
    title: "Leadership Capability Gaps",
    symptoms: [
      "Managers struggle to lead teams",
      "Inconsistent leadership styles",
      "Poor people management",
      "Low team engagement",
      "Leadership pipeline challenges",
    ],
    solutions: [
      "Leadership Development Programs",
      "Emerging Leaders Programs",
      "First-Time Manager Development",
      "Executive Coaching",
      "Leadership Coaching",
      "Leadership Mentoring",
    ],
    impact: [
      "Stronger leadership pipeline",
      "Better team performance",
      "Improved employee engagement",
      "Future-ready leaders",
    ],
  },
  {
    key: "burnout",
    number: "04",
    Icon: Flame,
    title: "Workplace Stress & Burnout",
    symptoms: [
      "Employee fatigue",
      "High stress levels",
      "Reduced focus",
      "Emotional exhaustion",
      "Increased attrition risk",
    ],
    solutions: [
      "Stress Management Programs",
      "Resilience Training",
      "Workplace Wellness Programs",
      "Mindfulness Workshops",
      "Meditation Programs",
      "Yoga & Breathing Sessions",
    ],
    impact: [
      "Improved wellbeing",
      "Reduced burnout",
      "Increased resilience",
      "Sustainable performance",
    ],
  },
  {
    key: "communication",
    number: "05",
    Icon: MessageCircle,
    title: "Communication Breakdowns",
    symptoms: [
      "Misunderstandings",
      "Ineffective meetings",
      "Poor stakeholder management",
      "Low presentation confidence",
      "Customer communication issues",
    ],
    solutions: [
      "Communication Excellence Programs",
      "Presentation Skills Training",
      "Business Communication Workshops",
      "Interpersonal Skills Development",
      "Conflict Resolution Programs",
      "Executive Communication Training",
    ],
    impact: [
      "Clearer communication",
      "Stronger collaboration",
      "Better client relationships",
      "Enhanced professional effectiveness",
    ],
  },
  {
    key: "attrition",
    number: "06",
    Icon: UserMinus,
    title: "High Attrition & Low Retention",
    symptoms: [
      "Frequent employee exits",
      "Difficulty retaining top talent",
      "Low commitment",
      "Weak employee experience",
    ],
    solutions: [
      "Employee Engagement Programs",
      "Coaching & Mentoring",
      "Career Development Programs",
      "Leadership Development",
      "Culture Building Initiatives",
      "Recognition Programs",
    ],
    impact: [
      "Improved retention",
      "Stronger employee loyalty",
      "Better employer brand",
      "Reduced replacement costs",
    ],
  },
  {
    key: "change",
    number: "07",
    Icon: Move,
    title: "Resistance to Change",
    symptoms: [
      "Employees struggle with change",
      "Low adaptability",
      "Innovation challenges",
      "Fear of uncertainty",
    ],
    solutions: [
      "Change Management Workshops",
      "Adaptability & Agility Programs",
      "Leadership Development",
      "Growth Mindset Training",
      "Team Alignment Sessions",
      "Change Leadership Programs",
    ],
    impact: [
      "Faster adoption of change",
      "Improved agility",
      "Enhanced innovation",
      "Better business transformation",
    ],
  },
  {
    key: "ownership",
    number: "08",
    Icon: ShieldCheck,
    title: "Lack of Ownership & Accountability",
    symptoms: ["Blame culture", "Missed deadlines", "Low initiative", "Dependence on supervision"],
    solutions: [
      "Ownership Mindset Programs",
      "Accountability Workshops",
      "Personal Effectiveness Training",
      "Performance Coaching",
      "Leadership Interventions",
      "Team Alignment Programs",
    ],
    impact: ["Increased accountability", "Better execution", "Improved productivity"],
  },
];

function OrganizationalChallengesPage() {
  return (
    <div>
      <Hero />
      <ChallengesList />
      <CTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.97_0.018_82)] pt-32 pb-24 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-mustard/35 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-mustard-soft/50 blur-3xl" />

      <div className="container-luxe relative grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Consulting Perspective</span>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[1.05] tracking-[0.01em] text-navy md:text-5xl lg:text-[58px]">
            Organizational
            <br />
            challenges we solve
          </h1>
          <div className="divider-gold mt-7" />
          <p className="mt-7 max-w-xl font-display text-[22px] leading-snug text-navy/85 md:text-[26px]">
            Every organization faces challenges. The right intervention creates the difference.
          </p>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-navy/65">
            As organizations grow, they encounter challenges related to employee engagement,
            leadership effectiveness, collaboration, culture, wellbeing, and performance. At Punya
            Ventures, we diagnose the underlying causes and design customized interventions that
            create sustainable behavioral and cultural transformation.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-navy px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-cream transition-all duration-500 hover:gap-4 hover:bg-mustard hover:text-navy"
            >
              Talk to our team <ArrowRight size={14} />
            </Link>
            <a
              href="#challenges"
              className="inline-flex items-center gap-3 rounded-full border border-navy/20 px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-navy transition-all duration-500 hover:bg-navy/5"
            >
              View all challenges
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[40px] bg-mustard/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[36px] shadow-[0_30px_80px_-40px_rgba(14,42,71,0.45)]">
            <img
              src={heroImg}
              alt="Workforce development consulting"
              className="h-[520px] w-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="absolute -bottom-6 -left-6 rounded-2xl bg-cream px-6 py-5 shadow-[0_24px_60px_-30px_rgba(14,42,71,0.35)] ring-1 ring-navy/10"
          >
            <p className="text-[10.5px] uppercase tracking-[0.28em] text-mustard">
              8 Core Challenges
            </p>
            <p className="mt-2 font-display text-[22px] leading-tight text-navy">
              One integrated partner
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ChallengesList() {
  const [open, setOpen] = useState<string | null>(challenges[0].key);

  return (
    <section id="challenges" className="bg-cream/60 py-24 md:py-32">
      <div className="container-luxe">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Eight challenges, one approach</span>
          <h2 className="mt-4 max-w-3xl font-display text-4xl uppercase tracking-[0.01em] text-navy md:text-5xl text-center">
            From diagnosis to measurable transformation
          </h2>
          <div className="divider-gold mt-6" />
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-navy/65 text-center">
            Explore each challenge in detail — the symptoms we look for, the interventions we
            design, and the business impact you can expect.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-5">
          {challenges.map((c, i) => (
            <ChallengeCard
              key={c.key}
              challenge={c}
              index={i}
              isOpen={open === c.key}
              onToggle={() => setOpen((curr) => (curr === c.key ? null : c.key))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChallengeCard({
  challenge,
  index,
  isOpen,
  onToggle,
}: {
  challenge: Challenge;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = challenge.Icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-[28px] bg-white ring-1 transition-all duration-500 ${
        isOpen
          ? "ring-mustard/60 shadow-[0_30px_80px_-50px_rgba(14,42,71,0.4)]"
          : "ring-navy/8 hover:ring-navy/20"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-6 px-6 py-6 text-left md:px-9 md:py-7 cursor-pointer"
      >
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
            isOpen ? "bg-mustard text-navy" : "bg-cream text-navy ring-1 ring-navy/10"
          }`}
        >
          <Icon size={22} strokeWidth={1.6} />
        </span>

        <div className="flex flex-1 flex-col">
          <span className="text-[10.5px] uppercase tracking-[0.28em] text-mustard">
            Challenge {challenge.number}
          </span>
          <h3 className="mt-1.5 font-display text-[22px] leading-snug text-navy md:text-[26px]">
            {challenge.title}
          </h3>
        </div>

        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
            isOpen ? "bg-navy text-cream rotate-180" : "border border-navy/20 text-navy"
          }`}
        >
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 px-6 pb-7 md:grid-cols-3 md:px-9 md:pb-9">
              <Column
                label="Symptoms"
                items={challenge.symptoms}
                tone="bg-cream ring-1 ring-navy/10 text-navy"
                bulletTone="bg-navy/30"
              />
              <Column
                label="Our Solution"
                items={challenge.solutions}
                tone="bg-navy text-cream"
                bulletTone="bg-mustard"
              />
              <Column
                label="Business Impact"
                items={challenge.impact}
                tone="bg-mustard text-navy"
                bulletTone="bg-navy"
                checkmarks
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Column({
  label,
  items,
  tone,
  bulletTone,
  checkmarks = false,
}: {
  label: string;
  items: string[];
  tone: string;
  bulletTone: string;
  checkmarks?: boolean;
}) {
  return (
    <div className={`rounded-2xl p-6 md:p-7 ${tone}`}>
      <p className="text-[10.5px] uppercase tracking-[0.28em] opacity-80">{label}</p>
      <ul className="mt-5 space-y-3.5">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-[14px] leading-snug">
            {checkmarks ? (
              <CheckCircle2 size={16} strokeWidth={1.8} className="mt-0.5 shrink-0" />
            ) : (
              <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${bulletTone}`} />
            )}
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CTA() {
  return (
    <section className="container-luxe py-24 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[36px] bg-navy px-8 py-16 text-center text-cream md:px-16 md:py-20"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-[360px] w-[360px] rounded-full bg-mustard/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-[300px] w-[300px] rounded-full bg-mustard/15 blur-3xl" />

        <span className="eyebrow text-mustard">Ready to transform?</span>
        <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl uppercase leading-tight tracking-[0.01em] md:text-5xl text-center">
          Let's design an intervention for your organization
        </h2>
        <p className="relative mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-cream/70 text-center">
          Tell us about the shifts you want to see. We'll diagnose the root causes and craft a
          programme tailored to your culture, people, and performance goals.
        </p>

        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-mustard px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-navy transition-all duration-500 hover:gap-4 hover:bg-cream"
          >
            Schedule a consultation <ArrowRight size={14} />
          </Link>
          <Link
            to="/training"
            className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.26em] text-cream transition-all duration-500 hover:bg-cream/10"
          >
            Explore training <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
