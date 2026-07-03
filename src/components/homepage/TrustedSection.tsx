const trustedCompanies = [
  "Tata Motors",
  "Infosys Limited",
  "Hdfc Life Insurance",
  "Wipro Limited",
  "Reliance Industries limited",
];

export function TrustedSection() {
  return (
    <section className="bg-background py-14 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-[11px] uppercase tracking-[0.32em] text-primary font-medium">
          Tailored for Business Verticals
        </div>
        <div className="gold-divider mx-auto mt-3" />
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-12 gap-y-5 items-center justify-items-center opacity-70">
          {trustedCompanies.map((c) => (
            <div
              key={c}
              className="font-display tracking-[0.22em] text-[15px] text-muted-foreground hover:text-primary transition-colors text-center max-w-[220px]"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
