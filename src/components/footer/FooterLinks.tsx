import { Link } from "@tanstack/react-router";

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">{title}</div>
      <ul className="space-y-3 text-sm text-cream/75">{children}</ul>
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

export function FooterLinks() {
  return (
    <>
      <FooterCol title="Shop">
        <FLink to="/gifting">All Gifting</FLink>
        <FLink to="/gifting">Employee Kits</FLink>
        <FLink to="/gifting">Festive Hampers</FLink>
        <FLink to="/gifting">Executive Gifting</FLink>
        <FLink to="/build-your-kit">Build Your Kit</FLink>
      </FooterCol>

      <FooterCol title="Solutions">
        <FLink to="/training">Corporate Training</FLink>
        <FLink to="/bulk-orders">Bulk Orders</FLink>
        <FLink to="/bulk-orders">HR Solutions</FLink>
        <FLink to="/training">Learning Kits</FLink>
      </FooterCol>

      <FooterCol title="Company">
        <FLink to="/about">About</FLink>
        <FLink to="/contact">Contact</FLink>
        <FLink to="/contact">Careers</FLink>
        <FLink to="/contact">Press</FLink>
      </FooterCol>
    </>
  );
}
