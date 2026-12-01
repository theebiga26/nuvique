import type {
  NavItem,
  FeatureItem,
  WorkflowStep,
  IndustryItem,
  AdvantageItem,
  ColorSwatch
} from '../types';

export const BRAND_COLORS: ColorSwatch[] = [
  { name: 'Deep Midnight Navy', hex: '#082052', role: 'Primary Typography, High-Contrast Cards, Borders & Structural Elements', textDark: false },
  { name: 'Warm Cream / Ivory', hex: '#F8F0E5', role: 'Official Primary Canvas Background, Clean Elevating Panels & Badges', textDark: true },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pipelines', href: '#pipelines' },
  { label: 'Industries', href: '#industries' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Success Stories', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_HIGHLIGHTS = [
  'Centralized Data Management',
  'Structured Pipeline Workflows',
  'Improved Data Visibility',
];

export const ENTERPRISE_COMPLIANCE = [
  { label: 'SOC2 Type II', desc: 'Audited Security' },
  { label: 'HIPAA Ready', desc: 'Protected Health Data' },
  { label: 'ISO 27001', desc: 'Global Governance' },
  { label: 'GDPR / CCPA', desc: 'Privacy Ensured' },
];

export const COMPANY_DETAILS = {
  companyName: 'Nuvique Digital Labs',
  founderName: 'Pirasanth Vamadevan',
  founderDate: '2024 August 3',
  usa: {
    legalName: 'Nuvique Digital Labs LLC',
    address: '777 South Alameda Street, Los Angeles, CA 90021, USA',
    phone: '+1 213 149 0226',
  },
  sl: {
    legalName: 'Nuvique Digital Labs (Pvt) Ltd',
    address: 'No. 39, Main Street, Vavuniya, Sri Lanka, 43000',
    phone: '+94 24 027 0226',
  },
  email: 'help@nuvique.net',
  openHours: {
    weekday: 'Monday - Friday : 10:00 - 20:00',
    weekend: 'Saturday - Sunday : 11:00 - 18:00',
  },
};

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'feature-1',
    title: 'Centralized Data Sources',
    description: 'Organize databases, files, applications, and external data references within a unified environment.',
    category: 'Ingestion & Unification',
    iconName: 'Database',
    svgPath: '/WHAT WE OFFER.svg',
  },
  {
    id: 'feature-2',
    title: 'Pipeline Administration',
    description: 'Create, organize, and manage integration pipelines with clearly documented processing stages.',
    category: 'Orchestration',
    iconName: 'GitFork',
    svgPath: '/7.svg',
  },
  {
    id: 'feature-3',
    title: 'Transformation Management',
    description: 'Maintain transformation rules, validation configurations, and workflow documentation.',
    category: 'Logic & Processing',
    iconName: 'Cpu',
    svgPath: '/8.svg',
  },
  {
    id: 'feature-4',
    title: 'Processing History',
    description: 'Keep structured records of pipeline activities, execution statuses, and processing outcomes.',
    category: 'Audit & Telemetry',
    iconName: 'History',
    svgPath: '/9.svg',
  },
  {
    id: 'feature-5',
    title: 'Data Quality Management',
    description: 'Maintain data validation records, identify inconsistencies, and document quality-related issues.',
    category: 'Integrity Assurance',
    iconName: 'ShieldCheck',
    svgPath: '/10.svg',
  },
  {
    id: 'feature-6',
    title: 'Secure Access Management',
    description: 'Manage user permissions, organizational access, and activity records through controlled access management.',
    category: 'Compliance & RBAC',
    iconName: 'Lock',
    svgPath: '/11.svg',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Register Data Sources',
    description: 'Bring your database, application, and file source information together in one centralized workspace.',
    metricLabel: 'Sources Indexed',
    metricValue: '100% Unified',
  },
  {
    stepNumber: '02',
    title: 'Organize Integration Pipelines',
    description: 'Create pipeline records and define the sources, destinations, and processing stages involved.',
    metricLabel: 'Topology Mapping',
    metricValue: 'End-to-End',
  },
  {
    stepNumber: '03',
    title: 'Configure Transformations',
    description: 'Document transformation rules, validation requirements, and processing configurations.',
    metricLabel: 'Rule Syntax',
    metricValue: 'Declarative & Versioned',
  },
  {
    stepNumber: '04',
    title: 'Review Processing Activities',
    description: 'Maintain execution histories, review processing statuses, and examine validation outcomes.',
    metricLabel: 'Latency & Status',
    metricValue: 'Sub-second Audit',
  },
  {
    stepNumber: '05',
    title: 'Manage Data Quality',
    description: 'Organize quality records and review data consistency, completeness, and identified issues.',
    metricLabel: 'Validation Score',
    metricValue: '99.98% Healthy',
  },
];

export const DATA_SOURCE_CAPABILITIES = [
  'Database and application source registration.',
  'File-based data source organization.',
  'Source categorization and environment classification.',
  'Connection reference documentation.',
  'Source ownership and configuration history.',
];

export const PIPELINE_CAPABILITIES = [
  'Pipeline creation and administration.',
  'Extraction, transformation, validation, and loading stage documentation.',
  'Transformation rule management.',
  'Pipeline version tracking.',
  'Workflow status classification.',
  'Processing configuration records.',
];

export const GOVERNANCE_CAPABILITIES = [
  'Data completeness and consistency records.',
  'Validation outcome documentation.',
  'Processing issue identification.',
  'Role-based access management.',
  'Configuration activity tracking.',
  'Data governance and accountability records.',
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-1',
    title: 'Financial Services',
    description: 'Organize financial data sources, maintain integration records, and support structured information management.',
    highlight: 'Rigorous Ledger & Source Auditability',
    iconName: 'Landmark',
  },
  {
    id: 'ind-2',
    title: 'Healthcare',
    description: 'Manage distributed data source references and maintain organized data workflow documentation.',
    highlight: 'Strict HIPAA-Compliant Metadata Logging',
    iconName: 'Activity',
  },
  {
    id: 'ind-3',
    title: 'Retail & E-Commerce',
    description: 'Organize information from sales systems, inventory platforms, and customer-facing applications.',
    highlight: 'Multi-Channel Inventory Synchronization',
    iconName: 'ShoppingBag',
  },
  {
    id: 'ind-4',
    title: 'Technology & Software',
    description: 'Support engineering teams in organizing application data, pipeline configurations, and processing records.',
    highlight: 'Developer-First APIs & Git-Synced Schemas',
    iconName: 'Code2',
  },
  {
    id: 'ind-5',
    title: 'Manufacturing',
    description: 'Maintain structured information about operational data sources and integration workflows.',
    highlight: 'IoT Telemetry & Industrial ERP Bridging',
    iconName: 'Factory',
  },
  {
    id: 'ind-6',
    title: 'Enterprise & Business Operations',
    description: 'Improve data organization and coordination across departments, projects, and business systems.',
    highlight: 'Cross-Departmental Governance Alignment',
    iconName: 'Building2',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Centralized Organization',
    description: 'Manage data source information and integration workflows from one workspace.',
    tag: 'Single Pane of Glass',
  },
  {
    number: '02',
    title: 'Improved Visibility',
    description: 'Maintain clear records of pipeline configurations and processing activities.',
    tag: 'Full Observability',
  },
  {
    number: '03',
    title: 'Structured Workflows',
    description: 'Organize transformation stages, validation requirements, and pipeline information.',
    tag: 'Standardized Pipelines',
  },
  {
    number: '04',
    title: 'Better Data Accountability',
    description: 'Maintain activity histories, ownership information, and controlled access.',
    tag: 'Role-Based Audits',
  },
  {
    number: '05',
    title: 'Scalable Management',
    description: 'Support growing data environments through organized projects, sources, and pipeline records.',
    tag: 'Future-Proof Scale',
  },
  {
    number: '06',
    title: 'Operational Clarity',
    description: 'Make data management activities easier to review through structured records and reporting.',
    tag: 'Executive Reporting',
  },
];
