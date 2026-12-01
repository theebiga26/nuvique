import React, { useState } from 'react';
import { CORE_FEATURES } from '../../data/content';
import { Database, GitFork, Cpu, History, ShieldCheck, Lock } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Database,
  GitFork,
  Cpu,
  History,
  ShieldCheck,
  Lock,
};

export const FeaturesSection: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<string>(CORE_FEATURES[0].id);

  return (
    <section id="features" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header framed by top and bottom lines (exact to reference) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              WHAT WE OFFER
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              EVERYTHING YOU NEED TO ORGANIZE YOUR DATA WORKFLOWS
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            NuVique brings essential data management capabilities together to help teams maintain organized, transparent, and manageable integration operations.
          </p>
        </div>

        {/* 6 Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_FEATURES.map((feat, index) => {
            const Icon = iconMap[feat.iconName] || Database;
            const isSelected = selectedFeature === feat.id;

            return (
              <div
                key={feat.id}
                onClick={() => setSelectedFeature(feat.id)}
                className={`p-7 sm:p-8 chamfer-card cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                  isSelected
                    ? 'bg-[#082052] text-[#F8F0E5] border-2 border-[#082052] shadow-xl -translate-y-1'
                    : 'bg-[#F8F0E5] border-2 border-[#082052] hover:bg-[#082052]/10 shadow-xs'
                }`}
              >
                {/* Diagonal Accent Mark on Cut Corner */}
                <div className="absolute top-0 right-0 w-10 h-10 pointer-events-none overflow-hidden">
                  <div className={`w-14 h-0.5 ${isSelected ? 'bg-[#F8F0E5]/30' : 'bg-[#082052]/25'} transform rotate-45 origin-top-left translate-y-5`} />
                </div>

                {/* Header */}
                <div className="flex items-center mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-13 h-13 sm:w-14 sm:h-14 chamfer-card-sm flex items-center justify-center p-2.5 transition-all duration-300 border-2 shrink-0 ${
                        isSelected
                          ? 'bg-[#F8F0E5] border-[#F8F0E5] shadow-md'
                          : 'bg-[#082052] border-[#082052] group-hover:scale-105 shadow-sm'
                      }`}
                    >
                      {feat.svgPath ? (
                        <img
                          src={feat.svgPath}
                          alt={feat.title}
                          className={`w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 select-none pointer-events-none ${
                            isSelected ? '' : 'brightness-0 invert'
                          }`}
                        />
                      ) : (
                        <Icon className={`w-6 h-6 ${isSelected ? 'text-[#082052]' : 'text-[#F8F0E5]'}`} />
                      )}
                    </div>
                    <div>
                      <div className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-[#F8F0E5]' : 'text-[#082052]'}`}>
                        {feat.category}
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className={`text-xl font-black mb-3 ${isSelected ? 'text-[#F8F0E5]' : 'text-[#082052]'}`}>
                  {feat.title}
                </h3>

                <p className={`text-sm leading-relaxed font-semibold ${isSelected ? 'text-[#F8F0E5]/85' : 'text-[#082052]/85'}`}>
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};