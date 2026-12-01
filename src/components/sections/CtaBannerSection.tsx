import React from 'react';
import { ArrowRight, Mail, ShieldCheck, Zap, Lock } from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';

export const CtaBannerSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Low-Height Banner Card with Architectural Chamfer (No Rounded Curves) */}
        <div className="relative chamfer-card-xl bg-[#082052] text-[#F8F0E5] border-2 border-[#082052] p-8 sm:p-10 lg:p-12 shadow-2xl overflow-hidden">
          
          {/* Niche Enterprise Data Integration Background Image with Gradient Overlay */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden chamfer-card-xl">
            <img
              src="/cta-niche-bg.jpg"
              alt="Enterprise Data Integration Architecture"
              className="w-full h-full object-cover object-center filter saturate-105 contrast-125 opacity-22 mix-blend-luminosity chamfer-card-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#082052] via-[#082052]/90 to-[#082052]/70" />
            <div className="absolute inset-0 bg-[#082052]/35" />
          </div>

          {/* Subtle Architectural Watermark Plate */}
          <div className="absolute -right-10 -bottom-10 select-none pointer-events-none opacity-5 font-mono font-black text-8xl lg:text-9xl text-[#F8F0E5] tracking-widest z-0">
            NUVIQUE
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 7 Columns: Editorial Headline & Value Proposition */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Kicker Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F0E5]/10 border border-[#F8F0E5]/20 text-[11px] font-mono font-extrabold uppercase tracking-widest text-[#F8F0E5]">
                <Zap className="w-3.5 h-3.5 text-[#F8F0E5]" />
                <span>ACCELERATE YOUR INTEGRATION ARCHITECTURE</span>
              </div>

              {/* Main Punchy Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-[#F8F0E5] font-sans leading-tight">
                Ready to Organize Your Enterprise Data Topology?
              </h2>

              {/* Concise Description */}
              <p className="text-xs sm:text-sm text-[#F8F0E5]/80 font-medium leading-relaxed max-w-xl">
                Bring disconnected databases, cloud warehouses, and streaming pipelines into one unified control pane with verified data lineage and zero-loss orchestration.
              </p>

              {/* Telemetry Micro-Badges */}
              <div className="pt-2 flex items-center gap-4 sm:gap-6 flex-wrap text-[11px] font-mono text-[#F8F0E5]/75">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F8F0E5]" />
                  <span>99.999% SLA Uptime</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F8F0E5]" />
                  <span>SOC2 & HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F8F0E5] animate-pulse" />
                  <span>Sub-Second Replication</span>
                </div>
              </div>

            </div>

            {/* Right 5 Columns: Compact CTA Action Bay with Reference Chevron Buttons */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end justify-center gap-4">
              
              {/* Primary Action Button */}
              <ChevronButton
                variant="light"
                size="md"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get Your Free Quote
              </ChevronButton>

              {/* Secondary Action Button */}
              <ChevronButton
                variant="outline"
                size="md"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Talk to an Architect
              </ChevronButton>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
