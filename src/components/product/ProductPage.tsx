import React from 'react';
import {
  Database,
  GitBranch,
  FileCheck2,
  Activity,
  Layers,
  Server,
  HardDrive,
  Cpu,
  ShieldCheck,
  Lock,
  FileSearch,
  ClipboardList,
  Building2,
  Stethoscope,
  ShoppingBag,
  CloudCog,
  ArrowRight,
  Info,
  ChevronRight,
} from 'lucide-react';
import { ChevronButton } from '../ui/ChevronButton';
import { WorkspacePreview } from './WorkspacePreview';
import {
  HERO_PILLARS,
  CORE_MODULES,
  ARCHITECTURE_LAYERS,
  NVIDIA_SHOWCASE,
  GOVERNANCE_ITEMS,
  ROADMAP_MILESTONES,
  INDUSTRY_USE_CASES,
} from './productData';

interface ProductPageProps {
  onNavigateToContact: () => void;
}

const MODULE_ICONS = [Database, GitBranch, FileCheck2, ClipboardList, Activity, Lock];
const LAYER_ICONS = [Layers, Server, HardDrive, Cpu];
const GOVERNANCE_ICONS = [Database, GitBranch, Lock, FileSearch];
const USE_CASE_ICONS = [Building2, Stethoscope, ShoppingBag, CloudCog];

export const ProductPage: React.FC<ProductPageProps> = ({ onNavigateToContact }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-1 bg-[#F8F0E5] text-[#082052] overflow-x-hidden">
      {/* =================================================================== */}
      {/* SECTION 1: PRODUCT HERO                                             */}
      {/* =================================================================== */}
      <section
        aria-labelledby="product-hero-heading"
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 border-b-2 border-[#082052] bg-[#F8F0E5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Product Copy & CTAs */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-col items-start">
                <div className="w-full h-1 bg-[#082052]" />
                <span className="py-1.5 px-3 text-[11px] sm:text-xs font-mono font-black tracking-[0.2em] uppercase text-[#082052]">
                  NUVIQUE PLATFORM // DATA ENGINEERING WORKSPACE
                </span>
                <div className="w-full h-1 bg-[#082052]" />
              </div>

              <h1
                id="product-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-black text-[#082052] tracking-tight leading-[1.08]"
              >
                Centralized Data Engineering Workspace for Pipelines, Metadata &amp; Quality
              </h1>

              <p className="text-sm sm:text-base text-[#082052]/80 font-medium leading-relaxed max-w-2xl">
                Organize data sources, configure structured integration pipelines, document declarative transformation and validation rules, and review recorded processing histories in one structured environment built for data engineers, architects, and analysts.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="https://portal.nuvique.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center font-sans font-extrabold uppercase tracking-[0.14em] border-2 chamfer-card-sm transition-all duration-150 select-none cursor-pointer active:translate-x-[1px] active:translate-y-[1px] bg-[#082052] text-[#F8F0E5] border-[#082052] hover:bg-[#0B2B6E] hover:border-[#0B2B6E] shadow-[3px_3px_0px_#F8F0E5] hover:shadow-[4px_4px_0px_#F8F0E5] px-5 py-2.5 text-xs gap-2"
                >
                  <span>Launch Workspace</span>
                  <ChevronRight className="w-3.5 h-3.5 stroke-[3] transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>

                <ChevronButton
                  variant="cream"
                  size="md"
                  href="#technical-architecture"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('technical-architecture');
                  }}
                >
                  Inspect Architecture
                </ChevronButton>
              </div>
            </div>

            {/* Right Column: Structured 4-Pillar Operational Summary Card */}
            <div className="lg:col-span-5">
              <div className="chamfer-card-lg bg-[#082052] text-[#F8F0E5] border-2 border-[#082052] p-6 sm:p-7 shadow-hard-cream">
                <div className="flex items-center justify-between border-b border-[#F8F0E5]/20 pb-3 mb-5">
                  <span className="font-mono text-[11px] font-black uppercase tracking-widest text-[#F8F0E5]/85">
                    CORE OPERATIONAL PILLARS
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-[#F8F0E5]/30 text-[#F8F0E5]/80">
                    PHP / LARAVEL + SQL
                  </span>
                </div>

                <div className="space-y-3.5">
                  {HERO_PILLARS.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="flex items-start gap-3.5 p-3 bg-[#F8F0E5]/[0.06] border border-[#F8F0E5]/15"
                    >
                      <span className="font-mono text-xs font-black px-2 py-1 bg-[#F8F0E5] text-[#082052] shrink-0">
                        {pillar.code}
                      </span>
                      <div>
                        <h2 className="text-sm font-black text-[#F8F0E5]">
                          {pillar.title}
                        </h2>
                        <p className="text-xs text-[#F8F0E5]/75 font-medium mt-0.5">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: INTERACTIVE APPLICATION WORKSPACE PREVIEW                */}
      {/* =================================================================== */}
      <section
        id="workspace-preview"
        aria-labelledby="workspace-preview-heading"
        className="py-16 sm:py-20 bg-[#F8F0E5] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              WORKSPACE WALKTHROUGH // CLIENT-SIDE PREVIEW
            </span>
            <h2
              id="workspace-preview-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              Inside the NuVique Control Plane
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              Explore how NuVique structures source metadata, versioned E-T-V-L pipeline specifications, and recorded processing &amp; quality histories. Switch tabs below to inspect each workspace view.
            </p>
          </div>

          <WorkspacePreview />
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: CORE PRODUCT CAPABILITIES & MODULES                      */}
      {/* =================================================================== */}
      <section
        id="core-capabilities"
        aria-labelledby="core-capabilities-heading"
        className="py-16 sm:py-20 bg-[#082052]/[0.03] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              CORE CAPABILITIES // FUNCTIONAL MODULES
            </span>
            <h2
              id="core-capabilities-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              Structured Data Engineering Administration
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              Six core workspace modules designed to centralize integration documentation, pipeline configuration, execution records, and role-based governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_MODULES.map((mod, index) => {
              const Icon = MODULE_ICONS[index % MODULE_ICONS.length];
              return (
                <article
                  key={mod.id}
                  className="chamfer-card bg-[#F8F0E5] border-2 border-[#082052] p-6 flex flex-col justify-between shadow-hard-cream-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-black uppercase tracking-wider text-[#082052]/70">
                        {mod.code}
                      </span>
                      <div className="w-9 h-9 bg-[#082052] text-[#F8F0E5] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg font-black text-[#082052] leading-snug">
                      {mod.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#082052]/80 font-medium leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#082052]/15">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#082052]/75">
                      SCOPE: {mod.scopeNote}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: TECHNICAL ARCHITECTURE                                   */}
      {/* =================================================================== */}
      <section
        id="technical-architecture"
        aria-labelledby="technical-architecture-heading"
        className="py-16 sm:py-20 bg-[#F8F0E5] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              SYSTEM ARCHITECTURE // IMPLEMENTATION BOUNDARY
            </span>
            <h2
              id="technical-architecture-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              Layered Control Plane &amp; Decoupled Compute Boundary
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              NuVique separates its active PHP/Laravel and relational SQL control plane from proposed external GPU compute and AI inference services.
            </p>
          </div>

          <div className="space-y-4">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const Icon = LAYER_ICONS[index % LAYER_ICONS.length];
              const isProposed = layer.status === 'Proposed Extension';
              return (
                <article
                  key={layer.layerNumber}
                  className={`chamfer-card border-2 p-6 sm:p-7 ${
                    isProposed
                      ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                      : 'bg-[#F8F0E5] text-[#082052] border-[#082052]'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 space-y-2.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span
                          className={`font-mono text-[11px] font-black uppercase px-2 py-0.5 ${
                            isProposed
                              ? 'bg-[#F8F0E5] text-[#082052]'
                              : 'bg-[#082052] text-[#F8F0E5]'
                          }`}
                        >
                          {layer.layerNumber}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 border ${
                            isProposed
                              ? 'border-[#F8F0E5]/50 text-[#F8F0E5]'
                              : 'border-[#082052] text-[#082052]'
                          }`}
                        >
                          {layer.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 pt-1">
                        <Icon className="w-5 h-5 shrink-0" />
                        <h3 className="text-lg sm:text-xl font-black">
                          {layer.title}
                        </h3>
                      </div>

                      <div
                        className={`font-mono text-xs font-bold ${
                          isProposed ? 'text-[#F8F0E5]/75' : 'text-[#082052]/70'
                        }`}
                      >
                        {layer.stack}
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <p
                        className={`text-xs sm:text-sm font-medium leading-relaxed ${
                          isProposed ? 'text-[#F8F0E5]/85' : 'text-[#082052]/85'
                        }`}
                      >
                        {layer.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {layer.responsibilities.map((item, idx) => (
                          <li
                            key={idx}
                            className={`text-[11px] font-mono font-semibold p-2.5 border ${
                              isProposed
                                ? 'border-[#F8F0E5]/20 bg-[#F8F0E5]/[0.05] text-[#F8F0E5]/90'
                                : 'border-[#082052]/20 bg-[#082052]/[0.03] text-[#082052]'
                            }`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Architectural Separation Callout */}
          <div className="border-2 border-[#082052] bg-[#082052]/[0.05] p-5 sm:p-6 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#082052] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-black uppercase font-mono text-[#082052]">
                Architectural Boundary Note: Active Control Plane vs. Proposed Compute
              </h3>
              <p className="text-xs sm:text-sm text-[#082052]/85 font-medium leading-relaxed">
                NuVique&apos;s implemented core application operates as a PHP/Laravel + relational SQL control plane with file/object storage. External GPU compute and AI inference engines are architected strictly as decoupled future extensions across Layer 04—keeping transactional metadata, RBAC, and audit logging isolated from external execution runtimes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: TECHNOLOGY FOUNDATION (NVIDIA TECHNICAL SHOWCASE)        */}
      {/* =================================================================== */}
      <section
        id="technology-foundation"
        aria-labelledby="technology-foundation-heading"
        className="py-16 sm:py-20 bg-[#082052]/[0.03] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              TECHNOLOGY FOUNDATION // PROPOSED INFRASTRUCTURE
            </span>
            <h2
              id="technology-foundation-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              GPU-Accelerated Data Engineering &amp; AI Infrastructure
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              The NVIDIA technologies below represent NuVique&apos;s technical positioning and proposed architecture for future GPU-accelerated data processing and AI inference workloads. They are not active integrations or runtime dependencies in the current PHP/Laravel web application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NVIDIA_SHOWCASE.map((tech) => (
              <article
                key={tech.id}
                className="chamfer-card bg-[#F8F0E5] border-2 border-[#082052] p-6 sm:p-7 flex flex-col justify-between shadow-hard-cream-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#082052]/70 block">
                        {tech.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-[#082052] mt-1">
                        {tech.name}
                      </h3>
                    </div>

                    <span className="px-2.5 py-1 bg-[#082052] text-[#F8F0E5] font-mono text-[10px] font-black uppercase tracking-wider shrink-0">
                      {tech.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#082052]/80 font-medium leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#082052]/15 space-y-2">
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[#082052]/70 block">
                    Technical Highlights
                  </span>
                  <ul className="space-y-1.5">
                    {tech.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs font-semibold text-[#082052]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#082052] shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: GOVERNANCE & ENTERPRISE READINESS                        */}
      {/* =================================================================== */}
      <section
        id="governance"
        aria-labelledby="governance-heading"
        className="py-16 sm:py-20 bg-[#F8F0E5] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              GOVERNANCE &amp; TRACEABILITY
            </span>
            <h2
              id="governance-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              Operational Control Across Teams &amp; Configurations
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              Built-in governance mechanisms grounded in structured relational metadata, role-scoped permissions, and explicit configuration audit trails.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GOVERNANCE_ITEMS.map((item, index) => {
              const Icon = GOVERNANCE_ICONS[index % GOVERNANCE_ICONS.length];
              return (
                <article
                  key={item.id}
                  className="chamfer-card-sm bg-[#F8F0E5] border-2 border-[#082052] p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[#082052]/70">
                      {item.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#082052]" />
                  </div>
                  <h3 className="text-base font-black text-[#082052]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#082052]/80 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: ADVANCED TECHNOLOGY ROADMAP — Q3–Q4 PLAN                 */}
      {/* =================================================================== */}
      <section
        id="roadmap"
        aria-labelledby="roadmap-heading"
        className="py-16 sm:py-20 bg-[#06183E] text-[#F8F0E5] border-b border-[#1E3A6E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#93B4E8]">
              ADVANCED TECHNOLOGY ROADMAP — Q3–Q4 PLAN
            </span>
            <h2
              id="roadmap-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F8F0E5] tracking-tight"
            >
              Planned Milestones &amp; Development Stages
            </h2>
            <p className="text-sm text-[#CBD5E1] font-medium leading-relaxed">
              Indicative engineering milestones outlining NuVique&apos;s architectural progression. All items represent planned development stages and are not yet deployed in production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROADMAP_MILESTONES.map((milestone) => (
              <article
                key={milestone.number}
                className="rounded-xl bg-[#0A2254] border border-[#24437A] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#4B74B8]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#13326E] border border-[#2E5496] font-mono text-xs font-black text-[#F8F0E5]">
                      {milestone.number}
                    </span>

                    <span className="px-2.5 py-1 rounded-md bg-[#13326E] border border-[#3B62A8] font-mono text-[10px] font-black uppercase tracking-wider text-[#C7DCFF]">
                      {milestone.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-[#F8F0E5] leading-snug">
                    {milestone.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] font-medium leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#1E3A6E]">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#93B4E8]">
                    FOCUS: {milestone.focusArea}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: INDUSTRY USE CASES                                       */}
      {/* =================================================================== */}
      <section
        id="use-cases"
        aria-labelledby="use-cases-heading"
        className="py-16 sm:py-20 bg-[#F8F0E5] border-b-2 border-[#082052]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#082052]/75">
              INDUSTRY APPLICATIONS // WORKSPACE FIT
            </span>
            <h2
              id="use-cases-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082052] tracking-tight"
            >
              Built for Structured Multi-Source Environments
            </h2>
            <p className="text-sm text-[#082052]/80 font-medium leading-relaxed">
              Practical applications where centralized metadata registries, documented pipeline stages, and traceable quality records reduce operational ambiguity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRY_USE_CASES.map((useCase, index) => {
              const Icon = USE_CASE_ICONS[index % USE_CASE_ICONS.length];
              return (
                <article
                  key={useCase.id}
                  className="chamfer-card bg-[#F8F0E5] border-2 border-[#082052] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[#082052]/70">
                        {useCase.sector}
                      </span>
                      <Icon className="w-5 h-5 text-[#082052]" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#082052]">
                      {useCase.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#082052]/80 font-medium leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#082052]/15">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#082052]">
                      WORKFLOW: {useCase.workflowFocus}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 9: FINAL ARCHITECTURAL CTA                                  */}
      {/* =================================================================== */}
      <section
        aria-labelledby="final-cta-heading"
        className="py-14 sm:py-16 bg-[#F8F0E5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="chamfer-card-xl bg-[#082052] text-[#F8F0E5] border-2 border-[#082052] p-8 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F8F0E5]/10 border border-[#F8F0E5]/20 text-[11px] font-mono font-extrabold uppercase tracking-widest text-[#F8F0E5]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>NUVIQUE DATA ENGINEERING WORKSPACE</span>
                </div>

                <h2
                  id="final-cta-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#F8F0E5]"
                >
                  Ready to Centralize Your Data Integration Workflows?
                </h2>

                <p className="text-xs sm:text-sm text-[#F8F0E5]/80 font-medium leading-relaxed max-w-2xl">
                  Connect with NuVique&apos;s engineering team to review how our centralized metadata registry, pipeline specification tools, and quality reporting workspace fit your organization&apos;s data architecture.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end justify-center gap-3.5">
                <ChevronButton
                  variant="light"
                  size="md"
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToContact();
                  }}
                >
                  Contact Technical Team
                </ChevronButton>

                <ChevronButton
                  variant="outline"
                  size="md"
                  href="#workspace-preview"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('workspace-preview');
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    Review Workspace Preview
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </ChevronButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
