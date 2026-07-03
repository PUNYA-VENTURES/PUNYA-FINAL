import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Bulk Orders", to: "/bulk-orders" },
  { label: "Training", to: "/training" },
  { label: "Gifting", to: "/gifting" },
  { label: "Privacy Policy", to: "/privacy-policy#privacy-policy" },
  { label: "Terms & Conditions", to: "/privacy-policy#terms-and-conditions" },
  { label: "Refund & Exchange Policy", to: "/privacy-policy#refund-exchange-policy" },
];

const giftingLinks = [
  { label: "Employee Gifts", to: "/employee-welcome-kit" },
  { label: "Calendar Special Days", to: "/diwali" },
  { label: "Business Gifts and Tech Gifts", to: "/tech-gifts" },
  { label: "Office And Work Essentials", to: "/office-carry-essentials" },
  { label: "Lifestyle and Wellness", to: "/home-living" },
  { label: "Personalization Items", to: "/personalization-items" },
  { label: "Others", to: "/international-gifts" },
];

const trainingLinks = [
  { label: "Leadership Development", to: "/training/leadership-development" },
  { label: "Employee Wellbeing & Resilience", to: "/training/employee-wellbeing-resilience" },
  { label: "Communication & Interpersonal Effectiveness", to: "/training/communication-effectiveness" },
  { label: "Soft Skills & Professional Excellence", to: "/training/soft-skills-excellence" },
];

const corporateTrainingLinks = [
  { label: "Employee Engagement", to: "/training/employee-engagement" },
  { label: "Employee Wellbeing & Resilience", to: "/training/employee-wellbeing-resilience" },
  { label: "Communication & Interpersonal Effectiveness", to: "/training/communication-effectiveness" },
  { label: "Soft Skills & Professional Excellence", to: "/training/soft-skills-excellence" },
  { label: "Coaching & Mentoring", to: "/training/coaching-mentoring" },
  { label: "Leadership Development", to: "/training/leadership-development" },
  { label: "Outdoor & Experiential Learning", to: "/training/outdoor-experiential" },
];

const signatureProgramsLinks = [
  { label: "Resilient Workforce Program", to: "/course/resilient-workforce-program" },
  { label: "Mental Fitness for Peak Performance", to: "/course/mental-fitness-for-peak-performance" },
  { label: "Mindfulness @ Work", to: "/course/mindfulness-at-work" },
  { label: "Corporate Mental Health & Emotional Wellbeing", to: "/course/corporate-mental-health-emotional-wellbeing" },
  { label: "Workplace Yoga, Meditation & Breathwork", to: "/course/workplace-yoga-meditation-breathwork" },
  { label: "Thrive @ Work", to: "/course/thrive-at-work" },
  { label: "Mindful Leadership", to: "/course/mindful-leadership" },
  { label: "Psychological Safety & Trust", to: "/course/psychological-safety-trust" },
  { label: "Flourishing Teams", to: "/course/flourishing-teams" },
];

const signatureLinks = [
  { label: "Mental Fitness for Peak Performance", to: "/course/mental-fitness-for-peak-performance" },
  { label: "Mindfulness @ Work", to: "/course/mindfulness-at-work" },
  { label: "Resilient Workforce Program", to: "/course/resilient-workforce-program" },
  { label: "Thrive @ Work", to: "/course/thrive-at-work" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-cream mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center text-sm font-medium uppercase tracking-[0.18em] text-cream/70">
            <div className="sm:border-r sm:border-gold/40 sm:pr-4">Meaningful Experiences</div>
            <div className="sm:border-r sm:border-gold/40 sm:px-4">Transformative Learning</div>
            <div className="sm:border-r sm:border-gold/40 sm:px-4">Thoughtful Gifting</div>
            <div className="sm:pl-4">Lasting Impact</div>
          </div>
        </div>
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-[1.6fr_1fr_1fr] gap-10">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] text-gold">Join our newsletter</div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Receive curated gifting ideas, training insights and event updates directly in your inbox.
            </p>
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

          <FooterCol title="Company">
            {companyLinks.map((link) => (
              <FLink key={link.to} to={link.to}>
                {link.label}
              </FLink>
            ))}
          </FooterCol>

          <div className="border-l border-cream/10 pl-8">
            <FooterCol title="Corporate Gifting">
              {giftingLinks.map((link) => (
                <FLink key={link.to} to={link.to}>
                  {link.label}
                </FLink>
              ))}
            </FooterCol>
          </div>
        </div>

        <div className="hidden md:block mt-12 border-t border-gold/20 pt-10">
          <div className="text-xs uppercase tracking-[0.2em] text-gold mb-5">
            Corporate Training
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-cream/75">
            {corporateTrainingLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-gold transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-[0.2em] text-gold mb-5">
              Signature Programs
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-cream/75">
              {signatureProgramsLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-gold transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="md:hidden space-y-8">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] text-gold">Join our newsletter</div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Receive curated gifting ideas, training insights and event updates directly in your inbox.
            </p>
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

          <Accordion type="single" collapsible className="space-y-3">
            <AccordionItem value="company">
              <AccordionTrigger>Company</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 text-sm text-cream/75">
                  {companyLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-gold transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="gifting">
              <AccordionTrigger>Corporate Gifting</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 text-sm text-cream/75">
                  {giftingLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-gold transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="training">
              <AccordionTrigger>Training</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 text-sm text-cream/75">
                  {trainingLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-gold transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="signature">
              <AccordionTrigger>Signature Programs</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 text-sm text-cream/75">
                  {signatureLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="hover:text-gold transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/60">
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
        </div>
        <div className="text-center text-[11px] text-cream/40 pb-6">
          © {new Date().getFullYear()} Punya Ventures Private Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">{title}</div>
      <ul className="space-y-3 text-sm text-cream/75">{children}</ul>
    </div>
  );
}

function FooterRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">{title}</div>
      <ul className="grid gap-3 text-sm text-cream/75 sm:grid-cols-2">{children}</ul>
    </div>
  );
}

function FLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="hover:text-gold transition-colors">
        {children}
      </Link>
    </li>
  );
}
