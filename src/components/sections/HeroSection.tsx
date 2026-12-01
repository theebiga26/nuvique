import React from 'react';
import { ChevronButton } from '../ui/ChevronButton';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative w-full min-h-[92dvh] lg:min-h-[96dvh] flex flex-col justify-center bg-[#F8F0E5] text-[#082052] overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
      
      {/* 1. DYNAMIC BACKGROUND WAVE FOUNDATION */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* Subtle Architectural Grid Wireframe */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#082052" strokeWidth="0.5" strokeOpacity="0.2" />
                <circle cx="0" cy="0" r="1" fill="#082052" fillOpacity="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
          </svg>
        </div>

        {/* Foundation Ground Wave */}
        <svg
          className="absolute bottom-0 left-0 w-full h-[120px] sm:h-[150px] lg:h-[140px] object-cover pointer-events-none z-0"
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 160 C 320 120 480 180 760 120 C 1040 60 1200 40 1440 80 L 1440 240 L 0 240 Z"
            fill="#082052"
            fillOpacity="0.8"
          />
          <path
            d="M 0 190 C 280 150 460 210 720 150 C 980 90 1180 80 1440 120 L 1440 240 L 0 240 Z"
            fill="#082052"
          />
        </svg>

        {/* Ambient Network Nodes */}
        <div className="absolute top-24 left-12 w-2 h-2 rounded-full bg-[#082052]/30 animate-pulse" />
        <div className="absolute top-40 left-1/4 w-1.5 h-1.5 rounded-full bg-[#082052]/20" />
        <div className="absolute top-32 right-1/3 w-2.5 h-2.5 rounded-full bg-[#082052]/25" />
      </div>

      {/* 2. MAIN TWO-COLUMN HERO GRID */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-4">
        
        {/* LEFT COLUMN: EDITORIAL TYPOGRAPHY & VALUE PROPOSITION */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
          
          {/* Framed Kicker Tag */}
          <div className="inline-flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="w-full h-1 bg-[#082052] rounded-full" />
            <span className="py-1.5 px-3 text-[11px] sm:text-xs font-mono font-black tracking-[0.25em] uppercase text-[#082052]">
              INTELLIGENT DATA INTEGRATION PLATFORM
            </span>
            <div className="w-full h-1 bg-[#082052] rounded-full" />
          </div>

          {/* Punchy Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.15rem] font-black text-[#082052] tracking-tight leading-[1.08] font-sans">
            One Connected Platform.{' '}
            <span className="block text-[#082052]/85 font-extrabold mt-1">
              Endless Data Possibilities.
            </span>
          </h1>

          {/* Copy Description */}
          <p className="text-xs sm:text-sm lg:text-[14px] text-[#082052]/80 leading-relaxed font-semibold max-w-xl">
            NuVique helps organizations simplify data integration, organize complex data workflows, and manage information from multiple sources through one centralized platform. Build better-connected data environments with improved visibility, structured pipelines, and reliable data management.
          </p>

          {/* Action Buttons with Reference Chevron Style */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full">
            <ChevronButton
              variant="navy"
              size="md"
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Started
            </ChevronButton>

            <ChevronButton
              variant="cream"
              size="md"
              href="#workflow"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#workflow')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Architecture
            </ChevronButton>
          </div>

          {/* Enterprise Metric Counters Bar */}
          <div className="pt-4 grid grid-cols-3 gap-4 border-t-2 border-[#082052]/15 w-full max-w-lg text-left">
            <div>
              <div className="text-lg sm:text-xl font-black text-[#082052] font-mono">
                500+
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#082052]/70 font-semibold">
                Live Pipelines
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black text-[#082052] font-mono flex items-center gap-1">
                99.999%
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#082052]/70 font-semibold">
                SLA Reliability
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black text-[#082052] font-mono">
                &lt;1s
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#082052]/70 font-semibold">
                Replication Lag
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: ENTERPRISE DATA VISUAL STAGE */}
        <div className="lg:col-span-6 relative flex items-center justify-center w-full mt-4 lg:mt-0">
          
          <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[520px]">

            {/* Main Visual Display */}
            <div className="relative z-10 flex items-center justify-center group">
              {/* Enterprise Holographic Telemetry Visual */}
              <img
                src="/hero.png"
                alt="NuVique Realtime Enterprise Data Integration Hub, Cloud Topology & Pipeline Infrastructure"
                className="w-full h-auto object-contain group-hover:scale-102 transition-transform duration-700 select-none pointer-events-none drop-shadow-2xl"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
