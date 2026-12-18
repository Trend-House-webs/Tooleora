import { ToolItem } from '../types';
import { ToolExtendedContent } from './toolExtendedContentTypes';
import { IMAGE_PDF_EXTENDED_CONTENT } from './toolExtendedContentImagePdf';
import { STUDENT_EXTENDED_CONTENT } from './toolExtendedContentStudent';
import { UTILITY_EXTENDED_CONTENT } from './toolExtendedContentUtility';
import { TOOL_DIRECT_ANSWERS, TOOL_COMPARISON_TABLES } from './toolExtendedContentAeo';

export * from './toolExtendedContentTypes';

const RAW_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = {
  ...IMAGE_PDF_EXTENDED_CONTENT,
  ...STUDENT_EXTENDED_CONTENT,
  ...UTILITY_EXTENDED_CONTENT,
};

export const TOOL_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = Object.fromEntries(
  Object.entries(RAW_EXTENDED_CONTENT).map(([slug, content]) => [
    slug,
    {
      ...content,
      directAnswer: content.directAnswer || TOOL_DIRECT_ANSWERS[slug],
      comparisonTable: content.comparisonTable || TOOL_COMPARISON_TABLES[slug],
    },
  ])
);

export function getToolExtendedContent(tool: ToolItem): ToolExtendedContent {
  const entry = TOOL_EXTENDED_CONTENT[tool.slug];
  if (entry) return entry;

  return {
    directAnswer: TOOL_DIRECT_ANSWERS[tool.slug] || {
      question: `How does ${tool.name} work in your browser?`,
      answer: tool.detailedDescription || tool.description,
    },
    comparisonTable: TOOL_COMPARISON_TABLES[tool.slug],
    tips: [
      {
        label: 'Run Directly in Browser',
        detail: 'All adjustments calculate in browser memory without waiting in external queues.',
      },
      {
        label: 'Inspect Output Before Saving',
        detail: 'Verify calculated values or previews before copying or downloading.',
      },
    ],
    limitations: [
      'Processes inputs inside current browser tab memory.',
      'Large files depend on available device memory.',
    ],
    methodologyFallback: {
      heading: `How ${tool.name} Works`,
      intro: 'Built with standard browser APIs and deterministic TypeScript logic executing inside your active tab.',
      cards: [
        {
          title: 'Browser-Side Execution',
          body: 'Inputs are processed directly in browser memory using HTML5 Canvas or Web APIs.',
        },
        {
          title: 'Direct Export',
          body: 'Copy formatted results or download finished outputs cleanly in one step.',
        },
      ],
      privacyNote: 'Your files are processed locally in your browser.',
    },
    faqs: [
      {
        question: `What inputs does ${tool.name} support?`,
        answer: tool.description,
      },
      {
        question: `How should I verify results from ${tool.name}?`,
        answer: 'Compare the on-screen preview or calculated summary against your target formatting rules before downloading or copying.',
      },
    ],
  };
}

