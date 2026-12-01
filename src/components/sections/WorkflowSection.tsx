import React from 'react';
import { Database, GitFork, Cpu, ShieldCheck } from 'lucide-react';

/* ---------- Step Data in Website Navy & Warm Cream Palette ---------- */
const WORKFLOW_STEPS = [
  {
    no: "01",
    label: "STAGE",
    title: "REGISTER DATA SOURCES",
    subtitle: "Centralized Discovery & Cataloging",
    description: "Bring your database, application, and file source information together in one centralized workspace with automated metadata indexing.",
    metric: "100% Unified Ingestion",
    light: "#123b88",
    dark: "#082052",
    svgPath: "/OUR WORKFLOW.svg",
    icon: <Database className="w-6 h-6 sm:w-7 sm:h-7 text-[#082052]" />,
  },
  {
    no: "02",
    label: "STAGE",
    title: "ORGANIZE INTEGRATION PIPELINES",
    subtitle: "Declarative Topology & Flow Design",
    description: "Create pipeline records and define the sources, destinations, and processing stages involved with deterministic lineage tracking.",
    metric: "End-to-End Orchestration",
    light: "#1c52b4",
    dark: "#0c327a",
    svgPath: "/13.svg",
    icon: <GitFork className="w-6 h-6 sm:w-7 sm:h-7 text-[#082052]" />,
  },
  {
    no: "03",
    label: "STAGE",
    title: "CONFIGURE TRANSFORMATIONS",
    subtitle: "Schema Contracts & Validations",
    description: "Document transformation rules, validation requirements, and processing configurations with versioned schemas and test sandboxes.",
    metric: "Declarative & Versioned",
    light: "#2669e0",
    dark: "#12439e",
    svgPath: "/14.svg",
    icon: <Cpu className="w-6 h-6 sm:w-7 sm:h-7 text-[#082052]" />,
  },
  {
    no: "04",
    label: "STAGE",
    title: "AUDIT, MONITORING & QUALITY",
    subtitle: "Continuous Observability & SLA Proof",
    description: "Maintain execution histories, review real-time processing statuses, and guarantee continuous data quality records across all endpoints.",
    metric: "99.999% SLA Accuracy",
    light: "#082052",
    dark: "#030c1e",
    svgPath: "/15.svg",
    icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#082052]" />,
  },
];

/* ---------- Left Hexagon Badge (Strictly Symmetrical & Mathematically Centered) ---------- */
const LeftHexagonBadge: React.FC<{
  number: string;
  label: string;
  lightColor: string;
  darkColor: string;
}> = ({ number, label, lightColor, darkColor }) => {
  return (
    <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center select-none">
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible drop-shadow-md">
        {/* 3D Offset Shadow Hexagon (Offset by dx=4, dy=5) */}
        <polygon
          points="10,60 35,17 85,17 110,60 85,103 35,103"
          fill={darkColor}
          transform="translate(4, 5)"
        />
        {/* Outer Dark Border Hexagon (Symmetrical Center at (60, 60)) */}
        <polygon
          points="10,60 35,17 85,17 110,60 85,103 35,103"
          fill="#082052"
        />
        {/* Main Colored Hexagon Body (Symmetrical Inset) */}
        <polygon
          points="13,60 36.5,20 83.5,20 107,60 83.5,100 36.5,100"
          fill={lightColor}
        />
        {/* Inner Highlight Accent Line */}
        <polygon
          points="17,60 38.5,24 81.5,24 103,60 81.5,96 38.5,96"
          fill="none"
          stroke="#F8F0E5"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />

        {/* Mathematically Centered Stage Label via SVG Coordinates */}
        <text
          x="60"
          y="46"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#F8F0E5"
          fillOpacity="0.85"
          className="font-mono font-black text-[10px] tracking-[0.2em] uppercase"
        >
          {label}
        </text>

        {/* Mathematically Centered Bold Stage Number via SVG Coordinates */}
        <text
          x="60"
          y="74"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#F8F0E5"
          className="font-mono font-black text-[32px] sm:text-[34px]"
        >
          {number}
        </text>
      </svg>
    </div>
  );
};

/* ---------- Right Hexagon Icon Badge (Strictly Symmetrical & Centered Chamber) ---------- */
const RightHexagonBadge: React.FC<{
  icon?: React.ReactNode;
  svgPath?: string;
  title: string;
  lightColor: string;
  darkColor: string;
}> = ({ icon, svgPath, title, lightColor, darkColor }) => {
  const clipId = `hex-clip-${title.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center select-none">
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible drop-shadow-md">
        <defs>
          {/* Inner Hexagon Clip Path: Perfectly covers and contains the icon inside the box */}
          <clipPath id={clipId}>
            <polygon points="20,60 38.5,23 81.5,23 100,60 81.5,97 38.5,97" />
          </clipPath>
        </defs>

        {/* 3D Offset Shadow Hexagon */}
        <polygon
          points="10,60 35,17 85,17 110,60 85,103 35,103"
          fill={darkColor}
          transform="translate(4, 5)"
        />
        {/* Outer Dark Border Hexagon */}
        <polygon
          points="10,60 35,17 85,17 110,60 85,103 35,103"
          fill="#082052"
        />
        {/* Main Colored Hexagon Body */}
        <polygon
          points="13,60 36.5,20 83.5,20 107,60 83.5,100 36.5,100"
          fill={lightColor}
        />
        {/* Inner Warm Cream Hexagon Container (Symmetrically Enclosing the Icon) */}
        <polygon
          points="19,60 38,22 82,22 101,60 82,98 38,98"
          fill="#F8F0E5"
          stroke="#082052"
          strokeWidth="2"
        />

        {/* Custom Vector Icon Rendered Inside the Hexagon Chamber with Clipping */}
        {svgPath ? (
          <g clipPath={`url(#${clipId})`}>
            <image
              href={svgPath}
              x="33"
              y="33"
              width="54"
              height="54"
              preserveAspectRatio="xMidYMid meet"
              className="transition-transform duration-300 group-hover:scale-105 origin-center select-none"
            />
          </g>
        ) : null}
      </svg>

      {/* Fallback React icon if no svgPath */}
      {!svgPath && (
        <div className="absolute inset-0 flex items-center justify-center text-[#082052] pointer-events-none">
          {icon}
        </div>
      )}
    </div>
  );
};

/* ---------- 3D Double Chevron (>> Directional Indicator in Step Accent) ---------- */
const DoubleChevron: React.FC<{ color: string; darkColor: string }> = ({ color, darkColor }) => {
  return (
    <div className="hidden sm:flex relative shrink-0 w-8 sm:w-10 h-10 sm:h-12 items-center justify-center">
      <svg viewBox="0 0 40 48" className="w-full h-full overflow-visible">
        {/* 3D Drop Shadow */}
        <path
          d="M 6 10 L 18 24 L 6 38 M 20 10 L 32 24 L 20 38"
          fill="none"
          stroke={darkColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2.5, 2.5)"
        />
        {/* Main Colored Chevrons */}
        <path
          d="M 6 10 L 18 24 L 6 38 M 20 10 L 32 24 L 20 38"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const WorkflowSection: React.FC = () => {
  return (
    <section id="workflow" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header framed by top and bottom lines (exact unified design system) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              OUR WORKFLOW
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              FROM DISCONNECTED SOURCES TO ORGANIZED DATA WORKFLOWS
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            NuVique provides a structured approach to managing data integration activities through a simple and organized workflow.
          </p>
        </div>

        {/* ======================================================================= */}
        {/* 4 HORIZONTAL HEXAGONAL WORKFLOW CARDS (PERFECT CENTER ALIGNMENT)         */}
        {/* ======================================================================= */}
        <div className="mt-16 max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.no}
              className="relative rounded-3xl bg-[#F8F0E5] border-2 border-[#082052] shadow-xl hover:shadow-2xl transition-all duration-300 p-4 sm:p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 group"
            >
              
              {/* Left Group: Symmetrical Hexagon Badge + Double Chevrons */}
              <div className="flex items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                <LeftHexagonBadge
                  number={step.no}
                  label={step.label}
                  lightColor={step.light}
                  darkColor={step.dark}
                />
                <DoubleChevron color={step.light} darkColor={step.dark} />
              </div>

              {/* Middle Group: Title, Description & SLA Verification Metric */}
              <div className="flex-1 space-y-1.5 text-center sm:text-left py-1 sm:py-0 w-full">
                
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h3 
                    className="text-base sm:text-lg md:text-xl font-black uppercase tracking-wide font-sans leading-snug"
                    style={{ color: step.light }}
                  >
                    {step.title}
                  </h3>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#082052]/10 text-[#082052] border border-[#082052]/20">
                    {step.subtitle}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#082052]/80 font-medium leading-relaxed max-w-2xl">
                  {step.description}
                </p>

                <div className="pt-1 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-[10px] font-mono font-bold text-[#082052]/60 uppercase">
                    Guaranteed SLA:
                  </span>
                  <span className="text-[11px] font-mono font-black text-[#082052] bg-[#082052]/8 px-2 py-0.5 rounded-md border border-[#082052]/15">
                    {step.metric}
                  </span>
                </div>

              </div>

              {/* Right Group: Symmetrical Hexagon Custom Vector Asset Badge */}
              <div className="shrink-0 flex items-center justify-center">
                <RightHexagonBadge
                  svgPath={step.svgPath}
                  title={step.title}
                  icon={step.icon}
                  lightColor={step.light}
                  darkColor={step.dark}
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
