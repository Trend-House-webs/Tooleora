import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ToolItem } from '../types';
import { GuideItem } from '../data/guides';
import { TOOLS } from '../data/tools';
import { Link } from '../context/RouterContext';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { getCategoryOgImage } from '../config/site';

interface ImageCompressorPageProps {
  tool: ToolItem;
  relatedTools: ToolItem[];
  relatedGuides: GuideItem[];
  schemas: Array<Record<string, any>>;
  workspaceNode?: React.ReactNode;
}

export function ImageCompressorPage({
  tool,
  relatedTools,
  relatedGuides,
  schemas,
  workspaceNode,
}: ImageCompressorPageProps) {
  return (
    <div className="bg-[#FFFFFF] pb-16">
      <SEO
        title={tool.metaTitle || `${tool.name} | Tooleora`}
        description={tool.metaDescription || tool.description}
        canonicalPath={`/tools/${tool.slug}`}
        ogImage={getCategoryOgImage(tool.category)}
        schema={schemas}
      />

      {/* Compact Tool Header */}
      <section className="pt-4 sm:pt-7 pb-4 sm:pb-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-3">
            <Breadcrumbs
              items={[
                { label: 'Image Tools', href: '/category/image-tools' },
                { label: tool.name },
              ]}
            />
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-[#111111] tracking-tight leading-[1.15]">
            Free Online <span className="text-[#0866FF]">Image Compressor</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Primary Compression Workspace (MUST retain exact aria-label) */}
        <section id="compressor-workspace" aria-label="Image Compressor Workspace" className="min-w-0">
          {workspaceNode}
        </section>

        {/* AdSense Placement Below Tool Workspace */}
        <AdSenseBanner className="my-6" />

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0866FF] shrink-0" />
                <h2 className="text-base sm:text-lg font-extrabold text-[#111111]">
                  Related Guides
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

        {/* Related Tools Navigation */}
        {relatedTools.length > 0 && (
          <section className="pt-6 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-extrabold text-[#111111] tracking-tight sm:text-2xl">
                Related Tools
              </h2>
              <div className="flex items-center gap-4">
                <Link
                  to="/category/image-tools"
                  className="text-xs sm:text-sm font-bold text-[#0866FF] hover:underline flex items-center gap-1 group"
                >
                  <span>All Image Tools</span>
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
