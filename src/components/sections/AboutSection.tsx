import React from 'react';
import { Layers, CheckCircle2, UserCheck, Calendar } from 'lucide-react';
import { COMPANY_DETAILS } from '../../data/content';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#F8F0E5] text-[#082052] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Section Header framed by top and bottom lines (exact design system) */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              ABOUT NUVIQUE
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              MAKING DATA INTEGRATION SIMPLER AND SMARTER
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            NuVique helps organizations simplify data integration, organize complex data workflows, and manage information from multiple sources through one centralized platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
          
          {/* ==================================================================== */}
          {/* 1. LEFT COLUMN: CLEAN PHOTO COMPOSITION                              */}
          {/* ==================================================================== */}
          <div className="lg:col-span-6 relative pb-6 lg:pb-0">
            <div className="relative max-w-lg mx-auto lg:max-w-none">
              
              {/* Main Enterprise Photo with Architectural Chamfer Cut-Corner */}
              <div className="relative z-10 chamfer-card-lg overflow-hidden border-2 border-[#082052] shadow-2xl">
                <img
                  src="/about.png"
                  alt="NuVique Enterprise Architecture & Realtime Data Operations Center"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-center chamfer-card-lg"
                />
              </div>

              {/* Floating Quality / Experience Badge on Bottom-Right */}
              <div className="absolute -bottom-5 sm:-bottom-6 right-2 sm:-right-4 z-20 px-5 py-3.5 chamfer-card-sm bg-[#082052] text-[#F8F0E5] border-2 border-[#F8F0E5] shadow-2xl flex items-center gap-3.5">
                <div className="w-12 h-12 chamfer-card-sm bg-[#F8F0E5] text-[#082052] flex items-center justify-center font-mono font-black text-sm shadow-sm shrink-0">
                  <Layers className="w-6 h-6 text-[#082052]" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#F8F0E5] leading-none">
                    148k+
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono font-bold text-[#F8F0E5]/80 uppercase tracking-wide mt-1">
                    Active Pipelines Ingested
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ==================================================================== */}
          {/* 2. RIGHT COLUMN: EXACT TO REFERENCE LAYOUT & CONTENT                 */}
          {/* ==================================================================== */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Eyebrow Label (exact to reference: small, uppercase, blue/navy) */}
            <div className="inline-flex items-center gap-2">
              <span className="text-xs sm:text-sm font-mono font-extrabold tracking-[0.25em] uppercase text-[#082052]/90">
                ABOUT US
              </span>
              <div className="w-10 h-0.5 bg-[#082052]/40 rounded-full" />
            </div>

            {/* Main Headline (exact to reference style: bold with highlighted keyword) */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-[#082052] font-sans leading-[1.15]">
              Smarter Ways to Connect Enterprise Data
            </h2>

            {/* Subtitle / Description Copy */}
            <p className="text-sm sm:text-base text-[#082052]/75 leading-relaxed font-medium max-w-xl">
              NuVique helps organizations simplify data integration, organize complex workflows, and manage information from multiple sources through one centralized platform. Build better-connected data environments with improved visibility, structured pipelines, and reliable data management.
            </p>

            {/* Vision, Mission & Commitment Bullet Points (exact to reference with check circle icons) */}
            <div className="space-y-4 pt-1">
              
              {/* Bullet 1: Vision */}
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#082052] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#082052]/85 leading-relaxed">
                  <strong className="font-bold text-[#082052]">Our Vision:</strong> To create a more connected digital environment where organizations manage, understand, and utilize their data with greater confidence.
                </p>
              </div>

              {/* Bullet 2: Mission */}
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#082052] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#082052]/85 leading-relaxed">
                  <strong className="font-bold text-[#082052]">Our Mission:</strong> To simplify data integration and workflow management through accessible, organized, and intelligent data management solutions.
                </p>
              </div>

              {/* Bullet 3: Enterprise Commitment */}
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#082052] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#082052]/85 leading-relaxed">
                  <strong className="font-bold text-[#082052]">Enterprise Commitment:</strong> Delivering 99.999% SLA accuracy, zero-loss pipeline orchestration, and verified multi-cloud auditability.
                </p>
              </div>

            </div>

            {/* Leadership & Founding Attribution Card */}
            <div className="pt-4 border-t-2 border-[#082052]/15">
              <div className="p-4 bg-[#082052]/[0.035] border-2 border-[#082052] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[4px_4px_0px_#082052]">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#082052] text-[#F8F0E5] flex items-center justify-center font-mono font-black text-sm shrink-0 border border-[#082052]">
                    <UserCheck className="w-5 h-5 text-[#F8F0E5]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-[#082052]/70 block">
                      Executive Founder
                    </span>
                    <span className="text-base font-sans font-black text-[#082052] leading-tight block">
                      {COMPANY_DETAILS.founderName}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F8F0E5] border border-[#082052]/20 text-xs font-mono text-[#082052]">
                  <Calendar className="w-3.5 h-3.5 text-[#082052]/70" />
                  <span>Founded: <strong>{COMPANY_DETAILS.founderDate}</strong></span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
