import React, { useState, useEffect } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchModal } from './components/common/SearchModal';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { AboutPage, PrivacyPage, TermsPage, DisclaimerPage, ContactPage } from './pages/StaticPages';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { getToolBySlug, getCategoryBySlug } from './data/tools';
import { getGuideBySlug } from './data/guides';
import { Link } from './context/RouterContext';
import { ArrowLeft, Search } from 'lucide-react';
import { SEO } from './components/common/SEO';
import type { ToolItem } from './types';

export type ToolPageComponentType = React.ComponentType<{ tool: ToolItem }>;

function RedirectToPath({ to }: { to: string }) {
  const { navigate } = useRouter();
  useEffect(() => {
    navigate(to);
  }, [to, navigate]);

  return null;
}

function AppContent({ ToolPageComponent }: { ToolPageComponent?: ToolPageComponentType }) {
  const { currentPath } = useRouter();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [LoadedToolPage, setLoadedToolPage] = useState<ToolPageComponentType | null>(
    () => ToolPageComponent || null
  );

  useEffect(() => {
    const path = currentPath.split('?')[0].replace(/\/+$/, '') || '/';
    if (path.startsWith('/tools/') && !LoadedToolPage && !ToolPageComponent) {
      import('./pages/ToolPageWrapper').then((mod) => {
        setLoadedToolPage(() => mod.ToolPageWrapper);
      });
    }
  }, [currentPath, LoadedToolPage, ToolPageComponent]);

  // Global hotkey for Search modal (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Route matching logic
  const renderCurrentRoute = () => {
    const path = currentPath.split('?')[0].replace(/\/+$/, '') || '/';

    // Home
    if (path === '/') {
      return <HomePage onOpenSearchModal={() => setSearchModalOpen(true)} />;
    }

    // All tools directory
    if (path === '/tools') {
      return <AllToolsPage />;
    }

    // Static pages
    if (path === '/about') return <AboutPage />;
    if (path === '/privacy') return <PrivacyPage />;
    if (path === '/privacy-policy') return <RedirectToPath to="/privacy" />;
    if (path === '/terms') return <TermsPage />;
    if (path === '/disclaimer') return <DisclaimerPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/brand') return <RedirectToPath to="/" />;

    // Guides routes: /guides or /guides/:slug
    if (path === '/guides') {
      return <GuidesPage />;
    }
    if (path.startsWith('/guides/')) {
      const slug = path.replace('/guides/', '');
      if (
        slug === 'how-to-compress-images-without-losing-quality' ||
        slug === 'how-to-compress-images-online-without-losing-noticeable-quality'
      ) {
        return <RedirectToPath to="/guides/how-to-compress-images-online" />;
      }
      if (slug === 'how-to-convert-images-to-pdf-on-any-device') {
        return <RedirectToPath to="/guides/how-to-convert-images-to-pdf" />;
      }
      const guide = getGuideBySlug(slug);
      if (guide) {
        return <GuideDetailPage guide={guide} />;
      }
    }

    // Category routes: /category/:slug
    if (path.startsWith('/category/')) {
      const slug = path.replace('/category/', '');
      const category = getCategoryBySlug(slug);
      if (category) {
        return <CategoryPage categorySlug={slug} />;
      }
    }

    // Tool routes: /tools/:slug or /tool/:slug
    if (path.startsWith('/tools/')) {
      const slug = path.replace('/tools/', '');
      const tool = getToolBySlug(slug);
      if (tool) {
        const ActiveToolPage = ToolPageComponent || LoadedToolPage;
        if (ActiveToolPage) {
          return <ActiveToolPage tool={tool} />;
        }
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="w-full min-h-[300px] flex flex-col items-center justify-center p-8 bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB]">
              <div className="w-9 h-9 border-3 border-[#0866FF] border-t-transparent rounded-full animate-spin mb-3" />
              <span className="text-sm font-semibold text-[#111111]">Loading {tool.name}...</span>
            </div>
          </div>
        );
      }
    }
    if (path.startsWith('/tool/')) {
      const slug = path.replace('/tool/', '');
      return <RedirectToPath to={`/tools/${slug}`} />;
    }

    // 404 Not Found fallback
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
        <SEO
          title="Page Not Found — Tooleora"
          description="The tool or page you are looking for doesn't exist on Tooleora."
          canonicalPath="/404"
          noindex={true}
        />
        <div className="w-16 h-16 rounded-2xl bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center font-mono font-bold text-2xl mx-auto">
          404
        </div>
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-[#374151] text-sm sm:text-base leading-relaxed">
          The tool or page you are looking for doesn't exist or may have been moved.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0866FF] hover:bg-[#0654D4] text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
          <button
            onClick={() => setSearchModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] border border-[#E5E7EB] hover:bg-[#F7F9FC] text-[#111111] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Search All Tools
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      <main className="flex-1 bg-[#FFFFFF]">
        {renderCurrentRoute()}
      </main>

      <Footer />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </div>
  );
}

export interface AppProps {
  initialPath?: string;
  ToolPageComponent?: ToolPageComponentType;
}

export default function App({ initialPath = '/', ToolPageComponent }: AppProps) {
  return (
    <ThemeProvider>
      <RouterProvider initialPath={initialPath}>
        <AppContent ToolPageComponent={ToolPageComponent} />
      </RouterProvider>
    </ThemeProvider>
  );
}
