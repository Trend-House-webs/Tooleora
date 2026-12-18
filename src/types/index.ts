export type ToolCategory = 'image' | 'pdf' | 'student' | 'utility' | 'student-utility';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowToStep {
  step: number;
  title: string;
  description: string;
}

export interface PracticalExample {
  title: string;
  scenario: string;
  action: string;
  result: string;
}

export interface TechnicalDetails {
  supportedInputs: string[];
  outputFormat: string;
  limitations: string[];
}

export interface ToolVisualMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface ToolVisualExample {
  title: string;
  caption: string;
  inputLabel: string;
  inputValue: string;
  inputDetail: string;
  processLabel: string;
  processDetail: string;
  outputLabel: string;
  outputValue: string;
  outputDetail: string;
  metrics?: ToolVisualMetric[];
  svgPath?: string;
  svgAlt?: string;
}

export interface ToolMethodologyItem {
  title: string;
  body: string;
}

export interface ToolMethodologySection {
  heading: string;
  intro?: string;
  items: ToolMethodologyItem[];
  privacyNote?: string;
}

export interface ToolReferenceTable {
  heading: string;
  caption?: string;
  intro?: string;
  headers: string[];
  rows: string[][];
}

export interface ToolItem {
  id: string;
  name: string;
  h1?: string;
  slug: string;
  category: ToolCategory;
  description: string;
  detailedDescription: string;
  icon: string;
  isPopular?: boolean;
  isFeatured?: boolean;
  badge?: string;
  directAnswer?: string;
  features?: string[];
  howToUse?: HowToStep[];
  whyUse?: string[];
  tips?: string[];
  technicalDetails?: TechnicalDetails;
  practicalExample?: PracticalExample;
  visualExample?: ToolVisualExample;
  referenceTable?: ToolReferenceTable;
  methodologySection?: ToolMethodologySection;
  metaTitle?: string;
  metaDescription?: string;
  usageGuide?: string;
  faq?: FAQItem[];
  lastModified?: string;
  relatedSlugs: string[];
}

export interface CategoryToolType {
  title: string;
  description: string;
  whenToChoose: string;
  toolSlugs: string[];
}

export interface CategoryComparisonRow {
  task: string;
  recommendedTool: string;
  toolSlug: string;
  outputFormat: string;
  whyChoose: string;
}

export interface CategoryWorkflow {
  title: string;
  scenario: string;
  steps: string[];
  toolSlugs?: string[];
}

export interface CategoryInfo {
  id: ToolCategory;
  slug: string;
  title: string;
  h1?: string;
  description: string;
  icon: string;
  count: number;
  metaTitle?: string;
  metaDescription?: string;
  introParagraph?: string;
  highlights?: string[];
  toolTypes?: CategoryToolType[];
  comparisonTable?: CategoryComparisonRow[];
  workflows?: CategoryWorkflow[];
  faq?: FAQItem[];
  lastModified?: string;
}
