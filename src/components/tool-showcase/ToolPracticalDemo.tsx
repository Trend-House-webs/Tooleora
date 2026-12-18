import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { ToolItem } from '../../types';
import { ToolExtendedContent } from '../../data/toolExtendedContentTypes';
import { renderFormattedText } from '../../utils/formatRichText';

interface ToolPracticalDemoProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  onJumpToWorkspace: () => void;
}

export function ToolPracticalDemo({
  tool,
  extended,
  onJumpToWorkspace,
}: ToolPracticalDemoProps) {
  const slug = tool.slug;
  const ve = tool.visualExample;

  // Interactive demo states for key interactive demonstrations
  const [ratioPreset, setRatioPreset] = useState<'16:9' | '4:5' | '1:1' | '9:16'>('16:9');
  const [transformPreset, setTransformPreset] = useState<'0' | '90' | '180' | 'flipH'>('90');
  const [watermarkMode, setWatermarkMode] = useState<'bottom-right' | 'center' | 'top-left'>('center');
  const [alphaBg, setAlphaBg] = useState<'checker' | 'white' | 'dark' | 'blue'>('checker');
  const [dpiTarget, setDpiTarget] = useState<300 | 150 | 72>(300);
  const [passportPreset, setPassportPreset] = useState<'us' | 'eu' | 'in'>('us');

  const sampleImg = extended.sampleImage;

  return (
    <section
      aria-labelledby="visual-example-heading"
      className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
            Practical Visual Demonstration
          </span>
          <h2 id="visual-example-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
            {ve?.title || `${tool.name} in Action`}
          </h2>
          {ve?.caption && (
            <p className="text-xs sm:text-sm text-[#374151] mt-1 max-w-2xl leading-relaxed">
              {renderFormattedText(ve.caption)}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onJumpToWorkspace}
          className="self-start lg:self-auto px-4 py-2 rounded-xl bg-[#EFF5FF] hover:bg-[#0866FF] text-[#0866FF] hover:text-white text-xs font-bold border border-[#0866FF]/25 transition-colors cursor-pointer shrink-0"
        >
          Try With Your Own Input ↑
        </button>
      </div>

      {/* Interactive Domain-Specific Visual Preview Strip */}
      {sampleImg && renderImageVisualShowcase()}
      {!sampleImg && renderDomainVisualShowcase()}

      {/* 3-Stage Input -> Process -> Output Breakdown (Preserves structured worked math/specs) */}
      {ve && (
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-3.5 items-stretch">
          <div className="lg:col-span-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 flex flex-col justify-between min-w-0">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#374151] mb-2">
                1. {ve.inputLabel}
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#111111] bg-[#FFFFFF] rounded-xl border border-[#E5E7EB] px-3 py-2.5 mb-2.5 break-words tabular-nums">
                {ve.inputValue}
              </div>
            </div>
            <p className="text-xs text-[#374151] leading-relaxed">{renderFormattedText(ve.inputDetail)}</p>
          </div>

          <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#0866FF]" aria-hidden="true">
            <ArrowRight className="w-5 h-5" />
          </div>

          <div className="lg:col-span-2 rounded-2xl bg-[#EFF5FF]/70 border border-[#0866FF]/25 p-4 flex flex-col justify-between min-w-0">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0866FF] block mb-2">
                2. {ve.processLabel}
              </span>
              <p className="text-xs font-semibold text-[#111111] leading-relaxed">
                {renderFormattedText(ve.processDetail)}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#0866FF]/20 text-[11px] font-semibold text-[#0866FF]">
              Local browser processing
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#16A34A]" aria-hidden="true">
            <ArrowRight className="w-5 h-5" />
          </div>

          <div className="lg:col-span-3 rounded-2xl bg-emerald-50/70 border border-[#16A34A]/40 p-4 flex flex-col justify-between min-w-0">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                  3. {ve.outputLabel}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#111111] bg-[#FFFFFF] rounded-xl border border-[#16A34A]/35 px-3 py-2.5 mb-2.5 break-words tabular-nums">
                {ve.outputValue}
              </div>
            </div>
            <p className="text-xs text-[#374151] leading-relaxed">{renderFormattedText(ve.outputDetail)}</p>
          </div>
        </div>
      )}

      {/* Reference Metrics Strip */}
      {ve?.metrics && ve.metrics.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E5E7EB]">
          {ve.metrics.map((metric, idx) => (
            <div key={idx} className="bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] px-3.5 py-3">
              <span className="text-[11px] font-semibold text-[#374151] block">{metric.label}</span>
              <span className="text-xs sm:text-sm font-extrabold font-mono text-[#111111] tabular-nums block mt-0.5">
                {metric.value}
              </span>
              {metric.subtext && (
                <span className="text-[11px] text-[#374151] block mt-0.5">{metric.subtext}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Optional Local SVG Diagram (e.g., percentage-calculator & word-counter) */}
      {ve?.svgPath && (
        <figure className="pt-4 border-t border-[#E5E7EB]">
          <img
            src={ve.svgPath}
            alt={ve.svgAlt || `${tool.name} visual reference diagram`}
            loading="lazy"
            decoding="async"
            width={960}
            height={420}
            className="w-full h-auto rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC]"
          />
        </figure>
      )}
    </section>
  );

  function renderImageVisualShowcase() {
    if (slug === 'transparent-background-checker') {
      const bgStyle =
        alphaBg === 'checker'
          ? {
              backgroundImage:
                'linear-gradient(45deg, #E5E7EB 25%, transparent 25%), linear-gradient(-45deg, #E5E7EB 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #E5E7EB 75%), linear-gradient(-45deg, transparent 75%, #E5E7EB 75%)',
              backgroundSize: '18px 18px',
              backgroundPosition: '0 0, 0 9px, 9px -9px, -9px 0px',
              backgroundColor: '#FFFFFF',
            }
          : alphaBg === 'white'
          ? { backgroundColor: '#FFFFFF' }
          : alphaBg === 'dark'
          ? { backgroundColor: '#0D1B2E' }
          : { backgroundColor: '#0866FF' };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">
              Interactive Surface Contrast Test (Alpha Channel Verification)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(['checker', 'white', 'dark', 'blue'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setAlphaBg(mode)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border capitalize cursor-pointer ${
                    alphaBg === mode
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div
            className="h-44 rounded-2xl border border-[#E5E7EB] flex items-center justify-center transition-colors"
            style={bgStyle}
          >
            <svg viewBox="0 0 180 72" className="w-44 h-20" aria-hidden="true">
              <circle cx="36" cy="36" r="24" fill="#16A34A" />
              <path d="M26 36l7 7 14-14" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="74" y="20" width="88" height="14" rx="4" fill={alphaBg === 'dark' || alphaBg === 'blue' ? '#FFFFFF' : '#111111'} />
              <rect x="74" y="40" width="60" height="10" rx="3" fill={alphaBg === 'dark' || alphaBg === 'blue' ? '#CBD5E1' : '#374151'} />
            </svg>
          </div>
        </div>
      );
    }

    if (slug === 'crop-image' || slug === 'social-media-resizer' || slug === 'aspect-ratio-calculator') {
      const specs: Record<'16:9' | '4:5' | '1:1' | '9:16', { label: string; px: string; ratio: string }> = {
        '16:9': { label: 'YouTube / Banner', px: '1280 × 720 px', ratio: 'aspect-video' },
        '4:5': { label: 'Instagram Portrait', px: '1080 × 1350 px', ratio: 'aspect-[4/5]' },
        '1:1': { label: 'Square Feed', px: '1080 × 1080 px', ratio: 'aspect-square' },
        '9:16': { label: 'Story / Reels', px: '1080 × 1920 px', ratio: 'aspect-[9/16]' },
      };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">
              Interactive Aspect &amp; Framing Comparison
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(['16:9', '4:5', '1:1', '9:16'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRatioPreset(r)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold font-mono border cursor-pointer ${
                    ratioPreset === r
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>Original Photo</span>
                <span className="font-mono">4:3 Frame</span>
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-200">
                <img
                  src={sampleImg}
                  alt="Original framing reference"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>{specs[ratioPreset].label}</span>
                <span className="font-mono">{specs[ratioPreset].px}</span>
              </div>
              <div className="h-44 flex items-center justify-center bg-[#F7F9FC] rounded-lg p-2">
                <div className={`h-full ${specs[ratioPreset].ratio} max-w-full rounded-lg overflow-hidden border-2 border-[#0866FF]`}>
                  <img
                    src={sampleImg}
                    alt={`${ratioPreset} framed crop preview`}
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slug === 'rotate-image' || slug === 'flip-image' || slug === 'rotate-flip-image') {
      const transformCss =
        transformPreset === '90'
          ? 'rotate-90 scale-75'
          : transformPreset === '180'
          ? 'rotate-180'
          : transformPreset === 'flipH'
          ? '-scale-x-100'
          : '';

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">Interactive Orientation Preview</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: '90' as const, label: '90° CW' },
                { id: '180' as const, label: '180°' },
                { id: 'flipH' as const, label: 'Flip Horizontal' },
                { id: '0' as const, label: 'Original' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTransformPreset(opt.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    transformPreset === opt.id
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="text-[11px] font-bold text-[#374151]">Source Pixel Grid</div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                <img src={sampleImg} alt="Unmodified orientation" loading="lazy" decoding="async" width={640} height={480} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="text-[11px] font-bold text-[#0866FF]">Live Transformed Result</div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center">
                <img
                  src={sampleImg}
                  alt="Transformed orientation preview"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={480}
                  className={`w-full h-full object-cover transition-transform duration-300 ${transformCss}`}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slug === 'add-watermark') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">Interactive 9-Anchor Text Watermark Preview</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'bottom-right' as const, label: 'Bottom-Right Anchor' },
                { id: 'center' as const, label: 'Center Proof' },
                { id: 'top-left' as const, label: 'Top-Left Anchor' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWatermarkMode(opt.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    watermarkMode === opt.id
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/9] max-h-64 w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
            <img src={sampleImg} alt="Sample wildlife heron with text watermark overlay" loading="lazy" decoding="async" width={960} height={540} className="w-full h-full object-cover" />
            {watermarkMode === 'bottom-right' && (
              <div className="absolute bottom-3 right-3 px-3 py-1 rounded bg-white/80 text-[#111111] text-xs font-bold border border-[#E5E7EB]">
                © Studio Proof
              </div>
            )}
            {watermarkMode === 'center' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="px-5 py-2 rounded-lg bg-white/75 text-[#111111] font-extrabold text-base tracking-widest border border-[#E5E7EB]">
                  © CLIENT PROOF COPY
                </span>
              </div>
            )}
            {watermarkMode === 'top-left' && (
              <div className="absolute top-3 left-3 px-3 py-1 rounded bg-white/80 text-[#111111] text-xs font-bold border border-[#E5E7EB]">
                © Archive Copy
              </div>
            )}
          </div>
        </div>
      );
    }

    if (slug === 'image-dpi-checker') {
      const dims: Record<300 | 150 | 72, { inSize: string; cmSize: string; note: string }> = {
        300: { inSize: '8.00 × 6.00 in', cmSize: '20.3 × 15.2 cm', note: 'Crisp handheld & magazine print' },
        150: { inSize: '16.00 × 12.00 in', cmSize: '40.6 × 30.5 cm', note: 'Wall posters & signage' },
        72: { inSize: '33.33 × 25.00 in', cmSize: '84.7 × 63.5 cm', note: 'Screen / billboard distance' },
      };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">2400 × 1800 px Sample &rarr; Physical Print Size</span>
            <div className="flex gap-1.5">
              {([300, 150, 72] as const).map((ppi) => (
                <button
                  key={ppi}
                  type="button"
                  onClick={() => setDpiTarget(ppi)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold font-mono border cursor-pointer ${
                    dpiTarget === ppi
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {ppi} PPI
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="text-[11px] text-[#374151]">Print Inches</div>
              <div className="font-mono text-base font-extrabold text-[#111111] mt-0.5">{dims[dpiTarget].inSize}</div>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="text-[11px] text-[#374151]">Print Centimeters</div>
              <div className="font-mono text-base font-extrabold text-[#0866FF] mt-0.5">{dims[dpiTarget].cmSize}</div>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-[#16A34A]/35 p-3">
              <div className="text-[11px] font-bold text-[#16A34A]">Recommended Use</div>
              <div className="text-xs font-semibold text-[#111111] mt-0.5">{dims[dpiTarget].note}</div>
            </div>
          </div>
        </div>
      );
    }

    if (slug === 'passport-photo-resizer') {
      const specs: Record<'us' | 'eu' | 'in', { title: string; mm: string; px: string }> = {
        us: { title: 'US 2 × 2 Inch', mm: '51 × 51 mm', px: '600 × 600 px' },
        eu: { title: 'UK / EU / Schengen', mm: '35 × 45 mm', px: '413 × 531 px' },
        in: { title: 'India Online / OCI', mm: '35 × 45 / 51×51 mm', px: '413 × 531 px' },
      };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">Regional Pixel Framing Reference (300 PPI Basis)</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'us' as const, label: 'US 2×2 in' },
                { id: 'eu' as const, label: 'EU / UK 35×45mm' },
                { id: 'in' as const, label: 'India Format' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPassportPreset(opt.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    passportPreset === opt.id
                      ? 'bg-[#0866FF] text-white border-[#0866FF]'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#E5E7EB]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4 flex justify-center">
              <div className="w-32 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#0866FF] bg-white">
                <img src={sampleImg} alt="Centered portrait framing guide" loading="lazy" decoding="async" width={240} height={320} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
                <div className="text-[11px] text-[#374151]">Template</div>
                <div className="text-xs font-bold text-[#111111] mt-0.5">{specs[passportPreset].title}</div>
              </div>
              <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
                <div className="text-[11px] text-[#374151]">Print Size</div>
                <div className="font-mono text-xs font-bold text-[#111111] mt-0.5">{specs[passportPreset].mm}</div>
              </div>
              <div className="rounded-xl bg-[#EFF5FF] border border-[#0866FF]/35 p-3">
                <div className="text-[11px] text-[#0866FF]">Pixel Output</div>
                <div className="font-mono text-xs font-extrabold text-[#0866FF] mt-0.5">{specs[passportPreset].px}</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default clean Before/After visual banner for resize / convert / KB reducer / metadata tools
    const controlText = extended.preview
      ? `${extended.preview.controlLabel.toLowerCase()} (${extended.preview.controlValue})`
      : `${tool.name.toLowerCase()} settings`;

    return (
      <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-4 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-2.5">
          <div className="aspect-[16/10] rounded-lg overflow-hidden">
            <img src={sampleImg} alt={extended.sampleCaption || tool.name} loading="lazy" decoding="async" width={640} height={400} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="md:col-span-8 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0866FF]">
            <Sparkles className="w-4 h-4" />
            <span>{extended.sampleCaption || 'Browser Processing Example'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
            Upload your photo in the workspace above to test {controlText} directly in your browser.
          </p>
        </div>
      </div>
    );
  }

  function renderDomainVisualShowcase() {
    if (slug === 'fraction-calculator') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">Visual Fraction Bar Breakdown (3/4 + 2/5 = 23/20)</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span>15/20 (3/4)</span>
                <span className="font-mono text-[#0866FF]">75%</span>
              </div>
              <div className="grid grid-cols-4 gap-1 h-4">
                <div className="rounded bg-[#0866FF]" />
                <div className="rounded bg-[#0866FF]" />
                <div className="rounded bg-[#0866FF]" />
                <div className="rounded bg-slate-200" />
              </div>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span>8/20 (2/5)</span>
                <span className="font-mono text-[#0866FF]">40%</span>
              </div>
              <div className="grid grid-cols-5 gap-1 h-4">
                <div className="rounded bg-[#0866FF]" />
                <div className="rounded bg-[#0866FF]" />
                <div className="rounded bg-slate-200" />
                <div className="rounded bg-slate-200" />
                <div className="rounded bg-slate-200" />
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-[#16A34A]/40 p-3 space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-[#16A34A]">
                <span>Combined: 1 3/20</span>
                <span className="font-mono">115%</span>
              </div>
              <div className="h-4 rounded bg-[#16A34A]" />
            </div>
          </div>
        </div>
      );
    }

    if (slug === 'grade-calculator') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">Syllabus Weight Distribution (Completed 75% vs. Final Exam 25%)</div>
          <div className="h-6 rounded-xl overflow-hidden flex border border-[#E5E7EB] text-[11px] font-bold text-white">
            <div className="bg-[#0866FF] flex items-center justify-center" style={{ width: '35%' }}>Labs 35%</div>
            <div className="bg-blue-500 flex items-center justify-center" style={{ width: '40%' }}>Midterm 40%</div>
            <div className="bg-amber-500 flex items-center justify-center" style={{ width: '25%' }}>Final 25%</div>
          </div>
        </div>
      );
    }

    if (slug === 'reading-time-calculator') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">Pacing Speed Reference (Words Per Minute Benchmarks)</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="font-bold text-[#111111]">Spoken Presentation</div>
              <div className="font-mono text-[#0866FF] font-extrabold mt-0.5">~130 WPM</div>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="font-bold text-[#111111]">Average Silent Read</div>
              <div className="font-mono text-[#16A34A] font-extrabold mt-0.5">~225 WPM</div>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3">
              <div className="font-bold text-[#111111]">Skimming / Fast Read</div>
              <div className="font-mono text-[#111111] font-extrabold mt-0.5">~350 WPM</div>
            </div>
          </div>
        </div>
      );
    }

    if (tool.category === 'pdf') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#111111]">
                {slug === 'jpg-to-pdf' || slug === 'png-to-pdf' || slug === 'image-to-pdf'
                  ? 'Client-Side Image-to-PDF Assembly'
                  : 'Client-Side Structural PDF Pipeline'}
              </div>
              <div className="text-xs text-[#374151]">
                {extended.preview
                  ? `${extended.preview.controlLabel}: ${extended.preview.controlValue}`
                  : 'Up to 100 MB per PDF directly in browser memory'}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  }
}
