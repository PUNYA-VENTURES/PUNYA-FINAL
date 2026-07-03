import { FooterLinks } from "./FooterLinks";
import { FooterContact, FooterNewsletter } from "./FooterContact";
import { FooterSocial } from "./FooterSocial";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-cream mt-16 sm:mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-10">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center text-navy font-display text-xl font-semibold">
              P
            </div>
            <div>
              <div className="font-display text-2xl">Punya Ventures</div>
              <div className="text-[10px] tracking-[0.25em] text-cream/60 uppercase">
                Private Limited
              </div>
            </div>
          </div>
          <p className="text-cream/70 text-sm leading-relaxed max-w-sm">
            India's premium corporate gifting & training partner — building stronger workplace
            relationships through meaningful, beautifully crafted experiences.
          </p>
          <FooterNewsletter />
        </div>

        <FooterLinks />
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <FooterContact />
          <FooterSocial />
        </div>
        <div className="text-center text-[11px] text-cream/40 pb-6">
          © {new Date().getFullYear()} Punya Ventures Private Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter as Footer };
