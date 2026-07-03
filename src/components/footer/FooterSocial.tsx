import { Instagram, Linkedin, Facebook, Twitter } from "lucide-react";

export function FooterSocial() {
  return (
    <div className="flex items-center gap-3">
      {[Instagram, Linkedin, Facebook, Twitter].map((Icon, i) => (
        <a
          key={i}
          href="#"
          aria-label="social"
          className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-colors"
        >
          <Icon className="w-3.5 h-3.5" />
        </a>
      ))}
    </div>
  );
}
