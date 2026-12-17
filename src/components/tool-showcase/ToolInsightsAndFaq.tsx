import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  HelpCircle,
  ChevronDown,
  ShieldCheck,
  Globe,
  Share2,
  Mail,
  FileCheck2,
  Code2,
  GraduationCap,
  Calculator,
  Printer,
  Clock,
  Camera,
  Layers,
  Palette,
  Sliders,
} from 'lucide-react';
import { ToolItem } from '../../types';
import { ToolExtendedContent, ShowcaseIconKey } from '../../data/toolExtendedContentTypes';
import { Link } from '../../context/RouterContext';

interface ToolInsightsAndFaqProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  renderFormattedText: (text: string) => React.ReactNode;
}

const USE_CASE_ICONS: Record<ShowcaseIconKey, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  share: Share2,
  mail: Mail,
  file: FileCheck2,
  code: Code2,
  graduation: GraduationCap,
  calculator: Calculator,
  printer: Printer,
  shield: ShieldCheck,
  clock: Clock,
  camera: Camera,
  layers: Layers,
  palette: Palette,
  sliders: Sliders,
};

export function ToolInsightsAndFaq({
  tool,
  extended,
  renderFormattedText,
}: ToolInsightsAndFaqProps) {
  // Merge tool.faq (if already defined, e.g. word-counter, fraction-calculator) with extended FAQs cleanly without duplicate questions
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
  const methPrivacyNote =
    tool.methodologySection?.privacyNote ||
    extended.methodologyFallback?.privacyNote ||
    'Runs strictly inside your browser tab without uploading files externally.';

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

  const useCasesHeading = `Common Uses for ${tool.name}`;
  const limitsHeading = `Supported Inputs & Limits`;
  const troubleshootingHeading = `Troubleshooting ${tool.name}`;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Section 5: Practical Settings, Common Uses & Methodology */}
      <section aria-labelledby="best-settings-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">{tip.label}:</strong> {renderFormattedText(tip.detail)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 space-y-4">
            <h3 className="text-base font-extrabold text-[#111111]">{useCasesHeading}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {extended.useCases.map((item) => {
                const Icon = USE_CASE_ICONS[item.icon] || Globe;
                return (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] text-center space-y-2"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center mx-auto">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="text-xs font-bold text-[#111111] leading-snug">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Methodology & Technical Architecture (Preserves id="methodology-heading" required by Suite 10) */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Methodology &amp; Technical Architecture
              </span>
              <h2 id="methodology-heading" className="text-base sm:text-lg font-extrabold text-[#111111]">
                {methHeading}
              </h2>
              {methIntro && (
                <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                  {renderFormattedText(methIntro)}
                </p>
              )}
            </div>

            {methCards.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {methCards.slice(0, 4).map((card, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1">
                    <h3 className="text-xs font-bold text-[#111111]">{card.title}</h3>
                    <p className="text-xs text-[#374151] leading-relaxed">
                      {renderFormattedText(card.body)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-[#E5E7EB] text-[11px] text-[#374151] flex items-start gap-1.5 leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
              <span>{renderFormattedText(methPrivacyNote)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Supported Inputs, Limits & Troubleshooting */}
      <section aria-labelledby="limitations-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h2 id="limitations-heading" className="text-lg sm:text-xl font-extrabold text-[#111111]">
              {limitsHeading}
            </h2>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed list-disc pl-5">
            {extended.limitations.map((item, idx) => (
              <li key={idx}>{renderFormattedText(item)}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4" />
              </span>
              <h3 className="text-base font-extrabold text-[#111111]">{troubleshootingHeading}</h3>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-2.5 text-xs text-[#374151]">
              {extended.quickFixes.map((fix, idx) => (
                <p key={idx}>
                  <strong className="text-[#111111]">{fix.symptom}</strong> {renderFormattedText(fix.solution)}{' '}
                  {fix.linkSlug && fix.linkText && (
                    <Link
                      to={`/tools/${fix.linkSlug}`}
                      className="text-[#0866FF] font-semibold hover:underline"
                    >
                      {fix.linkText} →
                    </Link>
                  )}
                </p>
              ))}
            </div>
          </div>

          <div className="text-[11px] text-[#374151] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Runs locally in your browser · No external file uploads</span>
          </div>
        </div>
      </section>

      {/* Section 7: Frequently Asked Questions (<details> semantic HTML only) */}
      {mergedFaqs.length > 0 && (
        <section
          aria-labelledby="tool-faq-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
              <HelpCircle className="w-4 h-4" />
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
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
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
