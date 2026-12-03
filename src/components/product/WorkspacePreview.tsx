import React, { useState } from 'react';
import {
  Database,
  GitBranch,
  History,
  CheckCircle2,
  AlertTriangle,
  FileCode2,
  Layers,
  Filter,
} from 'lucide-react';

type PreviewTab = 'sources' | 'pipeline' | 'history';
type EnvFilter = 'All' | 'Production' | 'Staging';

interface SampleSource {
  id: string;
  name: string;
  type: string;
  environment: 'Production' | 'Staging';
  ownerRole: string;
  referenceStatus: 'Documented' | 'Pending Review';
  project: string;
}

const SAMPLE_SOURCES: SampleSource[] = [
  {
    id: 'src-1',
    name: 'core_ledger_pg',
    type: 'PostgreSQL',
    environment: 'Production',
    ownerRole: 'Data Engineer',
    referenceStatus: 'Documented',
    project: 'Finance Reporting',
  },
  {
    id: 'src-2',
    name: 'erp_orders_s3',
    type: 'Object Storage',
    environment: 'Staging',
    ownerRole: 'Platform Architect',
    referenceStatus: 'Documented',
    project: 'Commerce Operations',
  },
  {
    id: 'src-3',
    name: 'crm_accounts_api',
    type: 'REST Reference',
    environment: 'Production',
    ownerRole: 'Integration Lead',
    referenceStatus: 'Documented',
    project: 'Customer Master',
  },
  {
    id: 'src-4',
    name: 'warehouse_inventory_csv',
    type: 'Flat File Export',
    environment: 'Staging',
    ownerRole: 'Data Analyst',
    referenceStatus: 'Pending Review',
    project: 'Supply Chain',
  },
];

interface PipelineStageSpec {
  id: string;
  step: string;
  name: string;
  summary: string;
  sourceRef: string;
  targetRef: string;
  rules: string[];
  schemaMapping: { sourceField: string; targetField: string; rule: string }[];
}

const PIPELINE_STAGES: PipelineStageSpec[] = [
  {
    id: 'extract',
    step: '01',
    name: 'Extraction',
    summary: 'Documented source metadata boundary and batch snapshot specification.',
    sourceRef: 'core_ledger_pg.public.journal_entries',
    targetRef: 'staging_ledger_raw',
    rules: [
      'Snapshot boundary: daily_utc_00:00 (documented schedule)',
      'Character encoding: UTF-8 normalized',
      'Primary key reference: entry_id (UUIDv4)',
    ],
    schemaMapping: [
      { sourceField: 'entry_id', targetField: 'record_uuid', rule: 'Direct map (NOT NULL)' },
      { sourceField: 'posted_at', targetField: 'posting_timestamp', rule: 'ISO-8601 UTC cast' },
      { sourceField: 'account_code', targetField: 'gl_account_id', rule: 'Trim + uppercase' },
    ],
  },
  {
    id: 'transform',
    step: '02',
    name: 'Transformation',
    summary: 'Declarative field normalization, currency standardization, and type casting.',
    sourceRef: 'staging_ledger_raw',
    targetRef: 'curated_ledger_normalized',
    rules: [
      'Normalize monetary amounts to 4-decimal precision DECIMAL(18,4)',
      'Map legacy cost_center codes via reference lookup table',
      'Strip PII memo attributes before analytical export',
    ],
    schemaMapping: [
      { sourceField: 'amount_cents', targetField: 'amount_decimal', rule: 'Divide by 100.0000' },
      { sourceField: 'cc_legacy', targetField: 'cost_center_id', rule: 'Lookup: dim_cost_centers' },
      { sourceField: 'currency', targetField: 'iso_currency', rule: 'ISO-4217 uppercase check' },
    ],
  },
  {
    id: 'validate',
    step: '03',
    name: 'Validation',
    summary: 'Completeness, referential integrity, and constraint verification rules.',
    sourceRef: 'curated_ledger_normalized',
    targetRef: 'validated_ledger_batch',
    rules: [
      'Completeness threshold: >= 99.5% non-null on gl_account_id',
      'Balance check: SUM(debit) - SUM(credit) == 0.0000 per batch_id',
      'Duplicate guard: unique constraint on (record_uuid, batch_id)',
    ],
    schemaMapping: [
      { sourceField: 'gl_account_id', targetField: 'gl_account_id', rule: 'Regex ^[A-Z0-9]{6,12}$' },
      { sourceField: 'amount_decimal', targetField: 'amount_decimal', rule: 'Non-negative check' },
      { sourceField: 'batch_id', targetField: 'batch_id', rule: 'Foreign key -> batch_registry' },
    ],
  },
  {
    id: 'load',
    step: '04',
    name: 'Loading',
    summary: 'Target destination mapping and operational execution record registration.',
    sourceRef: 'validated_ledger_batch',
    targetRef: 'analytics_sql.mart_financial_ledger',
    rules: [
      'Write mode: append-only partitioned by posting_date',
      'Emit execution summary record to processing_histories',
      'Archive configuration snapshot to object storage',
    ],
    schemaMapping: [
      { sourceField: 'record_uuid', targetField: 'ledger_entry_key', rule: 'Partition key index' },
      { sourceField: 'posting_timestamp', targetField: 'posting_date', rule: 'Truncate to DATE' },
      { sourceField: 'amount_decimal', targetField: 'net_amount', rule: 'Direct target load' },
    ],
  },
];

interface ExecutionRecord {
  runId: string;
  pipeline: string;
  recordedAt: string;
  status: 'Passed' | 'Warning';
  completeness: string;
  validationOutcome: string;
  notes: string;
}

const EXECUTION_HISTORY: ExecutionRecord[] = [
  {
    runId: 'RUN-2025-0418',
    pipeline: 'fin_ledger_consolidation (v1.4.0)',
    recordedAt: '2025-02-18 04:15 UTC',
    status: 'Passed',
    completeness: '99.94%',
    validationOutcome: '14/14 rules passed',
    notes: 'All schema & balance checks verified.',
  },
  {
    runId: 'RUN-2025-0417',
    pipeline: 'erp_orders_normalization (v1.2.1)',
    recordedAt: '2025-02-18 02:30 UTC',
    status: 'Warning',
    completeness: '97.80%',
    validationOutcome: '11/12 rules passed',
    notes: '18 rows flagged: missing shipping_region_code.',
  },
  {
    runId: 'RUN-2025-0416',
    pipeline: 'crm_account_dedup (v2.0.0)',
    recordedAt: '2025-02-17 22:00 UTC',
    status: 'Passed',
    completeness: '100.00%',
    validationOutcome: '9/9 rules passed',
    notes: 'Zero duplicate account keys detected.',
  },
  {
    runId: 'RUN-2025-0415',
    pipeline: 'inventory_snapshot_sync (v1.1.3)',
    recordedAt: '2025-02-17 18:45 UTC',
    status: 'Passed',
    completeness: '99.62%',
    validationOutcome: '10/10 rules passed',
    notes: 'Configuration export archived to storage.',
  },
];

export const WorkspacePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('sources');
  const [envFilter, setEnvFilter] = useState<EnvFilter>('All');
  const [selectedStageId, setSelectedStageId] = useState<string>('extract');

  const filteredSources =
    envFilter === 'All'
      ? SAMPLE_SOURCES
      : SAMPLE_SOURCES.filter((s) => s.environment === envFilter);

  const selectedStage =
    PIPELINE_STAGES.find((stage) => stage.id === selectedStageId) || PIPELINE_STAGES[0];

  return (
    <div className="chamfer-card-lg bg-[#F8F0E5] border-2 border-[#082052] overflow-hidden">
      {/* Top Workspace Window Chrome */}
      <div className="bg-[#082052] text-[#F8F0E5] px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b-2 border-[#082052]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]/55" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8F0E5]" />
          </div>
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-[#F8F0E5]/90">
            NUVIQUE WORKSPACE // METADATA CONTROL PLANE
          </span>
        </div>

        {/* Mandatory Illustrative Label */}
        <span className="inline-flex items-center self-start sm:self-auto px-2.5 py-1 bg-[#F8F0E5] text-[#082052] font-mono text-[10px] font-black uppercase tracking-wider border border-[#F8F0E5]">
          ILLUSTRATIVE WORKSPACE PREVIEW — SAMPLE METADATA
        </span>
      </div>

      {/* Interactive Tab Bar */}
      <div
        role="tablist"
        aria-label="Workspace Preview Views"
        className="flex flex-wrap border-b-2 border-[#082052] bg-[#082052]/[0.04]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sources'}
          aria-controls="panel-sources"
          id="tab-sources"
          onClick={() => setActiveTab('sources')}
          className={`flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-mono font-black uppercase tracking-wider border-r border-[#082052]/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082052] focus-visible:ring-inset ${
            activeTab === 'sources'
              ? 'bg-[#082052] text-[#F8F0E5]'
              : 'text-[#082052] hover:bg-[#082052]/10'
          }`}
        >
          <Database className="w-4 h-4 shrink-0" />
          <span>Data Sources Registry</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pipeline'}
          aria-controls="panel-pipeline"
          id="tab-pipeline"
          onClick={() => setActiveTab('pipeline')}
          className={`flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-mono font-black uppercase tracking-wider border-r border-[#082052]/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082052] focus-visible:ring-inset ${
            activeTab === 'pipeline'
              ? 'bg-[#082052] text-[#F8F0E5]'
              : 'text-[#082052] hover:bg-[#082052]/10'
          }`}
        >
          <GitBranch className="w-4 h-4 shrink-0" />
          <span>Pipeline &amp; Transformation Spec</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'history'}
          aria-controls="panel-history"
          id="tab-history"
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-4 sm:px-6 py-3.5 text-xs font-mono font-black uppercase tracking-wider border-r border-[#082052]/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082052] focus-visible:ring-inset ${
            activeTab === 'history'
              ? 'bg-[#082052] text-[#F8F0E5]'
              : 'text-[#082052] hover:bg-[#082052]/10'
          }`}
        >
          <History className="w-4 h-4 shrink-0" />
          <span>Processing &amp; Quality History</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-4 sm:p-6 lg:p-8">
        {/* TAB 1: DATA SOURCES REGISTRY */}
        {activeTab === 'sources' && (
          <div role="tabpanel" id="panel-sources" aria-labelledby="tab-sources" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#082052]">
                  Registered Data Source Metadata
                </h3>
                <p className="text-xs text-[#082052]/75 font-medium">
                  Centralized catalog of database, object storage, and API connection references.
                </p>
              </div>

              {/* Environment Filter */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase text-[#082052]/70 mr-1">
                  <Filter className="w-3.5 h-3.5" />
                  Env:
                </span>
                {(['All', 'Production', 'Staging'] as EnvFilter[]).map((env) => (
                  <button
                    key={env}
                    type="button"
                    onClick={() => setEnvFilter(env)}
                    className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border border-[#082052] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082052] ${
                      envFilter === env
                        ? 'bg-[#082052] text-[#F8F0E5]'
                        : 'bg-[#F8F0E5] text-[#082052] hover:bg-[#082052]/10'
                    }`}
                  >
                    {env}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border-2 border-[#082052]">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#082052] text-[#F8F0E5] font-mono text-[11px] uppercase tracking-wider">
                    <th className="py-3 px-4 font-black">Source Identifier</th>
                    <th className="py-3 px-4 font-black">Source Type</th>
                    <th className="py-3 px-4 font-black">Project</th>
                    <th className="py-3 px-4 font-black">Environment</th>
                    <th className="py-3 px-4 font-black">Owner Role</th>
                    <th className="py-3 px-4 font-black">Reference Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#082052]/20 text-xs sm:text-sm">
                  {filteredSources.map((source) => (
                    <tr
                      key={source.id}
                      className="bg-[#F8F0E5] hover:bg-[#082052]/[0.04] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-[#082052]">
                        {source.name}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#082052]/85">
                        {source.type}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#082052]/85">
                        {source.project}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 font-mono text-[10px] font-black uppercase border ${
                            source.environment === 'Production'
                              ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                              : 'bg-[#F8F0E5] text-[#082052] border-[#082052]'
                          }`}
                        >
                          {source.environment}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#082052]/80">
                        {source.ownerRole}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#082052]">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {source.referenceStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PIPELINE & TRANSFORMATION SPEC */}
        {activeTab === 'pipeline' && (
          <div role="tabpanel" id="panel-pipeline" aria-labelledby="tab-pipeline" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-base sm:text-lg font-black text-[#082052] font-mono">
                    fin_ledger_consolidation
                  </h3>
                  <span className="px-2 py-0.5 bg-[#082052] text-[#F8F0E5] font-mono text-[10px] font-black uppercase">
                    v1.4.0 // ACTIVE SPEC
                  </span>
                </div>
                <p className="text-xs text-[#082052]/75 font-medium mt-1">
                  Select an E-T-V-L stage below to inspect declarative transformation rules and schema mappings.
                </p>
              </div>
            </div>

            {/* 4-Stage E-T-V-L Selector */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {PIPELINE_STAGES.map((stage) => {
                const isSelected = stage.id === selectedStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`p-3.5 text-left border-2 border-[#082052] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082052] ${
                      isSelected
                        ? 'bg-[#082052] text-[#F8F0E5] shadow-[4px_4px_0px_#082052]'
                        : 'bg-[#F8F0E5] text-[#082052] hover:bg-[#082052]/5'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-mono font-bold uppercase ${
                        isSelected ? 'text-[#F8F0E5]/70' : 'text-[#082052]/60'
                      }`}
                    >
                      STAGE {stage.step}
                    </div>
                    <div className="text-sm font-black mt-0.5">{stage.name}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Stage Detail Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 border-2 border-[#082052] p-4 sm:p-5 bg-[#082052]/[0.03]">
              {/* Rules Column */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-black uppercase text-[#082052]">
                  <FileCode2 className="w-4 h-4" />
                  <span>
                    Stage {selectedStage.step}: {selectedStage.name} Rules
                  </span>
                </div>
                <p className="text-xs text-[#082052]/80 font-medium leading-relaxed">
                  {selectedStage.summary}
                </p>

                <div className="p-3 bg-[#F8F0E5] border border-[#082052]/30 font-mono text-[11px] space-y-1">
                  <div>
                    <span className="text-[#082052]/60">SOURCE: </span>
                    <span className="font-bold text-[#082052] break-all">
                      {selectedStage.sourceRef}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#082052]/60">TARGET: </span>
                    <span className="font-bold text-[#082052] break-all">
                      {selectedStage.targetRef}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 pt-1">
                  {selectedStage.rules.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-medium text-[#082052]"
                    >
                      <span className="font-mono font-black text-[10px] px-1.5 py-0.5 bg-[#082052] text-[#F8F0E5] shrink-0 mt-0.5">
                        R{idx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Schema Mapping Table Column */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-black uppercase text-[#082052]">
                  <Layers className="w-4 h-4" />
                  <span>Schema Mapping Metadata</span>
                </div>
                <div className="overflow-x-auto border border-[#082052]">
                  <table className="w-full text-left border-collapse min-w-[460px]">
                    <thead>
                      <tr className="bg-[#082052] text-[#F8F0E5] font-mono text-[10px] uppercase tracking-wider">
                        <th className="py-2.5 px-3 font-black">Source Field</th>
                        <th className="py-2.5 px-3 font-black">Target Field</th>
                        <th className="py-2.5 px-3 font-black">Declarative Rule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#082052]/20 bg-[#F8F0E5] text-xs">
                      {selectedStage.schemaMapping.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 font-mono font-semibold text-[#082052]">
                            {row.sourceField}
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold text-[#082052]">
                            {row.targetField}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-[#082052]/80">
                            {row.rule}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROCESSING & QUALITY HISTORY */}
        {activeTab === 'history' && (
          <div role="tabpanel" id="panel-history" aria-labelledby="tab-history" className="space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#082052]">
                Recorded Execution &amp; Data Quality Logs
              </h3>
              <p className="text-xs text-[#082052]/75 font-medium">
                Structured audit log of pipeline execution records, validation rule outcomes, and completeness checks.
              </p>
            </div>

            <div className="overflow-x-auto border-2 border-[#082052]">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#082052] text-[#F8F0E5] font-mono text-[11px] uppercase tracking-wider">
                    <th className="py-3 px-4 font-black">Run ID</th>
                    <th className="py-3 px-4 font-black">Pipeline</th>
                    <th className="py-3 px-4 font-black">Recorded At</th>
                    <th className="py-3 px-4 font-black">Status</th>
                    <th className="py-3 px-4 font-black">Completeness</th>
                    <th className="py-3 px-4 font-black">Validation Outcome</th>
                    <th className="py-3 px-4 font-black">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#082052]/20 text-xs">
                  {EXECUTION_HISTORY.map((record) => (
                    <tr
                      key={record.runId}
                      className="bg-[#F8F0E5] hover:bg-[#082052]/[0.04] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-[#082052]">
                        {record.runId}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#082052]">
                        {record.pipeline}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#082052]/75">
                        {record.recordedAt}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-black uppercase border ${
                            record.status === 'Passed'
                              ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                              : 'bg-[#F8F0E5] text-[#082052] border-[#082052]'
                          }`}
                        >
                          {record.status === 'Passed' ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          {record.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#082052]">
                        {record.completeness}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#082052]/85">
                        {record.validationOutcome}
                      </td>
                      <td className="py-3.5 px-4 text-[#082052]/80 font-medium">
                        {record.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
