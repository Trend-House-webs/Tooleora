import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Image as ImageIcon,
  FileText,
  GraduationCap,
  Wrench,
  Layers,
  BookOpen,
  Info,
  ArrowRight,
} from 'lucide-react';
import { Link, useRouter } from '../../context/RouterContext';
import { TooloraLogo } from '../common/Logo';
import { TOOLS, IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS } from '../../data/tools';
import { getCategoryTheme } from '../../config/designTokens';
import type { ToolCategory } from '../../types';

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { currentPath } = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesDropdownOpen(false);
  }, [currentPath]);

  const coreCategoryLinks: Array<{
    category: ToolCategory;
    label: string;
    href: string;
    count: string;
    icon: React.ComponentType<{ className?: string }>;
    desc: string;
  }> = [
    {
      category: 'image',
      label: 'Image Tools',
      href: '/category/image-tools',
      count: String(IMAGE_TOOLS.length),
      icon: ImageIcon,
      desc: 'Compress, resize & convert photos',
    },
    {
      category: 'pdf',
      label: 'PDF Tools',
      href: '/category/pdf-tools',
      count: String(PDF_TOOLS.length),
      icon: FileText,
      desc: 'Merge, split & convert to PDF',
    },
    {
      category: 'student',
      label: 'Student Tools',
      href: '/category/student-tools',
      count: String(STUDENT_TOOLS.length),
      icon: GraduationCap,
      desc: 'GPA, grades & math solvers',
    },
    {
      category: 'utility',
      label: 'Daily Utilities',
      href: '/category/utility-tools',
      count: String(UTILITY_TOOLS.length),
      icon: Wrench,
      desc: 'UUIDs, timestamps, JSON & text',
    },
  ];

  const productivityHubLink = {
    label: 'Productivity Hub',
    href: '/category/student-utility',
    count: `${STUDENT_TOOLS.length} + ${UTILITY_TOOLS.length}`,
    desc: 'Combined Workspace (Student + Utilities)',
  };

  const isCategoryActive = currentPath.startsWith('/category');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D1B2E] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <Link
              to="/"
              className="flex items-center hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              aria-label="Tooleora Homepage"
            >
              <TooloraLogo size="md" variant="light" />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/'
                  ? 'text-white font-semibold bg-white/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  setCategoriesDropdownOpen(true);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setCategoriesDropdownOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCategoryActive
                    ? 'text-white font-semibold bg-white/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={categoriesDropdownOpen}
                aria-haspopup="true"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    categoriesDropdownOpen ? 'rotate-180 text-white' : 'text-slate-400'
                  }`}
                />
              </button>

              {categoriesDropdownOpen && (
                <div className="absolute left-0 pt-2.5 w-80 z-50">
                  <div className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] shadow-xl p-2.5">
                    <div className="px-3 py-1.5 flex items-center justify-between text-[11px] font-bold text-[#374151] uppercase tracking-wider">
                      <span>Core Tool Suites</span>
                      <span className="font-mono tabular-nums">{TOOLS.length} Tools</span>
                    </div>
                    <div className="space-y-1">
                      {coreCategoryLinks.map((cat) => {
                        const Icon = cat.icon;
                        const themeTokens = getCategoryTheme(cat.category);
                        const isActive = currentPath === cat.href;
                        return (
                          <Link
                            key={cat.href}
                            to={cat.href}
                            onClick={() => setCategoriesDropdownOpen(false)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                              isActive
                                ? 'bg-[#EFF5FF] text-[#111111]'
                                : 'hover:bg-[#F7F9FC] text-[#111111]'
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${themeTokens.iconBoxClass} ${themeTokens.iconHoverClass}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-[#111111]">
                                  {cat.label}
                                </span>
                                <span className="text-xs font-mono font-semibold text-[#374151] tabular-nums">
                                  {cat.count}
                                </span>
                              </div>
                              <p className="text-xs text-[#374151] line-clamp-1 mt-0.5">
                                {cat.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#E5E7EB]">
                      <div className="px-3 py-1 text-[10px] font-bold text-[#374151] uppercase tracking-wider">
                        Combined Workspace
                      </div>
                      <Link
                        to={productivityHubLink.href}
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                          currentPath === productivityHubLink.href
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'hover:bg-[#F7F9FC] text-[#111111]'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#111111]">
                              {productivityHubLink.label}
                            </span>
                            <span className="text-xs font-mono font-semibold text-indigo-600 tabular-nums">
                              {productivityHubLink.count}
                            </span>
                          </div>
                          <p className="text-xs text-[#374151] line-clamp-1 mt-0.5">
                            {productivityHubLink.desc}
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/guides"
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                currentPath.startsWith('/guides')
                  ? 'text-white font-semibold bg-white/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Guides
            </Link>

            <Link
              to="/about"
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/about'
                  ? 'text-white font-semibold bg-white/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Right Action Cluster: Search & All Tools CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-2 min-h-[38px] text-xs text-slate-200 bg-white/10 hover:bg-white/15 rounded-xl border border-white/15 transition-colors cursor-pointer group whitespace-nowrap shrink-0"
              aria-label="Search all tools"
            >
              <Search className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" />
              <span className="hidden lg:inline font-medium">Search...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0D1B2E] text-slate-300 border border-white/15 rounded-md">
                ⌘K
              </kbd>
            </button>

            <Link
              to="/tools"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>All Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-200 hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 py-4 space-y-3">
            <div className="grid grid-cols-1 gap-1">
              <Link
                to="/tools"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-white bg-[#0866FF] hover:bg-[#0654D4]"
              >
                <span className="flex items-center gap-2.5">
                  <Wrench className="w-4 h-4" />
                  All Tools Directory ({TOOLS.length})
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="pt-2 pb-1 px-3 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Core Tool Suites</span>
                <span className="font-mono">{TOOLS.length} Tools</span>
              </div>
              {coreCategoryLinks.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.href}
                    to={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span>{cat.label}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-mono tabular-nums">
                      {cat.count}
                    </span>
                  </Link>
                );
              })}

              <div className="pt-2 mt-1 border-t border-white/10">
                <div className="pb-1 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Combined Workspace
                </div>
                <Link
                  to={productivityHubLink.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white/10 text-indigo-300 flex items-center justify-center">
                      <Layers className="w-3.5 h-3.5" />
                    </span>
                    <span>{productivityHubLink.label}</span>
                  </div>
                  <span className="text-xs text-indigo-300 font-mono tabular-nums">
                    {productivityHubLink.count}
                  </span>
                </Link>
              </div>

              <div className="pt-2 pb-1 px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                Resources
              </div>
              <Link
                to="/guides"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                <BookOpen className="w-4 h-4 text-slate-400" />
                Guides &amp; Tutorials
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                <Info className="w-4 h-4 text-slate-400" />
                About Tooleora
              </Link>
              <div className="flex items-center gap-3 px-3 py-2 text-xs text-slate-400 border-t border-white/10 mt-2">
                <Link to="/privacy" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Privacy
                </Link>
                <span>·</span>
                <Link to="/terms" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Terms
                </Link>
                <span>·</span>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
