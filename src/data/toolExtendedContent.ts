import { ToolItem } from '../types';
import { ToolExtendedContent } from './toolExtendedContentTypes';
import { IMAGE_PDF_EXTENDED_CONTENT } from './toolExtendedContentImagePdf';
import { STUDENT_EXTENDED_CONTENT } from './toolExtendedContentStudent';
import { UTILITY_EXTENDED_CONTENT } from './toolExtendedContentUtility';

export * from './toolExtendedContentTypes';

export const TOOL_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = {
  ...IMAGE_PDF_EXTENDED_CONTENT,
  ...STUDENT_EXTENDED_CONTENT,
  ...UTILITY_EXTENDED_CONTENT,
};

export function getToolExtendedContent(tool: ToolItem): ToolExtendedContent {
  const entry = TOOL_EXTENDED_CONTENT[tool.slug];
  if (entry) return entry;

  return {
    heroTag: `${tool.category.toUpperCase()} · Browser Utility`,
    heroBenefits: [
      { title: 'Browser Engine', subtitle: 'Runs inside your tab' },
      { title: 'No Server Uploads', subtitle: 'Local memory only' },
      { title: 'Free Access', subtitle: 'No signup needed' },
    ],
    preview: {
      title: 'Workspace Preview',
      controlLabel: 'Tool Mode',
      controlValue: tool.name,
      secondaryLabel: 'Execution',
      secondaryValue: 'Client-Side Browser',
      progressPercent: 85,
      ctaLabel: `Launch ${tool.name}`,
    },
    tips: [
      {
        label: 'Run Directly in Browser',
        detail: 'All adjustments calculate directly in local browser state without waiting in remote queues.',
      },
      {
        label: 'Inspect Preview Before Saving',
        detail: 'Verify calculated metrics or processed previews before copying or downloading.',
      },
    ],
    useCases: [
      { icon: 'globe', label: 'Daily Web Work' },
      { icon: 'graduation', label: 'Study Tasks' },
      { icon: 'file', label: 'Documents' },
      { icon: 'sliders', label: 'Quick Checks' },
    ],
    limitations: [
      'Processes inputs strictly inside current browser tab memory without persistent cloud storage.',
      'Large inputs depend on local browser tab RAM.',
    ],
    quickFixes: [
      {
        symptom: 'Unexpected output?',
        solution: 'Verify input formatting and reset workspace inputs cleanly.',
      },
      {
        symptom: 'Need a companion tool?',
        solution: 'Explore sibling utilities listed in Related Tools below.',
      },
    ],
    methodologyFallback: {
      heading: `How ${tool.name} Processes Inputs Locally`,
      intro: 'Built with standard Web APIs and deterministic TypeScript formulas executing entirely inside your browser.',
      cards: [
        {
          title: 'Client-Side Parsing',
          body: 'Inputs stay within browser RAM and never travel to remote processing queues.',
        },
        {
          title: 'Instant Export',
          body: 'Copy formatted results or download finished outputs cleanly in one step.',
        },
      ],
      privacyNote: 'Executes locally in browser memory without external file storage.',
    },
    faqs: [
      {
        question: `Is ${tool.name} free without accounts?`,
        answer: 'Yes. Every Tooleora tool runs free inside your browser without registration.',
      },
      {
        question: 'Are files or inputs stored on remote servers?',
        answer: 'No. Calculations and local file handling run inside browser memory.',
      },
    ],
  };
}
