import React from 'react';
import {
  UploadCloud,
  Sliders,
  CheckCircle2,
  Download,
  Monitor,
  ArrowUp,
} from 'lucide-react';
import { ToolItem } from '../../types';
import { ToolExtendedContent } from '../../data/toolExtendedContentTypes';

interface ToolWorkflowSectionProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  renderedUsageGuide: React.ReactNode;
  renderStepText: (text: string) => React.ReactNode;
  onJumpToWorkspace: () => void;
}

const STEP_ICONS = [UploadCloud, Sliders, CheckCircle2, Download];

export function ToolWorkflowSection({
  tool,
  extended,
  renderedUsageGuide,
  renderStepText,
  onJumpToWorkspace,
}: ToolWorkflowSectionProps) {
  const steps = tool.howToUse || [];

  return (
    <section
      aria-labelledby="how-to-use-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* 4 Simple Steps (Left 8 Columns) */}
      <div className="lg:col-span-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
            {steps.length || 4} Simple Steps
          </span>
          <h2 id="how-to-use-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
            How to Use {tool.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed">
            {renderedUsageGuide}
          </p>
        </div>

        {steps.length > 0 && (
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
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
                      <Icon className="w-4 h-4 text-[#0866FF]" />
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
      </div>

      {/* Compact Tool Preview Card (Right 4 Columns) */}
      <div className="lg:col-span-4 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center gap-2 text-sm font-bold text-[#111111] mb-4">
          <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center">
            <Monitor className="w-4 h-4" />
          </span>
          <span>Tool Preview</span>
        </div>

        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-3.5">
          {extended.sampleImage ? (
            <div className="flex items-center gap-3">
              <img
                src={extended.sampleImage}
                alt={`${tool.name} sample thumbnail`}
                loading="lazy"
                decoding="async"
                width={64}
                height={48}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-[#E5E7EB]"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#111111] truncate">
                  {extended.preview.controlLabel}
                </div>
                <div className="text-[11px] font-mono text-[#374151] truncate tabular-nums">
                  {extended.preview.controlValue}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="text-[11px] font-semibold text-[#374151]">
                {extended.preview.controlLabel}
              </div>
              <div className="text-xs font-bold font-mono text-[#111111] mt-0.5 break-words tabular-nums">
                {extended.preview.controlValue}
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex justify-between gap-2 text-[11px] font-semibold text-[#374151]">
              <span>{extended.preview.secondaryLabel}</span>
              <span className="font-mono text-[#111111] truncate">{extended.preview.secondaryValue}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-[#0866FF] rounded-full"
                style={{ width: `${extended.preview.progressPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onJumpToWorkspace}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{extended.preview.ctaLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
