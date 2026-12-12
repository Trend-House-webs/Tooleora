import React from 'react';
import { ShieldCheck, Zap, Lock } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TooloraLogo } from '../common/Logo';
import { TOOLS, IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS } from '../../data/tools';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-[#0D1B2E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Value Proposition */}
          <div className="space-y-4">
            <Link to="/" className="inline-block" aria-label="Tooleora Homepage">
              <TooloraLogo size="md" showTagline variant="light" />
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Everyday tools, made simple. Built with client-side browser technology so your files and calculations are processed locally without server file uploads.
            </p>
            <div className="flex flex-col gap-2 text-xs text-slate-300 pt-1 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#16A34A]/20 text-[#4ADE80] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                Client-Side Processing
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                Instant Execution
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#0866FF]/25 text-blue-300 flex items-center justify-center">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                No Accounts Required
              </span>
            </div>
          </div>

          {/* Tools Navigation */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Tools Catalog (4 Core Suites)
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/tools" className="font-semibold text-white hover:text-[#60A5FA] transition-colors">
                  All Tools Directory ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/category/image-tools" className="hover:text-white transition-colors">
                  Image Tools ({IMAGE_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/category/pdf-tools" className="hover:text-white transition-colors">
                  PDF Tools ({PDF_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/category/student-tools" className="hover:text-white transition-colors">
                  Student Tools ({STUDENT_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link to="/category/utility-tools" className="hover:text-white transition-colors">
                  Daily Utilities ({UTILITY_TOOLS.length})
                </Link>
              </li>
              <li className="pt-2.5 mt-2.5 border-t border-white/10">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Combined Workspace (Student + Utilities)
                </span>
                <Link to="/category/student-utility" className="hover:text-white transition-colors font-medium text-slate-200">
                  Productivity Hub ({STUDENT_TOOLS.length} + {UTILITY_TOOLS.length})
                </Link>
              </li>
            </ul>
          </div>

          {/* Practical Guides */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Helpful Guides
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/guides/how-to-compress-images-online" className="hover:text-white transition-colors">
                  Compress Images Cleanly
                </Link>
              </li>
              <li>
                <Link to="/guides/jpg-vs-png-vs-webp" className="hover:text-white transition-colors">
                  JPG vs PNG vs WebP
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-resize-an-image-without-losing-quality" className="hover:text-white transition-colors">
                  Resize Without Quality Loss
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-convert-images-to-pdf" className="hover:text-white transition-colors">
                  Convert Images to PDF
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-calculate-gpa-and-cgpa" className="hover:text-white transition-colors">
                  Calculate GPA &amp; CGPA
                </Link>
              </li>
              <li>
                <Link to="/guides/json-formatting-and-base64-encoding-guide" className="hover:text-white transition-colors">
                  JSON &amp; Base64 Guide
                </Link>
              </li>
              <li className="pt-1.5">
                <Link to="/guides" className="text-[#60A5FA] hover:underline font-bold transition-colors flex items-center gap-1">
                  All Guides &amp; Tutorials →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Information &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Tooleora
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Feedback
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Connect & Profiles Entity Link Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
            Connect &amp; Profiles
          </span>
          <ul
            aria-label="Official brand and founder profiles"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300"
          >
            <li>
              <a
                href="https://www.crunchbase.com/organization/tooleora"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Crunchbase
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/abdullah-tunio-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.producthunt.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Product Hunt
              </a>
            </li>
            <li>
              <a
                href="https://peerlist.io/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Peerlist
              </a>
            </li>
            <li>
              <a
                href="https://dev.to/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                DEV
              </a>
            </li>
            <li>
              <a
                href="https://hashnode.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Hashnode
              </a>
            </li>
            <li>
              <a
                href="https://medium.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Medium
              </a>
            </li>
            <li>
              <a
                href="https://about.me/abdullahtunio/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                About.me
              </a>
            </li>
            <li>
              <a
                href="https://gravatar.com/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Gravatar
              </a>
            </li>
            <li>
              <a
                href="https://www.saashub.com/u/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                SaaSHub
              </a>
            </li>
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Tooleora. Everyday tools, made simple. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Runs locally in your modern web browser</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
