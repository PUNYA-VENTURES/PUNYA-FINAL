import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Mehta",
    role: "CPO, Fintech",
    quote:
      "Every box feels intentional, premium and unmistakably us. Punya transformed how we recognise people.",
  },
  {
    name: "Arjun Kapoor",
    role: "Head of HR, Tech Co.",
    quote:
      "From onboarding kits to Diwali hampers, the consistency and craftsmanship have been outstanding.",
  },
  {
    name: "Riya Sharma",
    role: "L&D Director, L&T Manufacturing",
    quote:
      "Their training kits paired with our workshops set a new bar for corporate gifting in India.",
  },
  {
    name: "Karan Shah",
    role: "VP People, IT/ITES",
    quote:
      "Refined, premium and effortlessly executed. Our leadership gifts have never felt this considered.",
  },
  {
    name: "Neha Iyer",
    role: "HR Director, Pharma",
    quote: "A genuine partner — they understood our culture and shipped something truly memorable.",
  },
];

export function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(testimonials.length / perPage));
  const start = page * perPage;
  const visible = testimonials.slice(start, start + perPage);

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex px-5 h-9 items-center rounded-md bg-primary text-cream text-[11px] uppercase tracking-[0.28em] shadow-soft">
          Testimonials
        </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5 items-center">
          {visible.map((t, idx) => {
            const featured = idx === 1;
            return (
              <div
                key={t.name + idx}
                className={`luxury-card p-5 text-left transition-all ${
                  featured ? "lg:scale-110 lg:py-7 bg-cream" : "bg-secondary/60"
                }`}
              >
                <Quote className="w-5 h-5 text-gold" />
                <p className="mt-3 text-[12.5px] text-muted-foreground leading-[1.7] font-light line-clamp-4">
                  "{t.quote}"
                </p>
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="text-[12px] font-medium text-primary">{t.name}</div>
                  <div className="text-[10.5px] text-muted-foreground">{t.role}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-cream hover:border-primary transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-cream hover:border-primary transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
