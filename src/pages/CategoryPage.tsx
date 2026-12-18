import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowRight,
  Layers,
  GraduationCap,
  Wrench,
  Image as ImageIcon,
  FileText,
  BookOpen,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { getCategoryBySlug, TOOLS } from '../data/tools';
import { getGuidesByCategory } from '../data/guides';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { CategoryIllustration, GuideThumbnail } from '../components/illustrations/HomeIllustrations';
import { getCategoryTheme } from '../config/designTokens';
import { SITE_URL, getCategoryOgImage } from '../config/site';
import { Link } from '../context/RouterContext';

interface CategoryPageProps {
  categorySlug: string;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const category = getCategoryBySlug(categorySlug);
  const [filterQuery, setFilterQuery] = useState('');
  const [studentUtilityTab, setStudentUtilityTab] = useState<'all' | 'student' | 'utility'>('all');

  if (!category) {
    return (
      <div className="bg-[#FFFFFF] max-w-7xl mx-auto px-4 py-16 text-center">
        <SEO
          title="Category Not Found — Tooleora"
          description="The category you requested does not exist on Tooleora."
          canonicalPath={`/category/${categorySlug}`}
          noindex={true}
        />
        <h1 className="text-2xl font-bold text-[#111111]">Category Not Found</h1>
        <p className="text-[#374151] mt-2">The category you requested does not exist.</p>
        <div className="mt-6">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
          >
            Browse All Tools
          </Link>
        </div>
      </div>
    );
  }

  const theme = getCategoryTheme(category.id);

  // Get tools belonging to this category
  const baseCategoryTools = TOOLS.filter((t) =>
    category.id === 'student-utility'
      ? t.category === 'student' || t.category === 'utility' || t.category === 'student-utility'
      : t.category === category.id
  );

  // If on student-utility, allow sub-filtering by academic vs utility
  const categoryTools =
    category.id === 'student-utility' && studentUtilityTab !== 'all'
      ? baseCategoryTools.filter((t) => t.category === studentUtilityTab)
      : baseCategoryTools;

  const categoryGuides = getGuidesByCategory(category.slug);

  // Filter tools by search keyword
  const filteredTools = categoryTools.filter(
    (t) =>
      t.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const studentCount = baseCategoryTools.filter((t) => t.category === 'student').length;
  const utilityCount = baseCategoryTools.filter((t) => t.category === 'utility').length;

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.title} — Tooleora`,
    description: category.description,
    url: `${SITE_URL}/category/${category.slug}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: baseCategoryTools.map((t, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/tools/${t.slug}`,
        name: t.name,
      })),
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
        name: category.title,
        item: `${SITE_URL}/category/${category.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#FFFFFF] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* SEO & Structured Data */}
      <SEO
        title={category.metaTitle || `${category.title} — Free Online Utilities | Tooleora`}
        description={category.metaDescription || category.description}
        canonicalPath={`/category/${category.slug}`}
        ogImage={getCategoryOgImage(category.slug)}
        schema={[collectionSchema, breadcrumbSchema]}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: category.title }]} />

      {/* Two-Column Visual Category Hero */}
      <div className="pb-8 border-b border-[#E5E7EB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 min-w-0">
            <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${theme.accentTextClass}`}>
              <span>Category Hub</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono tabular-nums">{baseCategoryTools.length} Free Browser Tools</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#111111] tracking-tight leading-[1.1]">
              {category.h1 || category.title}
            </h1>

            <p className="text-xs sm:text-sm lg:text-base text-[#374151] leading-relaxed font-normal max-w-2xl">
              {category.description}
            </p>

            {/* Search filter input */}
            <div className="relative w-full sm:max-w-md pt-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder={`Filter ${category.title} (${baseCategoryTools.length} tools)...`}
                className="w-full pl-9 pr-3 py-2.5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-[#111111] placeholder:text-slate-400 focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15 transition-all"
                aria-label={`Search ${category.title}`}
              />
            </div>
          </div>

          {/* Bespoke Visual Preview Card */}
          <div className="lg:col-span-4 min-w-0">
            <div className="rounded-3xl bg-[#F7F9FC] border border-[#E5E7EB] p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#374151]">
                <span>Suite Architecture</span>
                <span className="font-mono text-[#16A34A]">Browser Local</span>
              </div>
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] p-4">
                <CategoryIllustration category={category.id} />
              </div>
              <div className="flex items-center justify-between text-xs text-[#374151] font-mono tabular-nums">
                <span>{baseCategoryTools.length} utilities active</span>
                <span>No server uploads</span>
              </div>
            </div>
          </div>
        </div>

        {/* Distinct purpose banner and sub-tabs for student-utility */}
        {category.id === 'student-utility' && (
          <div className="mt-6 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 p-1 bg-[#F7F9FC] border border-[#E5E7EB] rounded-2xl overflow-x-auto max-w-full" role="tablist">
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'all'}
                onClick={() => setStudentUtilityTab('all')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  studentUtilityTab === 'all'
                    ? 'bg-[#0866FF] text-white'
                    : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
                }`}
              >
                All Productivity ({baseCategoryTools.length})
              </button>
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'student'}
                onClick={() => setStudentUtilityTab('student')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  studentUtilityTab === 'student'
                    ? 'bg-[#0866FF] text-white'
                    : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
                }`}
              >
                Academic Solvers ({studentCount})
              </button>
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'utility'}
                onClick={() => setStudentUtilityTab('utility')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  studentUtilityTab === 'utility'
                    ? 'bg-[#0866FF] text-white'
                    : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
                }`}
              >
                Daily Utilities ({utilityCount})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#374151]">
              <span>Combined assignment, grade &amp; text hub · Narrow views:</span>
              <Link
                to="/category/student-tools"
                className="text-[#0866FF] hover:underline font-bold flex items-center gap-1"
              >
                Student Tools <ArrowRight className="w-3 h-3" />
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                to="/category/utility-tools"
                className="text-[#0866FF] hover:underline font-bold flex items-center gap-1"
              >
                Daily Utilities <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Tools Grid (Prominent right below header & filter) */}
      <section aria-labelledby="category-tools-heading">
        <h2 id="category-tools-heading" className="sr-only">
          {category.title} Tools
        </h2>
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-[#374151] bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-8">
            <p className="text-base font-bold text-[#111111]">No tools found matching "{filterQuery}"</p>
            <p className="text-xs text-[#374151] mt-1">Try another search keyword or clear your filter.</p>
            <button
              onClick={() => setFilterQuery('')}
              className="mt-4 px-4 py-2 text-xs font-bold text-white bg-[#0866FF] hover:bg-[#0654D4] rounded-xl transition-colors cursor-pointer"
            >
              Clear Filter
            </button>
          </div>
        )}
      </section>

      {/* Visible Category Introduction & Capabilities */}
      {(category.introParagraph || (category.highlights && category.highlights.length > 0)) && (
        <div className="bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          {category.introParagraph && (
            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
              {category.introParagraph}
            </p>
          )}

          {category.highlights && category.highlights.length > 0 && (
            <div className="pt-4 border-t border-[#E5E7EB]">
              <h2 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-3">
                Key Capabilities in this Suite
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151]">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Types of Tools & Selection Guide */}
      {category.toolTypes && category.toolTypes.length > 0 && (
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Category Guide
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Tool Types &amp; Selection Guide
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 leading-relaxed font-normal">
              Understand which utilities belong in this collection and when to choose each tool for your task.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {category.toolTypes.map((type, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-[#0866FF] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[#111111]">
                    {type.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                    {type.description}
                  </p>
                  <div className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E5E7EB] text-xs text-[#374151] leading-relaxed font-normal">
                    <strong className="text-[#111111] font-bold block mb-0.5">When to choose:</strong>
                    <span>{type.whenToChoose}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5E7EB]">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#374151] block mb-1.5">
                    Included tools:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {type.toolSlugs.map((slug) => {
                      const t = TOOLS.find((item) => item.slug === slug);
                      if (!t) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/tools/${slug}`}
                          className="text-xs font-semibold text-[#0866FF] hover:underline"
                        >
                          {t.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Which Tool Should You Use? Comparison Table */}
      {category.comparisonTable && category.comparisonTable.length > 0 && (
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Side-by-Side Comparison
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Which Tool Should You Use in {category.title}?
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
              Compare primary use cases, supported inputs, and output formats to pick the right browser utility immediately.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse tabular-nums">
              <thead className="bg-[#F7F9FC] border-b border-[#E5E7EB] text-[#111111] font-bold">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Recommended Tool</th>
                  <th className="py-3 px-4">Best For (Task / Primary Intent)</th>
                  <th className="py-3 px-4">Why Choose This Tool</th>
                  <th className="py-3 px-4">Output Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-[#374151]">
                {category.comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F7F9FC]">
                    <td className="py-3 px-4 font-bold whitespace-nowrap">
                      <Link
                        to={`/tools/${row.toolSlug}`}
                        className="text-[#0866FF] hover:underline"
                      >
                        {row.recommendedTool}
                      </Link>
                    </td>
                    <td className="py-3 px-4 leading-relaxed">{row.task}</td>
                    <td className="py-3 px-4 leading-relaxed">{row.whyChoose}</td>
                    <td className="py-3 px-4 leading-relaxed font-mono text-xs">{row.outputFormat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Practical Multi-Step Workflows */}
      {category.workflows && category.workflows.length > 0 && (
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Common Workflows
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Practical Multi-Tool Workflows in {category.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
              Follow these sequential recipes when a task requires combining two or more client-side utilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {category.workflows.map((wf, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
                    Workflow {idx + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#111111] leading-snug">
                    {wf.title}
                  </h3>
                  <p className="text-xs text-[#374151] leading-relaxed">
                    {wf.scenario}
                  </p>
                </div>
                <ol className="space-y-1.5 pt-2 border-t border-[#E5E7EB] text-xs text-[#374151] list-decimal list-inside">
                  {wf.steps.map((stepText, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {stepText}
                    </li>
                  ))}
                </ol>
                {wf.toolSlugs && wf.toolSlugs.length > 0 && (
                  <div className="pt-2 border-t border-[#E5E7EB] flex flex-wrap gap-2">
                    {wf.toolSlugs.map((slug) => {
                      const t = TOOLS.find((item) => item.slug === slug);
                      if (!t) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/tools/${slug}`}
                          className="text-xs font-semibold text-[#0866FF] hover:underline"
                        >
                          {t.name} →
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Helpful Guides for Category */}
      {categoryGuides.length > 0 && (
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-8 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Helpful Guides &amp; Tutorials</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#111111] tracking-tight sm:text-2xl">
                Practical Guides for {category.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
                Step-by-step walk-throughs and format comparisons to help you get the best results.
              </p>
            </div>
            <Link
              to="/guides"
              className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline flex items-center gap-1 group"
            >
              <span>All Guides</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryGuides.map((g) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className="group p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] hover:-translate-y-0.5 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <GuideThumbnail slug={g.slug} />
                  <div className="flex items-center justify-between text-xs text-[#374151] mb-2">
                    <span className="font-bold text-[#0866FF]">{g.categoryName}</span>
                    <span className="flex items-center gap-1 font-medium text-[#374151]">
                      <Clock className="w-3 h-3" />
                      {g.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors leading-snug">
                    {g.title}
                  </h3>
                  <p className="text-xs text-[#374151] mt-2 line-clamp-2 leading-relaxed font-normal">
                    {g.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#0866FF] font-bold">
                  <span>Read Tutorial</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Helpful Category Q&As (Clean Semantic <details> HTML without retired FAQPage JSON-LD) */}
      {category.faq && category.faq.length > 0 && (
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Questions &amp; Answers
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Frequently Asked Questions About {category.title}
            </h2>
          </div>

          <div className="space-y-2.5">
            {category.faq.map((q, idx) => (
              <details
                key={idx}
                className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] px-5 py-3.5 transition-colors"
              >
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-xs sm:text-sm font-bold text-[#111111]">
                  <span>{q.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {q.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Category Cross-Links for Site Hierarchy */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-8 sm:p-10 space-y-5">
        <h2 className="text-base sm:text-lg font-extrabold text-[#111111] mb-1">
          Explore Other Tooleora Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {category.id !== 'image' && (
            <Link
              to="/category/image-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-[#0866FF] transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-[#111111] font-bold text-sm group-hover:text-[#0866FF]">
                <ImageIcon className="w-4 h-4 text-[#0866FF]" />
                <span>Image Tools</span>
              </div>
              <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 font-normal">
                Compress, resize, convert, and edit photos directly in your browser.
              </p>
            </Link>
          )}

          {category.id !== 'pdf' && (
            <Link
              to="/category/pdf-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-rose-500 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-[#111111] font-bold text-sm group-hover:text-rose-600">
                <FileText className="w-4 h-4 text-rose-600" />
                <span>PDF Tools</span>
              </div>
              <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 font-normal">
                Merge, split, rotate, convert, and inspect PDF files without uploads.
              </p>
            </Link>
          )}

          {category.id !== 'student' && (
            <Link
              to="/category/student-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-violet-500 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-[#111111] font-bold text-sm group-hover:text-violet-600">
                <GraduationCap className="w-4 h-4 text-violet-600" />
                <span>Student Tools</span>
              </div>
              <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 font-normal">
                CGPA, weighted grades, fractions, ratios, and academic study timers.
              </p>
            </Link>
          )}

          {category.id !== 'utility' && (
            <Link
              to="/category/utility-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-teal-500 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-[#111111] font-bold text-sm group-hover:text-teal-600">
                <Wrench className="w-4 h-4 text-teal-600" />
                <span>Daily Utilities</span>
              </div>
              <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 font-normal">
                UUIDs, Unix timestamps, JSON formatters, text cleaners, and encoders.
              </p>
            </Link>
          )}

          {category.id !== 'student-utility' && (
            <Link
              to="/category/student-utility"
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-indigo-500 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-[#111111] font-bold text-sm group-hover:text-indigo-600">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Productivity Hub</span>
              </div>
              <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 font-normal">
                Unified workspace combining academic solvers and daily productivity tools.
              </p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
