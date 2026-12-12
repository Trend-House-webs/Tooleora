import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ToolItem } from '../../types';
import { Link } from '../../context/RouterContext';
import { IconRenderer } from './IconRenderer';
import { getCategoryTheme } from '../../config/designTokens';

interface ToolCardProps {
  tool: ToolItem;
  variant?: 'default' | 'compact';
}

export function ToolCard({ tool, variant = 'default' }: ToolCardProps) {
  const theme = getCategoryTheme(tool.category);

  if (variant === 'compact') {
    return (
      <Link
        to={`/tools/${tool.slug}`}
        aria-label={`Open ${tool.name}`}
        className={`group flex items-center gap-3.5 p-3.5 min-h-[76px] rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] ${theme.borderHoverClass} hover:-translate-y-0.5 transition-all duration-200 cursor-pointer`}
      >
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${theme.iconBoxClass} ${theme.iconHoverClass}`}
        >
          <IconRenderer name={tool.icon} className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors truncate block">
              {tool.name}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0866FF] group-hover:translate-x-0.5 transition-all shrink-0" />
          </div>
          <p className="text-xs text-[#374151] line-clamp-1 mt-0.5 font-normal">
            {tool.description}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/tools/${tool.slug}`}
      aria-label={`Open ${tool.name}`}
      className={`group relative flex flex-col justify-between p-6 min-h-[210px] rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] ${theme.borderHoverClass} hover:-translate-y-0.5 transition-all duration-200 cursor-pointer`}
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200 ${theme.iconBoxClass} ${theme.iconHoverClass}`}
          >
            <IconRenderer name={tool.icon} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#374151] font-medium">
            <span>{theme.label}</span>
            {tool.badge && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className={`font-semibold ${theme.accentTextClass}`}>{tool.badge}</span>
              </>
            )}
          </div>
        </div>

        <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors mb-1.5">
          {tool.name}
        </h3>

        <p className="text-xs sm:text-sm text-[#374151] line-clamp-2 leading-relaxed font-normal">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-semibold">
        <span className={`inline-flex items-center gap-1 ${theme.accentTextClass}`}>
          <span>Open {tool.name}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
        <span className="text-xs font-medium text-[#374151]">Browser-only</span>
      </div>
    </Link>
  );
}
