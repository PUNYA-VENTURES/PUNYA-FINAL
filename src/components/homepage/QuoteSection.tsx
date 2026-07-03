import { Quote } from "lucide-react";
import quoteImg from "@/assets/this.jpeg";

export function QuoteSection() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-luxury" />
      <div className="leaf-shadow absolute inset-0 opacity-60" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center lg:justify-start">
          <div className="relative">
            <div className="absolute -inset-8 bg-gold/20 rounded-[2rem] blur-2xl" />
            <img
              src={quoteImg}
              alt="Premium corporate gift box"
              className="relative rounded-2xl shadow-luxury max-w-xs w-full animate-float-slow"
            />
          </div>
        </div>
        <div className="text-center lg:text-left">
          <Quote className="w-8 h-8 text-gold mx-auto lg:mx-0" />
          <p className="mt-4 font-display text-2xl lg:text-3xl text-primary leading-[1.35] italic">
            "We deliver not just gifts, but expressions of excellence. Where every occasion is
            honoured with grace and elegance."
          </p>
          <div className="gold-divider mt-6 mx-auto lg:mx-0" />
        </div>
      </div>
    </section>
  );
}
