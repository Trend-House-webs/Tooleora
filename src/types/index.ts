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

export interface VisualExampleMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface VisualExample {
  title: string;
  caption?: string;
  inputLabel: string;
  inputValue: string;
  inputDetail: string;
  processLabel: string;
  processDetail: string;
  outputLabel: string;
  outputValue: string;
  outputDetail: string;
  metrics?: VisualExampleMetric[];
  svgPath?: string;
  svgAlt?: string;
}

export interface MethodologySection {
  heading: string;
  intro: string;
  items: Array<{ title: string; body: string }>;
  privacyNote?: string;
}

export interface ToolItem {
  id: string;
  name: string;
  h1?: string;
  slug: string;
  category: ToolCategory;
  description: string;
  detailedDescription?: string;
  usageGuide?: string;
  features?: string[];
  howToUse?: HowToStep[];
  visualExample?: VisualExample;
  methodologySection?: MethodologySection;
  faq?: FAQItem[];
  icon: string;
  isPopular?: boolean;
  isFeatured?: boolean;
  badge?: string;
  metaTitle?: string;
  metaDescription?: string;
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
