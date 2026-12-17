import React, { useEffect, useState } from 'react';
import {
  Zap,
  ShieldCheck,
  Maximize2,
  ArrowRight,
  CheckCircle2,
  Monitor,
  Sliders,
  Download,
  UploadCloud,
  Globe,
  Share2,
  Mail,
  FileCheck2,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  Lightbulb,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';
import { ToolItem } from '../types';
import { GuideItem } from '../data/guides';
import { TOOLS } from '../data/tools';
import { Link } from '../context/RouterContext';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { getCategoryOgImage } from '../config/site';
import { compressImageClientSide, CompressionResult } from '../utils/imageCompression';
import { formatBytes } from '../utils/fileHelpers';

interface ImageCompressorPageProps {
  tool: ToolItem;
  relatedTools: ToolItem[];
  relatedGuides: GuideItem[];
  schemas: Array<Record<string, any>>;
  workspaceNode?: React.ReactNode;
}

type DemoPreset = {
  id: '50' | '75' | '90' | 'webp';
  label: string;
  quality: number;
  format?: 'image/webp';
  caption: string;
};

const DEMO_PRESETS: DemoPreset[] = [
  { id: '75', label: '75% Balanced (JPEG)', quality: 75, caption: 'Default web & document balance' },
  { id: '50', label: '50% Max Savings (JPEG)', quality: 50, caption: 'Smallest JPEG output' },
  { id: '90', label: '90% High Clarity (JPEG)', quality: 90, caption: 'Minimal chroma detail loss' },
  { id: 'webp', label: '75% Modern WebP', quality: 75, format: 'image/webp', caption: 'Convert JPEG to WebP' },
];

const SAMPLE_IMAGE_URL = '/assets/sample-alpine-lake.jpg';
const SAMPLE_ORIGINAL_BYTES = 1086930;

export function ImageCompressorPage({
  tool,
  relatedTools,
  relatedGuides,
  schemas,
  workspaceNode,
}: ImageCompressorPageProps) {
  const [selectedDemoPreset, setSelectedDemoPreset] = useState<DemoPreset>(DEMO_PRESETS[0]);
  const [demoLoading, setDemoLoading] = useState<boolean>(false);
  const [demoResult, setDemoResult] = useState<CompressionResult | null>(null);
  const [demoPreviewUrl, setDemoPreviewUrl] = useState<string>('');
  const [demoError, setDemoError] = useState<string | null>(null);

  // Execute the real browser compression engine live against our original sample asset
  useEffect(() => {
    let cancelled = false;
    let objectUrlToCleanup = '';

    async function runLiveSampleDemo() {
      if (typeof window === 'undefined') return;
      setDemoLoading(true);
      setDemoError(null);

      try {
        const response = await fetch(SAMPLE_IMAGE_URL);
        if (!response.ok) {
          throw new Error('Could not load sample photo');
        }
        const rawBlob = await response.blob();
        const sampleFile = new File([rawBlob], 'sample-alpine-lake.jpg', {
          type: 'image/jpeg',
        });

        const res = await compressImageClientSide(
          sampleFile,
          selectedDemoPreset.quality,
          selectedDemoPreset.format
        );

        if (cancelled) return;

        objectUrlToCleanup = URL.createObjectURL(res.blob);
        setDemoPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return objectUrlToCleanup;
        });
        setDemoResult(res);
      } catch (err: any) {
        if (!cancelled) {
          setDemoError(err?.message || 'Browser demo unavailable');
        }
      } finally {
        if (!cancelled) {
          setDemoLoading(false);
        }
      }
    }

    runLiveSampleDemo();

    return () => {
      cancelled = true;
      if (objectUrlToCleanup) {
        URL.revokeObjectURL(objectUrlToCleanup);
      }
    };
  }, [selectedDemoPreset]);

  const scrollToWorkspace = () => {
    if (typeof document !== 'undefined') {
      document.getElementById('compressor-workspace')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqItems = [
    {
      question: 'Does compression change the width or height of my image?',
      answer:
        'No. Compression keeps your original pixel dimensions intact while reducing file size through quality and palette encoding. If you need smaller pixel width or height, use Image Resizer instead.',
    },
    {
      question: 'What happens at 100% quality for PNG files?',
      answer:
        'At 100%, PNG files keep lossless encoding without palette color reduction. Lower slider levels apply 8-bit adaptive palette quantization (scaling colors up to 256) while keeping alpha transparency intact.',
    },
    {
      question: 'Why did my already-compressed image stay the same file size?',
      answer:
        'If an image is already tightly compressed and re-encoding at a high quality setting would actually inflate the byte size, Tooleora keeps your smaller original file automatically.',
    },
    {
      question: 'When should I use Photo Size Reducer instead of Image Compressor?',
      answer:
        'Use Image Compressor when you want manual control over quality (10%–100%) at full pixel resolution. Use Photo Size Reducer when an upload portal enforces a strict kilobyte cap such as 20 KB, 50 KB, or 100 KB.',
    },
    {
      question: 'Are my photos uploaded to an external server during compression?',
      answer:
        'No. Decoding, Canvas/UPNG compression, and preview comparison all run locally inside your browser tab.',
    },
  ];

  return (
    <div className="bg-[#FFFFFF] pb-16">
      <SEO
        title={tool.metaTitle || `${tool.name} | Tooleora`}
        description={tool.metaDescription || tool.description}
        canonicalPath={`/tools/${tool.slug}`}
        ogImage={getCategoryOgImage(tool.category)}
        schema={schemas}
      />

      {/* Section 1: Two-Column Hero on Pure White Canvas (compact above-the-fold flow on mobile) */}
      <section className="pt-4 sm:pt-8 lg:pt-10 pb-5 sm:pb-8 lg:pb-12 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-3 sm:mb-5">
            <Breadcrumbs
              items={[
                { label: 'Image Tools', href: '/category/image-tools' },
                { label: tool.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-4 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0866FF]">
                <Zap className="w-3.5 h-3.5" />
                <span>Image Optimization · Local Browser Processing</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight leading-[1.1]">
                Free Online{' '}
                <span className="text-[#0866FF]">Image Compressor</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-[#374151] leading-relaxed max-w-xl">
                Large image files can slow down websites and make attachments difficult to share. Reduce the size of JPG, PNG, WebP, and BMP images in your browser while keeping the original width and height.
              </p>

              {/* 3 Concise Benefit Indicators */}
              <div className="hidden sm:grid sm:grid-cols-3 gap-3.5 pt-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">Fast Processing</div>
                    <div className="text-[11px] text-[#374151]">Instant preview &amp; export</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">No Server Uploads</div>
                    <div className="text-[11px] text-[#374151]">Runs directly in browser</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">Same Pixels</div>
                    <div className="text-[11px] text-[#374151]">No dimension crop</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Compression Visual (Desktop 2-col hero; on mobile interactive workspace leads above the fold) */}
            <div className="hidden lg:block lg:col-span-6 min-w-0">
              <div className="relative mx-auto max-w-[540px] rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_20px_48px_rgba(17,17,17,0.06)] p-4 sm:p-5">
                <div className="grid grid-cols-12 gap-3 items-center">
                  {/* Source Card */}
                  <div className="col-span-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#374151] px-1">
                      <span>Source Photo</span>
                      <span className="font-mono text-[#111111] tabular-nums">
                        {formatBytes(SAMPLE_ORIGINAL_BYTES)}
                      </span>
                    </div>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-200">
                      <img
                        src={SAMPLE_IMAGE_URL}
                        alt="Sample alpine landscape prior to browser compression"
                        decoding="async"
                        width={1376}
                        height={768}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-[10px] font-mono text-[#374151] px-1 tabular-nums">
                      1376 × 768 px · JPEG
                    </div>
                  </div>

                  {/* Output Card */}
                  <div className="col-span-6 rounded-2xl bg-emerald-50/60 border border-[#16A34A]/40 p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#16A34A] px-1">
                      <span>Optimized</span>
                      <span className="font-mono tabular-nums">
                        {demoResult ? formatBytes(demoResult.outputSize) : 'Live in tab'}
                      </span>
                    </div>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-200 relative">
                      <img
                        src={demoPreviewUrl || SAMPLE_IMAGE_URL}
                        alt="Browser-compressed output preview"
                        decoding="async"
                        width={1376}
                        height={768}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono px-1 tabular-nums">
                      <span className="text-[#374151]">
                        {selectedDemoPreset.quality}% setting
                      </span>
                      <span className="font-bold text-[#16A34A]">
                        {demoResult
                          ? demoResult.savingsPercent > 0
                            ? `-${demoResult.savingsPercent}%`
                            : 'Optimal'
                          : '1376 × 768'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Workflow footer caption */}
                <div className="mt-3 pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#374151] px-1">
                  <span>10%–100% Quality Slider · PNG Alpha Safe</span>
                  <button
                    type="button"
                    onClick={scrollToWorkspace}
                    className="font-bold text-[#0866FF] hover:underline cursor-pointer"
                  >
                    See live test below ↓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-10 sm:space-y-14">
        {/* Section 2: Primary Compression Workspace (MUST retain exact aria-label) */}
        <section id="compressor-workspace" aria-label="Image Compressor Workspace" className="min-w-0">
          {workspaceNode}
        </section>

        {/* Section 3: How to Use + Compact Tool Preview */}
        <section
          aria-labelledby="how-to-use-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                4 Simple Steps
              </span>
              <h2 id="how-to-use-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
                How to Compress an Image
              </h2>
              <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed">
                The compression controls let you decide how much visual detail to retain rather than applying the same setting to every photograph.
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {[
                {
                  step: 1,
                  title: 'Select your image',
                  desc: 'Choose a JPG, PNG, WebP, or BMP file up to 50 MB directly from your device.',
                  icon: UploadCloud,
                },
                {
                  step: 2,
                  title: 'Start at Balanced 75%',
                  desc: 'Use the Balanced 75% quality setting or adjust the 10%–100% slider to taste.',
                  icon: Sliders,
                },
                {
                  step: 3,
                  title: 'Compare previews',
                  desc: 'Toggle between the compressed preview and original view to inspect detail and size.',
                  icon: CheckCircle2,
                },
                {
                  step: 4,
                  title: 'Download the result',
                  desc: 'Save your reduced file locally once file size and clarity meet your needs.',
                  icon: Download,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.step}
                    className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-full bg-[#0866FF] text-white text-xs font-bold flex items-center justify-center tabular-nums">
                        {item.step}
                      </span>
                      <Icon className="w-4 h-4 text-[#0866FF]" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#374151] leading-relaxed">
                      {item.desc}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Compact Tool Preview Card */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111111] mb-4">
              <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center">
                <Monitor className="w-4 h-4" />
              </span>
              <span>Tool Preview</span>
            </div>

            <div className="rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-3.5">
              <div className="flex items-center gap-3">
                <img
                  src={SAMPLE_IMAGE_URL}
                  alt="Preview thumbnail"
                  loading="lazy"
                  decoding="async"
                  width={64}
                  height={48}
                  className="w-16 h-12 rounded-xl object-cover shrink-0 border border-[#E5E7EB]"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#111111] truncate">
                    Quality: {selectedDemoPreset.quality}%
                  </div>
                  <div className="text-[11px] font-mono text-[#374151] tabular-nums">
                    {demoResult ? `Output: ${formatBytes(demoResult.outputSize)}` : '1376 × 768 px'}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-semibold text-[#374151]">
                  <span>Engine Mode</span>
                  <span>{selectedDemoPreset.format === 'image/webp' ? 'WebP Export' : 'Original Format'}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-[#0866FF] rounded-full transition-all"
                    style={{ width: `${selectedDemoPreset.quality}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToWorkspace}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Compress Your Image</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 4: Real Compression Demonstration (100% Real Browser Engine) */}
        <section
          aria-labelledby="real-demo-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Live Browser Benchmark
              </span>
              <h2 id="real-demo-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
                Real Compression Demonstration
              </h2>
              <p className="text-xs sm:text-sm text-[#374151] mt-1 max-w-2xl leading-relaxed">
                This side-by-side preview runs Tooleora&apos;s actual browser compression engine on our {formatBytes(SAMPLE_ORIGINAL_BYTES)} sample photograph (1376 × 768 px). Switch presets to compare real measured output bytes in your browser.
              </p>
            </div>

            {/* Interactive Preset Selector */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Demo compression presets">
              {DEMO_PRESETS.map((preset) => {
                const active = selectedDemoPreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedDemoPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0866FF] text-white border-[#0866FF]'
                        : 'bg-[#F7F9FC] text-[#111111] border-[#E5E7EB] hover:border-[#0866FF]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Comparison Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Original Photo Frame */}
            <div className="lg:col-span-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 space-y-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                <span>Original Image</span>
                <span className="font-mono text-[#374151] tabular-nums">
                  {formatBytes(SAMPLE_ORIGINAL_BYTES)}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-200">
                <img
                  src={SAMPLE_IMAGE_URL}
                  alt="Original 1.04 MB sample alpine lake photograph"
                  loading="lazy"
                  decoding="async"
                  width={1376}
                  height={768}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[11px] text-[#374151] flex justify-between font-mono tabular-nums">
                <span>1376 × 768 px</span>
                <span>Source JPEG</span>
              </div>
            </div>

            {/* Compressed Live Browser Output Frame */}
            <div className="lg:col-span-4 rounded-2xl bg-[#F7F9FC] border border-[#0866FF]/40 p-3.5 space-y-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                <span>Compressed Output</span>
                <span className="font-mono text-[#0866FF] tabular-nums">
                  {demoLoading
                    ? 'Measuring...'
                    : demoResult
                    ? formatBytes(demoResult.outputSize)
                    : 'Run in browser'}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-200">
                <img
                  src={demoPreviewUrl || SAMPLE_IMAGE_URL}
                  alt="Browser-compressed alpine lake photograph"
                  loading="lazy"
                  decoding="async"
                  width={1376}
                  height={768}
                  className="w-full h-full object-cover"
                />
                {demoLoading && (
                  <div className="absolute inset-0 bg-[#111111]/40 flex items-center justify-center text-white text-xs font-bold gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Running Canvas Engine...</span>
                  </div>
                )}
              </div>
              <div className="text-[11px] text-[#374151] flex justify-between font-mono tabular-nums">
                <span>{demoResult ? `${demoResult.width} × ${demoResult.height} px` : '1376 × 768 px'}</span>
                <span>{selectedDemoPreset.format === 'image/webp' ? 'WebP' : 'JPEG'} · {selectedDemoPreset.quality}%</span>
              </div>
            </div>

            {/* Real Measured Results Summary Card */}
            <div className="lg:col-span-4 rounded-2xl bg-emerald-50/70 border border-[#16A34A]/40 p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Measured Output</span>
                </div>
                <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#111111] font-mono tabular-nums">
                  {demoError
                    ? 'Preview Ready'
                    : demoLoading
                    ? 'Computing...'
                    : demoResult
                    ? demoResult.savingsPercent > 0
                      ? `${demoResult.savingsPercent}% Smaller`
                      : 'Original Kept'
                    : 'Browser Live Demo'}
                </div>
                <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                  {demoError
                    ? 'Upload an image in the workspace above to measure real compression savings on your own files.'
                    : `${selectedDemoPreset.caption}. Exact pixel dimensions (1376 × 768 px) remain unchanged.`}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-2.5 pt-3 border-t border-emerald-200/70 text-xs">
                <div>
                  <dt className="text-[11px] text-[#374151]">Input Weight</dt>
                  <dd className="font-mono font-bold text-[#111111] tabular-nums">
                    {formatBytes(SAMPLE_ORIGINAL_BYTES)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#374151]">Output Weight</dt>
                  <dd className="font-mono font-bold text-[#0866FF] tabular-nums">
                    {demoResult ? formatBytes(demoResult.outputSize) : 'Pending JS'}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={scrollToWorkspace}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#16A34A]/40 text-xs font-bold text-[#111111] hover:border-[#0866FF] transition-colors cursor-pointer"
              >
                Test With Your Own Photo ↑
              </button>
            </div>
          </div>
        </section>

        {/* Section 5: Best Settings, Use Cases & Comparison */}
        <section aria-labelledby="best-settings-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Best Settings List */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Understanding Compression Results
              </span>
              <h2 id="best-settings-heading" className="text-xl font-extrabold text-[#111111]">
                Understanding Compression Results
              </h2>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-[#374151]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Balanced 75% (Default):</strong>{' '}
                  Strong starting point for web photos and blog images where visual detail and fast downloads both matter.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Lossy JPEG &amp; WebP Encoding:</strong>{' '}
                  Discards subtle visual information to shrink byte size—photographs with smooth backgrounds often compress dramatically more than fine textures.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">PNG Palette Quantization &amp; WebP:</strong>{' '}
                  At 100%, PNG stays lossless; lower slider settings reduce the available color palette while keeping transparency, or you can toggle WebP export.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#111111]">Size-Increase Protection:</strong>{' '}
                  Files that are already heavily compressed may keep their original byte weight if re-encoding at a high quality setting would inflate the file.
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column: Perfect For 4-Tile Strip + Compression vs Resizing */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 space-y-4">
              <h3 className="text-base font-extrabold text-[#111111]">Common Compression Use Cases</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Globe, label: 'Websites & Blogs' },
                  { icon: Share2, label: 'Social Media' },
                  { icon: Mail, label: 'Email Attachments' },
                  { icon: FileCheck2, label: 'Forms & Portals' },
                ].map((useCase) => {
                  const Icon = useCase.icon;
                  return (
                    <div
                      key={useCase.label}
                      className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] text-center space-y-2"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center mx-auto">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="text-xs font-bold text-[#111111] leading-snug">
                        {useCase.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Methodology: Compression vs Resizing vs Exact KB Target */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7 space-y-3">
              <h3 id="methodology-heading" className="text-base font-extrabold text-[#111111]">
                Compression vs. Resizing vs. Target KB Cap
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#EFF5FF] border border-blue-200">
                  <div className="font-bold text-[#0866FF] mb-1">Image Compressor</div>
                  <p className="text-[#374151] leading-relaxed">
                    Reduces byte weight via quality/palette encoding while keeping original pixel dimensions.
                  </p>
                </div>
                <Link
                  to="/tools/image-resizer"
                  className="p-3 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] transition-colors"
                >
                  <div className="font-bold text-[#111111] mb-1">Image Resizer →</div>
                  <p className="text-[#374151] leading-relaxed">
                    Changes actual pixel width and height or applies percentage scales.
                  </p>
                </Link>
                <Link
                  to="/tools/photo-size-reducer"
                  className="p-3 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] transition-colors"
                >
                  <div className="font-bold text-[#111111] mb-1">Photo Size Reducer →</div>
                  <p className="text-[#374151] leading-relaxed">
                    Adjusts quality steps to meet strict kilobyte portal caps such as 50 KB or 100 KB.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Practical Limits & Troubleshooting */}
        <section
          aria-labelledby="limitations-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <h2 id="limitations-heading" className="text-lg sm:text-xl font-extrabold text-[#111111]">
                Supported Formats &amp; Practical Limits
              </h2>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed list-disc pl-5">
              <li>
                Supports JPG, PNG, WebP, and BMP inputs; exports JPEG, PNG, or WebP. Animated GIFs and RAW camera files are not animated or raw-decoded here.
              </li>
              <li>
                Enforces a 50 MB file limit and 16,384 px / 100 MP canvas safety limit to prevent browser tab memory crashes.
              </li>
              <li>
                Lossy JPEG and WebP encoding trades fine high-frequency detail for smaller file weight; it does not produce bit-identical lossless copies.
              </li>
              <li>
                Processes one file at a time cleanly in your tab, with automatic size-increase protection if re-encoding would inflate an already compressed file.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
                  <Lightbulb className="w-4 h-4" />
                </span>
                <h3 className="text-base font-extrabold text-[#111111]">Troubleshooting Compression Results</h3>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-2 text-xs text-[#374151]">
                <p>
                  <strong className="text-[#111111]">File still too large?</strong> Lower the slider to 50%–65%, toggle WebP for PNGs, or downscale oversized pixel dimensions in{' '}
                  <Link to="/tools/image-resizer" className="text-[#0866FF] font-semibold hover:underline">
                    Image Resizer
                  </Link>
                  .
                </p>
                <p>
                  <strong className="text-[#111111]">Need an exact KB cap?</strong> Use{' '}
                  <Link to="/tools/photo-size-reducer" className="text-[#0866FF] font-semibold hover:underline">
                    Photo Size Reducer
                  </Link>{' '}
                  for 20 KB, 50 KB, or 100 KB portal presets.
                </p>
              </div>
            </div>

            <div className="text-[11px] text-[#374151] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Local browser processing · No external server uploads</span>
            </div>
          </div>
        </section>

        {/* Section 7: Frequently Asked Questions (<details> semantic HTML) */}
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
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] px-5 py-3.5 transition-colors"
              >
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-xs sm:text-sm font-bold text-[#111111]">
                  <span>{item.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Restrained AdSense Unit (well away from upload/download controls & before related links) */}
        <AdSenseBanner className="my-6" />

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0866FF] shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                  Related Guides for Image Compression
                </h2>
              </div>
              <Link
                to="/guides"
                className="text-xs font-bold text-[#0866FF] hover:underline flex items-center gap-1"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}`}
                  className="group bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] p-4 hover:border-[#0866FF] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
                      {guide.categoryName} · {guide.readTime}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors mt-1">
                      {guide.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#374151] mt-1.5 line-clamp-2">
                    {guide.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Free Tools */}
        {relatedTools.length > 0 && (
          <section className="pt-4 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] tracking-tight sm:text-2xl">
                  Related Free Tools
                </h2>
                <p className="text-xs sm:text-sm text-[#374151] mt-1">
                  Continue editing in{' '}
                  <Link
                    to="/category/image-tools"
                    className="font-semibold text-[#0866FF] hover:underline"
                  >
                    Image Tools
                  </Link>{' '}
                  or browse all {TOOLS.length}{' '}
                  <Link to="/tools" className="font-semibold text-[#0866FF] hover:underline">
                    browser tools
                  </Link>
                  .
                </p>
              </div>
              <Link
                to="/category/image-tools"
                className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline flex items-center gap-1 group"
              >
                <span>All Image Tools</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedTools.map((relTool) => (
                <ToolCard key={relTool.id} tool={relTool} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
