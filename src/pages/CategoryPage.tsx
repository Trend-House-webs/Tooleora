import React, { useState } from 'react';
import { Search, CheckCircle2, ArrowRight, Layers, GraduationCap, Wrench, Image as ImageIcon, FileText, BookOpen, Clock } from 'lucide-react';
import { getCategoryBySlug, TOOLS } from '../data/tools';
import { getGuidesByCategory } from '../data/guides';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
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
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <SEO
          title="Category Not Found — Tooleora"
          description="The category you requested does not exist on Tooleora."
          canonicalPath={`/category/${categorySlug}`}
          noindex={true}
        />
        <h1 className="text-2xl font-bold text-slate-900">Category Not Found</h1>
        <p className="text-slate-500 mt-2">The category you requested does not exist.</p>
        <div className="mt-6">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
          >
            Browse All Tools
          </Link>
        </div>
      </div>
    );
  }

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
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

      {/* Header with clear single H1 */}
      <div className="pb-6 border-b border-[#E5EAF2]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
              <span>Directory</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{baseCategoryTools.length} Free Browser Tools</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {category.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-normal">
              {category.description}
            </p>
          </div>

          {/* Filter input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Search ${category.title}...`}
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E5EAF2] rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              aria-label={`Search ${category.title}`}
            />
          </div>
        </div>

        {/* Distinct purpose banner and sub-tabs for student-utility */}
        {category.id === 'student-utility' && (
          <div className="mt-6 pt-6 border-t border-[#E5EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E5EAF2] rounded-2xl shadow-2xs" role="tablist">
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'all'}
                onClick={() => setStudentUtilityTab('all')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  studentUtilityTab === 'all'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                All Productivity ({baseCategoryTools.length})
              </button>
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'student'}
                onClick={() => setStudentUtilityTab('student')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  studentUtilityTab === 'student'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Academic Solvers ({studentCount})
              </button>
              <button
                role="tab"
                aria-selected={studentUtilityTab === 'utility'}
                onClick={() => setStudentUtilityTab('utility')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  studentUtilityTab === 'utility'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Daily Utilities ({utilityCount})
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>Dedicated sections:</span>
              <Link
                to="/category/student-tools"
                className="text-blue-600 hover:underline font-bold flex items-center gap-1"
              >
                Student Tools <ArrowRight className="w-3 h-3" />
              </Link>
              <span>·</span>
              <Link
                to="/category/utility-tools"
                className="text-blue-600 hover:underline font-bold flex items-center gap-1"
              >
                Daily Utilities <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Visible Category Introduction & Capabilities */}
      {(category.introParagraph || (category.highlights && category.highlights.length > 0)) && (
        <div className="bg-white rounded-3xl border border-[#E5EAF2] p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5">
          {category.introParagraph && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              {category.introParagraph}
            </p>
          )}

          {category.highlights && category.highlights.length > 0 && (
            <div className="pt-4 border-t border-[#E5EAF2]">
              <h2 className="text-2xs sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Key Capabilities in this Suite
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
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
        <div className="bg-white rounded-3xl border border-[#E5EAF2] p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-6">
          <div>
            <div className="text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Category Guide
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Tool Types & Selection Guide
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-normal">
              Understand which utilities belong in this collection and when to choose each tool for your task.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {category.toolTypes.map((type, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    <span>{type.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {type.description}
                  </p>
                  <div className="p-3 bg-white rounded-xl border border-[#E5EAF2] text-xs text-slate-700 leading-relaxed font-normal">
                    <strong className="text-slate-900 font-bold block mb-0.5">When to choose:</strong>
                    <span>{type.whenToChoose}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5EAF2]">
                  <span className="text-2xs uppercase tracking-wider font-bold text-slate-500 block mb-1.5">
                    Included tools:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {type.toolSlugs.map((slug) => {
                      const t = TOOLS.find((item) => item.slug === slug);
                      if (!t) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/tools/${slug}`}
                          className="px-2.5 py-1 text-2xs sm:text-xs font-medium text-slate-700 bg-white hover:bg-blue-50 hover:text-blue-600 border border-[#E5EAF2] rounded-lg transition-colors cursor-pointer"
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

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-slate-500 bg-white rounded-3xl border border-[#E5EAF2] p-8">
          <p className="text-base font-bold text-slate-800">No tools found matching "{filterQuery}"</p>
          <p className="text-xs text-slate-500 mt-1">Try another search keyword or clear your filter.</p>
          <button
            onClick={() => setFilterQuery('')}
            className="mt-4 px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* AdSense Placement (Between Tools and Guides/Educational sections) */}
      <AdSenseBanner className="my-8" />

      {/* Helpful Guides for Category */}
      {categoryGuides.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#E5EAF2] p-8 sm:p-10 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5EAF2]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Helpful Guides & Tutorials</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight sm:text-2xl">
                Practical Guides for {category.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal">
                Step-by-step walk-throughs and format comparisons to help you get the best results.
              </p>
            </div>
            <Link
              to="/guides"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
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
                className="group p-5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-[0_4px_16px_rgba(37,99,235,0.06)] hover:-translate-y-0.5 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-2xs text-slate-500 mb-2">
                    <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{g.categoryName}</span>
                    <span className="flex items-center gap-1 font-medium text-slate-500">
                      <Clock className="w-3 h-3" />
                      {g.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed font-normal">
                    {g.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5EAF2] flex items-center justify-between text-xs text-blue-600 font-bold group-hover:text-blue-700">
                  <span>Read Tutorial</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Which Tool Should You Use? Comparison Table */}
      {category.comparisonTable && category.comparisonTable.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#E5EAF2] p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5">
          <div>
            <div className="text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Side-by-Side Comparison
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Which Tool Should You Use in {category.title}?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal">
              Compare primary use cases, supported inputs, and output formats to pick the right browser utility immediately.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E5EAF2]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-50 border-b border-[#E5EAF2] text-slate-700 font-bold">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Recommended Tool</th>
                  <th className="py-3 px-4">Best For (Task / Primary Intent)</th>
                  <th className="py-3 px-4">Why Choose This Tool</th>
                  <th className="py-3 px-4">Output Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {category.comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-bold whitespace-nowrap">
                      <Link
                        to={`/tools/${row.toolSlug}`}
                        className="text-blue-600 hover:text-blue-800 underline decoration-blue-200 underline-offset-2"
                      >
                        {row.recommendedTool}
                      </Link>
                    </td>
                    <td className="py-3 px-4 leading-relaxed">{row.task}</td>
                    <td className="py-3 px-4 leading-relaxed">{row.whyChoose}</td>
                    <td className="py-3 px-4 leading-relaxed">{row.outputFormat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Practical Multi-Step Workflows */}
      {category.workflows && category.workflows.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#E5EAF2] p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5">
          <div>
            <div className="text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Common Workflows
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Practical Multi-Tool Workflows in {category.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal">
              Follow these sequential recipes when a task requires combining two or more client-side utilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {category.workflows.map((wf, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-2xs font-bold uppercase tracking-wider">
                    Workflow {idx + 1}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {wf.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {wf.scenario}
                  </p>
                </div>
                <ol className="space-y-1.5 pt-2 border-t border-[#E5EAF2] text-xs text-slate-700 list-decimal list-inside">
                  {wf.steps.map((stepText, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {stepText}
                    </li>
                  ))}
                </ol>
                {wf.toolSlugs && wf.toolSlugs.length > 0 && (
                  <div className="pt-2 border-t border-[#E5EAF2] flex flex-wrap gap-1.5">
                    {wf.toolSlugs.map((slug) => {
                      const t = TOOLS.find((item) => item.slug === slug);
                      if (!t) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/tools/${slug}`}
                          className="px-2 py-0.5 text-2xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
                        >
                          {t.name}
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

      {/* Helpful Category Q&As (Clean Semantic HTML without retired FAQPage JSON-LD) */}
      {category.faq && category.faq.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#E5EAF2] p-6 sm:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5">
          <div>
            <div className="text-2xs sm:text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Questions &amp; Answers
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions About {category.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.faq.map((q, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  {q.question}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {q.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Category Cross-Links for Site Hierarchy */}
      <section className="bg-white rounded-3xl border border-[#E5EAF2] p-8 sm:p-10 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mb-1">
          Explore Other Tooleora Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {category.id !== 'image' && (
            <Link
              to="/category/image-tools"
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm group-hover:text-blue-600">
                <ImageIcon className="w-4 h-4 text-blue-600" />
                <span>Image Tools</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 font-normal">
                Compress, resize, convert, and edit photos directly in your browser.
              </p>
            </Link>
          )}

          {category.id !== 'pdf' && (
            <Link
              to="/category/pdf-tools"
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm group-hover:text-blue-600">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>PDF Tools</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 font-normal">
                Merge, split, rotate, convert, and inspect PDF files without uploads.
              </p>
            </Link>
          )}

          {category.id !== 'student' && (
            <Link
              to="/category/student-tools"
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm group-hover:text-blue-600">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Student Tools</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 font-normal">
                CGPA, weighted grades, fractions, ratios, and academic study timers.
              </p>
            </Link>
          )}

          {category.id !== 'utility' && (
            <Link
              to="/category/utility-tools"
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm group-hover:text-blue-600">
                <Wrench className="w-4 h-4 text-blue-600" />
                <span>Daily Utilities</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 font-normal">
                UUIDs, Unix timestamps, JSON formatters, text cleaners, and encoders.
              </p>
            </Link>
          )}

          {category.id !== 'student-utility' && (
            <Link
              to="/category/student-utility"
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF2] hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm group-hover:text-blue-600">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Productivity Hub</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 font-normal">
                Unified workspace combining academic solvers and daily productivity tools.
              </p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
