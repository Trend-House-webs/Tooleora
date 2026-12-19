import React from 'react';
import {
  BookOpen,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Info,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  UserCheck,
  Calendar,
} from 'lucide-react';
import { GuideItem, GUIDES } from '../data/guides';
import { TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEO } from '../components/common/SEO';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { GuideThumbnail } from '../components/illustrations/HomeIllustrations';
import { SITE_URL, OG_IMAGES, BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA } from '../config/site';
import { Link } from '../context/RouterContext';
import { renderFormattedText } from '../utils/formatRichText';

interface GuideDetailPageProps {
  guide: GuideItem;
}

function renderGuideSectionFigure(guideSlug: string, sectionId: string) {
  if (guideSlug === 'how-to-compress-images-online' && sectionId === 'understand-what-compression-changes') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-[#374151]">
              <span>Original JPEG Fixture</span>
              <span className="font-mono">1,086,930 B (1376 × 768)</span>
            </div>
            <img
              src="/assets/previews/alpine-lake-original-preview-640.webp"
              srcSet="/assets/previews/alpine-lake-original-preview-480.webp 480w, /assets/previews/alpine-lake-original-preview-640.webp 640w, /assets/previews/alpine-lake-original-preview-960.webp 960w"
              sizes="(max-width: 640px) 100vw, 45vw"
              alt="Display preview of the original 1.04 MB alpine lake JPEG photograph"
              loading="lazy"
              decoding="async"
              width={640}
              height={357}
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-[#16A34A]">
              <span>WebP Quality 75 Output</span>
              <span className="font-mono">190,810 B (−82.4%)</span>
            </div>
            <img
              src="/assets/previews/alpine-lake-compressed-q75-640.webp"
              srcSet="/assets/previews/alpine-lake-compressed-q75-480.webp 480w, /assets/previews/alpine-lake-compressed-q75-640.webp 640w, /assets/previews/alpine-lake-compressed-q75-960.webp 960w"
              sizes="(max-width: 640px) 100vw, 45vw"
              alt="Quality 75 WebP compressed preview of the same alpine lake photograph"
              loading="lazy"
              decoding="async"
              width={640}
              height={357}
              className="w-full h-auto rounded-xl border border-[#16A34A]/40"
            />
          </div>
        </div>
        <figcaption className="text-xs text-[#374151] text-center">
          Measured full-resolution comparison: the original 1,086,930 B JPEG drops to 236,843 B as Q75 JPEG (−78.2%) or 190,810 B as Q75 WebP (−82.4%) at identical 1376 × 768 dimensions.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'jpg-vs-png-vs-webp' && sectionId === 'compare-the-formats') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2">
        <img
          src="/images/diagrams/image-format-comparison-jpg-png-webp.svg"
          alt="Side-by-side comparison chart of JPG, PNG, and WebP compression types, alpha transparency support, and best use cases"
          loading="lazy"
          decoding="async"
          width={960}
          height={280}
          className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
        />
        <figcaption className="text-xs text-[#374151] text-center">
          Quick reference summarizing compression, transparency support, and ideal format fit across JPG, PNG, and WebP.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'how-to-resize-an-image-without-losing-quality' && sectionId === 'resizing-vs-cropping') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-[#0866FF]">
              <span>Resized (Keeps Full Scene)</span>
              <span className="font-mono">480 × 358 px (4:3)</span>
            </div>
            <img
              src="/assets/previews/botanical-cafe-resized-480.webp"
              alt="Botanical cafe photograph resized proportionally from 960 by 717 to 480 by 358 pixels keeping the full scene"
              loading="lazy"
              decoding="async"
              width={480}
              height={358}
              className="w-full h-auto rounded-xl border border-[#0866FF]/40"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-[#4F46E5]">
              <span>Cropped (Changes Ratio)</span>
              <span className="font-mono">480 × 480 px (1:1)</span>
            </div>
            <div className="flex justify-center bg-white rounded-xl border border-[#E5E7EB] p-2">
              <img
                src="/assets/previews/botanical-cafe-crop-1x1-480.webp"
                alt="Botanical cafe photograph cropped to a 1:1 square ratio removing side edges"
                loading="lazy"
                decoding="async"
                width={480}
                height={480}
                className="max-h-56 w-auto rounded-lg"
              />
            </div>
          </div>
        </div>
        <figcaption className="text-xs text-[#374151] text-center">
          Resizing shrinks the whole frame proportionally; cropping trims outer edges to hit a different aspect ratio such as 1:1 square.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'how-to-convert-images-to-pdf' && sectionId === 'organize-source-images') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2">
        <img
          src="/images/pdf/jpg-to-pdf-layout.svg"
          alt="Diagram showing ordered JPG source images arranged onto fitted A4 or Letter PDF pages"
          loading="lazy"
          decoding="async"
          width={960}
          height={250}
          className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
        />
        <figcaption className="text-xs text-[#374151] text-center">
          Arrange pages in final reading order before converting so every photo lands proportionally on its intended PDF sheet.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'how-to-calculate-gpa-and-cgpa' && sectionId === 'calculate-semester-gpa') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2">
        <img
          src="/images/diagrams/gpa-credit-weighted-example.svg"
          alt="Visual breakdown of semester GPA calculation: Mathematics 12.0 plus English 9.0 plus Computing 14.8 divided by 10 credits equals 3.58"
          loading="lazy"
          decoding="async"
          width={960}
          height={270}
          className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
        />
        <figcaption className="text-xs text-[#374151] text-center">
          Visual walkthrough of the credit-weighted table above: 35.8 total quality points ÷ 10 credits = 3.58 GPA.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'how-to-calculate-gpa-and-cgpa' && sectionId === 'calculate-cgpa-across-semesters') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2">
        <img
          src="/images/diagrams/cgpa-credit-weighted-example.svg"
          alt="Two-semester credit-weighted CGPA example: 48.0 plus 68.4 quality points divided by 33 credits equals approximately 3.53"
          loading="lazy"
          decoding="async"
          width={960}
          height={250}
          className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
        />
        <figcaption className="text-xs text-[#374151] text-center">
          Weighting each term by its credit hours yields ≈ 3.53 CGPA rather than a simple unweighted average of 3.50.
        </figcaption>
      </figure>
    );
  }

  if (guideSlug === 'json-formatting-and-base64-encoding-guide' && sectionId === 'what-base64-encoding-does') {
    return (
      <figure className="mt-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 sm:p-4 space-y-2">
        <img
          src="/images/diagrams/json-base64-encoding-flow.svg"
          alt="Diagram contrasting JSON syntax formatting, Base64 UTF-8 text encoding, and URL percent-encoding"
          loading="lazy"
          decoding="async"
          width={960}
          height={250}
          className="w-full h-auto rounded-xl border border-[#E5E7EB] bg-[#F5F8FF]"
        />
        <figcaption className="text-xs text-[#374151] text-center">
          Choose the right transform for your task: format JSON for readability, Base64 for ASCII-safe bytes, or URL-encode reserved query characters.
        </figcaption>
      </figure>
    );
  }

  return null;
}

export function GuideDetailPage({ guide }: GuideDetailPageProps) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.summary,
    image: OG_IMAGES.guides,
    url: `${SITE_URL}/guides/${guide.slug}`,
    datePublished: guide.datePublished || '2026-11-01',
    dateModified: guide.dateModified || '2026-11-28',
    author: FOUNDER_PERSON_SCHEMA,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Tooleora',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/og-image.png`,
      },
      sameAs: [...BRAND_SAME_AS],
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/guides/${guide.slug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${SITE_URL}/guides`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${SITE_URL}/guides/${guide.slug}`,
      },
    ],
  };

  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Dynamic SEO Tags & Truthful Schema */}
      <SEO
        title={guide.metaTitle}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
        ogType="article"
        ogImage={OG_IMAGES.guides}
        schema={[articleSchema, breadcrumbSchema]}
      />

      {/* Visible Breadcrumbs */}
      <div className="mb-6">
        <Breadcrumbs
          items={[
            { label: 'Guides', href: '/guides' },
            { label: guide.title },
          ]}
        />
      </div>

      {/* Article Header */}
      <header className="mb-10 pb-8 border-b border-[#E5E7EB]">
        <div className="flex flex-wrap items-center gap-2.5 mb-4 text-xs font-semibold text-[#374151]">
          <Link
            to={guide.categoryPath}
            className="text-[#0866FF] hover:underline"
          >
            {guide.categoryName}
          </Link>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {guide.readTime}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1 text-[#16A34A]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Client-Side &amp; Free
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111111] tracking-tight leading-tight">
          {guide.title}
        </h1>

        {/* Visual Cover Thumbnail */}
        <div className="mt-5">
          <GuideThumbnail slug={guide.slug} />
        </div>

        {/* E-E-A-T Author, Last Updated & Reading Time Metadata Bar */}
        <div
          className="mt-3.5 py-2.5 px-3.5 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#374151]"
          aria-label="Article metadata"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
            <UserCheck className="w-3.5 h-3.5 text-[#0866FF] shrink-0" />
            <Link
              to="/about"
              className="font-bold text-[#0866FF] hover:underline transition-colors"
            >
              By Abdullah Tunio · Tooleora
            </Link>
          </span>
          <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#374151]">
            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <time dateTime={guide.dateModified || '2026-11-28'}>
              {`Last Updated: ${guide.lastUpdated || 'November 2026'}`}
            </time>
          </span>
          <span aria-hidden="true" className="text-slate-300 hidden sm:inline">·</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#374151]">
            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{guide.readTime}</span>
          </span>
        </div>

        <p className="mt-4 text-sm sm:text-base text-[#374151] leading-relaxed font-normal">
          {guide.summary}
        </p>

        {/* Featured Tools Callout Box */}
        {guide.featuredTools && guide.featuredTools.length > 0 ? (
          <div className="mt-6 p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0866FF] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Client-Side Tools</span>
                </div>
                <div className="text-base font-extrabold text-[#111111] mt-0.5">
                  Tools Used in This Tutorial
                </div>
              </div>
              <span className="text-xs font-medium text-[#374151]">
                In-Browser Execution · No Server File Uploads
              </span>
            </div>

            <div className={`grid grid-cols-1 ${guide.featuredTools.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'} gap-3.5`}>
              {guide.featuredTools.map((tool) => (
                <div
                  key={tool.slug}
                  className="p-4 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1">
                    <div className="font-bold text-[#111111] text-sm">
                      {tool.name}
                    </div>
                    <p className="text-xs text-[#374151] leading-relaxed font-normal">
                      {tool.context}
                    </p>
                  </div>
                  <Link
                    to={tool.path}
                    className="inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white font-bold text-xs transition-colors"
                  >
                    <span>{tool.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-6 p-6 rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0866FF] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Free Tool
              </div>
              <div className="text-base font-extrabold text-[#111111]">
                {guide.primaryTool.name}
              </div>
              <p className="text-xs text-[#374151] font-normal">
                Run this tool directly in your browser without server uploads or account registration.
              </p>
            </div>
            <Link
              to={guide.primaryTool.path}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
            >
              {guide.primaryTool.actionLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Quick Table of Contents Jump Bar */}
        {guide.sections.length > 0 && (
          <nav aria-label="Article sections" className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB]">
            <div className="text-xs font-bold uppercase tracking-wider text-[#374151] mb-2.5">
              In This Guide
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs list-none p-0 m-0">
              {guide.sections.map((sec, idx) => {
                const cleanHeading = sec.heading.replace(/^\d+\.\s*/, '');
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#374151] hover:text-[#0866FF] font-medium transition-colors inline-flex items-start gap-1.5 leading-snug"
                    >
                      <span className="font-mono text-xs font-bold text-[#0866FF] mt-0.5 shrink-0 tabular-nums">{`${idx + 1}. `}</span>
                      <span>{cleanHeading}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Guide Content Sections */}
      <article className="space-y-12">
        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] mb-4 tracking-tight">
              {section.heading}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-3.5 text-sm sm:text-base text-[#374151] leading-relaxed font-normal">
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{renderFormattedText(para)}</p>
              ))}
            </div>

            {/* Structured H3 Subsections */}
            {section.subsections && section.subsections.length > 0 && (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.subsections.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                      {sub.subheading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                      {renderFormattedText(sub.body)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Key Bullet Points */}
            {section.keyPoints && section.keyPoints.length > 0 && (
              <ul className="mt-4 space-y-2.5 p-4 sm:p-5 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] text-xs sm:text-sm text-[#374151]">
                {section.keyPoints.map((pt, ptIdx) => (
                  <li key={ptIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0866FF] mt-0.5 shrink-0" />
                    <span>{renderFormattedText(pt)}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Callout Notice */}
            {section.callout && (
              <div
                className={`mt-5 p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm ${
                  section.callout.type === 'tip'
                    ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                    : 'bg-[#EFF5FF] border-blue-200 text-[#111111]'
                }`}
              >
                {section.callout.type === 'tip' ? (
                  <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-5 h-5 text-[#0866FF] shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-bold text-[#111111]">{section.callout.title}</div>
                  <div className="leading-relaxed text-[#374151]">{renderFormattedText(section.callout.message)}</div>
                </div>
              </div>
            )}

            {/* Numbered Step-by-Step Cards */}
            {section.steps && section.steps.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.steps.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-2"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#0866FF] text-white font-bold text-xs flex items-center justify-center tabular-nums">
                      {step.step}
                    </div>
                    <h3 className="text-sm font-bold text-[#111111]">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                      {renderFormattedText(step.description)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Comparison or Data Table */}
            {section.table && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-[#FFFFFF]">
                <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-xs sm:text-sm tabular-nums">
                  {section.table.caption && (
                    <caption className="p-3 bg-[#F7F9FC] font-bold text-[#111111] text-left border-b border-[#E5E7EB]">
                      {section.table.caption}
                    </caption>
                  )}
                  <thead className="bg-[#F7F9FC] text-[#111111] font-semibold">
                    <tr>
                      {section.table.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-bold text-[#111111]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] bg-[#FFFFFF]">
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? 'bg-[#FFFFFF] hover:bg-[#F7F9FC]' : 'bg-[#F7F9FC]/60 hover:bg-[#F7F9FC]'}
                      >
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-[#374151] leading-relaxed">
                            {renderFormattedText(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Practical Scenario Box (Pure White Light-First Surface — NO Dark bg-slate-900) */}
            {section.practicalScenario && (
              <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0866FF]">
                  <BookOpen className="w-4 h-4" />
                  Practical Example: {section.practicalScenario.title}
                </div>
                <div className="space-y-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
                  <p>
                    <strong className="text-[#111111]">Scenario:</strong>{' '}
                    {renderFormattedText(section.practicalScenario.scenario)}
                  </p>
                  <p>
                    <strong className="text-[#111111]">Solution:</strong>{' '}
                    {renderFormattedText(section.practicalScenario.solution)}
                  </p>
                  <p className="p-3.5 rounded-xl bg-emerald-50/70 text-[#111111] border border-[#16A34A]/30">
                    <strong className="text-[#16A34A]">Outcome:</strong>{' '}
                    {renderFormattedText(section.practicalScenario.result)}
                  </p>
                </div>
              </div>
            )}

            {/* Original Educational Visual Comparison / Diagram */}
            {renderGuideSectionFigure(guide.slug, section.id)}
          </section>
        ))}

        {/* Key Takeaways Card */}
        <section className="p-6 sm:p-8 rounded-3xl bg-emerald-50/60 border border-[#16A34A]/30">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#111111] mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
            Key Takeaways
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
            {guide.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
                <span>{renderFormattedText(item)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Compact E-E-A-T Author Bio Box */}
        <section
          aria-label="About the author"
          className="p-6 sm:p-7 rounded-3xl bg-[#F7F9FC] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#0866FF] text-white font-extrabold text-base flex items-center justify-center shrink-0">
              AT
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-extrabold text-[#111111]">
                  Abdullah Tunio
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
                  · Founder &amp; Developer of Tooleora
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                Abdullah Tunio builds and maintains Tooleora’s catalog of {TOOLS.length} browser-based utilities and technical tutorials, focusing on client-side execution via HTML5 Canvas, Web Crypto, and local JavaScript so everyday file and calculation tasks run without server file uploads.
              </p>
            </div>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end gap-2.5 shrink-0">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] text-[#111111] font-bold text-xs transition-colors"
            >
              <span>About Tooleora</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="text-xs font-semibold text-[#0866FF] hover:underline"
            >
              Send Feedback →
            </Link>
          </div>
        </section>

        {/* AdSense Placement (After editorial article content & author bio, separated from tool cards) */}
        <AdSenseBanner key={guide.slug} className="my-10" />

        {/* Related Tools Internal Linking Cluster */}
        <section className="pt-10 border-t border-[#E5E7EB]">
          <div className="mb-6">
            <h2 className="text-xl font-extrabold text-[#111111] tracking-tight sm:text-2xl">
              Related Tools to Explore
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
              Complementary client-side utilities that connect directly with this workflow:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guide.relatedTools.map((relTool) => (
              <Link
                key={relTool.slug}
                to={relTool.path}
                className="group p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                      {relTool.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0866FF] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-[#374151] mt-1.5 leading-relaxed font-normal">
                    {relTool.context}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Category Connection Banner */}
        <section className="p-6 sm:p-8 rounded-3xl bg-[#F7F9FC] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-[#111111]">
              Browse More in {guide.categoryName}
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
              Explore the entire collection of browser-based utilities without file uploads.
            </p>
          </div>
          <Link
            to={guide.categoryPath}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
          >
            <span>View All {guide.categoryName}</span>
            <ChevronRight className="w-4 h-4 text-white" />
          </Link>
        </section>

        {/* Other Guides Discovery */}
        {otherGuides.length > 0 && (
          <section className="pt-10 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-extrabold text-[#111111]">
                More Practical Guides
              </h2>
              <Link
                to="/guides"
                className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline flex items-center gap-1 group"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherGuides.map((og) => (
                <Link
                  key={og.slug}
                  to={`/guides/${og.slug}`}
                  className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
                      {og.categoryName}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#111111] mt-2 line-clamp-2">
                      {og.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#374151] mt-3 font-medium">
                    <Clock className="w-3 h-3" />
                    <span>{og.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Footer Return Link */}
      <div className="mt-12 pt-6 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#374151]">
        <Link
          to="/guides"
          className="inline-flex items-center gap-1.5 text-[#0866FF] hover:underline font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Guides Directory
        </Link>
        <Link
          to="/"
          className="hover:text-[#0866FF] transition-colors"
        >
          Tooleora Homepage
        </Link>
      </div>
    </div>
  );
}
