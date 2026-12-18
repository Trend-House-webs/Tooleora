import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { TOOLS, CATEGORIES } from '../data/tools';
import { GUIDES } from '../data/guides';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { GuideThumbnail } from '../components/illustrations/HomeIllustrations';
import { SITE_URL } from '../config/site';
import { Link } from '../context/RouterContext';

export function AllToolsPage() {
  const [filter, setFilter] = useState<'all' | 'image' | 'pdf' | 'student' | 'utility'>('all');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const qParam = new URLSearchParams(window.location.search).get('q');
      if (qParam !== null) {
        setSearch(qParam);
      }
    }
  }, []);

  const imageCount = TOOLS.filter((t) => t.category === 'image').length;
  const pdfCount = TOOLS.filter((t) => t.category === 'pdf').length;
  const studentCount = TOOLS.filter((t) => t.category === 'student').length;
  const utilityCount = TOOLS.filter((t) => t.category === 'utility').length;

  const filtered = TOOLS.filter((t) => {
    if (filter !== 'all' && t.category !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.slug.toLowerCase().includes(q)
    );
  });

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
        name: 'All Tools Directory',
        item: `${SITE_URL}/tools`,
      },
    ],
  };

  return (
    <div className="bg-[#FFFFFF] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* SEO & Structured Data */}
      <SEO
        title="All Online Tools — Browse the Directory | Tooleora"
        description="Find the right Tooleora utility by browsing image editors, PDF tools, academic calculators, text utilities, and developer tools in one directory."
        canonicalPath="/tools"
        schema={breadcrumbSchema}
      />

      <Breadcrumbs items={[{ label: 'All Tools Directory' }]} />

      {/* Header & Directory Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5E7EB]">
        <div>
          <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-2">
            Complete Index · {TOOLS.length} Browser Utilities
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            All Online Tools Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#374151] mt-2 leading-relaxed max-w-2xl font-normal">
            Browse Tooleora&apos;s complete collection of {TOOLS.length} browser-based utilities in one place. Rather than guessing which utility handles your file or calculation, select a category tab or search by keyword to jump directly to the {imageCount} image editors, {pdfCount} PDF tools, {studentCount} academic calculators, and {utilityCount} text or developer utilities.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Category tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#F7F9FC] border border-[#E5E7EB] rounded-2xl overflow-x-auto" role="tablist">
            <button
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filter === 'all' ? 'bg-[#0866FF] text-white' : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
              }`}
            >
              All ({TOOLS.length})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'image'}
              onClick={() => setFilter('image')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filter === 'image' ? 'bg-[#0866FF] text-white' : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
              }`}
            >
              Image ({imageCount})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'pdf'}
              onClick={() => setFilter('pdf')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filter === 'pdf' ? 'bg-rose-600 text-white' : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
              }`}
            >
              PDF ({pdfCount})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'student'}
              onClick={() => setFilter('student')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filter === 'student' ? 'bg-violet-600 text-white' : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
              }`}
            >
              Student ({studentCount})
            </button>
            <button
              role="tab"
              aria-selected={filter === 'utility'}
              onClick={() => setFilter('utility')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filter === 'utility' ? 'bg-teal-600 text-white' : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
              }`}
            >
              Utility ({utilityCount})
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search all tools..."
              className="w-full min-h-[42px] pl-9 pr-3 py-2 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl text-xs sm:text-sm text-[#111111] placeholder:text-slate-400 focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15 transition-all"
              aria-label="Search all tools directory"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="directory-tools-heading">
        <h2 id="directory-tools-heading" className="sr-only">
          Available Browser Utilities
        </h2>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-[#374151] bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-8">
            <p className="text-base font-bold text-[#111111]">No tools found matching your criteria</p>
            <p className="text-xs text-[#374151] mt-1">Try resetting the search or category filter.</p>
          </div>
        )}
      </section>

      {/* Browse by Task Type */}
      <section className="bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
            Directory Overview
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#111111]">
            Browse by Task Type
          </h2>
          <p className="text-xs sm:text-sm text-[#374151] mt-1">
            Need a quick match? Narrow the directory by the kind of file, formula, or string you are preparing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Image Editing &amp; Optimization</h3>
            <p className="text-[#374151] leading-relaxed">
              Compress images, target specific KB sizes, resize by pixels or percentage, crop, rotate, flip, add text watermarks, check DPI, verify transparency, or inspect basic image properties.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">PDF Organization &amp; Conversion</h3>
            <p className="text-[#374151] leading-relaxed">
              Convert JPG, PNG, and other supported images into PDFs, merge documents, extract page ranges, rotate PDF pages, count pages, or view document metadata.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Academic &amp; Math Calculators</h3>
            <p className="text-[#374151] leading-relaxed">
              Work out GPA, CGPA, weighted course grades, percentages, percentage increases and decreases, fractions, ratios, averages, exam study schedules, and timer intervals.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Text, Developer &amp; Everyday Utilities</h3>
            <p className="text-[#374151] leading-relaxed">
              Count words and characters, change text case, remove extra spaces or duplicate lines, format JSON, encode Base64 or URLs, generate UUIDs, passwords, and QR codes, or check timestamps and units.
            </p>
          </div>
        </div>
      </section>

      {/* Category Hubs Navigation */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
              Dedicated Category Hubs
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] font-normal">
              Visit specialized category hubs for selection guides and focused workflows.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#374151]">
            {CATEGORIES.length} Category Hubs
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group p-4 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-[#0866FF] hover:-translate-y-0.5 transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <div className="font-bold text-xs sm:text-sm text-[#111111] group-hover:text-[#0866FF] transition-colors">
                    {cat.title}
                  </div>
                  <span className="text-xs font-bold text-[#0866FF] font-mono tabular-nums">
                    {cat.count}
                  </span>
                </div>
                <p className="text-xs text-[#374151] line-clamp-2 leading-relaxed font-normal">
                  {cat.description}
                </p>
              </div>
              <span className="text-xs font-bold text-[#0866FF] flex items-center gap-1 mt-4 group-hover:translate-x-0.5 transition-transform">
                Open Hub <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Practical Guides & Workflow Tutorials */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Step-by-Step Tutorials</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
              Practical Guides for Tooleora Workflows
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 font-normal">
              Learn how to get the cleanest compression, correct photo dimensions, and assemble documents.
            </p>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0866FF] hover:underline transition-colors shrink-0 group"
          >
            <span>All Guides & Tutorials</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              to={`/guides/${g.slug}`}
              className="group p-5 bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] hover:border-[#0866FF] hover:-translate-y-0.5 transition-all flex flex-col justify-between cursor-pointer"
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
                <p className="text-xs text-[#374151] mt-1.5 line-clamp-2 leading-relaxed font-normal">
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
    </div>
  );
}
