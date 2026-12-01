import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, Phone, Mail, Activity, ArrowRight } from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';

interface NavbarProps {
  currentView?: 'home' | 'product';
  onNavigate?: (view: 'home' | 'product') => void;
}

export interface SectionMeta {
  id: string;
  index: string;
  label: string;
  stageName: string;
}

export const HOME_SECTIONS: SectionMeta[] = [
  { id: 'hero', index: '01', label: 'HOME', stageName: 'INTELLIGENT INTEGRATION' },
  { id: 'about', index: '02', label: 'ABOUT', stageName: 'ENTERPRISE MISSION' },
  { id: 'features', index: '03', label: 'FEATURES', stageName: 'PLATFORM CAPABILITIES' },
  { id: 'workflow', index: '04', label: 'WORKFLOW', stageName: 'DECLARATIVE TOPOLOGY' },
  { id: 'pipelines', index: '05', label: 'PIPELINES', stageName: 'CDC & STREAM SYNC' },
  { id: 'industries', index: '06', label: 'INDUSTRIES', stageName: 'SECTOR SOLUTIONS' },
  { id: 'pricing', index: '07', label: 'PRICING', stageName: 'TRANSPARENT TIERS' },
  { id: 'testimonials', index: '08', label: 'STORIES', stageName: 'SUCCESS STORIES' },
  { id: 'faq', index: '09', label: 'FAQ', stageName: 'CLARITY & QUESTIONS' },
  { id: 'contact', index: '10', label: 'CONTACT', stageName: 'ARCHITECTURE REVIEW' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentView = 'home',
  onNavigate = () => {},
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Monitor scroll position for active section detection & scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Calculate total page scroll progress percentage
      const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollableHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollY / totalScrollableHeight) * 100));
        setScrollProgress(progress);
      }

      // Detect active stage based on scroll depth
      if (currentView === 'home') {
        const detectionThreshold = scrollY + 180;
        let currentActive = 'hero';

        for (let i = 0; i < HOME_SECTIONS.length; i++) {
          const sectionEl = document.getElementById(HOME_SECTIONS[i].id);
          if (sectionEl) {
            const top = sectionEl.offsetTop;
            if (top <= detectionThreshold) {
              currentActive = HOME_SECTIONS[i].id;
            }
          }
        }
        setActiveSection(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  // Current active section metadata
  const currentStage = useMemo(() => {
    if (currentView === 'product') {
      return {
        id: 'product',
        index: 'PR',
        label: 'NUVIQUE FLUXAI',
        stageName: 'NUVIQUE FLUXAI STUDIO',
      };
    }
    return HOME_SECTIONS.find((s) => s.id === activeSection) || HOME_SECTIONS[0];
  }, [currentView, activeSection]);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('home');
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('hero');
    setMobileMenuOpen(false);
  };

  const handleProductClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('product');
    window.history.pushState(null, '', '/product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(sectionId);

    const scrollToElement = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        const yOffset = -92; // Clear fixed header height
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (currentView !== 'home') {
      onNavigate('home');
      window.history.pushState(null, '', '/');
      setTimeout(scrollToElement, 60);
    } else {
      scrollToElement();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      
      {/* ==================================================================== */}
      {/* 1. TOP UTILITY & LIVE TELEMETRY STRIP (NAVY #082052)                */}
      {/* ==================================================================== */}
      <div className="w-full bg-[#082052] py-1.5 px-4 sm:px-8 md:px-12 text-[#F8F0E5] text-[11px] font-mono hidden md:flex items-center justify-between border-b border-[#082052]/20">
        
        {/* Left Side: Direct Contact & Social Links */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#F8F0E5]" />
            <a
              href="mailto:help@nuvique.net"
              className="hover:text-[#F8F0E5]/80 transition-colors"
            >
              help@nuvique.net
            </a>
          </div>

          {/* Social Channels */}
          <div className="flex items-center gap-2 text-[#F8F0E5]/80 pl-4 border-l border-[#F8F0E5]/20">
            <span className="text-[10px] uppercase font-bold text-[#F8F0E5]/60 mr-1">FOLLOW:</span>
            
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-1 rounded text-[#F8F0E5]/80 hover:text-[#F8F0E5] hover:bg-[#F8F0E5]/10 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="p-1 rounded text-[#F8F0E5]/80 hover:text-[#F8F0E5] hover:bg-[#F8F0E5]/10 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-1 rounded text-[#F8F0E5]/80 hover:text-[#F8F0E5] hover:bg-[#F8F0E5]/10 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-1 rounded text-[#F8F0E5]/80 hover:text-[#F8F0E5] hover:bg-[#F8F0E5]/10 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Center / Right: Contact Hotline */}
        <div className="flex items-center gap-4">
          {/* Hotline Contact Pill */}
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F8F0E5] text-[#082052] font-black font-sans text-xs shadow-xs">
            <Phone className="w-3 h-3 text-[#082052]" />
            <span>+1 213 149 0226</span>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. MAIN NAVIGATION BAR (WARM CREAM #F8F0E5)                          */}
      {/* ==================================================================== */}
      <div
        className={`w-full transition-all duration-300 px-4 sm:px-6 md:px-10 lg:px-12 flex items-center justify-between relative ${
          isScrolled
            ? 'bg-[#F8F0E5]/95 backdrop-blur-md shadow-md py-1.5 sm:py-2 border-b border-[#082052]/15'
            : 'bg-[#F8F0E5]/90 backdrop-blur-sm py-2 sm:py-3 border-b border-[#082052]/10'
        }`}
      >
        {/* Left: Brand Identity Logo */}
        <a
          href="/"
          onClick={handleHomeClick}
          className="flex items-center group cursor-pointer shrink-0 py-0.5"
          title="NuVique Home"
        >
          <img
            src="/logo.svg"
            alt="NuVique"
            className="h-13 sm:h-15 md:h-16 lg:h-[70px] w-auto object-contain transition-transform duration-200 group-hover:scale-102"
          />
        </a>

        {/* Center: Comprehensive Navigation Links with Active Stage Tracking */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-black tracking-wide text-[#082052]">
          {HOME_SECTIONS.map((sec) => {
            const isActive = currentView === 'home' && activeSection === sec.id;

            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => handleSectionClick(e, sec.id)}
                className={`relative px-2.5 py-1.5 transition-all duration-200 cursor-pointer text-[11px] xl:text-xs flex items-center gap-1.5 ${
                  isActive
                    ? 'chamfer-card-xs bg-[#082052] text-[#F8F0E5] shadow-sm font-black'
                    : 'text-[#082052]/75 hover:text-[#082052] hover:bg-[#082052]/8 font-bold chamfer-card-xs'
                }`}
                title={`Stage ${sec.index}: ${sec.stageName}`}
              >
                {/* Stage Index Identifier */}
                <span
                  className={`text-[9px] font-mono transition-colors ${
                    isActive ? 'text-[#F8F0E5]/70' : 'text-[#082052]/40'
                  }`}
                >
                  {sec.index}
                </span>

                {/* Section Title */}
                <span>{sec.label}</span>

                {/* Active Indicator Pulse Beacon */}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F8F0E5] animate-pulse" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Product Button + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Reference Chevron Ribbon Button (Switches to Product View) */}
          <ChevronButton
            href="/product"
            onClick={handleProductClick}
            variant={currentView === 'product' ? 'navy' : 'cream'}
            size="sm"
            className="hidden sm:inline-flex"
          >
            Nuvique FluxAI
          </ChevronButton>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 chamfer-card-sm bg-[#082052] text-[#F8F0E5] shadow-md focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#F8F0E5]" />}
            </button>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 3. SCROLL PROGRESSION BEAM (BOTTOM EDGE OF NAVBAR)                   */}
        {/* ==================================================================== */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#082052]/10 overflow-hidden pointer-events-none">
          <div
            className="h-full bg-[#082052] transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 4. MOBILE DRAWER MENU WITH ACTIVE STAGE DISPLAY                      */}
      {/* ==================================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F0E5] border-b-2 border-[#082052] px-6 py-5 text-[#082052] space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          
          {/* Mobile Current Stage Banner */}
          <div className="p-3 chamfer-card-sm bg-[#082052] text-[#F8F0E5] flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F8F0E5] animate-ping" />
              <span className="font-bold uppercase">CURRENT STAGE:</span>
            </div>
            <span className="font-black text-[#F8F0E5] tracking-wide">
              [{currentStage.index}/09] {currentStage.label}
            </span>
          </div>

          {/* 8-Stage Grid Navigation */}
          <div className="grid grid-cols-2 gap-2 text-xs font-black uppercase">
            {HOME_SECTIONS.map((sec) => {
              const isActive = currentView === 'home' && activeSection === sec.id;

              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => handleSectionClick(e, sec.id)}
                  className={`p-2.5 chamfer-card-xs flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#082052] text-[#F8F0E5] shadow-sm'
                      : 'bg-[#082052]/5 hover:bg-[#082052]/15 text-[#082052]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono opacity-60">{sec.index}</span>
                    <span>{sec.label}</span>
                  </div>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F8F0E5]" />}
                </a>
              );
            })}
          </div>

          {/* Product View Switcher */}
          <div className="pt-3 border-t border-[#082052]/20 flex flex-col items-center gap-2">
            <ChevronButton
              href="/product"
              onClick={handleProductClick}
              variant={currentView === 'product' ? 'navy' : 'cream'}
              size="md"
              className="w-full justify-center"
            >
              Nuvique FluxAI
            </ChevronButton>
          </div>
        </div>
      )}
    </header>
  );
};
