export type ToolCategory = 'image' | 'pdf' | 'student' | 'utility' | 'student-utility';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolItem {
  id: string;
  name: string;
  h1?: string;
  slug: string;
  category: ToolCategory;
  description: string;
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
