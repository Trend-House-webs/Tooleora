import React, { useState } from 'react';
import {
  Search,
  Shield,
  Zap,
  Sparkles,
  UserX,
  ArrowRight,
  Image as ImageIcon,
  GraduationCap,
  FileText,
  Wrench,
  Layers,
  BookOpen,
  Clock,
  Lock,
  CheckCircle2,
  X,
} from 'lucide-react';
import { TOOLS, POPULAR_TOOLS, IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS } from '../data/tools';
import { GUIDES } from '../data/guides';
import { ToolCard } from '../components/common/ToolCard';
import { SEO } from '../components/common/SEO';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { Link, useRouter } from '../context/RouterContext';
import { SITE_DESCRIPTION, SITE_URL, BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA } from '../config/site';
import {
  HeroWorkflowIllustration,
  CategoryIllustration,
  GuideThumbnail,
} from '../components/illustrations/HomeIllustrations';
import { getCategoryTheme } from '../config/designTokens';

interface HomePageProps {
  onOpenSearchModal: () => void;
}

export function HomePage({ onOpenSearchModal }: HomePageProps) {
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<'all' | 'image' | 'pdf' | 'student' | 'utility'>('all');
  const [heroSearch, setHeroSearch] = useState('');
  const [catalogFilter, setCatalogFilter] = useState('');
  const { navigate } = useRouter();

  const popularTools = POPULAR_TOOLS.slice(0, 8);
  const popularToolIds = new Set(popularTools.map((t) => t.id));

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroSearch.trim()) {
      onOpenSearchModal();
      return;
    }
    const query = heroSearch.toLowerCase().trim();
    const matched = TOOLS.find(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.slug.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
    if (matched) {
      navigate(`/tools/${matched.slug}`);
    } else {
      onOpenSearchModal();
    }
  };

  const normalizedFilter = catalogFilter.trim().toLowerCase();
  const baseCategoryPool =
    selectedCategoryTab === 'all'
      ? normalizedFilter
        ? TOOLS
        : TOOLS.filter((t) => !popularToolIds.has(t.id))
      : selectedCategoryTab === 'image'
      ? IMAGE_TOOLS
      : selectedCategoryTab === 'pdf'
      ? PDF_TOOLS
      : selectedCategoryTab === 'student'
      ? STUDENT_TOOLS
      : UTILITY_TOOLS;

  const displayedCategoryTools = normalizedFilter
    ? baseCategoryPool.filter(
        (t) =>
          t.name.toLowerCase().includes(normalizedFilter) ||
          t.description.toLowerCase().includes(normalizedFilter) ||
          t.slug.toLowerCase().includes(normalizedFilter)
      )
    : selectedCategoryTab === 'all'
    ? baseCategoryPool.slice(0, 9)
    : baseCategoryPool;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Tooleora',
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/tools?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Tooleora',
    url: `${SITE_URL}/`,
    email: 'contact@tooleora.online',
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/apple-touch-icon.png`,
      contentUrl: `${SITE_URL}/apple-touch-icon.png`,
      width: 180,
      height: 180,
      caption: 'Tooleora',
    },
    image: `${SITE_URL}/og-image.png`,
    description: `Tooleora provides ${TOOLS.length} fast, free client-side browser utilities for images, PDFs, academic calculations, and developer workflows.`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'contact@tooleora.online',
      url: `${SITE_URL}/contact`,
    },
    founder: FOUNDER_PERSON_SCHEMA,
    sameAs: [...BRAND_SAME_AS],
  };

  const categoryCards = [
    {
      key: 'image' as const,
      title: 'Image Tools',
      href: '/category/image-tools',
      count: IMAGE_TOOLS.length,
      summary: 'Compress, resize, crop, convert formats, and inspect DPI in browser memory.',
      icon: ImageIcon,
    },
    {
      key: 'pdf' as const,
      title: 'PDF Tools',
      href: '/category/pdf-tools',
      count: PDF_TOOLS.length,
      summary: 'Merge, split, rotate pages, inspect counts, and compile images into PDF.',
      icon: FileText,
    },
    {
      key: 'student' as const,
      title: 'Student Tools',
      href: '/category/student-tools',
      count: STUDENT_TOOLS.length,
      summary: 'Compute semester GPA, CGPA, weighted grades, fractions, and study sessions.',
      icon: GraduationCap,
    },
    {
      key: 'utility' as const,
      title: 'Daily Utilities',
      href: '/category/utility-tools',
      count: UTILITY_TOOLS.length,
      summary: 'Format JSON, encode Base64/URLs, generate UUIDs, passwords, and QR codes.',
      icon: Wrench,
    },
  ];

  return (
    <div className="bg-[#FFFFFF] space-y-16 sm:space-y-20 lg:space-y-24 pb-16">
      <SEO
        title="Free Online Tools & Calculators | Tooleora"
        description={SITE_DESCRIPTION}
        canonicalPath="/"
        schema={[websiteSchema, organizationSchema]}
      />

      {/* 1. Asymmetric Two-Column Hero on Pure White Canvas */}
      <section className="relative pt-8 sm:pt-12 lg:pt-14 pb-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Editorial Column */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0866FF]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{TOOLS.length} Free Browser Tools · Runs Locally · No Account Required</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111111] tracking-tight leading-[1.09]">
                Free Online Tools for{' '}
                <span className="text-[#0866FF]">Everyday Tasks</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-[#374151] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                A photo that exceeds an upload limit, a PDF with pages in the wrong order, or a calculation you need to double-check — small tasks should not require complicated software. Tooleora brings together practical image editors, PDF utilities, academic calculators, and text tools in one place so you can work directly in your browser.
              </p>

              {/* Hero Search Workspace */}
              <div className="max-w-xl mx-auto lg:mx-0 pt-1 space-y-3">
                <form
                  onSubmit={handleHeroSubmit}
                  className="relative flex items-center shadow-[0_8px_24px_rgba(17,17,17,0.05)] rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] focus-within:border-[#0866FF] focus-within:ring-4 focus-within:ring-[#0866FF]/15 transition-all p-1.5"
                >
                  <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={`Search ${TOOLS.length} tools (e.g. Image Compressor, Merge PDF, GPA, JSON)...`}
                    className="w-full py-2.5 px-3 min-h-[44px] text-xs sm:text-sm text-[#111111] placeholder:text-slate-400 bg-transparent focus:outline-hidden"
                    aria-label="Search tools"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[44px] bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-4 h-4 hidden sm:inline" />
                  </button>
                </form>

                {/* Quick launch */}
                <div className="flex items-center justify-center lg:justify-start flex-wrap gap-x-2.5 gap-y-1.5 text-xs text-[#374151]">
                  <span className="font-semibold text-[#111111]">Quick launch:</span>
                  <Link
                    to="/tools/image-compressor"
                    className="text-[#111111] hover:text-[#0866FF] underline decoration-slate-300 hover:decoration-[#0866FF] transition-colors"
                  >
                    Image Compressor
                  </Link>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <Link
                    to="/tools/merge-pdf"
                    className="text-[#111111] hover:text-[#0866FF] underline decoration-slate-300 hover:decoration-[#0866FF] transition-colors"
                  >
                    Merge PDF
                  </Link>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <Link
                    to="/tools/word-counter"
                    className="text-[#111111] hover:text-[#0866FF] underline decoration-slate-300 hover:decoration-[#0866FF] transition-colors"
                  >
                    Word Counter
                  </Link>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <Link
                    to="/tools/percentage-calculator"
                    className="text-[#111111] hover:text-[#0866FF] underline decoration-slate-300 hover:decoration-[#0866FF] transition-colors"
                  >
                    Percentage Calculator
                  </Link>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <Link
                    to="/tools/gpa-calculator"
                    className="text-[#111111] hover:text-[#0866FF] underline decoration-slate-300 hover:decoration-[#0866FF] transition-colors"
                  >
                    GPA Calculator
                  </Link>
                </div>
              </div>

              {/* Clean benefit strip */}
              <div className="pt-2 text-xs text-[#374151] font-medium flex items-center justify-center lg:justify-start flex-wrap gap-x-4 gap-y-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0866FF]" />
                  Free to use
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="flex items-center gap-1.5">
                  <UserX className="w-4 h-4 text-[#374151]" />
                  No sign-up required
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#D97706]" />
                  In-browser processing
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#16A34A]" />
                  Zero server file uploads
                </span>
              </div>
            </div>

            {/* Hero Visual Showcase Column */}
            <div className="lg:col-span-5">
              <HeroWorkflowIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* What Would You Like to Do? Task Guidance Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#E5E7EB]">
          <div>
            <span className="text-xs font-bold text-[#0866FF] uppercase tracking-wider">
              Task Workflows
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight mt-0.5">
              What Would You Like to Do?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#374151]">
            Choose the right category for your file, formula, or text workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/category/image-tools"
            className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-[#0866FF] transition-all space-y-1.5"
          >
            <h3 className="text-sm font-bold text-[#111111]">Work with images</h3>
            <p className="text-xs text-[#374151] leading-relaxed">
              Prepare photographs for application forms, adjust image dimensions, change file formats, or check whether a graphic contains transparent pixels.
            </p>
          </Link>
          <Link
            to="/category/pdf-tools"
            className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-rose-500 transition-all space-y-1.5"
          >
            <h3 className="text-sm font-bold text-[#111111]">Organize documents</h3>
            <p className="text-xs text-[#374151] leading-relaxed">
              Combine separate PDFs, extract the pages you need, correct sideways scans, or turn photographs into a single document.
            </p>
          </Link>
          <Link
            to="/category/student-tools"
            className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-violet-500 transition-all space-y-1.5"
          >
            <h3 className="text-sm font-bold text-[#111111]">Check your calculations</h3>
            <p className="text-xs text-[#374151] leading-relaxed">
              Work out semester grades, calculate needed exam scores, reduce ratios, simplify fractions, or solve percentage changes.
            </p>
          </Link>
          <Link
            to="/category/utility-tools"
            className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:bg-[#FFFFFF] hover:border-teal-500 transition-all space-y-1.5"
          >
            <h3 className="text-sm font-bold text-[#111111]">Clean and format text</h3>
            <p className="text-xs text-[#374151] leading-relaxed">
              Count words and reading time, clean pasted text, format JSON data, or convert Unix timestamps and units.
            </p>
          </Link>
        </div>
      </section>

      {/* 2. 4 Core Tool Category Showcases + Combined Productivity Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
          <div>
            <span className="text-xs font-bold text-[#0866FF] uppercase tracking-wider">
              Choose the Right Category
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111111] tracking-tight mt-0.5">
              4 Dedicated Tool Categories
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#374151]">
            Dedicated hubs for photo editing, PDF assembly, academic math, and daily utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {categoryCards.map((cat) => {
            const Icon = cat.icon;
            const themeTokens = getCategoryTheme(cat.key);
            return (
              <Link
                key={cat.key}
                to={cat.href}
                className={`group p-5 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] ${themeTokens.borderHoverClass} hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between cursor-pointer`}
              >
                <div>
                  <div className="mb-3.5 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-2.5">
                    <CategoryIllustration category={cat.key} />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${themeTokens.iconBoxClass} ${themeTokens.iconHoverClass}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <h3 className="font-bold text-sm sm:text-base text-[#111111]">
                        {cat.title}
                      </h3>
                    </div>
                    <span className={`text-xs font-mono font-bold tabular-nums ${themeTokens.accentTextClass}`}>
                      {cat.count}
                    </span>
                  </div>
                  <p className="text-xs text-[#374151] leading-relaxed">
                    {cat.summary}
                  </p>
                </div>

                <div className={`mt-4 pt-3 border-t border-[#E5E7EB] text-xs font-bold flex items-center justify-between ${themeTokens.accentTextClass}`}>
                  <span>Explore {cat.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Combined Productivity Hub Strip */}
        <Link
          to="/category/student-utility"
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-indigo-500 hover:bg-[#FFFFFF] transition-all cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-sm text-[#111111] group-hover:text-indigo-600 transition-colors">
                  Productivity Hub
                </span>
                <span className="text-xs font-medium text-indigo-600">
                  · Student + Utilities Combined ({STUDENT_TOOLS.length + UTILITY_TOOLS.length} Tools)
                </span>
              </div>
              <p className="text-xs text-[#374151] mt-0.5">
                Filter academic calculators and developer or text utilities side-by-side in one workspace.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 shrink-0">
            <span>Open Hub</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>
      </section>

      {/* 3. Popular Utilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6 pb-2.5 border-b border-[#E5E7EB]">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Most Used
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111111] tracking-tight">
              Popular Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-0.5 font-normal">
              High-frequency image, PDF, and academic utilities ready right now.
            </p>
          </div>

          <Link
            to="/tools"
            className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline transition-colors flex items-center gap-1 group whitespace-nowrap"
          >
            <span>All {TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} variant="compact" />
          ))}
        </div>
      </section>

      {/* 4. Interactive Tool Discovery Experience */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-3 border-b border-[#E5E7EB] gap-4">
          <div>
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Tool Discovery
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111111] tracking-tight">
              Explore by Category
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Inline Discovery Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={catalogFilter}
                onChange={(e) => setCatalogFilter(e.target.value)}
                placeholder="Filter visible tools..."
                aria-label="Filter tools by keyword"
                className="w-full sm:w-52 pl-9 pr-8 py-2 min-h-[40px] text-xs bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl text-[#111111] placeholder:text-slate-400 focus:outline-hidden focus:border-[#0866FF]"
              />
              {catalogFilter && (
                <button
                  type="button"
                  onClick={() => setCatalogFilter('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div
              className="flex items-center gap-1 p-1 bg-[#F7F9FC] border border-[#E5E7EB] rounded-2xl overflow-x-auto max-w-full"
              style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}
              role="tablist"
              aria-label="Filter tools by category"
            >
              {(
                [
                  { id: 'all', label: `All (${TOOLS.length})`, active: 'bg-[#0866FF] text-white' },
                  { id: 'image', label: `Image (${IMAGE_TOOLS.length})`, active: 'bg-[#0866FF] text-white' },
                  { id: 'pdf', label: `PDF (${PDF_TOOLS.length})`, active: 'bg-rose-600 text-white' },
                  { id: 'student', label: `Student (${STUDENT_TOOLS.length})`, active: 'bg-violet-600 text-white' },
                  { id: 'utility', label: `Utilities (${UTILITY_TOOLS.length})`, active: 'bg-teal-600 text-white' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategoryTab === tab.id}
                  onClick={() => setSelectedCategoryTab(tab.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategoryTab === tab.id
                      ? `${tab.active} shadow-xs`
                      : 'text-[#374151] hover:text-[#111111] hover:bg-[#FFFFFF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tools Grid */}
        {displayedCategoryTools.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-bold text-[#111111]">
              No tools matched "{catalogFilter}" in this category
            </p>
            <button
              type="button"
              onClick={() => {
                setCatalogFilter('');
                setSelectedCategoryTab('all');
              }}
              className="px-4 py-2 bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs font-bold rounded-xl cursor-pointer transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedCategoryTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}

        {/* Directory CTA when "All" tab is active and unfiltered */}
        {selectedCategoryTab === 'all' && !normalizedFilter && (
          <div className="mt-8 text-center bg-[#F7F9FC] border border-[#E5E7EB] rounded-2xl p-7 sm:p-9">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#111111] mb-2">
              Browse the Full Directory of {TOOLS.length} Tools
            </h3>
            <p className="text-xs sm:text-sm text-[#374151] max-w-xl mx-auto mb-5 leading-relaxed font-normal">
              Search and filter every Image, PDF, Academic, and Developer utility in one fast searchable index.
            </p>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#0866FF] hover:bg-[#0654D4] text-white font-bold text-xs sm:text-sm rounded-xl transition-colors"
            >
              <span>Explore All {TOOLS.length} Tools in Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </section>

      {/* 5. Why Tooleora? (Browser-Based Tools Without Friction) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] p-8 sm:p-12">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
              Browser-Based Tools Without Friction
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              Why Tooleora?
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-2 leading-relaxed font-normal">
              Tooleora tools run directly in your browser for everyday file edits, calculations, and text checks. Choose the specific tool for your task — from reducing a photograph to an exact file size limit to extracting a single page range from a multi-page PDF — without installing extra software or registering an account.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#111111]">Free Access</h3>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                All {TOOLS.length} utilities are free to use without paywalls, trial counters, or watermarks.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#111111]">Instant Browser Speed</h3>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                Processing runs directly on your device CPU and memory with zero remote upload latency.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#16A34A] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#111111]">Client-Side File Handling</h3>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                Images, PDFs, and text inputs stay in your browser session with zero server file uploads.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <UserX className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#111111]">Zero Sign-Up</h3>
              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                No email forms, password prompts, or verification barriers—open a tool and start immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Non-intrusive AdSense Placement (After Why Tooleora editorial section, before Guides) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseBanner className="my-0" />
      </div>

      {/* 6. Selected Practical Guides & Workflow Tutorials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-8 sm:p-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0866FF] uppercase tracking-wider mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Knowledge Base</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111111] tracking-tight">
                Practical Guides &amp; Workflow Tutorials
              </h2>
              <p className="text-xs sm:text-sm text-[#374151] mt-1 max-w-2xl leading-relaxed font-normal">
                Clear explanations of how image compression, file formats, PDF conversion, grading formulas, and JSON formatting work so you know which setting fits your task.
              </p>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0866FF] hover:underline transition-colors shrink-0 group"
            >
              <span>View All Guides &amp; Tutorials</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                    <span className="flex items-center gap-1 font-medium">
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
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
