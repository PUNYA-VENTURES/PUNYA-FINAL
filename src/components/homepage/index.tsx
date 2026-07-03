import { HeroSection } from "./HeroSection";
import { TrustedSection } from "./TrustedSection";
import { WhyChooseUs } from "./WhyChooseUs";
import { FeatureStrip } from "./FeatureStrip";
import { Testimonials } from "./Testimonials";
import { QuoteSection } from "./QuoteSection";

export function Homepage() {
  return (
    <div>
      <HeroSection />
      <TrustedSection />
      <WhyChooseUs />
      <FeatureStrip />
      <Testimonials />
      <QuoteSection />
    </div>
  );
}

export default Homepage;
