import React from 'react';
import { ToolItem } from '../../types';
import { ToolExtendedContent } from '../../data/toolExtendedContentTypes';

interface ToolHeroIllustrationProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  onJumpToWorkspace: () => void;
}

export function ToolHeroIllustration({
  tool,
  extended,
  onJumpToWorkspace,
}: ToolHeroIllustrationProps) {
  const slug = tool.slug;

  // 1. Photographic & image manipulation tools using real distinct sample photography
  if (extended.sampleImage) {
    return (
      <div className="relative mx-auto max-w-[540px] rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_20px_48px_rgba(17,17,17,0.06)] p-4 sm:p-5">
        {slug === 'transparent-background-checker' ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#E5E7EB] p-3 space-y-2 bg-[#F7F9FC]">
                <div className="flex justify-between text-[11px] font-bold text-[#111111]">
                  <span>True Alpha Grid</span>
                  <span className="font-mono text-[#16A34A]">α = 0</span>
                </div>
                <div
                  className="aspect-[4/3] rounded-xl border border-[#E5E7EB] flex items-center justify-center p-4"
                  style={{
                    backgroundImage:
                      'linear-gradient(45deg, #E5E7EB 25%, transparent 25%), linear-gradient(-45deg, #E5E7EB 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #E5E7EB 75%), linear-gradient(-45deg, transparent 75%, #E5E7EB 75%)',
                    backgroundSize: '16px 16px',
                    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <svg viewBox="0 0 80 80" className="w-20 h-20 drop-shadow-sm" aria-hidden="true">
                    <circle cx="40" cy="40" r="28" fill="#0866FF" />
                    <path d="M27 41l9 9 18-20" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <div className="text-[10px] font-mono text-[#374151]">Checkerboard moves behind alpha</div>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] p-3 space-y-2 bg-[#0D1B2E] text-white">
                <div className="flex justify-between text-[11px] font-bold">
                  <span>Dark Contrast Test</span>
                  <span className="font-mono text-emerald-400">Edge Clean</span>
                </div>
                <div className="aspect-[4/3] rounded-xl bg-[#111827] border border-slate-700 flex items-center justify-center p-4">
                  <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
                    <circle cx="40" cy="40" r="28" fill="#0866FF" />
                    <path d="M27 41l9 9 18-20" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <div className="text-[10px] font-mono text-slate-300">Catches white edge halos</div>
              </div>
            </div>
            <div className="pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#374151] px-1">
              <span>Inspects PNG, WebP, SVG &amp; GIF RGBA bytes</span>
              <button type="button" onClick={onJumpToWorkspace} className="font-bold text-[#0866FF] hover:underline cursor-pointer">
                Check file below ↓
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 space-y-2 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#374151] px-1">
                  <span>Source Asset</span>
                  <span className="font-mono text-[#111111] tabular-nums">Original</span>
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 relative">
                  <img
                    src={extended.sampleImage}
                    alt={`${tool.name} sample preview`}
                    decoding="async"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover"
                  />
                  {slug === 'crop-image' && (
                    <div className="absolute inset-3 border-2 border-dashed border-[#0866FF] rounded-lg pointer-events-none" />
                  )}
                  {slug === 'passport-photo-resizer' && (
                    <div className="absolute inset-x-8 inset-y-2 border-2 border-[#0866FF] rounded-md pointer-events-none" />
                  )}
                </div>
                <div className="text-[10px] font-mono text-[#374151] px-1 truncate">
                  {extended.sampleCaption || 'Sample image ready'}
                </div>
              </div>

              <div className="col-span-6 rounded-2xl bg-[#EFF5FF]/60 border border-[#0866FF]/35 p-2.5 space-y-2 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#0866FF] px-1">
                  <span>{extended.preview.title}</span>
                  <span className="font-mono text-[#16A34A]">Browser Local</span>
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 relative flex items-center justify-center">
                  <img
                    src={extended.sampleImage}
                    alt={`${tool.name} processed visual preview`}
                    decoding="async"
                    width={640}
                    height={480}
                    className={`w-full h-full object-cover ${
                      slug === 'flip-image'
                        ? '-scale-x-100'
                        : slug === 'rotate-image' || slug === 'rotate-flip-image'
                        ? 'rotate-90 scale-90'
                        : ''
                    }`}
                  />
                  {slug === 'add-watermark' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="px-3 py-1 rounded bg-white/75 text-[#111111] font-extrabold text-xs tracking-wider -rotate-12 border border-[#E5E7EB]">
                        © SAMPLE PROOF
                      </span>
                    </div>
                  )}
                  {slug === 'social-media-resizer' && (
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#111111]/85 text-white text-[10px] font-mono">
                      1080 × 1080
                    </div>
                  )}
                  {slug === 'aspect-ratio-calculator' && (
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#0866FF] text-white text-[10px] font-mono">
                      16 : 9
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono px-1 tabular-nums">
                  <span className="text-[#374151] truncate">{extended.preview.controlValue}</span>
                  <span className="font-bold text-[#16A34A] shrink-0">Ready</span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#374151] px-1">
              <span>{extended.preview.secondaryLabel}: {extended.preview.secondaryValue}</span>
              <button
                type="button"
                onClick={onJumpToWorkspace}
                className="font-bold text-[#0866FF] hover:underline cursor-pointer shrink-0 ml-2"
              >
                Use workspace ↓
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  // 2. Custom Domain Visual Cards for PDF, Student & Utility Tools
  return (
    <div className="relative mx-auto max-w-[540px] rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_20px_48px_rgba(17,17,17,0.06)] p-5 space-y-4">
      {renderDomainHeroCard(tool, extended)}
      <div className="pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#374151]">
        <span>{extended.preview.secondaryLabel}: {extended.preview.secondaryValue}</span>
        <button
          type="button"
          onClick={onJumpToWorkspace}
          className="font-bold text-[#0866FF] hover:underline cursor-pointer shrink-0 ml-2"
        >
          Open workspace ↓
        </button>
      </div>
    </div>
  );
}

function renderDomainHeroCard(tool: ToolItem, extended: ToolExtendedContent) {
  const slug = tool.slug;

  if (tool.category === 'pdf') {
    const pdfInputFormat =
      slug === 'jpg-to-pdf'
        ? 'JPG / JPEG'
        : slug === 'png-to-pdf'
        ? 'PNG'
        : slug === 'merge-pdf'
        ? '2+ PDF Files'
        : slug === 'split-pdf'
        ? 'Single PDF'
        : 'PDF';

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
          <span>{extended.preview.title}</span>
          <span className="font-mono text-[#0866FF]">Local PDF Processing</span>
        </div>
        <div className="grid grid-cols-11 gap-2 items-center">
          <div className="col-span-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#374151]">
              <span>INPUT</span>
              <span>{pdfInputFormat}</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-7 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] px-2.5 flex items-center justify-between text-[11px] font-semibold text-[#111111]">
                <span>Sheet 01</span>
                <span className="font-mono text-[#374151]">A4</span>
              </div>
              <div className="h-7 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] px-2.5 flex items-center justify-between text-[11px] font-semibold text-[#111111]">
                <span>Sheet 02</span>
                <span className="font-mono text-[#374151]">
                  {slug === 'rotate-pdf' ? '90°' : slug === 'split-pdf' ? 'Range' : 'A4'}
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-1 flex justify-center text-[#0866FF]" aria-hidden="true">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-4-4 4 4-4 4" />
            </svg>
          </div>

          <div className="col-span-5 rounded-2xl bg-[#EFF5FF]/70 border border-[#0866FF]/35 p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#0866FF]">
              <span>RESULT</span>
              <span className="text-[#16A34A] font-bold">Ready</span>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/25 p-2.5 space-y-1">
              <div className="text-xs font-extrabold text-[#111111] truncate">
                {extended.preview.controlValue}
              </div>
              <div className="text-[10px] font-mono text-[#374151]">
                {slug === 'pdf-page-counter'
                  ? 'Total Pages & Dimensions'
                  : slug === 'pdf-metadata-viewer'
                  ? 'Author · Producer · Standard'
                  : 'Watermarked: None · Browser Only'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'qr-code-generator') {
    return (
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-28 h-28" aria-hidden="true">
            <rect width="100" height="100" rx="8" fill="#FFFFFF" />
            <rect x="8" y="8" width="26" height="26" rx="3" fill="#111111" />
            <rect x="13" y="13" width="16" height="16" rx="1" fill="#FFFFFF" />
            <rect x="17" y="17" width="8" height="8" fill="#111111" />
            <rect x="66" y="8" width="26" height="26" rx="3" fill="#111111" />
            <rect x="71" y="13" width="16" height="16" rx="1" fill="#FFFFFF" />
            <rect x="75" y="17" width="8" height="8" fill="#111111" />
            <rect x="8" y="66" width="26" height="26" rx="3" fill="#111111" />
            <rect x="13" y="71" width="16" height="16" rx="1" fill="#FFFFFF" />
            <rect x="17" y="75" width="8" height="8" fill="#111111" />
            <rect x="42" y="12" width="6" height="6" fill="#111111" />
            <rect x="52" y="18" width="6" height="12" fill="#111111" />
            <rect x="40" y="34" width="14" height="6" fill="#111111" />
            <rect x="44" y="44" width="12" height="12" fill="#0866FF" />
            <rect x="64" y="44" width="10" height="6" fill="#111111" />
            <rect x="80" y="44" width="12" height="14" fill="#111111" />
            <rect x="42" y="64" width="8" height="12" fill="#111111" />
            <rect x="56" y="68" width="12" height="8" fill="#111111" />
            <rect x="74" y="72" width="14" height="14" fill="#111111" />
            <rect x="50" y="82" width="12" height="8" fill="#111111" />
          </svg>
        </div>
        <div className="col-span-7 space-y-2.5">
          <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider">Client-Side QR Code</div>
          <div className="text-sm font-extrabold text-[#111111]">400 × 400 PNG Export</div>
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 font-mono text-[11px] text-[#374151] space-y-1">
            <div>URL · Text · Wi-Fi · Email · Phone</div>
            <div className="text-[#16A34A] font-bold">Static Code · Copy or Download PNG</div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'color-converter') {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-[#0866FF] text-white p-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold opacity-90">Selected Swatch</div>
            <div className="font-mono text-2xl font-extrabold tracking-tight">#0866FF</div>
          </div>
          <div className="text-right font-mono text-[11px] opacity-95">
            <div>rgb(8, 102, 255)</div>
            <div>hsl(217, 100%, 52%)</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 text-[#111111]">
            <div className="text-[10px] text-[#374151]">HEX</div>
            <div className="font-bold">#0866FF</div>
          </div>
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 text-[#111111]">
            <div className="text-[10px] text-[#374151]">HSL</div>
            <div className="font-bold">217° 100% 52%</div>
          </div>
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 text-[#111111]">
            <div className="text-[10px] text-[#374151]">CSS VAR</div>
            <div className="font-bold truncate">--brand-color</div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'json-formatter') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#111111]">RFC 8259 Validator</span>
          <span className="font-mono text-[#16A34A]">Valid JSON ✓</span>
        </div>
        <pre className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 font-mono text-[11px] leading-relaxed text-[#111111] overflow-hidden">
{`{
  "platform": "Tooleora",
  "mode": "client-side",
  "indentSpaces": [2, 4],
  "valid": true
}`}
        </pre>
      </div>
    );
  }

  if (tool.category === 'student') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#111111]">{extended.preview.title}</span>
          <span className="font-mono text-[#0866FF]">Live Formula</span>
        </div>
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#374151]">{extended.preview.controlLabel}</span>
            <span className="font-mono text-sm font-extrabold text-[#111111] tabular-nums">
              {extended.preview.controlValue}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0866FF]"
              style={{ width: `${extended.preview.progressPercent}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-2.5">
              <div className="text-[10px] text-[#374151]">{extended.preview.secondaryLabel}</div>
              <div className="text-xs font-bold font-mono text-[#111111] tabular-nums mt-0.5 truncate">
                {extended.preview.secondaryValue}
              </div>
            </div>
            <div className="rounded-xl bg-[#EFF5FF] border border-[#0866FF]/25 p-2.5">
              <div className="text-[10px] text-[#0866FF]">Processing</div>
              <div className="text-xs font-bold text-[#111111] mt-0.5">Local Formula</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default Utility / Developer interactive visual readout card
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-[#111111]">{extended.preview.title}</span>
        <span className="font-mono text-[#16A34A]">Browser Local</span>
      </div>
      <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 space-y-2.5">
        <div className="text-[11px] font-semibold text-[#374151]">{extended.preview.controlLabel}</div>
        <div className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] px-3 py-2 font-mono text-xs font-bold text-[#111111] break-words tabular-nums">
          {extended.preview.controlValue}
        </div>
        <div className="flex items-center justify-between text-[11px] pt-1">
          <span className="text-[#374151]">{extended.preview.secondaryLabel}</span>
          <span className="font-mono font-bold text-[#0866FF]">{extended.preview.secondaryValue}</span>
        </div>
      </div>
    </div>
  );
}
