export type ShowcaseIconKey =
  | 'globe'
  | 'share'
  | 'mail'
  | 'file'
  | 'code'
  | 'graduation'
  | 'calculator'
  | 'printer'
  | 'shield'
  | 'clock'
  | 'camera'
  | 'layers'
  | 'palette'
  | 'sliders';

export interface ToolTipItem {
  label: string;
  detail: string;
}

export interface ToolUseCaseTile {
  icon: ShowcaseIconKey;
  label: string;
}

export interface ToolQuickFixItem {
  symptom: string;
  solution: string;
  linkSlug?: string;
  linkText?: string;
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface DirectAnswerBlock {
  question: string;
  answer: string;
}

export interface ToolComparisonRow {
  toolSlug?: string;
  label: string;
  values: string[];
}

export interface ToolComparisonTable {
  heading: string;
  intro?: string;
  columns: string[];
  rows: ToolComparisonRow[];
}

export interface ToolExtendedContent {
  heroTag?: string;
  heroBenefits?: Array<{ title: string; subtitle: string }>;
  sampleImage?: string;
  sampleCaption?: string;
  preview?: {
    title: string;
    controlLabel: string;
    controlValue: string;
    secondaryLabel: string;
    secondaryValue: string;
    progressPercent: number;
    ctaLabel: string;
  };
  directAnswer?: DirectAnswerBlock;
  comparisonTable?: ToolComparisonTable;
  tips: ToolTipItem[];
  useCases?: ToolUseCaseTile[];
  limitations: string[];
  quickFixes?: ToolQuickFixItem[];
  methodologyFallback?: {
    heading: string;
    intro: string;
    cards: Array<{ title: string; body: string }>;
    privacyNote: string;
  };
  faqs: ToolFaqItem[];
}

