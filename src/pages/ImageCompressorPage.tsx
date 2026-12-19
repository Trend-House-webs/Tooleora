import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sliders,
  Download,
  UploadCloud,
  AlertTriangle,
  HelpCircle,
  BookOpen,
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
const SAMPLE_FULL_WEBP_Q75_BYTES = 190810;
const SAMPLE_PREVIEW_SRC = '/assets/previews/alpine-lake-original-preview-640.webp';
const SAMPLE_PREVIEW_SRCSET =
  '/assets/previews/alpine-lake-original-preview-480.webp 480w, /assets/previews/alpine-lake-original-preview-640.webp 640w, /assets/previews/alpine-lake-original-preview-960.webp 960w';
const SAMPLE_COMPRESSED_PREVIEW_SRC = '/assets/previews/alpine-lake-compressed-q75-640.webp';
const SAMPLE_COMPRESSED_PREVIEW_SRCSET =
  '/assets/previews/alpine-lake-compressed-q75-480.webp 480w, /assets/previews/alpine-lake-compressed-q75-640.webp 640w, /assets/previews/alpine-lake-compressed-q75-960.webp 960w';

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
  const activeObjectUrlRef = useRef<string>('');

  // Revoke any generated demo preview URL cleanly on unmount (no eager fetch on mount)
  useEffect(() => {
    return () => {
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
    };
  }, []);

  const runLiveSampleDemo = async (preset: DemoPreset) => {
    setSelectedDemoPreset(preset);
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
        preset.quality,
        preset.format
      );

      const nextObjectUrl = URL.createObjectURL(res.blob);
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
      activeObjectUrlRef.current = nextObjectUrl;
      setDemoPreviewUrl(nextObjectUrl);
      setDemoResult(res);
    } catch (err: any) {
      setDemoError(err?.message || 'Browser demo unavailable');
    } finally {
      setDemoLoading(false);
    }
  };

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
      question: 'Does Image Compressor preserve transparent PNG backgrounds?',
      answer:
        'Yes. Compressing a PNG keeps its alpha transparency intact unless you manually enable a WebP or other format option unsupported by the source alpha channel.',
    },
  ];

  const comparisonRows = [
    {
      slug: 'image-compressor',
      name: 'Image Compressor',
      bestFor: 'General web optimization at original width and height',
      primaryControl: 'Quality slider (10%–100%)',
      outputFormat: 'JPG, PNG, or WebP',
    },
    {
      slug: 'photo-size-reducer',
      name: 'Photo Size Reducer',
      bestFor: 'Strict KB upload limits on portals and forms (20–500 KB)',
      primaryControl: 'Exact target KB input',
      outputFormat: 'JPG or WebP',
    },
    {
      slug: 'image-resizer',
      name: 'Image Resizer',
      bestFor: 'Changing exact pixel width, height, or percentage scale',
      primaryControl: 'Width × Height pixels',
      outputFormat: 'JPG, PNG, or WebP',
    },
    {
      slug: 'jpg-to-webp',
      name: 'JPG to WebP',
      bestFor: 'Modern WebP web assets with smaller file weights',
      primaryControl: 'Batch WebP quality',
      outputFormat: 'WebP / ZIP bundle',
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

      {/* Compact Tool Header: Breadcrumbs -> H1 -> Concise 1-Line Intro */}
      <section className="pt-4 sm:pt-6 pb-4 sm:pb-5 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-2.5 sm:mb-3">
            <Breadcrumbs
              items={[
                { label: 'Image Tools', href: '/category/image-tools' },
                { label: tool.name },
              ]}
            />
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#111111] tracking-tight leading-[1.15]">
            Free Online <span className="text-[#0866FF]">Image Compressor</span>
          </h1>

          <p className="mt-1.5 text-sm sm:text-base text-[#374151] leading-relaxed max-w-3xl">
            Reduce the file size of JPG, PNG, WebP, and BMP images in your browser while preserving original pixel width and height.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 space-y-10 sm:space-y-12">
        {/* Primary Compression Workspace + Single Compact Privacy Notice */}
        <section id="compressor-workspace" aria-label="Image Compressor Workspace" className="min-w-0">
          {workspaceNode}
          <p className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-xs text-[#374151]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0" aria-hidden="true" />
            <span>Your files are processed locally in your browser.</span>
          </p>
        </section>

        {/* AEO Direct Answer */}
        <section
          aria-labelledby="direct-answer-heading"
          className="bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8"
        >
          <h2 id="direct-answer-heading" className="text-lg sm:text-xl font-extrabold text-[#111111]">
            How does Image Compressor shrink image files without changing dimensions?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#374151] leading-relaxed max-w-4xl">
            Image Compressor keeps exact pixel width and height unchanged while reducing byte weight through lossy JPEG or WebP quality settings (10%–100%) and 8-bit PNG palette quantization. Choosing 75% Balanced gives typical web savings with clear detail, and already-compact files keep their smaller original size automatically.
          </p>
        </section>

        {/* How to Use (4 Simple Steps) */}
        <section
          aria-labelledby="how-to-use-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
              4 Simple Steps
            </span>
            <h2 id="how-to-use-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
              How to Compress an Image
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
              Quality controls let you decide how much visual detail to keep rather than forcing the same setting on every image.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                desc: 'Use the Balanced 75% preset or adjust the 10%–100% quality slider.',
                icon: Sliders,
              },
              {
                step: 3,
                title: 'Compare previews',
                desc: 'Inspect output byte weight and visual clarity side by side before saving.',
                icon: CheckCircle2,
              },
              {
                step: 4,
                title: 'Download the result',
                desc: 'Save your compressed image file locally once size and detail look right.',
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
                    <Icon className="w-4 h-4 text-[#0866FF]" aria-hidden="true" />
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
        </section>

        {/* Real Compression Demonstration (On-Demand Browser Engine Benchmark — Zero Eager Fetch on Load) */}
        <section
          id="real-compression-demo"
          aria-labelledby="real-demo-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Interactive Browser Benchmark
              </span>
              <h2 id="real-demo-heading" className="text-xl sm:text-2xl font-extrabold text-[#111111]">
                Real Compression Demonstration
              </h2>
              <p className="text-xs sm:text-sm text-[#374151] mt-1 max-w-2xl leading-relaxed">
                Click any preset below to run Tooleora&apos;s browser compression engine on our {formatBytes(SAMPLE_ORIGINAL_BYTES)} sample photograph (1376 × 768 px) and inspect real output savings.
              </p>
            </div>

            {/* Interactive Preset Selector */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Demo compression presets">
              {DEMO_PRESETS.map((preset) => {
                const active = selectedDemoPreset.id === preset.id && Boolean(demoResult);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => runLiveSampleDemo(preset)}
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
            <figure className="lg:col-span-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 space-y-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                <span>Original Image</span>
                <span className="font-mono text-[#374151] tabular-nums">
                  {formatBytes(SAMPLE_ORIGINAL_BYTES)}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-slate-200">
                <img
                  src={SAMPLE_PREVIEW_SRC}
                  srcSet={SAMPLE_PREVIEW_SRCSET}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  alt="Display preview of the original 1.04 MB alpine lake JPEG photograph"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={357}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[11px] text-[#374151] flex justify-between font-mono tabular-nums">
                <span>1376 × 768 px fixture</span>
                <span>Source JPEG</span>
              </figcaption>
            </figure>

            <figure className="lg:col-span-4 rounded-2xl bg-[#F7F9FC] border border-[#0866FF]/40 p-3.5 space-y-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                <span>{demoPreviewUrl ? 'Live Browser Output' : 'WebP Preview (Q75)'}</span>
                <span className="font-mono text-[#0866FF] tabular-nums">
                  {demoLoading
                    ? 'Measuring...'
                    : demoResult
                    ? formatBytes(demoResult.outputSize)
                    : `${formatBytes(SAMPLE_FULL_WEBP_Q75_BYTES)} (ref)`}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-slate-200">
                <img
                  src={demoPreviewUrl || SAMPLE_COMPRESSED_PREVIEW_SRC}
                  srcSet={demoPreviewUrl ? undefined : SAMPLE_COMPRESSED_PREVIEW_SRCSET}
                  sizes={demoPreviewUrl ? undefined : '(max-width: 1024px) 100vw, 33vw'}
                  alt={
                    demoPreviewUrl
                      ? 'Live browser-compressed alpine lake photograph output'
                      : 'Alpine lake photograph re-encoded as quality 75 WebP preview'
                  }
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={357}
                  className="w-full h-full object-cover"
                />
                {demoLoading && (
                  <div className="absolute inset-0 bg-[#111111]/40 flex items-center justify-center text-white text-xs font-bold gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>Compressing in Browser...</span>
                  </div>
                )}
              </div>
              <figcaption className="text-[11px] text-[#374151] flex justify-between font-mono tabular-nums">
                <span>{demoResult ? `${demoResult.width} × ${demoResult.height} px` : '1376 × 768 px ref'}</span>
                <span>
                  {demoResult
                    ? `${selectedDemoPreset.format === 'image/webp' ? 'WebP' : 'JPEG'} · ${selectedDemoPreset.quality}%`
                    : 'WebP · Q75'}
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-4 rounded-2xl bg-emerald-50/70 border border-[#16A34A]/40 p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{demoResult ? 'Live Browser Result' : 'Measured Reference Output'}</span>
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
                    : '82.4% Smaller'}
                </div>
                <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                  {demoError
                    ? 'Upload an image in the workspace above to measure compression savings on your own files.'
                    : demoResult
                    ? `${selectedDemoPreset.caption}. Exact pixel dimensions (1376 × 768 px) stay unchanged.`
                    : 'Measured full-resolution WebP Q75 output vs. the 1.04 MB JPEG fixture (JPEG Q75: 231.3 KB). Click a preset to run the live browser test.'}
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
                    {demoResult ? formatBytes(demoResult.outputSize) : formatBytes(SAMPLE_FULL_WEBP_Q75_BYTES)}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => runLiveSampleDemo(selectedDemoPreset)}
                  className="py-2.5 px-3 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {demoResult ? 'Re-Run Test' : 'Run Live Browser Test'}
                </button>
                <button
                  type="button"
                  onClick={scrollToWorkspace}
                  className="py-2.5 px-3 rounded-xl bg-[#FFFFFF] border border-[#16A34A]/40 text-xs font-bold text-[#111111] hover:border-[#0866FF] transition-colors cursor-pointer"
                >
                  Use Your Photo ↑
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sister-Tool Comparison Table */}
        <section
          aria-labelledby="tool-comparison-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-4"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
              Tool Comparison
            </span>
            <h2 id="tool-comparison-heading" className="text-xl font-extrabold text-[#111111]">
              Image Compressor vs. Size Reducer vs. Image Resizer
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
              Pick the image optimization workflow that matches whether you need quality slider control, a strict kilobyte upload limit, or new pixel dimensions.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#F7F9FC] border-b border-[#E5E7EB] text-[#111111]">
                  <th scope="col" className="py-3 px-4 font-bold">Tool</th>
                  <th scope="col" className="py-3 px-4 font-bold">Best For</th>
                  <th scope="col" className="py-3 px-4 font-bold">Primary Control</th>
                  <th scope="col" className="py-3 px-4 font-bold">Output Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {comparisonRows.map((row) => {
                  const isCurrent = row.slug === 'image-compressor';
                  return (
                    <tr key={row.slug} className={isCurrent ? 'bg-[#EFF5FF]/60' : 'bg-[#FFFFFF]'}>
                      <td className="py-3 px-4 font-bold text-[#111111] whitespace-nowrap">
                        {isCurrent ? (
                          <span>{row.name} (Current)</span>
                        ) : (
                          <Link to={`/tools/${row.slug}`} className="text-[#0866FF] hover:underline">
                            {row.name}
                          </Link>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[#374151]">{row.bestFor}</td>
                      <td className="py-3 px-4 text-[#374151]">{row.primaryControl}</td>
                      <td className="py-3 px-4 text-[#374151]">{row.outputFormat}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Compression Settings & Supported Limits */}
        <section aria-labelledby="best-settings-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Image Quality &amp; File Size
              </span>
              <h2 id="best-settings-heading" className="text-xl font-extrabold text-[#111111]">
                Understanding Compression Results
              </h2>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-[#374151]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#111111]">Balanced 75% (Default):</strong>{' '}
                  Strong starting point for web photos and blog images where visual detail and fast downloads both matter.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#111111]">Lossy JPEG &amp; WebP Encoding:</strong>{' '}
                  Discards subtle visual information to shrink byte size—photographs with smooth backgrounds often compress more than fine textures.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#111111]">PNG Palette Quantization &amp; WebP:</strong>{' '}
                  At 100%, PNG stays lossless; lower slider settings reduce palette colors while keeping transparency, or you can toggle WebP export.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0866FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#111111]">Size-Increase Protection:</strong>{' '}
                  Files that are already heavily compressed keep their original byte weight if re-encoding at a high quality setting would inflate the file.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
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
        </section>

        {/* Technical Methodology Overview */}
        <section
          aria-labelledby="methodology-heading"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
              Technical Overview
            </span>
            <h2 id="methodology-heading" className="text-xl font-extrabold text-[#111111]">
              Compression vs. Resizing vs. Target KB Cap
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
              Tooleora combines HTML5 Canvas encoding for JPEG/WebP with adaptive UPNG quantization so image compression stays accurate inside your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-[#EFF5FF] border border-blue-200 space-y-1">
              <h3 className="font-bold text-[#0866FF]">Image Compressor</h3>
              <p className="text-[#374151] leading-relaxed text-xs">
                Reduces byte weight via quality/palette encoding while keeping original pixel dimensions.
              </p>
            </div>
            <Link
              to="/tools/image-resizer"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] transition-colors space-y-1"
            >
              <h3 className="font-bold text-[#111111]">Image Resizer →</h3>
              <p className="text-[#374151] leading-relaxed text-xs">
                Changes actual pixel width and height or applies percentage scales.
              </p>
            </Link>
            <Link
              to="/tools/photo-size-reducer"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] transition-colors space-y-1"
            >
              <h3 className="font-bold text-[#111111]">Photo Size Reducer →</h3>
              <p className="text-[#374151] leading-relaxed text-xs">
                Adjusts quality steps to meet strict kilobyte portal caps such as 50 KB or 100 KB.
              </p>
            </Link>
          </div>

          <figure className="pt-2">
            <img
              src="/images/diagrams/image-format-comparison-jpg-png-webp.svg"
              alt="Comparison diagram of JPG, PNG, and WebP compression, transparency, and recommended use cases"
              loading="lazy"
              decoding="async"
              width={960}
              height={280}
              className="w-full h-auto rounded-2xl border border-[#E5E7EB] bg-[#F5F8FF]"
            />
            <figcaption className="mt-2 text-xs text-[#374151] text-center">
              JPG fits standard photos without transparency, PNG preserves sharp UI text and alpha channels, and WebP provides smaller files for modern web delivery.
            </figcaption>
          </figure>
        </section>

        {/* Frequently Asked Questions (<details> semantic HTML) */}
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
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] px-5 py-3.5 transition-colors"
              >
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-xs sm:text-sm font-bold text-[#111111]">
                  <span>{item.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" aria-hidden="true" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Non-intrusive AdSense Placement strictly AFTER FAQs */}
        <AdSenseBanner key="image-compressor" className="my-6" />

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0866FF] shrink-0" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                  Related Guides for Image Compression
                </h2>
              </div>
              <Link
                to="/guides"
                className="text-xs font-bold text-[#0866FF] hover:underline flex items-center gap-1"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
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
