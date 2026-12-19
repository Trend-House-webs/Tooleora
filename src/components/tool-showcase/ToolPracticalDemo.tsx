import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ToolItem } from '../../types';
import { ToolExtendedContent } from '../../data/toolExtendedContentTypes';
import { renderFormattedText } from '../../utils/formatRichText';

interface ToolPracticalDemoProps {
  tool: ToolItem;
  extended: ToolExtendedContent;
  onJumpToWorkspace: () => void;
}

const PDF_DIAGRAMS: Record<string, { src: string; alt: string; caption: string; width: number; height: number }> = {
  'merge-pdf': {
    src: '/images/pdf/merge-pdf-page-order.svg',
    alt: 'Merge PDF diagram combining Document A pages 1 to 2 and Document B pages 1 to 2 into a 4-page PDF in sequence',
    caption: 'Pages are appended strictly in the order listed before merging into a single PDF.',
    width: 960,
    height: 250,
  },
  'split-pdf': {
    src: '/images/pdf/split-pdf-page-ranges.svg',
    alt: 'Split PDF diagram dividing a 6-page document into page ranges 1 to 2, 3 to 4, and 5 to 6',
    caption: 'Extract custom ranges or separate pages into standalone PDF documents without altering original page content.',
    width: 960,
    height: 250,
  },
  'rotate-pdf': {
    src: '/images/pdf/rotate-pdf-orientation.svg',
    alt: 'Rotate PDF orientation diagram comparing 0, 90 clockwise, 180 inverted, and 270 degree counter-clockwise page boxes',
    caption: 'Page orientation metadata updates upright, 90° clockwise, 180°, or 270° cleanly inside the PDF page box.',
    width: 960,
    height: 240,
  },
  'jpg-to-pdf': {
    src: '/images/pdf/jpg-to-pdf-layout.svg',
    alt: 'JPG to PDF diagram showing three ordered JPEG photos fitted proportionally onto A4 or Letter PDF pages',
    caption: 'Each JPG is placed onto a PDF page in your chosen order with preserved aspect ratio and optional margins.',
    width: 960,
    height: 250,
  },
  'png-to-pdf': {
    src: '/images/pdf/png-to-pdf-layout.svg',
    alt: 'PNG to PDF diagram showing a screenshot and transparent PNG graphic placed onto white PDF pages',
    caption: 'Sharp PNG screenshots and transparent graphics fit cleanly onto white PDF pages as image-based pages (no OCR text layer added).',
    width: 960,
    height: 250,
  },
  'image-to-pdf': {
    src: '/images/pdf/jpg-to-pdf-layout.svg',
    alt: 'Image to PDF diagram placing ordered image files onto fitted multi-page PDF sheets',
    caption: 'Combine JPG, PNG, and WebP photos into a single ordered PDF directly in browser memory.',
    width: 960,
    height: 250,
  },
  'pdf-page-counter': {
    src: '/images/pdf/pdf-page-counter-overview.svg',
    alt: 'PDF Page Counter diagram reading PDF page tree count, orientation mix, and MediaBox dimensions',
    caption: 'Inspect total page count, portrait versus landscape mix, and standard paper dimensions without uploading your PDF.',
    width: 960,
    height: 240,
  },
  'pdf-metadata-viewer': {
    src: '/images/pdf/pdf-metadata-viewer-fields.svg',
    alt: 'PDF Metadata Viewer diagram illustrating Title, Author, Keywords, Creator, Producer, and date fields',
    caption: 'Review embedded PDF information dictionary entries locally before sharing or archiving documents.',
    width: 960,
    height: 250,
  },
};

const CALCULATOR_DIAGRAMS: Record<string, { src: string; alt: string; caption: string; width: number; height: number }> = {
  'gpa-calculator': {
    src: '/images/diagrams/gpa-credit-weighted-example.svg',
    alt: 'Credit-weighted Semester GPA worked example calculating 35.8 quality points divided by 10 credits equals 3.58 GPA',
    caption: 'Example 4.0 scale calculation: 35.8 quality points ÷ 10 credit hours = 3.58 semester GPA.',
    width: 960,
    height: 270,
  },
  'cgpa-calculator': {
    src: '/images/diagrams/cgpa-credit-weighted-example.svg',
    alt: 'Two-semester credit-weighted CGPA diagram calculating 116.4 quality points divided by 33 credits equals approximately 3.53',
    caption: 'Credit-weighted cumulative average: (3.20 × 15 + 3.80 × 18) ÷ 33 ≈ 3.53 CGPA.',
    width: 960,
    height: 250,
  },
  'date-difference-calculator': {
    src: '/images/diagrams/date-difference-timeline.svg',
    alt: 'Date difference timeline comparing 9 elapsed days exclusive versus 10 total dates inclusive from March 1 to March 10',
    caption: 'Check whether your deadline excludes or includes the end date when counting calendar days.',
    width: 960,
    height: 220,
  },
  'age-calculator': {
    src: '/images/diagrams/age-calculator-calendar-breakdown.svg',
    alt: 'Age calculator timeline breaking elapsed age into completed years, full months, and remaining calendar days',
    caption: 'Calendar age accounts for varying month lengths (28–31 days) and leap years.',
    width: 960,
    height: 220,
  },
  'fraction-calculator': {
    src: '/images/diagrams/fraction-ratio-visual.svg',
    alt: 'Fraction addition bar model converting 3/4 to 15/20 and 2/5 to 8/20 for a sum of 23/20',
    caption: 'Finding a common denominator (20) lets you add fractions accurately: 15/20 + 8/20 = 23/20 (1 3/20).',
    width: 960,
    height: 230,
  },
  'json-formatter': {
    src: '/images/diagrams/json-base64-encoding-flow.svg',
    alt: 'Diagram distinguishing JSON syntax formatting, Base64 text encoding, and URL percent-encoding',
    caption: 'JSON formatting validates syntax and indentation, while Base64 and URL encoding prepare text for transport (not encryption).',
    width: 960,
    height: 250,
  },
  'base64-encoder-decoder': {
    src: '/images/diagrams/json-base64-encoding-flow.svg',
    alt: 'Workflow comparing JSON formatting, Base64 UTF-8 encoding of Hello! to SGVsbG8h, and URL percent-encoding',
    caption: 'Base64 converts raw bytes into ASCII-safe text (~33% larger); it is reversible encoding, not encryption.',
    width: 960,
    height: 250,
  },
  'url-encoder-decoder': {
    src: '/images/diagrams/json-base64-encoding-flow.svg',
    alt: 'Developer encoding reference showing JSON formatting, Base64 encoding, and URL percent-encoding of spaces and ampersands',
    caption: 'URL percent-encoding escapes reserved query characters so links transmit reliably across browsers and APIs.',
    width: 960,
    height: 250,
  },
};

export function ToolPracticalDemo({
  tool,
  extended,
  onJumpToWorkspace,
}: ToolPracticalDemoProps) {
  const slug = tool.slug;
  const ve = tool.visualExample;

  // Match default orientation transform to the exact tool purpose
  const defaultTransform: '0' | '90' | '180' | 'flipH' | 'rotateFlip' =
    slug === 'flip-image'
      ? 'flipH'
      : slug === 'rotate-flip-image'
      ? 'rotateFlip'
      : '90';

  const [ratioPreset, setRatioPreset] = useState<'16:9' | '4:5' | '1:1'>('16:9');
  const [transformPreset, setTransformPreset] = useState<'0' | '90' | '180' | 'flipH' | 'rotateFlip'>(defaultTransform);
  const [watermarkMode, setWatermarkMode] = useState<'baked' | 'center' | 'top-left'>('baked');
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

      {/* Domain-Specific Real Visual Outputs & Diagrams */}
      {renderVisualShowcase()}

      {/* 3-Stage Input -> Process -> Output Breakdown */}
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

      {/* Existing Local SVG Diagrams (e.g., percentage-calculator & word-counter) */}
      {ve?.svgPath && (
        <figure className="pt-4 border-t border-[#E5E7EB]">
          <img
            src={ve.svgPath}
            alt={ve.svgAlt || `${tool.name} visual reference diagram`}
            loading="lazy"
            decoding="async"
            width={960}
            height={320}
            className="w-full h-auto rounded-2xl border border-[#E5E7EB] bg-[#F5F8FF]"
          />
          {ve.svgAlt && (
            <figcaption className="mt-2 text-xs text-[#374151] text-center">{ve.svgAlt}</figcaption>
          )}
        </figure>
      )}
    </section>
  );

  function renderVisualShowcase() {
    // 1. PDF Tools — real lightweight SVG workflow diagrams
    if (PDF_DIAGRAMS[slug]) {
      const diag = PDF_DIAGRAMS[slug];
      return (
        <figure className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2.5">
          <img
            src={diag.src}
            alt={diag.alt}
            loading="lazy"
            decoding="async"
            width={diag.width}
            height={diag.height}
            className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
          />
          <figcaption className="text-xs text-[#374151] text-center">{diag.caption}</figcaption>
        </figure>
      );
    }

    // 2. QR Code Generator — genuine scannable PNG sample generated via qrcode
    if (slug === 'qr-code-generator') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <figure className="sm:col-span-4 flex flex-col items-center gap-2">
            <img
              src="/images/qr-code-generator/sample-tooleora-qr.png"
              alt="Scannable sample PNG QR code encoding https://www.tooleora.online/"
              loading="lazy"
              decoding="async"
              width={280}
              height={280}
              className="w-36 h-36 sm:w-40 sm:h-40 rounded-xl border border-[#E5E7EB] bg-white p-1.5"
            />
            <figcaption className="text-[11px] text-[#374151] font-mono">
              280 × 280 px PNG · 2.0 KB
            </figcaption>
          </figure>
          <div className="sm:col-span-8 space-y-2">
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider">
              Real PNG Output Sample
            </div>
            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
              This real scannable PNG QR code encodes <span className="font-mono text-[#111111]">https://www.tooleora.online/</span> with quiet-zone margin for reliable camera scanning on screens and printed flyers.
            </p>
          </div>
        </div>
      );
    }

    // 3. Key Calculators / Developer Tools — compact educational SVG diagrams
    if (CALCULATOR_DIAGRAMS[slug]) {
      const diag = CALCULATOR_DIAGRAMS[slug];
      return (
        <figure className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2.5">
          <img
            src={diag.src}
            alt={diag.alt}
            loading="lazy"
            decoding="async"
            width={diag.width}
            height={diag.height}
            className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
          />
          <figcaption className="text-xs text-[#374151] text-center">{diag.caption}</figcaption>
        </figure>
      );
    }

    // 4. Transparent Background Checker — real 32-bit RGBA PNG on interactive surface backdrop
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
              Interactive Surface Contrast Test (Real 32-bit RGBA PNG)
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

          <figure className="space-y-2">
            <div
              className="h-44 rounded-2xl border border-[#E5E7EB] flex items-center justify-center transition-colors"
              style={bgStyle}
            >
              <img
                src="/assets/previews/transparent-badge-source.png"
                alt="Sample 32-bit RGBA transparent PNG badge displayed over an interactive backdrop test surface"
                loading="lazy"
                decoding="async"
                width={320}
                height={200}
                className="w-56 h-auto"
              />
            </div>
            <figcaption className="text-[11px] text-[#374151] text-center">
              Real transparent RGBA PNG (320 × 200 px, 2.5 KB) — toggle backdrops to verify alpha edges.
            </figcaption>
          </figure>
        </div>
      );
    }

    // 5. Real Alpha Conversion Pairs (PNG->JPG, PNG->WebP, WebP->PNG)
    if (slug === 'png-to-jpg' || slug === 'png-to-webp' || slug === 'webp-to-png') {
      const checkerStyle = {
        backgroundImage:
          'linear-gradient(45deg, #E5E7EB 25%, transparent 25%), linear-gradient(-45deg, #E5E7EB 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #E5E7EB 75%), linear-gradient(-45deg, transparent 75%, #E5E7EB 75%)',
        backgroundSize: '14px 14px',
        backgroundPosition: '0 0, 0 7px, 7px -7px, -7px 0px',
        backgroundColor: '#FFFFFF',
      };

      const isPngToJpg = slug === 'png-to-jpg';
      const isPngToWebp = slug === 'png-to-webp';

      const before = isPngToJpg || isPngToWebp
        ? { src: '/assets/previews/transparent-badge-source.png', label: 'Source RGBA PNG', meta: '320 × 200 px · 2.5 KB · Alpha', alt: 'Original transparent 32-bit RGBA PNG badge over checkerboard' }
        : { src: '/assets/previews/transparent-badge-to-webp-alpha.webp', label: 'Source Alpha WebP', meta: '320 × 200 px · 1.2 KB · Alpha', alt: 'Source lossless alpha WebP badge over checkerboard' };

      const after = isPngToJpg
        ? { src: '/assets/previews/transparent-badge-to-jpg-white.jpg', label: 'Converted JPG (Flattened)', meta: '320 × 200 px · 5.6 KB · White BG', alt: 'Converted JPEG badge flattened onto a solid white background with no transparency' }
        : isPngToWebp
        ? { src: '/assets/previews/transparent-badge-to-webp-alpha.webp', label: 'Converted Lossless WebP', meta: '320 × 200 px · 1.2 KB · Alpha Kept', alt: 'Converted lossless WebP badge preserving full alpha transparency' }
        : { src: '/assets/previews/transparent-badge-webp-to-png.png', label: 'Converted RGBA PNG', meta: '320 × 200 px · 3.8 KB · Alpha Kept', alt: 'Converted RGBA PNG badge preserving full alpha transparency' };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">
            Real Format Conversion Output (Matching Source &amp; Encoded File)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>{before.label}</span>
                <span className="font-mono">{before.meta}</span>
              </div>
              <div className="h-40 rounded-lg border border-[#E5E7EB] flex items-center justify-center p-2" style={checkerStyle}>
                <img src={before.src} alt={before.alt} loading="lazy" decoding="async" width={320} height={200} className="max-h-full w-auto" />
              </div>
            </figure>
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>{after.label}</span>
                <span className="font-mono">{after.meta}</span>
              </div>
              <div
                className="h-40 rounded-lg border border-[#E5E7EB] flex items-center justify-center p-2 bg-white"
                style={isPngToJpg ? undefined : checkerStyle}
              >
                <img src={after.src} alt={after.alt} loading="lazy" decoding="async" width={320} height={200} className="max-h-full w-auto" />
              </div>
            </figure>
          </div>
        </div>
      );
    }

    // 6. Real Photo Format Conversions (JPG->PNG, JPG->WebP, WebP->JPG, BMP->JPG)
    if (slug === 'jpg-to-png' || slug === 'jpg-to-webp' || slug === 'webp-to-jpg' || slug === 'bmp-to-jpg') {
      const cfg =
        slug === 'jpg-to-png'
          ? {
              title: 'Real JPG to Lossless PNG Conversion',
              bSrc: '/assets/previews/product-watch-jpg-sample.jpg', bW: 320, bH: 320, bLabel: 'Source JPG', bMeta: '320 × 320 · 25.0 KB',
              bAlt: 'Source watch photograph in JPEG format',
              aSrc: '/assets/previews/product-watch-png-lossless.png', aW: 240, aH: 240, aLabel: 'Lossless PNG Output', aMeta: '240 × 240 · 111.4 KB',
              aAlt: 'Lossless PNG output encoded from the watch JPEG photograph',
              note: 'Converting a photograph to lossless PNG increases file weight even at smaller dimensions because PNG cannot apply lossy photo compression.',
            }
          : slug === 'jpg-to-webp'
          ? {
              title: 'Real JPG to WebP (Quality 75) Conversion',
              bSrc: '/assets/previews/product-watch-jpg-sample.jpg', bW: 320, bH: 320, bLabel: 'Source JPG', bMeta: '320 × 320 · 25.0 KB',
              bAlt: 'Source watch photograph in JPEG format',
              aSrc: '/assets/previews/product-watch-webp-q75.webp', aW: 320, aH: 320, aLabel: 'WebP Q75 Output', aMeta: '320 × 320 · 16.5 KB (−33.9%)',
              aAlt: 'Quality 75 WebP watch photograph encoded from JPEG source',
              note: 'At the same 320 × 320 pixel dimensions, WebP Q75 reduced file size from 25.0 KB to 16.5 KB.',
            }
          : slug === 'webp-to-jpg'
          ? {
              title: 'Real WebP to Universal JPG Conversion',
              bSrc: '/assets/previews/product-watch-webp-q75.webp', bW: 320, bH: 320, bLabel: 'Source WebP', bMeta: '320 × 320 · 16.5 KB',
              bAlt: 'Source watch photograph in WebP format',
              aSrc: '/assets/previews/product-watch-jpg-sample.jpg', aW: 320, aH: 320, aLabel: 'Universal JPG', aMeta: '320 × 320 · 25.0 KB',
              aAlt: 'Universal JPEG watch image for legacy upload portals and editors',
              note: 'Exporting WebP to JPG improves compatibility with older forms and desktop tools that reject .webp files.',
            }
          : {
              title: 'Real Uncompressed BMP to Compact JPG Conversion',
              bSrc: '/assets/previews/product-watch-bmp-sample.bmp', bW: 120, bH: 120, bLabel: 'Source BMP3', bMeta: '120 × 120 · 42.2 KB',
              bAlt: 'Uncompressed 24-bit BMP bitmap watch sample',
              aSrc: '/assets/previews/product-watch-bmp-to-jpg.jpg', aW: 120, aH: 120, aLabel: 'Compressed JPG', aMeta: '120 × 120 · 4.0 KB (−90.5%)',
              aAlt: 'Compact JPEG watch image encoded from the 42.2 KB BMP bitmap',
              note: 'Even at 120 × 120 px, encoding the uncompressed BMP3 bitmap as JPEG shrinks it by 90.5%.',
            };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">{cfg.title}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>{cfg.bLabel}</span>
                <span className="font-mono">{cfg.bMeta}</span>
              </div>
              <div className="h-44 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden p-2">
                <img src={cfg.bSrc} alt={cfg.bAlt} loading="lazy" decoding="async" width={cfg.bW} height={cfg.bH} className="max-h-full w-auto rounded object-contain" />
              </div>
            </figure>
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>{cfg.aLabel}</span>
                <span className="font-mono">{cfg.aMeta}</span>
              </div>
              <div className="h-44 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden p-2">
                <img src={cfg.aSrc} alt={cfg.aAlt} loading="lazy" decoding="async" width={cfg.aW} height={cfg.aH} className="max-h-full w-auto rounded object-contain" />
              </div>
            </figure>
          </div>
          <p className="text-xs text-[#374151]">{cfg.note}</p>
        </div>
      );
    }

    // 7. Image Resizer — real 960×717 vs 480×358 comparison
    if (slug === 'image-resizer') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">
            Real Pixel Dimension Scaling (Proportional 4:3 Resize)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>Original Preview</span>
                <span className="font-mono">960 × 717 px · 72.7 KB</span>
              </div>
              <img
                src="/assets/previews/botanical-cafe-original-640.webp"
                srcSet="/assets/previews/botanical-cafe-original-480.webp 480w, /assets/previews/botanical-cafe-original-640.webp 640w, /assets/previews/botanical-cafe-original-960.webp 960w"
                sizes="(max-width: 768px) 100vw, 45vw"
                alt="Original 960 by 717 pixel botanical cafe photo preview"
                loading="lazy"
                decoding="async"
                width={640}
                height={478}
                className="w-full h-auto rounded-lg"
              />
            </figure>
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>Resized 50% Output</span>
                <span className="font-mono">480 × 358 px · 26.6 KB</span>
              </div>
              <img
                src="/assets/previews/botanical-cafe-resized-480.webp"
                alt="Botanical cafe photo actually resized to 480 by 358 pixels in WebP format"
                loading="lazy"
                decoding="async"
                width={480}
                height={358}
                className="w-full h-auto rounded-lg"
              />
            </figure>
          </div>
        </div>
      );
    }

    // 8. Photo Size Reducer — real 1.05 MB master -> 43.8 KB JPEG (strictly <= 50 KB)
    if (slug === 'photo-size-reducer') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold text-[#111111]">
            Real Target-KB Reduction (Strictly Under 50 KB)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>Original Photo Preview</span>
                <span className="font-mono">1.05 MB master JPEG</span>
              </div>
              <img
                src="/assets/previews/coastal-arch-original-640.webp"
                srcSet="/assets/previews/coastal-arch-original-480.webp 480w, /assets/previews/coastal-arch-original-640.webp 640w, /assets/previews/coastal-arch-original-960.webp 960w"
                sizes="(max-width: 768px) 100vw, 45vw"
                alt="Display preview of the original 1.05 MB coastal arch photograph"
                loading="lazy"
                decoding="async"
                width={640}
                height={478}
                className="w-full h-auto rounded-lg"
              />
            </figure>
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#16A34A]/50 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#16A34A]">
                <span>Actual &lt;50 KB JPEG Output</span>
                <span className="font-mono">600 × 448 px · 43.8 KB</span>
              </div>
              <img
                src="/assets/previews/coastal-arch-under-50kb.jpg"
                alt="Coastal arch photograph compressed to 43.8 KB JPEG for strict under-50 KB upload limits"
                loading="lazy"
                decoding="async"
                width={600}
                height={448}
                className="w-full h-auto rounded-lg"
              />
            </figure>
          </div>
        </div>
      );
    }

    // 9. Crop, Social Media Resizer & Aspect Ratio — real cropped WebP files!
    if (slug === 'crop-image' || slug === 'social-media-resizer' || slug === 'aspect-ratio-calculator') {
      const specs: Record<'16:9' | '4:5' | '1:1', { label: string; px: string; src: string; w: number; h: number }> = {
        '16:9': { label: 'YouTube / Banner', px: '640 × 360 px (16:9)', src: '/assets/previews/botanical-cafe-crop-16x9-640.webp', w: 640, h: 360 },
        '4:5': { label: 'Instagram Portrait', px: '480 × 600 px (4:5)', src: '/assets/previews/botanical-cafe-crop-4x5-480.webp', w: 480, h: 600 },
        '1:1': { label: 'Square Feed', px: '480 × 480 px (1:1)', src: '/assets/previews/botanical-cafe-crop-1x1-480.webp', w: 480, h: 480 },
      };

      const selected = specs[ratioPreset];

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">
              Real Aspect-Ratio Cropped Outputs
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(['16:9', '1:1', '4:5'] as const).map((r) => (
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
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>Original Photo</span>
                <span className="font-mono">640 × 478 px (~4:3)</span>
              </div>
              <img
                src="/assets/previews/botanical-cafe-original-640.webp"
                srcSet="/assets/previews/botanical-cafe-original-480.webp 480w, /assets/previews/botanical-cafe-original-640.webp 640w"
                sizes="(max-width: 768px) 100vw, 45vw"
                alt="Original uncropped 4:3 botanical cafe photograph"
                loading="lazy"
                decoding="async"
                width={640}
                height={478}
                className="w-full h-auto rounded-lg"
              />
            </figure>

            <figure className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>{selected.label}</span>
                <span className="font-mono">{selected.px}</span>
              </div>
              <div className="flex items-center justify-center bg-[#F7F9FC] rounded-lg p-2 min-h-[180px]">
                <img
                  src={selected.src}
                  alt={`Actual ${ratioPreset} center-cropped botanical cafe photograph`}
                  loading="lazy"
                  decoding="async"
                  width={selected.w}
                  height={selected.h}
                  className="max-h-56 w-auto rounded-lg border border-[#0866FF]/50"
                />
              </div>
            </figure>
          </div>

          {slug === 'aspect-ratio-calculator' && (
            <figure className="pt-2">
              <img
                src="/images/diagrams/aspect-ratio-comparison.svg"
                alt="Proportional visual guide comparing 16:9, 4:3, 1:1, 4:5, and 9:16 aspect ratios"
                loading="lazy"
                decoding="async"
                width={960}
                height={250}
                className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
              />
            </figure>
          )}
        </div>
      );
    }

    // 10. Rotate, Flip, Rotate & Flip — REAL pixel-transformed WebP files!
    if (slug === 'rotate-image' || slug === 'flip-image' || slug === 'rotate-flip-image') {
      const variants: Record<'0' | '90' | '180' | 'flipH' | 'rotateFlip', { src: string; w: number; h: number; label: string; alt: string }> = {
        '0': {
          src: '/assets/previews/architectural-facade-original-480.webp',
          w: 480,
          h: 358,
          label: 'Original (0°)',
          alt: 'Original upright architectural facade photograph',
        },
        '90': {
          src: '/assets/previews/architectural-facade-rotated-90-480.webp',
          w: 358,
          h: 480,
          label: 'Actual 90° CW Rotation',
          alt: 'Architectural facade photograph actually rotated 90 degrees clockwise',
        },
        '180': {
          src: '/assets/previews/architectural-facade-rotated-180-480.webp',
          w: 480,
          h: 358,
          label: 'Actual 180° Rotation',
          alt: 'Architectural facade photograph actually rotated 180 degrees upside down',
        },
        flipH: {
          src: '/assets/previews/architectural-facade-flipped-h-480.webp',
          w: 480,
          h: 358,
          label: 'Actual Horizontal Mirror',
          alt: 'Architectural facade photograph actually mirrored horizontally',
        },
        rotateFlip: {
          src: '/assets/previews/architectural-facade-rotate-90-flip-h-480.webp',
          w: 358,
          h: 480,
          label: 'Actual 90° CW + Horizontal Flip',
          alt: 'Architectural facade photograph rotated 90 degrees clockwise and mirrored horizontally',
        },
      };

      const active = variants[transformPreset];

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">
              Real Pixel-Transformed Orientation Outputs
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: '90' as const, label: '90° CW' },
                { id: '180' as const, label: '180°' },
                { id: 'flipH' as const, label: 'Flip Horizontal' },
                { id: 'rotateFlip' as const, label: '90° + Flip H' },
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
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#374151]">
                <span>Original Photo</span>
                <span className="font-mono">480 × 358 px</span>
              </div>
              <div className="h-56 rounded-lg bg-slate-100 flex items-center justify-center p-2">
                <img
                  src="/assets/previews/architectural-facade-original-480.webp"
                  alt="Original unmodified architectural facade photograph"
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={358}
                  className="max-h-full w-auto rounded"
                />
              </div>
            </figure>
            <figure className="rounded-xl bg-[#FFFFFF] border border-[#0866FF]/40 p-3 space-y-2">
              <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
                <span>{active.label}</span>
                <span className="font-mono">{active.w} × {active.h} px</span>
              </div>
              <div className="h-56 rounded-lg bg-slate-100 flex items-center justify-center p-2">
                <img
                  src={active.src}
                  alt={active.alt}
                  loading="lazy"
                  decoding="async"
                  width={active.w}
                  height={active.h}
                  className="max-h-full w-auto rounded"
                />
              </div>
            </figure>
          </div>
        </div>
      );
    }

    // 11. Add Watermark — real baked-in watermark image default + interactive CSS placement preview clearly labeled
    if (slug === 'add-watermark') {
      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">
              {watermarkMode === 'baked'
                ? 'Actual Watermarked Output (Composited Text)'
                : 'Interactive Placement Preview (CSS Overlay Simulation)'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'baked' as const, label: 'Bottom-Right (Actual)' },
                { id: 'center' as const, label: 'Center (Preview)' },
                { id: 'top-left' as const, label: 'Top-Left (Preview)' },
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

          <figure className="space-y-2">
            <div className="relative w-full max-w-2xl mx-auto rounded-xl overflow-hidden border border-[#E5E7EB]">
              <img
                src={
                  watermarkMode === 'baked'
                    ? '/assets/previews/wildlife-heron-watermarked-640.webp'
                    : '/assets/previews/wildlife-heron-original-640.webp'
                }
                srcSet={
                  watermarkMode === 'baked'
                    ? undefined
                    : '/assets/previews/wildlife-heron-original-480.webp 480w, /assets/previews/wildlife-heron-original-640.webp 640w, /assets/previews/wildlife-heron-original-960.webp 960w'
                }
                sizes={watermarkMode === 'baked' ? undefined : '(max-width: 768px) 100vw, 640px'}
                alt={
                  watermarkMode === 'baked'
                    ? 'Wildlife heron photograph with a baked-in bottom-right Studio Proof watermark'
                    : 'Wildlife heron photograph with interactive watermark placement preview overlay'
                }
                loading="lazy"
                decoding="async"
                width={640}
                height={357}
                className="w-full h-auto block"
              />
              {watermarkMode === 'center' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="px-5 py-2 rounded-lg bg-white/80 text-[#111111] font-extrabold text-base tracking-widest border border-[#E5E7EB]">
                    © CLIENT PROOF COPY
                  </span>
                </div>
              )}
              {watermarkMode === 'top-left' && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded bg-white/85 text-[#111111] text-xs font-bold border border-[#E5E7EB] pointer-events-none">
                  © Archive Copy
                </div>
              )}
            </div>
            <figcaption className="text-[11px] text-[#374151] text-center">
              Bottom-right shows an actual composited WebP file; Center and Top-Left toggles demonstrate anchor placement using an interactive preview overlay.
            </figcaption>
          </figure>
        </div>
      );
    }

    // 12. Image DPI Checker — interactive calculator + SVG diagram
    if (slug === 'image-dpi-checker') {
      const dims: Record<300 | 150 | 72, { inSize: string; cmSize: string; note: string }> = {
        300: { inSize: '8.00 × 6.00 in', cmSize: '20.3 × 15.2 cm', note: 'Crisp handheld & magazine print' },
        150: { inSize: '16.00 × 12.00 in', cmSize: '40.6 × 30.5 cm', note: 'Wall posters & signage' },
        72: { inSize: '33.33 × 25.00 in', cmSize: '84.7 × 63.5 cm', note: 'Screen / billboard distance' },
      };

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#111111]">2400 × 1800 px Sample → Physical Print Size</span>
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

          <figure>
            <img
              src="/images/diagrams/image-dpi-print-relationship.svg"
              alt="Diagram showing how 2400 by 1800 pixels print at 8 by 6 inches (300 PPI), 16 by 12 inches (150 PPI), and 33.3 by 25 inches (72 PPI)"
              loading="lazy"
              decoding="async"
              width={960}
              height={250}
              className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
            />
          </figure>
        </div>
      );
    }

    // 13. Passport Photo Resizer — lightweight responsive WebP portrait crop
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
            <figure className="sm:col-span-4 flex flex-col items-center gap-1.5">
              <div className="w-32 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#0866FF] bg-white">
                <img
                  src="/assets/previews/studio-portrait-framing-320.webp"
                  srcSet="/assets/previews/studio-portrait-framing-320.webp 320w, /assets/previews/studio-portrait-framing-480.webp 480w"
                  sizes="128px"
                  alt="Sample front-facing portrait illustrating centered passport photo framing"
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={428}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[11px] text-[#374151]">Framing reference</figcaption>
            </figure>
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

    // 14. Remaining Image tools (e.g. image-metadata-viewer) — optimized responsive WebP preview
    if (sampleImg) {
      const isMetadata = slug === 'image-metadata-viewer';
      const previewSrc = isMetadata
        ? '/assets/previews/coastal-arch-original-640.webp'
        : '/assets/previews/product-watch-original-480.webp';
      const previewSrcSet = isMetadata
        ? '/assets/previews/coastal-arch-original-480.webp 480w, /assets/previews/coastal-arch-original-640.webp 640w, /assets/previews/coastal-arch-original-960.webp 960w'
        : '/assets/previews/product-watch-original-480.webp 480w, /assets/previews/product-watch-original-640.webp 640w';
      const w = isMetadata ? 640 : 480;
      const h = isMetadata ? 478 : 480;

      const controlText = extended.preview
        ? `${extended.preview.controlLabel.toLowerCase()} (${extended.preview.controlValue})`
        : `${tool.name.toLowerCase()} settings`;

      return (
        <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <figure className="md:col-span-4 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-2.5">
            <img
              src={previewSrc}
              srcSet={previewSrcSet}
              sizes="(max-width: 768px) 100vw, 280px"
              alt={extended.sampleCaption || `${tool.name} sample preview image`}
              loading="lazy"
              decoding="async"
              width={w}
              height={h}
              className="w-full h-auto rounded-lg"
            />
          </figure>
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0866FF]">
              <Sparkles className="w-4 h-4" />
              <span>{extended.sampleCaption || 'Browser Processing Example'}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
              Upload your photo in the workspace above to inspect {controlText} directly in your browser.
            </p>
          </div>
        </div>
      );
    }

    // 15. Lightweight HTML Visuals for Grade & Reading Time Calculators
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

    return null;
  }
}
