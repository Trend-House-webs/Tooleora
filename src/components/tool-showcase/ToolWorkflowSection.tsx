import React from 'react';
import {
  UploadCloud,
  Sliders,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { ToolItem } from '../../types';

interface ToolWorkflowSectionProps {
  tool: ToolItem;
  renderedUsageGuide: React.ReactNode;
  renderStepText: (text: string) => React.ReactNode;
}

const STEP_ICONS = [UploadCloud, Sliders, CheckCircle2, Download];

export function ToolWorkflowSection({
  tool,
  renderedUsageGuide,
  renderStepText,
}: ToolWorkflowSectionProps) {
  const steps = tool.howToUse || [];

  return (
    <section
      aria-labelledby="how-to-use-heading"
      className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
          {steps.length || 4} Simple Steps
        </span>
        <h2 id="how-to-use-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
          How to Use {tool.name}
        </h2>
        <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
          {renderedUsageGuide}
        </p>
      </div>

      {steps.length > 0 && (
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((stepItem, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <li
                key={stepItem.step}
                className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 rounded-full bg-[#0866FF] text-white text-xs font-bold flex items-center justify-center tabular-nums">
                      {stepItem.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#0866FF]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">
                    {stepItem.title}
                  </h3>
                  <p className="text-xs text-[#374151] leading-relaxed">
                    {renderStepText(stepItem.description)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
