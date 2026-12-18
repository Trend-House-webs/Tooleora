import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { ToolItem } from '../../types';
import { ToolExtendedContent } from '../../data/toolExtendedContentTypes';

interface ToolInsightsAndFaqProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  renderFormattedText: (text: string) => React.ReactNode;
}

export function ToolInsightsAndFaq({
  tool,
  extended,
  renderFormattedText,
}: ToolInsightsAndFaqProps) {
  const existingQuestions = new Set((tool.faq || []).map((q) => q.question.toLowerCase()));
  const mergedFaqs = [
    ...(tool.faq || []),
    ...extended.faqs.filter((q) => !existingQuestions.has(q.question.toLowerCase())),
  ].slice(0, 5);

  const methHeading =
    tool.methodologySection?.heading ||
    extended.methodologyFallback?.heading ||
    `How ${tool.name} Works`;
  const methIntro =
    tool.methodologySection?.intro || extended.methodologyFallback?.intro || '';
  const methCards =
    tool.methodologySection?.items ||
    extended.methodologyFallback?.cards ||
    [];

  const tipsSectionEyebrow =
    tool.category === 'image'
      ? 'Image Quality & File Size'
      : tool.category === 'pdf'
      ? 'Document Preparation'
      : tool.category === 'student'
      ? 'Calculation Guidance'
      : 'Workflow Guidance';

  const tipsSectionHeading =
    tool.category === 'image'
      ? `${tool.name} Settings & Tips`
      : tool.category === 'pdf'
      ? `Practical Tips for ${tool.name}`
      : tool.category === 'student'
      ? `Using ${tool.name} Accurately`
      : `Practical Tips for ${tool.name}`;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Practical Tips & Supported Limits */}
      <section aria-labelledby="best-settings-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
              {tipsSectionEyebrow}
            </span>
            <h2 id="best-settings-heading" className="text-xl font-extrabold text-[#111111]">
              {tipsSectionHeading}
            </h2>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-[#374151]">
            {extended.tips.map((tip) => (
              <li key={tip.label} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#111111]">{tip.label}:</strong> {renderFormattedText(tip.detail)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2 id="limitations-heading" className="text-lg sm:text-xl font-extrabold text-[#111111]">
              Supported Inputs &amp; Limits
            </h2>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed list-disc pl-5">
            {extended.limitations.map((item, idx) => (
              <li key={idx}>{renderFormattedText(item)}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Compact Technical Methodology Overview */}
      <section
        aria-labelledby="methodology-heading"
        className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5"
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
            Technical Overview
          </span>
          <h2 id="methodology-heading" className="text-xl font-extrabold text-[#111111]">
            {methHeading}
          </h2>
          {methIntro && (
            <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
              {renderFormattedText(methIntro)}
            </p>
          )}
        </div>

        {methCards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {methCards.slice(0, 4).map((card, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-[#111111]">{card.title}</h3>
                <p className="text-xs text-[#374151] leading-relaxed">
                  {renderFormattedText(card.body)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Frequently Asked Questions (<details> semantic HTML) */}
      {mergedFaqs.length > 0 && (
        <section
          aria-labelledby="tool-faq-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2 id="tool-faq-heading" className="text-xl font-extrabold text-[#111111]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {mergedFaqs.map((q) => (
              <details
                key={q.question}
                className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] px-5 py-3.5 transition-colors"
              >
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-xs sm:text-sm font-bold text-[#111111]">
                  <span>{q.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" aria-hidden="true" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {renderFormattedText(q.answer)}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
