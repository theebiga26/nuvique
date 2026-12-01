import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { WorkflowSection } from './components/sections/WorkflowSection';
import { PipelineSection } from './components/sections/PipelineSection';
import { IndustriesSection } from './components/sections/IndustriesSection';
import { PricingSection } from './components/sections/PricingSection';
import { TestimonialSection } from './components/sections/TestimonialSection';
import { FaqSection } from './components/sections/FaqSection';
import { CtaBannerSection } from './components/sections/CtaBannerSection';
import { CtaContactSection } from './components/sections/CtaContactSection';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'product'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path.includes('/product') || window.location.hash.includes('product')) {
        return 'product';
      }
    }
    return 'home';
  });

  useEffect(() => {
    // If there is any hash in the URL, cleanly strip it to keep the URL clean
    if (window.location.hash) {
      const targetPath = window.location.hash.includes('product') ? '/product' : window.location.pathname;
      window.history.replaceState(null, '', targetPath);
    }

    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      if (path.includes('/product')) {
        setCurrentView('product');
      } else {
        setCurrentView('home');
      }
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (view: 'home' | 'product') => {
    setCurrentView(view);
    const targetPath = view === 'product' ? '/product' : '/';
    window.history.pushState(null, '', targetPath);
  };

  return (
    <div className="min-h-screen bg-[#F8F0E5] text-[#082052] selection:bg-[#082052] selection:text-[#F8F0E5] relative flex flex-col justify-between">
      {/* Top Fixed Navigation */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Page Flow */}
      {currentView === 'home' ? (
        <main className="flex-1">
          {/* Section 01: Hero Section */}
          <HeroSection />

          {/* Section 02: About NuVique */}
          <AboutSection />

          {/* Section 03: Core Features */}
          <FeaturesSection />

          {/* Section 04: How It Works */}
          <WorkflowSection />

          {/* Section 05: Pipeline & Transformation Management */}
          <PipelineSection />

          {/* Section 06: Industries We Serve */}
          <IndustriesSection />

          {/* Section 07: Transparent Enterprise Pricing */}
          <PricingSection />

          {/* Section 08: Verified Client Testimonials */}
          <TestimonialSection />

          {/* Section 09: FAQ Everything Starts with Clarity */}
          <FaqSection />

          {/* Compact CTA Section (Low Height, Full Web Width) */}
          <CtaBannerSection />

          {/* Section 10: Call to Action & Contact */}
          <CtaContactSection />
        </main>
      ) : (
        /* Product View: Clean Canvas with ONLY Header and Footer (No Middle Contents) */
        <main className="flex-1 min-h-[70vh] pt-28 sm:pt-32" />
      )}

      {/* Comprehensive Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
