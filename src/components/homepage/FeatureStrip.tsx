import { GraduationCap, Truck, Gift, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Timely Delivery",
    desc: "Reliable planning and on-time execution for every training and gifting solution across India.",
  },
  {
    icon: Gift,
    title: "Customised Solutions",
    desc: "Tailor-made corporate gifting and training solutions designed around your organization's goals, culture, and workforce needs.",
  },
  {
    icon: Headphones,
    title: "Guided Support",
    desc: "Expert guidance from consultation to execution, ensuring a smooth and successful learning experience.",
  },
  {
    icon: GraduationCap,
    title: "Impactful Training",
    desc: "Practical, engaging programs that drive real results.",
  },
];

export function FeatureStrip() {
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-navy rounded-2xl border border-gold/20 shadow-luxury px-6 py-7 lg:px-10 lg:py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-2">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`flex flex-col items-center text-center text-cream px-3 ${
                i < features.length - 1 ? "lg:border-r lg:border-cream/10" : ""
              }`}
            >
              <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-3">
                <f.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-medium text-gold">
                {f.title}
              </div>
              <div className="mt-1.5 text-[11.5px] text-cream/65 leading-relaxed font-light max-w-[180px]">
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
