import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, ShieldCheck } from 'lucide-react';

export interface TestimonialItem {
  id: string;
  name: string;
  gender: 'male' | 'female';
  origin: 'USA' | 'Sri Lanka' | 'USA / Sri Lanka';
  flag: string;
  title: string;
  company: string;
  location: string;
  image: string;
  quoteSegments: {
    text: string;
    highlight?: boolean;
  }[];
  metric: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    gender: 'male',
    origin: 'USA',
    flag: '🇺🇸',
    title: 'VP of Enterprise Data Architecture',
    company: 'FinScale Systems LLC',
    location: 'Los Angeles, California, USA',
    image: '/testimonial-marcus-vance.jpg',
    quoteSegments: [
      { text: "NuVique has fundamentally transformed how we ingest and synchronize multi-region data streams. What previously took " },
      { text: "weeks of brittle ETL scripting", highlight: true },
      { text: " now operates continuously with " },
      { text: "zero data loss and sub-second replication", highlight: true },
      { text: " across all our transactional warehouses." },
    ],
    metric: '99.999% SLA Verified',
  },
  {
    id: 'kavindya-thilakarathne',
    name: 'Kavindya Thilakarathne',
    gender: 'female',
    origin: 'Sri Lanka',
    flag: '🇱🇰',
    title: 'Head of Integration & Data Operations',
    company: 'Ceylon Health Analytics',
    location: 'Colombo, Sri Lanka',
    image: '/testimonial-kavindya-thilakarathne.jpg',
    quoteSegments: [
      { text: "Managing clinical schemas across disparate medical databases used to create massive governance bottlenecks. With NuVique's " },
      { text: "centralized pipeline catalog", highlight: true },
      { text: ", our compliance audit turnaround " },
      { text: "dropped from days to under fifteen minutes", highlight: true },
      { text: " with complete cryptographic auditability." },
    ],
    metric: 'HIPAA & ISO Compliant',
  },
  {
    id: 'thishan-sivakumar',
    name: 'Thishan Sivakumar',
    gender: 'male',
    origin: 'Sri Lanka',
    flag: '🇱🇰',
    title: 'Lead Cloud Platform Architect',
    company: 'Lanka Core FinTech',
    location: 'Jaffna, Sri Lanka',
    image: '/testimonial-thishan-sivakumar.jpg',
    quoteSegments: [
      { text: "The declarative pipeline configuration and " },
      { text: "idempotent watermark checkpoints", highlight: true },
      { text: " give us total confidence during high-volume ledger reconciliations. It is undeniably the " },
      { text: "most reliable integration architecture", highlight: true },
      { text: " we have ever deployed in production." },
    ],
    metric: 'Zero-Loss Ledger Sync',
  },
  {
    id: 'sarah-montgomery',
    name: 'Sarah Montgomery',
    gender: 'female',
    origin: 'USA',
    flag: '🇺🇸',
    title: 'Chief Information Officer',
    company: 'Apex Omni Logistics',
    location: 'San Francisco, California, USA',
    image: '/testimonial-sarah-montgomery.jpg',
    quoteSegments: [
      { text: "We evaluated several enterprise ETL suites, but NuVique provided the cleanest balance of " },
      { text: "transparent lineage tracking", highlight: true },
      { text: " and " },
      { text: "high-throughput multi-cloud connectors", highlight: true },
      { text: ". Our recurring engineering overhead decreased by over 42% in the first quarter alone." },
    ],
    metric: '42% Overhead Reduced',
  },
  {
    id: 'devan-ratnayake',
    name: 'Devan Ratnayake',
    gender: 'male',
    origin: 'USA / Sri Lanka',
    flag: '🇺🇸 🇱🇰',
    title: 'Global Director of Data Platforms',
    company: 'Meridian Global Labs',
    location: 'New York & Colombo',
    image: '/testimonial-devan-ratnayake.jpg',
    quoteSegments: [
      { text: "Connecting cross-border data silos across our US headquarters and Asian engineering hubs required an architecture with " },
      { text: "uncompromising SLA uptime", highlight: true },
      { text: ". NuVique delivered " },
      { text: "flawless cross-cloud orchestration", highlight: true },
      { text: " from day one without missing a single CDC event." },
    ],
    metric: 'Cross-Border Mesh Active',
  },
];

export const TestimonialSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = TESTIMONIALS_DATA[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="testimonials" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-5 z-0">
        <div className="w-full h-full bg-[radial-gradient(#082052_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header framed by top and bottom lines (exact unified design system) */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              OUR SUCCESS STORIES
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              VERIFIED FEEDBACK FROM GLOBAL DATA TEAMS
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            See how engineering leaders and enterprise architects across the USA and Sri Lanka streamline multi-cloud integrations with NuVique Digital Labs.
          </p>
        </div>

        {/* ======================================================================= */}
        {/* HERO TESTIMONIAL SHOWCASE CARD WITH ARCHITECTURAL CHAMFER (NO ROUNDED CURVES) */}
        {/* ======================================================================= */}
        <div className="max-w-5xl mx-auto">
          <div className="relative chamfer-card-xl bg-[#F8F0E5] border-2 border-[#082052] shadow-2xl overflow-hidden p-6 sm:p-10 lg:p-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* LEFT COLUMN: PERSON PORTRAIT WITH ANGLED BACKDROP */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                
                {/* Angled Geometric Backdrop Block with Chamfer Cut Corner */}
                <div 
                  className="absolute inset-0 bg-[#082052] chamfer-card-lg transform -rotate-6 scale-95 shadow-xl opacity-95 pointer-events-none"
                  style={{
                    clipPath: 'polygon(0 15%, 100% 0%, 100% 85%, 0% 100%)',
                  }}
                />

                {/* Secondary Accent Geometry Plate */}
                <div className="absolute -inset-2 bg-[#082052]/20 chamfer-card-lg transform rotate-3 pointer-events-none scale-90" />

                {/* Person Portrait with Precision Chamfered Cut-Corner */}
                <div className="relative z-10 w-full max-w-[280px] sm:max-w-[320px] aspect-square chamfer-card-lg overflow-hidden border-2 border-[#082052] shadow-2xl bg-[#082052]">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover object-top filter saturate-105 chamfer-card-lg"
                  />
                  
                  {/* Origin Badge */}
                  <div className="absolute bottom-3 left-3 z-20 px-3 py-1 chamfer-card-sm bg-[#082052]/90 backdrop-blur-md border border-[#F8F0E5]/30 text-[11px] font-mono font-bold text-[#F8F0E5] flex items-center gap-1.5 shadow-md">
                    <span>{current.flag}</span>
                    <span>{current.origin}</span>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: BIG QUOTES, HIGHLIGHTED STATEMENT & ATTRIBUTION */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
                
                {/* Top Quote Icon Header with Horizontal Framing Rule (Exact to Reference) */}
                <div className="flex items-center gap-3">
                  <div className="text-4xl sm:text-5xl font-serif font-black text-[#082052] leading-none select-none">
                    &ldquo;&ldquo;
                  </div>
                  <div className="flex-1 h-0.5 bg-[#082052]/20 rounded-full" />
                  <span className="text-[10px] font-mono font-black px-2.5 py-0.5 rounded-full bg-[#082052] text-[#F8F0E5] uppercase tracking-wider">
                    {current.metric}
                  </span>
                </div>

                {/* Statement Body with Highlighted Phrases (Exact to Reference Styling) */}
                <blockquote className="text-base sm:text-lg md:text-xl font-medium text-[#082052] leading-relaxed italic font-sans">
                  {current.quoteSegments.map((segment, idx) => (
                    <span
                      key={idx}
                      className={
                        segment.highlight
                          ? 'font-black not-italic text-[#082052] bg-[#082052]/[0.08] px-1 py-0.5'
                          : ''
                      }
                    >
                      {segment.text}
                    </span>
                  ))}
                </blockquote>

                {/* Bottom Horizontal Rule with Closing Quotes & Attribution */}
                <div className="pt-2 border-t-2 border-[#082052]/15 flex items-end justify-between gap-4">
                  
                  {/* Author Attribution */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg sm:text-xl font-black text-[#082052] uppercase font-sans">
                        &ndash; {current.name}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#082052] font-sans">
                      {current.title}
                    </p>
                    <p className="text-[11px] sm:text-xs font-mono font-medium text-[#082052]/70">
                      {current.company} &bull; {current.location}
                    </p>
                  </div>

                  {/* Closing Quote Glyph */}
                  <div className="text-4xl sm:text-5xl font-serif font-black text-[#082052] leading-none select-none shrink-0">
                    &rdquo;&rdquo;
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================================== */}
          {/* CAROUSEL SWITCHER: 5 EXECUTIVE PROFILES (3 BOYS, 2 GIRLS)           */}
          {/* =================================================================== */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Direct Profile Selector Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 sm:pb-0">
              {TESTIMONIALS_DATA.map((t, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3.5 py-2 chamfer-card-sm text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 border-2 ${
                      isActive
                        ? 'bg-[#082052] text-[#F8F0E5] border-[#082052] shadow-md -translate-y-0.5'
                        : 'bg-[#F8F0E5] text-[#082052] border-[#082052]/20 hover:border-[#082052]'
                    }`}
                  >
                    <span>{t.flag}</span>
                    <span className="font-sans font-black">{t.name.split(' ')[0]}</span>
                    <span className="text-[10px] opacity-70">({t.gender === 'male' ? 'M' : 'F'})</span>
                  </button>
                );
              })}
            </div>

            {/* Left / Right Arrow Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handlePrev}
                aria-label="Previous Testimonial"
                className="w-10 h-10 chamfer-card-sm bg-[#082052] text-[#F8F0E5] flex items-center justify-center hover:bg-[#082052]/90 shadow-md cursor-pointer transition-all border-2 border-[#082052] group"
              >
                <ArrowLeft className="w-4 h-4 text-[#F8F0E5] group-hover:-translate-x-0.5 transition-transform" />
              </button>
              
              <span className="text-xs font-mono font-black text-[#082052]">
                0{activeIndex + 1} / 0{TESTIMONIALS_DATA.length}
              </span>

              <button
                onClick={handleNext}
                aria-label="Next Testimonial"
                className="w-10 h-10 chamfer-card-sm bg-[#082052] text-[#F8F0E5] flex items-center justify-center hover:bg-[#082052]/90 shadow-md cursor-pointer transition-all border-2 border-[#082052] group"
              >
                <ArrowRight className="w-4 h-4 text-[#F8F0E5] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
