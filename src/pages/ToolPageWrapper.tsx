import React from 'react';
import { ToolItem } from '../types';
import { getToolBySlug, TOOLS } from '../data/tools';
import { getGuidesForTool } from '../data/guides';
import { getToolExtendedContent } from '../data/toolExtendedContent';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { ArrowRight, BookOpen, ShieldCheck, Sliders, Zap } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { SITE_URL, getCategoryOgImage, BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA } from '../config/site';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { renderFormattedText } from '../utils/formatRichText';
import { ToolHeroIllustration } from '../components/tool-showcase/ToolHeroIllustration';
import { ToolWorkflowSection } from '../components/tool-showcase/ToolWorkflowSection';
import { ToolPracticalDemo } from '../components/tool-showcase/ToolPracticalDemo';
import { ToolInsightsAndFaq } from '../components/tool-showcase/ToolInsightsAndFaq';

function getToolFeatureList(tool: ToolItem): string[] {
  const derived: string[] = [
    ...(tool.features || []),
    ...(tool.howToUse ? tool.howToUse.map((s) => s.title) : []),
    ...(tool.methodologySection ? tool.methodologySection.items.map((i) => i.title) : []),
  ].filter(Boolean);
  const unique = Array.from(new Set(derived));
  if (unique.length >= 3) {
    return unique.slice(0, 5);
  }
  return [
    ...unique,
    `Browser-local ${tool.name} execution`,
    'No server file uploads and no account required',
    'Direct calculation and local download support',
  ].slice(0, 5);
}

interface ToolPageWrapperProps {
  tool: ToolItem;
  WorkspaceComponent?: React.ComponentType<any>;
  CompressorPageComponent?: React.ComponentType<any>;
}

export function ToolPageWrapper({
  tool,
  WorkspaceComponent,
  CompressorPageComponent,
}: ToolPageWrapperProps) {
  const getCategoryDetails = () => {
    switch (tool.category) {
      case 'image':
        return { name: 'Image Tools', href: '/category/image-tools' };
      case 'pdf':
        return { name: 'PDF Tools', href: '/category/pdf-tools' };
      case 'student':
        return { name: 'Student & Academic Tools', href: '/category/student-tools' };
      case 'utility':
        return { name: 'Daily & Text Utilities', href: '/category/utility-tools' };
      default:
        return { name: 'Productivity Hub', href: '/category/student-utility' };
    }
  };

  const { name: categoryName, href: categoryHref } = getCategoryDetails();

  const renderWorkspace = () => {
    if (WorkspaceComponent) {
      return <WorkspaceComponent />;
    }
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <div className="w-7 h-7 border-3 border-[#0866FF] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm font-semibold text-slate-800">Loading {tool.name} workspace...</p>
      </div>
    );
  };


  const explicitRelated = (tool.relatedSlugs || [])
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolItem => Boolean(t));

  // Guarantee 4 sibling tools by filling with other tools from the same category
  const fallbackRelated = TOOLS.filter(
    (t) => t.category === tool.category && t.slug !== tool.slug && !explicitRelated.some((er) => er.slug === t.slug)
  );

  const relatedTools = [...explicitRelated, ...fallbackRelated].slice(0, 4);
  const relatedGuides = getGuidesForTool(tool.slug);
  const extended = getToolExtendedContent(tool);

  const scrollToWorkspace = () => {
    if (typeof document !== 'undefined') {
      document.getElementById('tool-workspace')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Schema.org WebApplication + SoftwareApplication specification
  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    description: tool.detailedDescription || tool.description,
    applicationCategory:
      tool.category === 'image'
        ? 'MultimediaApplication'
        : tool.category === 'student'
        ? 'EducationalApplication'
        : 'UtilitiesApplication',
    operatingSystem: 'Web Browser',
    isAccessibleForFree: true,
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    featureList: getToolFeatureList(tool),
    author: FOUNDER_PERSON_SCHEMA,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Tooleora',
      url: `${SITE_URL}/`,
      sameAs: [...BRAND_SAME_AS],
    },
    sameAs: [...BRAND_SAME_AS],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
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
        name: categoryName,
        item: `${SITE_URL}${categoryHref}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: `${SITE_URL}/tools/${tool.slug}`,
      },
    ],
  };

  if (tool.slug === 'image-compressor') {
    if (CompressorPageComponent) {
      return (
        <CompressorPageComponent
          tool={tool}
          relatedTools={relatedTools}
          relatedGuides={relatedGuides}
          schemas={[softwareAppSchema, breadcrumbSchema]}
          workspaceNode={renderWorkspace()}
        />
      );
    }
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full min-h-[300px] flex flex-col items-center justify-center p-8 bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB]">
          <div className="w-9 h-9 border-3 border-[#0866FF] border-t-transparent rounded-full animate-spin mb-3" />
          <span className="text-sm font-semibold text-[#111111]">Loading Image Compressor...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] pb-16">
      {/* Dynamic SEO Tags & Structured Data */}
      <SEO
        title={tool.metaTitle || `${tool.name} | Tooleora`}
        description={tool.metaDescription || tool.description}
        canonicalPath={`/tools/${tool.slug}`}
        ogImage={getCategoryOgImage(tool.category)}
        schema={[softwareAppSchema, breadcrumbSchema]}
      />

      {/* Section 1: Pure-White Two-Column Tool Hero (compact above-the-fold flow on mobile) */}
      <section className="pt-4 sm:pt-8 lg:pt-10 pb-5 sm:pb-8 lg:pb-12 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-3 sm:mb-5">
            <Breadcrumbs
              items={[
                { label: categoryName, href: categoryHref },
                { label: tool.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-3 sm:space-y-4 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0866FF]">
                <Link to={categoryHref} className="hover:underline">
                  {categoryName}
                </Link>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-[#374151] font-semibold">{extended.heroTag}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#111111] tracking-tight leading-[1.12]">
                {tool.h1 || tool.name}
              </h1>

              <p className="text-sm sm:text-base text-[#374151] leading-relaxed max-w-xl">
                {renderFormattedText(tool.detailedDescription || tool.description)}
              </p>

              {/* 3 Concise Capability Indicators (shown on tablet/desktop to keep mobile workspace above the fold) */}
              <div className="hidden sm:grid sm:grid-cols-3 gap-3.5 pt-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">
                      {extended.heroBenefits[0].title}
                    </div>
                    <div className="text-[11px] text-[#374151]">
                      {extended.heroBenefits[0].subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">
                      {extended.heroBenefits[1].title}
                    </div>
                    <div className="text-[11px] text-[#374151]">
                      {extended.heroBenefits[1].subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                    <Sliders className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-[#111111]">
                      {extended.heroBenefits[2].title}
                    </div>
                    <div className="text-[11px] text-[#374151]">
                      {extended.heroBenefits[2].subtitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-6 min-w-0">
              <ToolHeroIllustration
                tool={tool}
                extended={extended}
                onJumpToWorkspace={scrollToWorkspace}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-10 sm:space-y-14">
        {/* Section 2: Primary Tool Workspace (Preserves exact aria-label invariants) */}
        <section
          id="tool-workspace"
          className="min-w-0"
          aria-label={
            tool.slug === 'fraction-calculator'
              ? 'Fraction Calculator with Steps Workspace'
              : `${tool.name} Workspace`
          }
        >
          {renderWorkspace()}
        </section>

        {/* Section 3: Visual 4-Step Workflow + Compact Tool Preview Card */}
        <ToolWorkflowSection
          tool={tool}
          extended={extended}
          renderedUsageGuide={renderFormattedText(
            tool.usageGuide || tool.detailedDescription || tool.description
          )}
          renderStepText={renderFormattedText}
          onJumpToWorkspace={scrollToWorkspace}
        />

        {/* Section 4: Tailored Practical Visual Demonstration */}
        <ToolPracticalDemo
          tool={tool}
          extended={extended}
          onJumpToWorkspace={scrollToWorkspace}
        />

        {/* Sections 5–7: Best Settings, Perfect For, Methodology, Limitations, Quick Fixes & <details> FAQs */}
        <ToolInsightsAndFaq
          tool={tool}
          extended={extended}
          renderFormattedText={renderFormattedText}
        />

        {/* Non-intrusive Ad Placement strictly AFTER How to Use, Methodology & FAQs */}
        <AdSenseBanner className="my-6" />

        {/* Contextual Tutorial Guides Link Block */}
        {relatedGuides.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0866FF] shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                  Step-by-Step Guides for {tool.name}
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
          <section className="pt-6 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111] tracking-tight sm:text-2xl">
                  Related Free Tools
                </h2>
                <p className="text-xs sm:text-sm text-[#374151] mt-1">
                  Explore more browser-based tools in{' '}
                  <Link
                    to={categoryHref}
                    className="font-semibold text-[#0866FF] hover:underline"
                  >
                    {categoryName}
                  </Link>{' '}
                  or browse all {TOOLS.length}{' '}
                  <Link
                    to="/tools"
                    className="font-semibold text-[#0866FF] hover:underline"
                  >
                    browser tools
                  </Link>
                  .
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to={categoryHref}
                  className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline flex items-center gap-1 group"
                >
                  <span>All {categoryName}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/tools"
                  className="text-xs sm:text-sm font-semibold text-[#374151] hover:text-[#111111] flex items-center gap-1"
                >
                  <span>All {TOOLS.length} Tools</span>
                </Link>
              </div>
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


