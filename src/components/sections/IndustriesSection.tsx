import React from 'react';
import { INDUSTRIES } from '../../data/content';
import { CheckCircle2 } from 'lucide-react';

const SECTOR_TAGS = [
  'FINTECH & CAPITAL',
  'CLINICAL & MEDTECH',
  'RETAIL & OMNICHANNEL',
  'CLOUD & DIGITAL',
  'IOT & SUPPLY CHAIN',
  'ENTERPRISE OPERATIONS',
];

const INDUSTRY_IMAGES = [
  '/industry-financial-services.jpg',
  '/industry-healthcare.jpg',
  '/industry-retail-ecommerce.jpg',
  '/industry-tech-software.jpg',
  '/industry-manufacturing.jpg',
  '/industry-enterprise-ops.jpg',
];

export const IndustriesSection: React.FC = () => {
  return (
    <section id="industries" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      
      {/* Subtle Architectural Magazine Background Striping (Exact to Reference Composition) */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-40 z-0">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-3 divide-x divide-[#082052]/10">
          <div className="bg-[#082052]/[0.015]" />
          <div className="bg-transparent" />
          <div className="bg-[#082052]/[0.015]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header framed by top and bottom lines (exact design system) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              INDUSTRIES WE SERVE
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              SUPPORTING TEAMS ACROSS MODERN DATA ENVIRONMENTS
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            NuVique is designed for organizations that need a more structured approach to managing information across multiple systems and data workflows.
          </p>
        </div>

        {/* ======================================================================= */}
        {/* EDITORIAL 3-COLUMN IMAGE & NUMBER OVERLAY GRID (EXACT TO REFERENCE)    */}
        {/* ======================================================================= */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {INDUSTRIES.map((ind, index) => {
            const numStr = `0${index + 1}.`;

            return (
              <div 
                key={ind.id} 
                className="flex flex-col justify-between space-y-6 sm:space-y-8 group"
              >
                
                {/* 1. TOP TEXT BLOCK (EXACT TO REFERENCE) */}
                <div className="space-y-2.5 text-left">
                  
                  {/* Eyebrow number + horizontal underline bar */}
                  <div>
                    <span className="text-sm sm:text-base font-mono font-black text-[#082052] tracking-wider block">
                      {numStr}
                    </span>
                    <div className="w-9 h-0.5 bg-[#082052] rounded-full mt-1.5" />
                  </div>

                  {/* Sector Tag & Title */}
                  <div className="pt-1">
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#082052]/60 block mb-1">
                      {SECTOR_TAGS[index]}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#082052] tracking-tight uppercase font-sans">
                      {ind.title}
                    </h3>
                  </div>

                  {/* Paragraph text */}
                  <p className="text-xs sm:text-sm text-[#082052]/80 leading-relaxed font-medium">
                    {ind.description}
                  </p>

                  {/* Capability Highlight Pill */}
                  <div className="pt-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#082052]/8 border border-[#082052]/15 text-[10px] sm:text-[11px] font-mono font-bold text-[#082052]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#082052]" />
                      <span>{ind.highlight}</span>
                    </span>
                  </div>

                </div>

                {/* 2. BOTTOM VISUAL BLOCK WITH OVERLAPPING TOP-RIGHT NUMBER BADGE */}
                <div className="relative pt-4 sm:pt-6">
                  
                  {/* Floating Overlapping Number Badge on Top-Right with Chamfer Cut Corner */}
                  <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 w-16 h-16 sm:w-20 sm:h-20 chamfer-card-sm bg-[#F8F0E5] border-2 border-[#082052] shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl sm:text-3xl font-mono font-black text-[#082052] select-none">
                      {numStr}
                    </span>
                  </div>

                  {/* Main Architectural Domain Photo with Chamfered Cut-Corner (No Rounded Curves) */}
                  <div className="relative chamfer-card-lg overflow-hidden border-2 border-[#082052] shadow-xl aspect-4/3 sm:aspect-16/11 bg-[#082052]">
                    <img
                      src={INDUSTRY_IMAGES[index]}
                      alt={ind.title}
                      className="w-full h-full object-cover object-center filter saturate-105 group-hover:scale-103 transition-transform duration-500 chamfer-card-lg"
                    />
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
