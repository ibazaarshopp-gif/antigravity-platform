import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Noise texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Fixed navigation */}
      <Navbar />

      {/* Page content */}
      <main>
        {/* 1 — Hero */}
        <HeroSection />

        <div className="glow-line" aria-hidden="true" />

        {/* 2 — Stats + How it works */}
        <SocialProofSection />

        <div className="glow-line" aria-hidden="true" />

        {/* 3 — Spa services */}
        <FeaturesSection />

        <div className="glow-line" aria-hidden="true" />

        {/* 4 — Testimonials */}
        <TestimonialsSection />

        <div className="glow-line" aria-hidden="true" />

        {/* 5 — Pricing packages */}
        <PricingSection />

        <div className="glow-line" aria-hidden="true" />

        {/* 6 — Final CTA */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
