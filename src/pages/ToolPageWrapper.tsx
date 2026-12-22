import React, { Suspense } from 'react';
import { ToolItem } from '../types';
import { buildToolSchemas, getToolPageMeta } from '../data/toolContentRegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEO } from '../components/common/SEO';
import { Link } from '../context/RouterContext';
import { getCategoryOgImage } from '../config/site';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { ChevronDown } from 'lucide-react';
import {
  getLazyToolWorkspace,
  getResolvedToolWorkspace,
} from '../components/tools/lazyToolWorkspaces';

function WorkspaceSkeleton({ toolName }: { toolName: string }) {
  return (
    <div
      role="status"
      aria-label={`Loading ${toolName} workspace`}
      className="w-full min-h-[240px] flex flex-col items-center justify-center p-6 sm:p-8 bg-white rounded-2xl border border-slate-200/90 shadow-xs"
    >
      <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
      <span className="text-sm font-semibold text-slate-800">Loading {toolName}...</span>
    </div>
  );
}

export interface ToolPageWrapperProps {
  tool: ToolItem;
  renderWorkspaceSync?: (slug: string) => React.ReactNode;
}

export function ToolPageWrapper({ tool, renderWorkspaceSync }: ToolPageWrapperProps) {
  const meta = getToolPageMeta(tool);
  const schemas = buildToolSchemas(tool, meta);

  const renderWorkspace = () => {
    if (renderWorkspaceSync) {
      return renderWorkspaceSync(tool.slug);
    }

    const ResolvedWorkspace = getResolvedToolWorkspace(tool.slug);
    if (ResolvedWorkspace) {
      return <ResolvedWorkspace />;
    }

    const LazyWorkspace = getLazyToolWorkspace(tool.slug);
    if (!LazyWorkspace) {
      return null;
    }

    return (
      <Suspense fallback={<WorkspaceSkeleton toolName={tool.name} />}>
        <LazyWorkspace />
      </Suspense>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 min-w-0">
      <SEO
        title={meta.seoTitle}
        description={meta.metaDescription}
        canonicalPath={`/tools/${tool.slug}`}
        ogImage={getCategoryOgImage(tool.category)}
        schema={schemas}
      />

      {/* 1. Compact Breadcrumb */}
      <div className="mb-4">
        <Breadcrumbs
          items={[
            { label: meta.category.name, href: meta.category.href },
            { label: tool.name },
          ]}
        />
      </div>

      {/* 2. Unique H1 + 3. Single Supplied Introduction Sentence */}
      <div className="max-w-3xl mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {meta.h1}
        </h1>
        <p className="text-base text-slate-600 mt-2 leading-relaxed">
          {meta.intro}
        </p>
      </div>

      {/* 4. Functional Tool Immediately Below Introduction */}
      <section
        aria-label={
          tool.slug === 'fraction-calculator'
            ? 'Fraction Calculator with Steps Workspace'
            : `${tool.name} Workspace`
        }
        className="mb-10 min-w-0"
      >
        {renderWorkspace()}
      </section>

      {/* Editorial Content (Rendered Strictly From Supplied Registry Content) */}
      <div className="max-w-3xl space-y-8 min-w-0">
        {/* 5. H2 "How to Use" + 6. Three Numbered Supplied Instructions */}
        {meta.steps.length > 0 && (
          <section aria-labelledby="how-to-use-heading">
            <h2 id="how-to-use-heading" className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
              How to Use
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-base text-slate-700 leading-relaxed">
              {meta.steps.map((stepText, idx) => (
                <li key={idx} className="pl-1">
                  {stepText}
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 7. One Compact Example Block Labeled "Example" */}
        {meta.example && (
          <section aria-labelledby="example-heading">
            <h2 id="example-heading" className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              Example
            </h2>
            <p className="text-base text-slate-700 leading-relaxed bg-slate-50 border-l-2 border-blue-500 pl-4 py-2.5">
              {meta.example}
            </p>
          </section>
        )}

        {/* 8. H2 "Frequently Asked Questions" + 9. Collapsed <details>/<summary> Q&As */}
        {meta.faq.length > 0 && (
          <section aria-labelledby="tool-faq-heading">
            <h2 id="tool-faq-heading" className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {meta.faq.map((entry, idx) => (
                <details key={idx} className="group py-3">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none min-h-[40px] text-slate-900 hover:text-blue-700 transition-colors">
                    <h3 className="text-base font-semibold leading-snug">
                      {entry.question}
                    </h3>
                    <ChevronDown
                      className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2 pb-1 text-base text-slate-700 leading-relaxed">
                    {entry.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* 10. H2 "Related Tools" + 11. Three Compact Text Links + 12. Max One Guide Link */}
        <section aria-labelledby="related-tools-heading" className="pt-4 border-t border-slate-200">
          <h2 id="related-tools-heading" className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
            Related Tools
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base">
            {meta.relatedTools.map((relTool) => (
              <li key={relTool.slug}>
                <Link
                  to={`/tools/${relTool.slug}`}
                  className="font-medium text-blue-700 hover:text-blue-900 underline decoration-blue-200 underline-offset-4 transition-colors"
                >
                  {relTool.name}
                </Link>
              </li>
            ))}
          </ul>

          {meta.guide && (
            <p className="mt-4 text-base text-slate-700">
              Guide:{' '}
              <Link
                to={`/guides/${meta.guide.slug}`}
                className="font-medium text-blue-700 hover:text-blue-900 underline decoration-blue-200 underline-offset-4 transition-colors"
              >
                {meta.guide.title}
              </Link>
            </p>
          )}
        </section>
      </div>

      {/* Non-intrusive Ad Placement Below Content */}
      <AdSenseBanner className="mt-10" />
    </div>
  );
}
