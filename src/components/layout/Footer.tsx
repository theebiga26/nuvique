import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { NAV_ITEMS, COMPANY_DETAILS } from '../../data/content';
import { ChevronButton } from '../ui/ChevronButton';

interface FooterProps {
  onNavigate?: (view: 'home' | 'product') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
    window.history.pushState(null, '', '/');
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
    window.history.pushState(null, '', '/');
    scrollToTop();
  };

  return (
    <footer className="bg-[#F8F0E5] border-t-2 border-[#082052] pt-14 pb-8 text-[#082052] relative overflow-hidden select-none">
      
      {/* Background Architectural Blueprint Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none z-0 bg-[radial-gradient(#082052_1px,transparent_1px)] [background-size:24px_24px]" 
        aria-hidden="true" 
      />

      {/* Top Architectural Registration Edge with Technical Telemetry Line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-10">
        <div className="flex items-center justify-between border-b border-[#082052]/20 pb-3 text-[10px] font-mono font-bold tracking-widest uppercase text-[#082052]/60">
          <div className="flex items-center gap-2">
            <span className="text-[#082052] font-black">+</span>
            <span>SYSTEM FOOTER // ARCHITECTURAL DIRECTORY</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span>ALL DATA PIPELINES SECURED</span>
            <span className="text-[#082052] font-black">+</span>
          </div>
        </div>
      </div>

      {/* Background Architectural Typographic Watermark: [NUVIQUE] */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 bottom-3 w-full max-w-[1400px] flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="text-[15vw] sm:text-[13vw] lg:text-[11vw] font-black uppercase tracking-widest text-[#082052]/[0.035] leading-none whitespace-nowrap font-mono select-none">
          [NUVIQUE]
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 select-text">
        
        {/* Streamlined Architectural Grid: 3 Distinct Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start pb-12 border-b border-[#082052]/15">
          
          {/* Col 1: Brand & Operational Telemetry (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={handleHomeClick}
              className="inline-block group cursor-pointer"
              title="NuVique Home"
            >
              <img
                src="/logo.svg"
                alt={COMPANY_DETAILS.companyName}
                className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
              />
            </a>

            {/* Elevator Pitch */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-[#082052]/70 block">
                ELEVATOR PITCH
              </span>
              <p className="text-xs sm:text-sm text-[#082052]/85 max-w-sm leading-relaxed font-medium">
                Nuvique connects data, automates workflows and supports real-time processing for smarter business decisions.
              </p>
            </div>
          </div>

          {/* Col 2: Architectural Stage Index Directory (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2 pb-1">
              <div className="w-2 h-2 bg-[#082052]" />
              <h4 className="text-xs font-mono font-black uppercase tracking-[0.2em] text-[#082052]">
                INDEX DIRECTORY
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-2.5 py-1.5 bg-[#082052]/[0.03] hover:bg-[#082052] text-[#082052] hover:text-[#F8F0E5] border border-[#082052]/15 hover:border-[#082052] transition-all flex items-center justify-between group font-semibold text-[11px]"
                >
                  <span className="opacity-50 group-hover:opacity-100 text-[9px] font-mono">0{idx + 1}</span>
                  <span className="font-bold">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Platform Assurance Chips (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="flex items-center gap-2 pb-1">
              <div className="w-2 h-2 bg-[#082052]" />
              <h4 className="text-xs font-mono font-black uppercase tracking-[0.2em] text-[#082052]">
                ASSURANCE
              </h4>
            </div>

            <div className="space-y-2">
              <div className="p-3 bg-[#082052]/[0.035] border border-[#082052]/20 shadow-xs space-y-1">
                <div className="font-mono font-black text-xs text-[#082052] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#082052]" />
                  <span>99.999% SLA ACCURACY</span>
                </div>
                <p className="text-[10px] font-mono text-[#082052]/75 leading-tight">
                  Zero-loss continuous change data capture guarantee.
                </p>
              </div>

              <div className="p-3 bg-[#082052]/[0.035] border border-[#082052]/20 shadow-xs space-y-1">
                <div className="font-mono font-black text-xs text-[#082052] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#082052]" />
                  <span>SOC2 TYPE II AUDITED</span>
                </div>
                <p className="text-[10px] font-mono text-[#082052]/75 leading-tight">
                  ISO 27001 certified multi-cloud governance.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Clean, Streamlined Bottom Bar with Architectural Corner Markers */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#082052]/70 text-center sm:text-left">
          
          <div className="flex items-center gap-2">
            <span className="text-[#082052] font-black">+</span>
            <span>&copy; 2024&ndash;{new Date().getFullYear()} {COMPANY_DETAILS.companyName}. All rights reserved.</span>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 text-[11px] text-[#082052]/70">
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, '#about')}
              className="hover:text-[#082052] hover:underline transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <span>&bull;</span>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, '#about')}
              className="hover:text-[#082052] hover:underline transition-colors cursor-pointer"
            >
              Terms of Service
            </a>
            <span>&bull;</span>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hover:text-[#082052] hover:underline transition-colors cursor-pointer"
            >
              Security
            </a>
          </div>

          {/* Quick Back to Top */}
          <ChevronButton
            variant="navy"
            size="sm"
            onClick={scrollToTop}
            title="Back to Top"
          >
            Top
          </ChevronButton>

        </div>

      </div>
    </footer>
  );
};
