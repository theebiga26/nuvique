import React, { useState } from 'react';
import { PIPELINE_CAPABILITIES } from '../../data/content';
import { 
  GitFork, 
  Cpu, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Check, 
  ArrowRight, 
  FileCode, 
  Workflow, 
  Sliders, 
  RefreshCw,
  Terminal,
  Database,
  Cloud
} from 'lucide-react';

interface StageConfig {
  id: 'extract' | 'transform' | 'validate' | 'load';
  stageNumber: string;
  name: string;
  headline: string;
  description: string;
  speed: string;
  latency: string;
  status: string;
  icon: React.ElementType;
  yamlConfig: string;
  highlights: string[];
}

const STAGES: StageConfig[] = [
  {
    id: 'extract',
    stageNumber: '01',
    name: 'Extraction',
    headline: 'Continuous CDC & Stream Ingestion',
    description: 'Captures change-data-capture logs and batch streams across relational databases, object stores, and SaaS endpoints with idempotent watermark offsets.',
    speed: '4.8 GB/min',
    latency: '1.8 ms',
    status: 'Auto-Partitioned',
    icon: Database,
    highlights: [
      'Zero-downtime log scraping via WAL/CDC',
      'Automatic connection retry & dead-letter spool',
      'Idempotent watermark partition tracking',
    ],
    yamlConfig: `stage: 01_extraction
source_endpoint: postgres_prod.public_orders
protocol: cdc_wal_streaming
watermark_offset: idempotent_lsn_29841
batch_buffer:
  max_records: 10000
  flush_interval_ms: 250
replica_standby: auto_failover_enabled
status: streaming_active`,
  },
  {
    id: 'transform',
    stageNumber: '02',
    name: 'Transformation',
    headline: 'JIT-Compiled Declarative Schema Mapping',
    description: 'Parses complex nested JSON structures, flattens multi-level schemas, normalizes data types, and applies tokenization in high-throughput vectorized memory.',
    speed: '120k records/s',
    latency: '4.2 ms',
    status: 'JIT Vectorized',
    icon: Cpu,
    highlights: [
      'Zero-overhead memory serialization',
      'Declarative JSON flattening & schema casting',
      'Dynamic column tokenization & anonymization',
    ],
    yamlConfig: `stage: 02_transformation
compiler: jit_vectorized_engine
schema_version: v3.4.1_declarative
rules:
  - flatten_json: payload.metadata
  - sanitize_pii: [customer_email, tax_id]
  - cast_types:
      amount: decimal(18, 4)
      order_timestamp: timestamp_tz
optimization: sim_memory_aligned`,
  },
  {
    id: 'validate',
    stageNumber: '03',
    name: 'Validation',
    headline: 'Zero-Tolerance Schema & Quality Gates',
    description: 'Enforces rigorous boundary constraints, regex checks, foreign key integrity, and anomaly thresholds before downstream warehouse propagation.',
    speed: '100% Strict',
    latency: '1.1 ms',
    status: '0 Null Tolerant',
    icon: ShieldCheck,
    highlights: [
      'Comprehensive boundary & regex verification',
      'Automated quarantine for anomalous records',
      'Cryptographic checksum validation pass',
    ],
    yamlConfig: `stage: 03_validation_gate
policy: strict_enforcement
null_tolerance: zero_allowed
assertion_rules:
  - assert_not_null: [order_id, user_uuid]
  - boundary_check: transaction_value > 0
  - regex_match: email_canonical_v2
on_anomaly: route_to_quarantine_queue
audit_trail: cryptographically_signed`,
  },
  {
    id: 'load',
    stageNumber: '04',
    name: 'Loading & Sync',
    headline: 'Atomic Target Commit & Mirror Sync',
    description: 'Atomically commits processed records to analytical warehouses, data lakes, and vector marts with complete ACID guarantees and zero data loss.',
    speed: 'Zero Loss',
    latency: '5.4 ms',
    status: 'ACID Guaranteed',
    icon: Layers,
    highlights: [
      'Atomic upsert merge into target warehouses',
      'Snapshot isolation with rollback guarantee',
      'Instantaneous metadata telemetry propagation',
    ],
    yamlConfig: `stage: 04_loading_sync
destination: snowflake_dw.prod_mart
sync_mode: atomic_upsert_merge
isolation_level: snapshot_isolation
watermark_checkpoint: auto_synced
replication_factor: 3_cross_zone
telemetry:
  audit_persisted: true
  sla_accuracy: 99.999%`,
  },
];

export const PipelineSection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<'extract' | 'transform' | 'validate' | 'load'>('transform');
  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[1];

  return (
    <section id="pipelines" className="py-24 relative bg-[#F8F0E5] border-t-2 border-[#082052]/20 text-[#082052] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header framed by top and bottom lines (exact to reference) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex flex-col items-center mx-auto text-center">
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <h2 className="py-2.5 sm:py-3.5 px-6 sm:px-10 text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black tracking-wider uppercase text-[#082052] font-sans leading-none">
              STRUCTURED DATA WORKFLOWS
            </h2>
            <div className="w-full h-1 sm:h-1.5 bg-[#082052] rounded-full" />
            <span className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] uppercase text-[#082052]/85">
              DESIGN, ORGANIZE, AND MANAGE YOUR DATA PIPELINES
            </span>
          </div>

          <p className="text-sm sm:text-base md:text-[1.05rem] text-[#082052]/75 leading-relaxed font-medium max-w-2xl mx-auto pt-1">
            Maintain a clear understanding of how data integration workflows are structured. NuVique helps teams document pipeline stages, organize transformation configurations, and manage workflow information systematically.
          </p>
        </div>

        {/* ==================================================================== */}
        {/* UNIQUE ARCHITECTURAL PIPELINE STUDIO CANVAS (INTERACTIVE NODE FLOW) */}
        {/* ==================================================================== */}
        <div className="mt-16 rounded-3xl bg-[#082052]/5 border-2 border-[#082052] shadow-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          
          {/* Top Control Bar of Pipeline Studio */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[#082052]/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#082052] text-[#F8F0E5] flex items-center justify-center shadow-sm">
                <Workflow className="w-5 h-5 text-[#F8F0E5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#082052] animate-ping" />
                  <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#082052]/70">
                    PIPELINE TOPOLOGY #NV-8041
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#082052] leading-tight">
                  Enterprise Financial CDC & Analytical Syncer
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <div className="px-3 py-1 rounded-full bg-[#082052] text-[#F8F0E5] font-mono text-xs font-black flex items-center gap-1.5 shadow-xs">
                <Activity className="w-3.5 h-3.5 text-[#F8F0E5]" />
                <span>ACTIVE: 100% HEALTHY</span>
              </div>
              <div className="hidden md:flex px-3 py-1 rounded-full bg-[#F8F0E5] border border-[#082052]/20 text-[11px] font-mono font-bold text-[#082052]">
                SLA: 99.999%
              </div>
            </div>
          </div>

          {/* HORIZONTAL INTERACTIVE PIPELINE NODE RAIL */}
          <div className="py-8 relative">
            
            {/* Background Animated SVG Connector Wiring Bus */}
            <div className="hidden lg:block absolute top-[52px] left-12 right-12 h-1 bg-[#082052]/20 z-0 pointer-events-none">
              <div className="w-full h-full bg-[#082052] opacity-40 animate-pulse" />
            </div>

            {/* 4 Connected Nodes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10">
              {STAGES.map((stg) => {
                const Icon = stg.icon;
                const isSelected = activeStageId === stg.id;

                return (
                  <button
                    key={stg.id}
                    onClick={() => setActiveStageId(stg.id)}
                    className={`p-4 sm:p-5 chamfer-card-sm border-2 transition-all duration-300 text-left flex flex-col justify-between gap-4 cursor-pointer relative group ${
                      isSelected
                        ? 'bg-[#082052] text-[#F8F0E5] border-[#082052] shadow-xl scale-102 ring-4 ring-[#082052]/20'
                        : 'bg-[#F8F0E5] text-[#082052] border-[#082052] hover:bg-[#082052]/10 hover:shadow-md'
                    }`}
                  >
                    {/* Top Row: Icon Circle + Stage Index */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 chamfer-card-sm flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-[#F8F0E5] text-[#082052] shadow-md'
                            : 'bg-[#082052] text-[#F8F0E5]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-mono font-black px-2.5 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-[#F8F0E5]/20 text-[#F8F0E5]'
                            : 'bg-[#082052]/10 text-[#082052]'
                        }`}
                      >
                        STAGE {stg.stageNumber}
                      </span>
                    </div>

                    {/* Middle: Stage Name */}
                    <div>
                      <h4 className="font-black text-base uppercase tracking-tight leading-snug">
                        {stg.name}
                      </h4>
                      <p
                        className={`text-xs mt-1 font-mono font-bold line-clamp-1 ${
                          isSelected ? 'text-[#F8F0E5]/80' : 'text-[#082052]/70'
                        }`}
                      >
                        {stg.status}
                      </p>
                    </div>

                    {/* Bottom: Speed & Pulse Indicator */}
                    <div
                      className={`pt-2.5 border-t flex items-center justify-between text-[11px] font-mono ${
                        isSelected
                          ? 'border-[#F8F0E5]/20 text-[#F8F0E5]'
                          : 'border-[#082052]/15 text-[#082052]'
                      }`}
                    >
                      <span className="font-bold">{stg.speed}</span>
                      <span className="flex items-center gap-1 font-semibold opacity-75">
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#F8F0E5]' : 'bg-[#082052]'}`} />
                        {stg.latency}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ==================================================================== */}
          {/* DYNAMIC STAGE DIAGNOSTICS & DECLARATIVE ENGINE CODE INSPECTOR SPLIT */}
          {/* ==================================================================== */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left: Stage Telemetry & Operational Checklist (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-7 chamfer-card-lg bg-[#F8F0E5] border-2 border-[#082052] shadow-md flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-black px-3 py-1 rounded-full bg-[#082052] text-[#F8F0E5]">
                    STAGE {activeStage.stageNumber}: {activeStage.name.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#082052]/75">
                    Mode: {activeStage.status}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[#082052] leading-tight">
                  {activeStage.headline}
                </h3>

                <p className="text-xs sm:text-sm text-[#082052]/80 font-medium leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              {/* 3 Metric Benchmark Chips */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 chamfer-card-sm bg-[#082052]/5 border border-[#082052]/20 text-center">
                  <div className="text-[10px] font-mono uppercase text-[#082052]/65 font-bold">Throughput</div>
                  <div className="text-xs sm:text-sm font-black text-[#082052] mt-0.5">{activeStage.speed}</div>
                </div>
                <div className="p-3 chamfer-card-sm bg-[#082052]/5 border border-[#082052]/20 text-center">
                  <div className="text-[10px] font-mono uppercase text-[#082052]/65 font-bold">P99 Latency</div>
                  <div className="text-xs sm:text-sm font-black text-[#082052] mt-0.5">{activeStage.latency}</div>
                </div>
                <div className="p-3 chamfer-card-sm bg-[#082052]/5 border border-[#082052]/20 text-center">
                  <div className="text-[10px] font-mono uppercase text-[#082052]/65 font-bold">Execution</div>
                  <div className="text-xs sm:text-sm font-black text-[#082052] mt-0.5 truncate">{activeStage.status}</div>
                </div>
              </div>

              {/* Verified Checklist */}
              <div className="space-y-2 pt-2 border-t border-[#082052]/15">
                {activeStage.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#082052] font-bold">
                    <div className="w-5 h-5 rounded-md bg-[#082052] text-[#F8F0E5] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#F8F0E5]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Declarative Config Terminal Inspector (5 cols) */}
            <div className="lg:col-span-5 chamfer-card-lg bg-[#082052] border-2 border-[#082052] shadow-xl p-5 sm:p-6 text-[#F8F0E5] flex flex-col justify-between font-mono">
              <div>
                {/* Terminal Window Header Bar */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#F8F0E5]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]/40" />
                    <span className="text-[11px] text-[#F8F0E5]/75 font-bold ml-1.5 flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-[#F8F0E5]" />
                      pipeline_spec.yaml
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#F8F0E5]/15 text-[#F8F0E5] font-bold">
                    v3.4.1
                  </span>
                </div>

                {/* Terminal Code Body */}
                <pre className="py-4 text-xs leading-relaxed text-[#F8F0E5]/90 overflow-x-auto select-all">
                  <code>{activeStage.yamlConfig}</code>
                </pre>
              </div>

              {/* Terminal Footer Status */}
              <div className="pt-3 border-t border-[#F8F0E5]/15 flex items-center justify-between text-[11px] text-[#F8F0E5]/75">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F8F0E5] animate-pulse" />
                  JIT Parser Synced
                </span>
                <span className="font-bold text-[#F8F0E5]">Zero Schema Drift</span>
              </div>
            </div>

          </div>

        </div>

        {/* ==================================================================== */}
        {/* ARCHITECTURAL CAPABILITY MATRIX (3-COLUMN SPEC CARDS) */}
        {/* ==================================================================== */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Pipeline Orchestration */}
          <div className="p-7 rounded-3xl bg-[#082052]/5 border-2 border-[#082052] shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#082052] p-2.5 text-[#F8F0E5] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/16.svg"
                alt="Pipeline Administration"
                className="w-full h-full object-contain select-none pointer-events-none drop-shadow-xs"
              />
            </div>
            <h4 className="text-lg font-black text-[#082052] uppercase">
              Pipeline Administration
            </h4>
            <p className="text-xs sm:text-sm text-[#082052]/80 leading-relaxed font-semibold">
              Create and orchestrate integration pipelines with clearly documented processing stages, automated retry policies, and execution status tracking.
            </p>
          </div>

          {/* Card 2: Transformation Rule Engine */}
          <div className="p-7 rounded-3xl bg-[#082052]/5 border-2 border-[#082052] shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#082052] p-2.5 text-[#F8F0E5] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/17.svg"
                alt="Transformation Logic"
                className="w-full h-full object-contain select-none pointer-events-none drop-shadow-xs"
              />
            </div>
            <h4 className="text-lg font-black text-[#082052] uppercase">
              Transformation Logic
            </h4>
            <p className="text-xs sm:text-sm text-[#082052]/80 leading-relaxed font-semibold">
              Maintain transformation rules, validation configurations, and workflow documentation with declarative version-controlled schemas.
            </p>
          </div>

          {/* Card 3: Status Tracking & Telemetry */}
          <div className="p-7 rounded-3xl bg-[#082052]/5 border-2 border-[#082052] shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#082052] p-2.5 text-[#F8F0E5] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/18.svg"
                alt="Audit & Processing History"
                className="w-full h-full object-contain select-none pointer-events-none drop-shadow-xs"
              />
            </div>
            <h4 className="text-lg font-black text-[#082052] uppercase">
              Audit & Processing History
            </h4>
            <p className="text-xs sm:text-sm text-[#082052]/80 leading-relaxed font-semibold">
              Keep structured records of pipeline activities, execution statuses, and processing outcomes with cryptographically verified audit trails.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
