import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TechBand from "@/components/TechBand";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import AIAgentSection from "@/components/AIAgentSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProcessSection from "@/components/ProcessSection";
import WhySection from "@/components/WhySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TechBand />
        <ServicesSection />
        <IndustriesSection />
        <AIAgentSection />
        <CapabilitiesSection />
        <ProcessSection />
        <WhySection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
