import { ContactSection } from "./components/ContactSection";
import { FeaturedServicesSection } from "./components/FeaturedServicesSection";
import { FooterSection } from "./components/FooterSection";
import { HeaderNav } from "./components/HeaderNav";
import { HeroSection } from "./components/HeroSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { WhyChooseSection } from "./components/WhyChooseSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0c1a32] text-slate-50">
      <HeaderNav />
      <main className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-[#d4a753]/20 blur-3xl" />
          <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[#d4a753]/15 blur-3xl" />
        </div>

        <HeroSection />
        <FeaturedServicesSection />
        <WhyChooseSection />
        <PortfolioSection />
        <ContactSection />
        <FooterSection />
      </main>
    </div>
  );
}
