import { Mail, Phone, MapPin } from "lucide-react";

export function FooterContact() {
  return (
    <>
      <div className="flex flex-wrap items-center gap-6">
        <span className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5" /> info@punyaventures.com
        </span>
        <span className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5" /> +91 95139 46128
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" /> Bangalore, India
        </span>
      </div>
    </>
  );
}

export function FooterNewsletter() {
  return (
    <div className="mt-6">
      <div className="text-xs uppercase tracking-[0.2em] text-gold mb-3">Newsletter</div>
      <form className="flex max-w-sm" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          placeholder="your@company.com"
          className="flex-1 px-4 h-11 rounded-l-full bg-cream/10 border border-cream/15 text-sm placeholder:text-cream/40 focus:outline-none focus:border-gold"
        />
        <button className="px-5 h-11 rounded-r-full bg-gradient-gold text-navy text-sm font-medium">
          Subscribe
        </button>
      </form>
    </div>
  );
}
