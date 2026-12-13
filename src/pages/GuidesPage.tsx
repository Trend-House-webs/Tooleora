import React from 'react';
import { BookOpen, Clock, ArrowRight, ShieldCheck, Layers, Image as ImageIcon, FileText, GraduationCap, Wrench } from 'lucide-react';
import { GUIDES } from '../data/guides';
import { IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS } from '../data/tools';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEO } from '../components/common/SEO';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { GuideThumbnail } from '../components/illustrations/HomeIllustrations';
import { SITE_URL, OG_IMAGES } from '../config/site';
import { Link } from '../context/RouterContext';

export function GuidesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Practical Tool Tutorials & Guides | Tooleora',
    description:
      'Learn how image compression, file formats, PDF conversion, academic calculations, JSON formatting, and other everyday digital tasks work.',
    url: `${SITE_URL}/guides`,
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
    ],
  };

  return (
    <div className="bg-[#FFFFFF] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SEO
        title="Practical Tool Tutorials & Guides | Tooleora"
        description="Learn how image compression, file formats, PDF conversion, academic calculations, JSON formatting, and other everyday digital tasks work."
        canonicalPath="/guides"
        ogType="website"
        ogImage={OG_IMAGES.guides}
        schema={[collectionSchema, breadcrumbSchema]}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { label: 'Guides' },
          ]}
        />
      </div>

      {/* Header */}
      <div className="max-w-3xl mb-12 pb-6 border-b border-[#E5E7EB]">
        <div className="inline-flex items-center gap-2 text-[#0866FF] text-xs font-bold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Practical Knowledge Base · {GUIDES.length} In-Depth Tutorials</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Practical Tool Tutorials &amp; Guides
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
          Quick results are easier when you understand what happens behind the scenes. Tooleora&apos;s guides explain the practical differences between file formats, compression methods, PDF options, grading formulas, and developer encoding so you can pick the right approach immediately.
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#374151] mt-4 font-medium">
          <span className="flex items-center gap-1.5 text-[#111111]">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
            In-Browser Client-Side Workflows
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>No Server File Uploads</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Step-by-Step Comparison Tables &amp; Examples</span>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        {GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] hover:-translate-y-0.5 transition-all"
          >
            <div>
              <GuideThumbnail slug={guide.slug} />

              <div className="flex items-center justify-between gap-3 mb-3 text-xs">
                <Link
                  to={guide.categoryPath}
                  className="inline-flex items-center gap-1.5 font-bold text-[#0866FF] hover:underline transition-colors"
                >
                  {guide.categorySlug === 'image-tools' ? (
                    <ImageIcon className="w-3.5 h-3.5" />
                  ) : guide.categorySlug === 'pdf-tools' ? (
                    <FileText className="w-3.5 h-3.5" />
                  ) : guide.categorySlug === 'student-tools' ? (
                    <GraduationCap className="w-3.5 h-3.5" />
                  ) : (
                    <Wrench className="w-3.5 h-3.5" />
                  )}
                  <span>{guide.categoryName}</span>
                </Link>
                <span className="flex items-center gap-1 text-[#374151] font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{guide.readTime}</span>
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-[#111111] tracking-tight leading-snug">
                <Link
                  to={`/guides/${guide.slug}`}
                  className="hover:text-[#0866FF] transition-colors"
                >
                  {guide.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
                {guide.summary}
              </p>

              {/* Referenced tools */}
              <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="text-[#374151] font-medium">Tools covered:</span>
                {guide.featuredTools && guide.featuredTools.length > 0 ? (
                  guide.featuredTools.map((ft, idx) => (
                    <React.Fragment key={ft.slug}>
                      {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                      <Link
                        to={ft.path}
                        className="text-[#111111] hover:text-[#0866FF] font-semibold transition-colors"
                      >
                        {ft.name}
                      </Link>
                    </React.Fragment>
                  ))
                ) : (
                  <strong className="text-[#111111]">{guide.primaryTool.name}</strong>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
              <Link
                to={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0866FF] hover:underline group"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to={guide.primaryTool.path}
                className="text-xs font-semibold text-[#374151] hover:text-[#0866FF] transition-colors"
              >
                Launch Tool →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* What These Guides Help You Solve */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 mb-14 space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block mb-1">
            Practical Scenarios
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
            What These Guides Help You Solve
          </h2>
          <p className="text-xs sm:text-sm text-[#374151] mt-1">
            Understand how file formats, grading weights, and browser utilities behave before running your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Preparing Images</h3>
            <p className="text-[#374151] leading-relaxed">
              Balance quality settings vs. file weight, understand JPG vs. PNG vs. WebP trade-offs, and keep aspect ratios proportional when resizing.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Assembling Clean PDFs</h3>
            <p className="text-[#374151] leading-relaxed">
              Combine smartphone scans or screenshots in order, pick A4 or US Letter paper margins, and build multi-page documents cleanly.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Academic Planning</h3>
            <p className="text-[#374151] leading-relaxed">
              Understand credit-hour weighting across GPA and cumulative CGPA scales before checking target final exam scores.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] space-y-1.5">
            <h3 className="font-bold text-sm text-[#111111]">Structured Data &amp; Encoding</h3>
            <p className="text-[#374151] leading-relaxed">
              Spot common JSON syntax mistakes and learn how Base64 encoding converts binary or UTF-8 text safely for web transport.
            </p>
          </div>
        </div>
      </section>

      {/* AdSense Placement (Between Guides directory and Category jump) */}
      <AdSenseBanner className="mb-14" />

      {/* Quick Category Jump Navigation (Clean Light Surface - NO Dark Section) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#F7F9FC] border border-[#E5E7EB]">
        <div className="max-w-2xl mb-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0866FF] mb-1 flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            Explore Tool Categories
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
            Looking for a specific utility?
          </h2>
          <p className="text-xs sm:text-sm text-[#374151] mt-1.5 leading-relaxed font-normal">
            Every tool on Tooleora is free, runs locally in your web browser, and requires no account or installation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <Link
            to="/category/image-tools"
            className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all cursor-pointer"
          >
            <div className="font-bold text-sm text-[#111111]">Image Tools</div>
            <div className="text-xs text-[#374151] mt-1">{IMAGE_TOOLS.length} client-side photo utilities</div>
          </Link>
          <Link
            to="/category/pdf-tools"
            className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all cursor-pointer"
          >
            <div className="font-bold text-sm text-[#111111]">PDF Tools</div>
            <div className="text-xs text-[#374151] mt-1">{PDF_TOOLS.length} browser document utilities</div>
          </Link>
          <Link
            to="/category/student-tools"
            className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all cursor-pointer"
          >
            <div className="font-bold text-sm text-[#111111]">Student &amp; Academic</div>
            <div className="text-xs text-[#374151] mt-1">{STUDENT_TOOLS.length} math &amp; GPA calculators</div>
          </Link>
          <Link
            to="/category/utility-tools"
            className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all cursor-pointer"
          >
            <div className="font-bold text-sm text-[#111111]">Daily &amp; Text Utilities</div>
            <div className="text-xs text-[#374151] mt-1">{UTILITY_TOOLS.length} everyday productivity tools</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
