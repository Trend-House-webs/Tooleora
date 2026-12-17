import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Lock } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { TooloraLogo } from '../common/Logo';
import { TOOLS, IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS } from '../../data/tools';

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-20 bg-[#FFFFFF] text-[#374151] border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Value Proposition */}
          <div className="space-y-4">
            <Link to="/" className="inline-block" aria-label="Tooleora Homepage">
              <TooloraLogo size="md" showTagline variant="dark" />
            </Link>
            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
              Everyday tools, made simple. Built with client-side browser technology so your files and calculations are processed locally without server file uploads.
            </p>
            <div className="flex flex-col gap-2 text-xs text-[#374151] pt-1 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                Client-Side Processing
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#FFFBEB] text-[#D97706] flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                Direct Browser Execution
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[#EFF5FF] text-[#0866FF] flex items-center justify-center">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                No Accounts Required
              </span>
            </div>
          </div>

          {/* Tools Navigation */}
          <div>
            <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-4">
              Tools Catalog (4 Core Suites)
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151]">
              <li>
                <Link
                  to="/tools"
                  className="font-semibold text-[#111111] hover:text-[#0866FF] transition-colors"
                >
                  All Tools Directory ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link
                  to="/category/image-tools"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Image Tools ({IMAGE_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link
                  to="/category/pdf-tools"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  PDF Tools ({PDF_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link
                  to="/category/student-tools"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Student Tools ({STUDENT_TOOLS.length})
                </Link>
              </li>
              <li>
                <Link
                  to="/category/utility-tools"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Daily Utilities ({UTILITY_TOOLS.length})
                </Link>
              </li>
              <li className="pt-2.5 mt-2.5 border-t border-[#E5E7EB]">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#374151] mb-1">
                  Combined Workspace (Student + Utilities)
                </span>
                <Link
                  to="/category/student-utility"
                  className="hover:text-[#0866FF] transition-colors font-semibold text-[#111111]"
                >
                  Productivity Hub ({STUDENT_TOOLS.length} + {UTILITY_TOOLS.length})
                </Link>
              </li>
            </ul>
          </div>

          {/* Practical Guides */}
          <div>
            <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-4">
              Helpful Guides
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151]">
              <li>
                <Link
                  to="/guides/how-to-compress-images-online"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Compress Images Cleanly
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/jpg-vs-png-vs-webp"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  JPG vs PNG vs WebP
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/how-to-resize-an-image-without-losing-quality"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Resize Without Quality Loss
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/how-to-convert-images-to-pdf"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Convert Images to PDF
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/how-to-calculate-gpa-and-cgpa"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Calculate GPA &amp; CGPA
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/json-formatting-and-base64-encoding-guide"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  JSON &amp; Base64 Guide
                </Link>
              </li>
              <li className="pt-1.5">
                <Link
                  to="/guides"
                  className="text-[#0866FF] hover:text-[#0654D4] hover:underline font-bold transition-colors flex items-center gap-1"
                >
                  All Guides &amp; Tutorials →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <h3 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-4">
              Information &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#374151]">
              <li>
                <Link
                  to="/about"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  About Tooleora
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Contact &amp; Feedback
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#374151] hover:text-[#0866FF] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Connect & Profiles Entity Link Bar */}
        <div className="mt-10 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111] shrink-0">
            Connect &amp; Profiles
          </span>
          <ul
            aria-label="Official brand and founder profiles"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#374151]"
          >
            <li>
              <a
                href="https://www.crunchbase.com/organization/tooleora"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Crunchbase
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/abdullah-tunio-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.producthunt.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Product Hunt
              </a>
            </li>
            <li>
              <a
                href="https://peerlist.io/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Peerlist
              </a>
            </li>
            <li>
              <a
                href="https://dev.to/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                DEV
              </a>
            </li>
            <li>
              <a
                href="https://hashnode.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Hashnode
              </a>
            </li>
            <li>
              <a
                href="https://medium.com/@abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Medium
              </a>
            </li>
            <li>
              <a
                href="https://about.me/abdullahtunio/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                About.me
              </a>
            </li>
            <li>
              <a
                href="https://gravatar.com/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                Gravatar
              </a>
            </li>
            <li>
              <a
                href="https://www.saashub.com/u/abdullahtunio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0866FF] transition-colors"
              >
                SaaSHub
              </a>
            </li>
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-6 border-t border-[#E5E7EB] bg-[#FFFFFF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#374151]">
          <p>© {currentYear} Tooleora. Everyday tools, made simple. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Runs locally in your modern web browser</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
