import React from 'react';
import { Check, ShieldCheck, Zap, Database, Server, Clock, ArrowRight } from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';

interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  price: number | string;
  billingPeriod?: string;
  eventsLimit: string;
  pipelineLimit: string;
  sla: string;
  isPopular?: boolean;
  features: string[];
  ctaLabel: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'developer-core',
    name: 'Developer Core',
    description: 'Essential data integration and synchronisation tools for standard workloads and individual engineers.',
    price: 59,
    billingPeriod: '/ month',
    eventsLimit: 'Standard Processing',
    pipelineLimit: 'Scheduled Pipelines',
    sla: 'Standard Support',
    features: [
      'Basic Data Integration',
      'Essential Data Connections',
      'Scheduled Data Synchronisation',
      'Standard Data Processing',
      'Basic Data Transformation',
      'Data Quality Checks',
      'Performance Monitoring',
      'Email Support',
    ],
    ctaLabel: 'Select Developer Core',
  },
  {
    id: 'team-pro',
    name: 'Team Pro',
    badge: 'POPULAR & RECOMMENDED',
    description: 'High-performance real-time processing and automated data pipelines for scaling engineering teams.',
    price: 179,
    billingPeriod: '/ month',
    eventsLimit: 'Real-Time Processing',
    pipelineLimit: 'Automated Pipelines',
    sla: 'Priority Support',
    isPopular: true,
    features: [
      'Advanced Data Integration',
      'Real-Time Data Processing',
      'Automated Data Pipelines',
      'AI-Powered Data Transformation',
      'Multi-Source Connectivity',
      'Advanced Data Monitoring',
      'Workflow Automation',
      'Priority Support',
    ],
    ctaLabel: 'Select Team Pro',
  },
  {
    id: 'enterprise-scale',
    name: 'Enterprise Scale',
    description: 'Mission-critical unified enterprise data integration with dedicated infrastructure and security.',
    price: 'Custom Pricing',
    billingPeriod: '',
    eventsLimit: 'High-Volume Scale',
    pipelineLimit: 'Custom Pipelines',
    sla: 'Dedicated Support',
    features: [
      'Unified Enterprise Data Integration',
      'High-Volume Data Processing',
      'Advanced AI Automation',
      'Custom Data Pipelines',
      'Scalable Data Infrastructure',
      'Enterprise Data Security',
      'Advanced Analytics',
      'Dedicated Technical Support',
    ],
    ctaLabel: 'Contact Enterprise Sales',
  },
];

export const PricingSection: React.FC = () => {
  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const yOffset = -90;
      const y = contactEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-24 sm:py-32 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      
      {/* Subtle Background Architectural Blueprint Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pricingGridPattern" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#082052" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pricingGridPattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* ==================================================================== */}
        {/* SECTION HEADER & BILLING TOGGLE                                      */}
        {/* ==================================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 chamfer-card-xs bg-[#082052] text-[#F8F0E5] text-[11px] font-mono font-bold uppercase tracking-widest shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#F8F0E5] animate-pulse" />
            <span>TRANSPARENT ENTERPRISE PRICING</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#082052] tracking-tight font-sans leading-tight">
            Explore Plans Built for Performance
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto">
            Choose an accessible plan with zero hidden data egress markups, deterministic pipeline capacity, and verified sub-second CDC replication.
          </p>
        </div>

        {/* ==================================================================== */}
        {/* 3 PRICING TIERS GRID                                                 */}
        {/* ==================================================================== */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = tier.price;
            const isPopular = tier.isPopular;

            return (
              <div
                key={tier.id}
                className={`relative border-2 border-[#082052] flex flex-col justify-between p-7 sm:p-9 transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#082052] text-[#F8F0E5] shadow-[6px_6px_0px_#F8F0E5,8px_8px_0px_#082052] lg:-translate-y-2'
                    : 'bg-[#F8F0E5] text-[#082052] shadow-[6px_6px_0px_#082052] hover:shadow-[8px_8px_0px_#082052]'
                }`}
              >
                
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-[#F8F0E5] text-[#082052] border-2 border-[#082052] text-[10px] font-mono font-black uppercase tracking-widest shadow-[2px_2px_0px_#082052]">
                    {tier.badge}
                  </div>
                )}

                {/* Top Block: Title, Price & Spec */}
                <div className="space-y-6">
                  
                  {/* Plan Name & Tagline */}
                  <div>
                    <h3
                      className={`text-xl sm:text-2xl font-black font-sans uppercase tracking-tight ${
                        isPopular ? 'text-[#F8F0E5]' : 'text-[#082052]'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm font-medium mt-2 leading-relaxed ${
                        isPopular ? 'text-[#F8F0E5]/80' : 'text-[#082052]/75'
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div
                    className={`py-5 border-y-2 ${
                      isPopular ? 'border-[#F8F0E5]/20' : 'border-[#082052]/15'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      {typeof price === 'number' ? (
                        <>
                          <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight">
                            ${price}
                          </span>
                          <span
                            className={`text-xs font-mono font-bold uppercase ${
                              isPopular ? 'text-[#F8F0E5]/70' : 'text-[#082052]/60'
                            }`}
                          >
                            / month
                          </span>
                        </>
                      ) : (
                        <span className="text-2xl sm:text-3xl lg:text-[28px] font-black font-sans tracking-tight">
                          {price}
                        </span>
                      )}
                    </div>

                    {/* Billing Note */}
                    <p
                      className={`text-[11px] font-mono mt-2 ${
                        isPopular ? 'text-[#F8F0E5]/70' : 'text-[#082052]/65'
                      }`}
                    >
                      {typeof price === 'number'
                        ? 'Billed monthly • Cancel or upgrade anytime'
                        : 'Custom enterprise SLA • Tailored architecture'}
                    </p>
                  </div>

                  {/* Core Capacity Metrics Badges */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono font-bold">
                    <div
                      className={`p-2.5 border ${
                        isPopular
                          ? 'bg-[#F8F0E5]/10 border-[#F8F0E5]/20 text-[#F8F0E5]'
                          : 'bg-[#082052]/5 border-[#082052]/15 text-[#082052]'
                      }`}
                    >
                      <span className="block text-[9px] uppercase opacity-70">Capacity</span>
                      <span className="font-extrabold">{tier.eventsLimit}</span>
                    </div>

                    <div
                      className={`p-2.5 border ${
                        isPopular
                          ? 'bg-[#F8F0E5]/10 border-[#F8F0E5]/20 text-[#F8F0E5]'
                          : 'bg-[#082052]/5 border-[#082052]/15 text-[#082052]'
                      }`}
                    >
                      <span className="block text-[9px] uppercase opacity-70">SLA Guarantee</span>
                      <span className="font-extrabold">{tier.sla}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-2">
                    <span
                      className={`text-[10px] font-mono font-black uppercase tracking-widest block ${
                        isPopular ? 'text-[#F8F0E5]/70' : 'text-[#082052]/60'
                      }`}
                    >
                      INCLUDED ARCHITECTURE:
                    </span>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs font-medium">
                          <div
                            className={`w-4 h-4 rounded-none flex items-center justify-center shrink-0 mt-0.5 border ${
                              isPopular
                                ? 'bg-[#F8F0E5] text-[#082052] border-[#F8F0E5]'
                                : 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span
                            className={isPopular ? 'text-[#F8F0E5]/90' : 'text-[#082052]/85'}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Bottom CTA Button */}
                <div className="pt-8">
                  <ChevronButton
                    href="#contact"
                    onClick={handleCtaClick}
                    variant={isPopular ? 'cream' : 'navy'}
                    size="md"
                    className="w-full justify-center"
                  >
                    {tier.ctaLabel}
                  </ChevronButton>
                </div>

              </div>
            );
          })}
        </div>

        {/* ==================================================================== */}
        {/* ENTERPRISE TRUST & RISK-FREE GUARANTEES                              */}
        {/* ==================================================================== */}
        <div className="mt-14 p-6 sm:p-8 border-2 border-[#082052] bg-[#082052]/5 shadow-[6px_6px_0px_#082052]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 border border-[#082052] bg-[#082052] text-[#F8F0E5] flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-4 h-4 text-[#F8F0E5]" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-black uppercase text-[#082052]">
                  14-Day Free Trial
                </h4>
                <p className="text-[11px] text-[#082052]/75 mt-0.5">
                  Full production features. Zero credit card required to start.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 border border-[#082052] bg-[#082052] text-[#F8F0E5] flex items-center justify-center shrink-0 shadow-xs">
                <Database className="w-4 h-4 text-[#F8F0E5]" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-black uppercase text-[#082052]">
                  No Egress Markups
                </h4>
                <p className="text-[11px] text-[#082052]/75 mt-0.5">
                  Predictable compute and pipeline charges without hidden fees.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 border border-[#082052] bg-[#082052] text-[#F8F0E5] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#F8F0E5]" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-black uppercase text-[#082052]">
                  SOC2 Type II Certified
                </h4>
                <p className="text-[11px] text-[#082052]/75 mt-0.5">
                  End-to-end encryption in transit (TLS 1.3) and at rest (AES-256).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 border border-[#082052] bg-[#082052] text-[#F8F0E5] flex items-center justify-center shrink-0 shadow-xs">
                <Server className="w-4 h-4 text-[#F8F0E5]" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-black uppercase text-[#082052]">
                  99.999% Zero-Loss SLA
                </h4>
                <p className="text-[11px] text-[#082052]/75 mt-0.5">
                  Legally backed service guarantees with sub-second failover.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
