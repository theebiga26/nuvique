export interface CoreModuleItem {
  id: string;
  code: string;
  title: string;
  description: string;
  scopeNote: string;
}

export interface ArchitectureLayerItem {
  layerNumber: string;
  title: string;
  status: 'Active Core' | 'Proposed Extension';
  stack: string;
  description: string;
  responsibilities: string[];
}

export interface NvidiaTechItem {
  id: string;
  name: string;
  status: 'PROPOSED';
  category: string;
  description: string;
  highlights: string[];
}

export interface GovernanceItem {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface RoadmapMilestone {
  number: string;
  title: string;
  status: 'PLANNED';
  description: string;
  focusArea: string;
}

export interface IndustryUseCase {
  id: string;
  sector: string;
  title: string;
  description: string;
  workflowFocus: string;
}

export const HERO_PILLARS = [
  {
    code: '01',
    title: 'Data Source Registry',
    description: 'Centralized metadata & connection references',
  },
  {
    code: '02',
    title: 'Pipeline Administration',
    description: 'Versioned E-T-V-L stage documentation',
  },
  {
    code: '03',
    title: 'Transformation & Quality',
    description: 'Validation rules & completeness records',
  },
  {
    code: '04',
    title: 'Processing Telemetry',
    description: 'Execution logs & audit traceability',
  },
];

export const CORE_MODULES: CoreModuleItem[] = [
  {
    id: 'mod-1',
    code: 'MOD // 01',
    title: 'Data Source & Connection Management',
    description:
      'Register databases, files, applications, and external references; organize by project, environment, source type, ownership, and configuration history.',
    scopeNote: 'Metadata & Reference Registry',
  },
  {
    id: 'mod-2',
    code: 'MOD // 02',
    title: 'Data Pipeline Administration',
    description:
      'Create structured pipeline records defining objectives, source-to-destination mappings, and documented Extraction, Transformation, Validation, and Loading stages.',
    scopeNote: 'E-T-V-L Topology Records',
  },
  {
    id: 'mod-3',
    code: 'MOD // 03',
    title: 'Transformation & Validation Rules',
    description:
      'Maintain versioned transformation logic, schema rules, and validation configurations with clear operational documentation.',
    scopeNote: 'Declarative Rule Versioning',
  },
  {
    id: 'mod-4',
    code: 'MOD // 04',
    title: 'Processing & Execution Records',
    description:
      'Store and review structured execution histories, run dates, pipeline statuses, validation outcomes, and documented error records.',
    scopeNote: 'Execution Audit Trail',
  },
  {
    id: 'mod-5',
    code: 'MOD // 05',
    title: 'Data Quality & Operational Reporting',
    description:
      'Track completeness, consistency, and quality issues across pipelines; generate operational summaries and downloadable reports.',
    scopeNote: 'Quality & Summary Exports',
  },
  {
    id: 'mod-6',
    code: 'MOD // 06',
    title: 'Role-Based Access & Activity Governance',
    description:
      'Enforce role-based permissions across administrators, data engineers, and analysts while recording configuration and audit logs.',
    scopeNote: 'Scoped RBAC & Activity Logs',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayerItem[] = [
  {
    layerNumber: 'LAYER 01',
    title: 'Presentation Layer',
    status: 'Active Core',
    stack: 'Responsive Web Workspace',
    description:
      'Responsive web workspace for data source dashboards, pipeline configuration editors, transformation views, processing logs, and operational reporting.',
    responsibilities: [
      'Data source registry & environment views',
      'Pipeline stage & rule documentation editors',
      'Processing history & quality report tables',
    ],
  },
  {
    layerNumber: 'LAYER 02',
    title: 'Application & Business Logic Layer',
    status: 'Active Core',
    stack: 'PHP / Laravel Backend',
    description:
      'PHP/Laravel backend handling authentication, role-based access control, request validation, pipeline administration, transformation rule management, and report generation.',
    responsibilities: [
      'Authentication & role-based access enforcement',
      'Pipeline, stage & validation rule orchestration',
      'Operational summary & report generation',
    ],
  },
  {
    layerNumber: 'LAYER 03',
    title: 'Structured Data & Object Storage Layer',
    status: 'Active Core',
    stack: 'Relational SQL Database + File/Object Storage',
    description:
      'Relational SQL database storing users, organizations, projects, data sources, pipeline stages, validation rules, execution histories, quality records, and audit logs, paired with file/object storage for data samples and configuration exports.',
    responsibilities: [
      'Normalized SQL schemas for projects & audit logs',
      'Relational traceability across sources & runs',
      'Object storage for samples & config exports',
    ],
  },
  {
    layerNumber: 'LAYER 04',
    title: 'Proposed Compute & Inference Boundary',
    status: 'Proposed Extension',
    stack: 'Decoupled External GPU & AI Services',
    description:
      'Decoupled architectural boundary designed to interface with GPU-accelerated data processing and model inference services without coupling external execution engines into the core PHP/Laravel transaction layer.',
    responsibilities: [
      'Stateless boundary for external compute workers',
      'Isolated from core PHP/Laravel SQL transactions',
      'Future REST/gRPC inference & DataFrame handoff',
    ],
  },
];

export const NVIDIA_SHOWCASE: NvidiaTechItem[] = [
  {
    id: 'nvidia-rapids',
    name: 'NVIDIA RAPIDS & cuDF',
    status: 'PROPOSED',
    category: 'GPU Data Science & DataFrames',
    description:
      'Open-source suite of GPU-accelerated data science libraries within the CUDA-X ecosystem, with cuDF providing GPU DataFrame operations for high-throughput tabular transformation, filtering, and schema alignment.',
    highlights: [
      'GPU-accelerated DataFrame execution',
      'Columnar memory operations',
      'High-volume tabular preprocessing',
    ],
  },
  {
    id: 'nvidia-cuda',
    name: 'NVIDIA CUDA',
    status: 'PROPOSED',
    category: 'Parallel Computing Platform',
    description:
      'Parallel computing platform and programming model enabling direct GPU acceleration for computationally intensive data parsing, batch transformations, and analytical workloads.',
    highlights: [
      'Massively parallel kernel execution',
      'Accelerated compute pipelines',
      'Foundational GPU runtime layer',
    ],
  },
  {
    id: 'nvidia-triton',
    name: 'NVIDIA Triton Inference Server',
    status: 'PROPOSED',
    category: 'Multi-Framework Model Serving',
    description:
      'Open-source inference serving software for deploying, scaling, and managing AI models across concurrent workloads with dynamic batching and standardized HTTP/gRPC inference endpoints.',
    highlights: [
      'Concurrent multi-model execution',
      'Dynamic request batching',
      'Standardized inference APIs',
    ],
  },
  {
    id: 'nvidia-nim',
    name: 'NVIDIA NIM',
    status: 'PROPOSED',
    category: 'Packaged Inference Microservices',
    description:
      'Containerized AI inference microservices providing optimized runtime engines and standard APIs for deploying foundation models to assist with schema mapping, anomaly detection, and metadata classification.',
    highlights: [
      'Containerized OCI microservice deployment',
      'OpenAI-compatible API endpoints',
      'Optimized inference runtime',
    ],
  },
];

export const GOVERNANCE_ITEMS: GovernanceItem[] = [
  {
    id: 'gov-1',
    code: 'GOV // 01',
    title: 'Data Source Governance',
    description:
      'Centralized ownership metadata, environment classification, connection documentation, and configuration change histories.',
  },
  {
    id: 'gov-2',
    code: 'GOV // 02',
    title: 'End-to-End Pipeline Traceability',
    description:
      'Explicit relational links connecting registered data sources, pipeline stages, transformation versions, and recorded execution outcomes.',
  },
  {
    id: 'gov-3',
    code: 'GOV // 03',
    title: 'Role-Based Access Control (RBAC)',
    description:
      'Scoped permissions separating administrators, data engineers, analysts, and team members across projects and configurations.',
  },
  {
    id: 'gov-4',
    code: 'GOV // 04',
    title: 'Operational Audit & Activity Logs',
    description:
      'Structured tracking of configuration edits, pipeline updates, processing record modifications, and administrative actions.',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    number: '01',
    title: 'Core PHP/Laravel & SQL Control Plane',
    status: 'PLANNED',
    focusArea: 'Control Plane & Multi-Tenant RBAC',
    description:
      'Establish multi-tenant project workspaces, role-based access control, and relational schemas for data sources, pipeline definitions, and audit logs.',
  },
  {
    number: '02',
    title: 'Declarative Pipeline & Transformation Versioning',
    status: 'PLANNED',
    focusArea: 'E-T-V-L & Schema Diffs',
    description:
      'Expand versioned E-T-V-L stage documentation, schema validation rule templates, and configuration diff histories across environments.',
  },
  {
    number: '03',
    title: 'Processing Telemetry & Quality Reporting Engine',
    status: 'PLANNED',
    focusArea: 'Execution Summaries & Exports',
    description:
      'Introduce structured ingestion of execution summaries, automated completeness/consistency rule checks, and exportable operational reports.',
  },
  {
    number: '04',
    title: 'External Connector & Batch Ingestion Interfaces',
    status: 'PLANNED',
    focusArea: 'Metadata & Batch Adapters',
    description:
      'Evaluate standardized adapter interfaces for reading metadata and scheduled batch extracts from external SQL databases and object storage.',
  },
  {
    number: '05',
    title: 'GPU-Accelerated Tabular Processing Assessment',
    status: 'PLANNED',
    focusArea: 'CUDA & RAPIDS cuDF Evaluation',
    description:
      'Assess decoupled compute workers utilizing NVIDIA CUDA and RAPIDS cuDF for high-volume DataFrame transformations on large datasets.',
  },
  {
    number: '06',
    title: 'AI-Assisted Schema & Anomaly Inference Boundary',
    status: 'PLANNED',
    focusArea: 'NVIDIA NIM & Triton Prototyping',
    description:
      'Prototype stateless REST inference integration with NVIDIA NIM and Triton Inference Server for automated schema mapping suggestions and quality anomaly scoring.',
  },
];

export const INDUSTRY_USE_CASES: IndustryUseCase[] = [
  {
    id: 'uc-1',
    sector: 'SECTOR // 01',
    title: 'Financial Services & FinTech',
    description:
      'Maintain auditable source registries, strict schema validation documentation, and traceable processing histories across ledger and reporting systems.',
    workflowFocus: 'Auditable Source & Ledger Traceability',
  },
  {
    id: 'uc-2',
    sector: 'SECTOR // 02',
    title: 'Healthcare & Clinical Operations',
    description:
      'Organize distributed clinical data references, enforce role-based access governance, and document data quality checks across departmental workflows.',
    workflowFocus: 'Scoped RBAC & Quality Documentation',
  },
  {
    id: 'uc-3',
    sector: 'SECTOR // 03',
    title: 'Retail & Omnichannel Commerce',
    description:
      'Coordinate inventory, order, and catalog pipeline specifications across disconnected ERP, POS, and e-commerce data sources.',
    workflowFocus: 'Multi-Source Catalog & Order Alignment',
  },
  {
    id: 'uc-4',
    sector: 'SECTOR // 04',
    title: 'Enterprise IT & Cloud Platform Teams',
    description:
      'Standardize pipeline documentation, transformation rules, and cross-project operational visibility across engineering squads.',
    workflowFocus: 'Cross-Project Configuration Governance',
  },
];
