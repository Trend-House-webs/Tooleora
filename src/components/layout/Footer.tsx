import React from 'react';
import { ShieldCheck, Zap, Lock } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TooloraLogo } from '../common/Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-white border-t border-[#E5EAF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Value Proposition */}
          <div className="space-y-4">
            <Link to="/" className="inline-block" aria-label="Tooleora Homepage">
              <TooloraLogo size="md" showTagline />
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Everyday tools, made simple. Built with client-side browser technology so your files and calculations are processed locally without server file uploads.
            </p>
            <div className="flex flex-col gap-2 text-xs text-slate-600 pt-1 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                Client-Side Processing
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                Instant Execution
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                No Accounts Required
              </span>
            </div>
          </div>

          {/* Tools Navigation */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Tools Catalog (4 Core Suites)
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li>
                <Link to="/tools" className="font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                  All Tools Directory (63)
                </Link>
              </li>
              <li>
                <Link to="/category/image-tools" className="hover:text-blue-600 transition-colors">
                  Image Tools (22)
                </Link>
              </li>
              <li>
                <Link to="/category/pdf-tools" className="hover:text-blue-600 transition-colors">
                  PDF Tools (7)
                </Link>
              </li>
              <li>
                <Link to="/category/student-tools" className="hover:text-blue-600 transition-colors">
                  Student Tools (18)
                </Link>
              </li>
              <li>
                <Link to="/category/utility-tools" className="hover:text-blue-600 transition-colors">
                  Daily Utilities (16)
                </Link>
              </li>
              <li className="pt-2.5 mt-2.5 border-t border-slate-100">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Combined Workspace (Student + Utilities)
                </span>
                <Link to="/category/student-utility" className="hover:text-blue-600 transition-colors font-medium text-slate-700">
                  Productivity Hub (18 + 16)
                </Link>
              </li>
            </ul>
          </div>

          {/* Practical Guides */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Helpful Guides
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li>
                <Link to="/guides/how-to-compress-images-online" className="hover:text-blue-600 transition-colors">
                  Compress Images Cleanly
                </Link>
              </li>
              <li>
                <Link to="/guides/jpg-vs-png-vs-webp" className="hover:text-blue-600 transition-colors">
                  JPG vs PNG vs WebP
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-resize-an-image-without-losing-quality" className="hover:text-blue-600 transition-colors">
                  Resize Without Quality Loss
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-convert-images-to-pdf" className="hover:text-blue-600 transition-colors">
                  Convert Images to PDF
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-calculate-gpa-and-cgpa" className="hover:text-blue-600 transition-colors">
                  Calculate GPA & CGPA
                </Link>
              </li>
              <li>
                <Link to="/guides/json-formatting-and-base64-encoding-guide" className="hover:text-blue-600 transition-colors">
                  JSON & Base64 Guide
                </Link>
              </li>
              <li className="pt-1.5">
                <Link to="/guides" className="text-blue-600 hover:text-blue-700 font-bold transition-colors flex items-center gap-1">
                  All Guides & Tutorials →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Information & Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li>
                <Link to="/about" className="hover:text-blue-600 transition-colors">
                  About Tooleora
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 transition-colors">
                  Contact & Feedback
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-blue-600 transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Subtle Connect & Profiles Entity Link Bar */}
        <div className="mt-10 pt-6 border-t border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
            Connect &amp; Profiles
          </span>
          <ul
            aria-label="Official brand and founder profiles"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500"
          >
            <li>
              <a
                href="https://github.com/Trend-House-webs/tooleora-free-browser-tools"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.crunchbase.com/organization/tooleora"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Crunchbase
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/abdullah-tunio-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.producthunt.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Product Hunt
              </a>
            </li>
            <li>
              <a
                href="https://peerlist.io/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Peerlist
              </a>
            </li>
            <li>
              <a
                href="https://dev.to/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                DEV
              </a>
            </li>
            <li>
              <a
                href="https://hashnode.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Hashnode
              </a>
            </li>
            <li>
              <a
                href="https://medium.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Medium
              </a>
            </li>
            <li>
              <a
                href="https://about.me/abdullahtunio/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                About.me
              </a>
            </li>
            <li>
              <a
                href="https://gravatar.com/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                Gravatar
              </a>
            </li>
            <li>
              <a
                href="https://www.saashub.com/u/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                SaaSHub
              </a>
            </li>
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-6 border-t border-[#F1F5F9] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {currentYear} Tooleora. Everyday tools, made simple. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-600">
            <span>Runs locally in your modern web browser</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
