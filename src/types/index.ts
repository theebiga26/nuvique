export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName: string;
  svgPath?: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  svgPath?: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
  iconName: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}
