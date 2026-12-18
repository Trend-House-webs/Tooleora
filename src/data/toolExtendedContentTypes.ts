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

export interface ToolExtendedContent {
  heroTag: string;
  heroBenefits: [
    { title: string; subtitle: string },
    { title: string; subtitle: string },
    { title: string; subtitle: string }
  ];
  sampleImage?: string;
  sampleCaption?: string;
  preview: {
    title: string;
    controlLabel: string;
    controlValue: string;
    secondaryLabel: string;
    secondaryValue: string;
    progressPercent: number;
    ctaLabel: string;
  };
  tips: ToolTipItem[];
  useCases: [ToolUseCaseTile, ToolUseCaseTile, ToolUseCaseTile, ToolUseCaseTile];
  limitations: string[];
  quickFixes: [ToolQuickFixItem, ToolQuickFixItem];
  methodologyFallback?: {
    heading: string;
    intro: string;
    cards: Array<{ title: string; body: string }>;
    privacyNote: string;
  };
  faqs: ToolFaqItem[];
}
