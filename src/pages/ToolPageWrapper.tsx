import React from 'react';
import { ToolItem } from '../types';
import { getToolBySlug, TOOLS } from '../data/tools';
import { getGuidesForTool } from '../data/guides';
import { getToolExtendedContent } from '../data/toolExtendedContent';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { SITE_URL, getCategoryOgImage, BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA } from '../config/site';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { renderFormattedText } from '../utils/formatRichText';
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
      <SEO
        title={tool.metaTitle || `${tool.name} | Tooleora`}
        description={tool.metaDescription || tool.description}
        canonicalPath={`/tools/${tool.slug}`}
        ogImage={getCategoryOgImage(tool.category)}
        schema={[softwareAppSchema, breadcrumbSchema]}
      />

      {/* Compact Tool Header: Breadcrumbs -> H1 -> Concise 1-Line Intro so workspace leads above the fold */}
      <section className="pt-4 sm:pt-6 pb-4 sm:pb-5 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-2.5 sm:mb-3">
            <Breadcrumbs
              items={[
                { label: categoryName, href: categoryHref },
                { label: tool.name },
              ]}
            />
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#111111] tracking-tight leading-[1.15]">
            {tool.h1 || tool.name}
          </h1>

          <p className="mt-1.5 text-sm sm:text-base text-[#374151] leading-relaxed max-w-3xl">
            {renderFormattedText(tool.detailedDescription || tool.description)}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 space-y-10 sm:space-y-12">
        {/* Primary Functional Workspace + Single Compact Privacy Bar */}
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
          <p className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-xs text-[#374151]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0" aria-hidden="true" />
            <span>Your files are processed locally in your browser.</span>
          </p>
        </section>

        {/* AEO Direct Answer Block */}
        {extended.directAnswer && (
          <section
            aria-labelledby="direct-answer-heading"
            className="bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8"
          >
            <h2 id="direct-answer-heading" className="text-lg sm:text-xl font-extrabold text-[#111111]">
              {extended.directAnswer.question}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#374151] leading-relaxed max-w-4xl">
              {extended.directAnswer.answer}
            </p>
          </section>
        )}

        {/* How to Use (4 Simple Steps) */}
        <ToolWorkflowSection
          tool={tool}
          renderedUsageGuide={renderFormattedText(
            tool.usageGuide || tool.detailedDescription || tool.description
          )}
          renderStepText={renderFormattedText}
        />

        {/* Practical Visual Demonstration / Worked Example */}
        <ToolPracticalDemo
          tool={tool}
          extended={extended}
          onJumpToWorkspace={scrollToWorkspace}
        />

        {/* Selective Sister-Tool Comparison Table */}
        {extended.comparisonTable && (
          <section
            aria-labelledby="tool-comparison-heading"
            className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-4"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
                Tool Comparison
              </span>
              <h2 id="tool-comparison-heading" className="text-xl font-extrabold text-[#111111]">
                {extended.comparisonTable.heading}
              </h2>
              {extended.comparisonTable.intro && (
                <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed max-w-3xl">
                  {extended.comparisonTable.intro}
                </p>
              )}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F7F9FC] border-b border-[#E5E7EB] text-[#111111]">
                    {extended.comparisonTable.columns.map((col, idx) => (
                      <th key={idx} scope="col" className="py-3 px-4 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {extended.comparisonTable.rows.map((row, rowIdx) => {
                    const isCurrent = row.toolSlug === tool.slug;
                    return (
                      <tr key={row.toolSlug || rowIdx} className={isCurrent ? 'bg-[#EFF5FF]/60' : 'bg-[#FFFFFF]'}>
                        <td className="py-3 px-4 font-bold text-[#111111] whitespace-nowrap">
                          {isCurrent || !row.toolSlug ? (
                            <span>{isCurrent ? `${row.label} (Current)` : row.label}</span>
                          ) : (
                            <Link to={`/tools/${row.toolSlug}`} className="text-[#0866FF] hover:underline">
                              {row.label}
                            </Link>
                          )}
                        </td>
                        {row.values.map((val, valIdx) => (
                          <td key={valIdx} className="py-3 px-4 text-[#374151]">
                            {val}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Practical Tips, Limits, Methodology & <details> FAQs */}
        <ToolInsightsAndFaq
          tool={tool}
          extended={extended}
          renderFormattedText={renderFormattedText}
        />

        {/* Non-intrusive AdSense Placement strictly AFTER How to Use, Methodology & FAQs */}
        <AdSenseBanner key={tool.slug} className="my-6" />

        {/* Contextual Tutorial Guides Link Block */}
        {relatedGuides.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0866FF] shrink-0" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                  Step-by-Step Guides for {tool.name}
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
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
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
