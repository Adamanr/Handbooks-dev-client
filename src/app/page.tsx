import PageBackground from "@/components/layout/PageBackground";
import LandingHeader from "@/components/landing/LandingHeader";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import FooterSection from "@/components/landing/FooterSection";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />
      <LandingHeader />
      <HeroSection />
      <FeaturesSection />
      <FooterSection />
    </div>
  );
}
