import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEO } from '../components/common/SEO';
import { ShieldCheck, CheckCircle2, Lock, Zap, AlertCircle, Send, MessageSquare } from 'lucide-react';
import { SITE_URL } from '../config/site';
import { Link } from '../context/RouterContext';
import { AdSenseBanner } from '../components/common/AdSenseBanner';
import { TOOLS, IMAGE_TOOLS, PDF_TOOLS, STUDENT_TOOLS, UTILITY_TOOLS, STUDENT_UTILITY_TOOLS } from '../data/tools';

const getStaticBreadcrumbSchema = (name: string, path: string) => ({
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
      name,
      item: `${SITE_URL}${path}`,
    },
  ],
});

export function AboutPage() {
  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <SEO
        title="About Tooleora — Our Mission and Privacy-First Approach"
        description="Learn about Tooleora: a suite of fast, free, client-side utility tools for images, math, and everyday tasks with in-browser processing."
        canonicalPath="/about"
        schema={getStaticBreadcrumbSchema('About Tooleora', '/about')}
      />

      <Breadcrumbs items={[{ label: 'About Tooleora' }]} />

      <div className="space-y-4 pb-6 border-b border-[#E5E7EB]">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
          Platform Overview · {TOOLS.length} Client-Side Utilities
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          About Tooleora
        </h1>
        <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
          Simple, fast, free online tools for everyday tasks. Built to prioritize in-browser client-side execution, eliminate paywalls, and keep your files in your browser.
        </p>
      </div>

      <div className="space-y-8 text-sm sm:text-base text-[#374151] leading-relaxed">
        {/* Mission and Purpose */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-4">
          <h2 className="text-xl font-extrabold text-[#111111]">Our Mission &amp; Purpose</h2>
          <p>
            The web was conceived to empower people with accessible, friction-free utilities. Yet today, basic everyday digital tasks—such as resizing a photo, calculating a weighted semester grade, converting an image format, or merging PDF documents—are often locked behind mandatory account registrations, subscription paywalls, or remote upload queues.
          </p>
          <p>
            <strong className="text-[#111111]">Tooleora</strong> was created to provide an open, straightforward alternative: a catalog of {TOOLS.length} browser-based utilities that anyone can use without creating an account, entering a password, or uploading personal files to remote processing servers.
          </p>
        </section>

        {/* Visual Browser Execution Architecture + Technical Boundaries */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-5">
          <h2 className="text-xl font-extrabold text-[#111111]">How It Works: In-Browser Client-Side Processing</h2>

          {/* Visual Diagram */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB]">
            <svg viewBox="0 0 640 120" className="w-full h-auto" fill="none" role="img" aria-label="Local browser execution flow showing input, browser engine processing, and local output">
              <rect x="8" y="16" width="164" height="88" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
              <text x="90" y="50" textAnchor="middle" fill="#0866FF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. YOUR INPUT</text>
              <text x="90" y="72" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Image, PDF, or Text</text>
              <text x="90" y="90" textAnchor="middle" fill="#374151" fontSize="10" fontFamily="JetBrains Mono, monospace">Stays in browser tab</text>

              <path d="M182 60H222M216 54L223 60L216 66" stroke="#0866FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="232" y="12" width="176" height="96" rx="14" fill="#EFF5FF" stroke="#0866FF" strokeWidth="1.5" />
              <text x="320" y="46" textAnchor="middle" fill="#0866FF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. BROWSER ENGINE</text>
              <text x="320" y="68" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Canvas · pdf-lib · WebCrypto</text>
              <text x="320" y="88" textAnchor="middle" fill="#374151" fontSize="10" fontFamily="JetBrains Mono, monospace">Zero remote upload</text>

              <path d="M418 60H458M452 54L459 60L452 66" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="468" y="16" width="164" height="88" rx="14" fill="#ECFDF5" stroke="#16A34A" strokeWidth="1.5" />
              <text x="550" y="50" textAnchor="middle" fill="#16A34A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. LOCAL RESULT</text>
              <text x="550" y="72" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Instant Download / Copy</text>
              <text x="550" y="90" textAnchor="middle" fill="#374151" fontSize="10" fontFamily="JetBrains Mono, monospace">Direct local memory</text>
            </svg>
          </div>

          <p>
            Unlike traditional online utility sites that transmit your files and documents to external cloud servers for processing, Tooleora executes tool logic directly on your local device using standard web APIs—including the <strong className="text-[#111111]">HTML5 Canvas API</strong>, <strong className="text-[#111111]">Web Crypto API</strong>, <strong className="text-[#111111]">pdf-lib</strong>, and the browser&apos;s native JavaScript engine.
          </p>
          <p>
            When you compress an image, convert graphics between formats, or assemble a PDF document, your computer or mobile browser performs the computation locally in active memory. Your files are not uploaded to Tooleora servers.
          </p>
          <div className="p-4 bg-[#F7F9FC] rounded-xl border border-[#E5E7EB] text-xs sm:text-sm text-[#374151] space-y-2">
            <p className="font-semibold text-[#111111]">Accurate Technical Boundaries:</p>
            <p>
              While tool operations (such as photo compression, PDF merging, and mathematical calculations) run client-side in browser memory without server file uploads, visiting any web page inherently involves standard internet protocol communication. Our hosting infrastructure receives technical connection requests (such as your IP address and browser type to deliver web assets), and web typography is served via Google Fonts. For complete details, read our <Link to="/privacy" className="text-[#0866FF] hover:underline font-semibold">Privacy Policy</Link>.
            </p>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <ShieldCheck className="w-6 h-6 text-[#16A34A] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">Client-Side Processing</h3>
            <p className="text-xs text-[#374151] mt-1">Tools run locally in browser memory without server file uploads.</p>
          </div>
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <Zap className="w-6 h-6 text-[#D97706] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">Instant Execution</h3>
            <p className="text-xs text-[#374151] mt-1">No upload queues or network latency. Immediate local computations.</p>
          </div>
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <Lock className="w-6 h-6 text-[#0866FF] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">No Accounts Required</h3>
            <p className="text-xs text-[#374151] mt-1">No registration, login, or personal profile needed to access any tool.</p>
          </div>
        </div>

        {/* Built & Maintained By (Real Founder E-E-A-T Section) */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#0866FF] text-white font-extrabold text-lg flex items-center justify-center shrink-0">
                A
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block">
                  Built &amp; Maintained By
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
                  Abdullah — Founder &amp; Developer of Tooleora
                </h2>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] text-[#111111] text-xs font-bold transition-colors self-start sm:self-center shrink-0"
            >
              <span>Get in Touch</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p>
            Tooleora was founded and engineered by <strong className="text-[#111111]">Abdullah</strong>, a web developer focused on building fast, accessible, privacy-first browser utilities. Frustrated by everyday utility sites that force users through account walls, artificial countdown timers, or remote server upload queues just to resize an image, merge a PDF, or verify a GPA calculation, Abdullah built Tooleora to run tool computations locally in the user&apos;s browser.
          </p>
          <p>
            Every utility and technical guide on Tooleora is written, verified with automated checks and standard formulas, and maintained with strict attention to algorithmic accuracy, clean keyboard-accessible user interfaces, and transparent client-side processing boundaries. Have a bug report, feature request, or new tool idea? Reach out directly via the{' '}
            <Link to="/contact" className="text-[#0866FF] hover:underline font-semibold">
              Contact &amp; Feedback page
            </Link>
            .
          </p>
        </section>

        {/* Non-intrusive AdSense Placement (Within editorial About prose, away from Contact CTA) */}
        <AdSenseBanner className="my-8" />

        {/* Tooleora Online Tools Category Navigation Hub */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-[#111111]">Explore Tooleora Categories (4 Core Suites · {TOOLS.length} Tools)</h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-1">
              Our catalog is organized into 4 non-overlapping core suites totaling {TOOLS.length} browser-based utilities, plus a combined Productivity Hub workspace:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/category/image-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                  Image Tools ({IMAGE_TOOLS.length})
                </h3>
                <p className="text-xs text-[#374151] mt-1.5 leading-relaxed">
                  Compress, resize, convert between JPG, PNG, WebP, and BMP, crop, rotate, and inspect image DPI without server uploads.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0866FF] mt-3 inline-flex items-center gap-1">
                Browse Image Tools →
              </span>
            </Link>

            <Link
              to="/category/pdf-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                  PDF Tools ({PDF_TOOLS.length})
                </h3>
                <p className="text-xs text-[#374151] mt-1.5 leading-relaxed">
                  Merge multiple documents, extract page ranges, rotate orientations, inspect metadata, and convert JPG or PNG photos to PDF.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0866FF] mt-3 inline-flex items-center gap-1">
                Browse PDF Tools →
              </span>
            </Link>

            <Link
              to="/category/student-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                  Student Tools ({STUDENT_TOOLS.length})
                </h3>
                <p className="text-xs text-[#374151] mt-1.5 leading-relaxed">
                  Semester GPA and cumulative CGPA calculators, weighted course grade targets, percentages, fractions with steps, ratios, and study timers.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0866FF] mt-3 inline-flex items-center gap-1">
                Browse Student Tools →
              </span>
            </Link>

            <Link
              to="/category/utility-tools"
              className="p-4 rounded-2xl bg-[#F7F9FC] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866FF] transition-all group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                  Daily Utilities ({UTILITY_TOOLS.length})
                </h3>
                <p className="text-xs text-[#374151] mt-1.5 leading-relaxed">
                  Word and character counters, text cleaners, JSON formatters, Base64 and URL encoders, RFC 4122 UUIDs, passwords, and unit converters.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0866FF] mt-3 inline-flex items-center gap-1">
                Browse Daily Utilities →
              </span>
            </Link>
          </div>

          {/* Combined Cross-Category Productivity Hub Explanation */}
          <div className="pt-4 border-t border-[#E5E7EB]">
            <div className="text-xs font-bold uppercase tracking-wider text-[#374151] mb-2.5">
              Combined Workspace (Student + Utilities)
            </div>
            <Link
              to="/category/student-utility"
              className="p-4 rounded-2xl bg-[#EFF5FF] hover:bg-[#FFFFFF] border border-blue-200 hover:border-[#0866FF] transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
                    Productivity Hub ({STUDENT_UTILITY_TOOLS.length} Combined Tools)
                  </h3>
                  <span className="text-xs font-semibold text-[#0866FF]">
                    · {STUDENT_TOOLS.length} Student + {UTILITY_TOOLS.length} Daily Utilities
                  </span>
                </div>
                <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                  A unified cross-category workspace bringing all {STUDENT_TOOLS.length} Student Tools and {UTILITY_TOOLS.length} Daily Utilities together in one filterable view.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0866FF] shrink-0 inline-flex items-center gap-1">
                Open Productivity Hub →
              </span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#374151]">
              Looking for our complete searchable catalog?
            </span>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0866FF] hover:underline"
            >
              Explore All {TOOLS.length} Tools in Directory →
            </Link>
          </div>
        </section>

        {/* Suggest a Tool & Contact */}
        <section className="p-6 sm:p-8 bg-[#F7F9FC] rounded-3xl border border-[#E5E7EB] space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-[#111111]">Have Feedback or Tool Suggestions?</h2>
          <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
            Tooleora is continuously refined based on real everyday workflows. If there is a calculation, document manipulation, or file formatting task you would like to see added or improved, we welcome your feedback.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0866FF] hover:bg-[#0654D4] text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Contact Tooleora &amp; Submit Feedback</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <SEO
        title="Privacy Policy — Tooleora"
        description="Read the Tooleora Privacy Policy, including client-side tool processing, browser storage, hosting logs, web fonts, advertising, and feedback submissions."
        canonicalPath="/privacy"
        schema={getStaticBreadcrumbSchema('Privacy Policy', '/privacy')}
      />

      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <div className="space-y-3 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#374151] font-mono">Effective Date: October 2026</p>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-sm text-[#374151] leading-relaxed">
        <div className="p-4 bg-emerald-50/70 rounded-xl border border-[#16A34A]/30 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
          <p className="text-[#111111] text-xs sm:text-sm">
            <strong>Client-Side Tool Processing:</strong> Tooleora does not upload your photos, documents, or calculation inputs to remote servers. All tool operations run locally in your browser memory.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">1. Tool File &amp; Data Handling (Browser-Based Processing)</h2>
          <p>
            When you use our utilities (such as Image Compressor, Merge PDF, GPA Calculator, or Word Counter), your files and text inputs are loaded directly into your local browser memory. Tooleora operates no server-side file processing infrastructure; your files, photos, academic entries, and calculation inputs are not uploaded to our servers. All computational operations take place via native browser technologies including HTML5 Canvas, Web Crypto, and local JavaScript execution.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">2. Local Storage Usage</h2>
          <p>
            Certain tools (specifically the GPA Calculator and the opt-in Autosave Draft toggle in the Word Counter) store your entries locally inside your browser&apos;s storage (<code className="px-1 py-0.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded text-xs">localStorage</code>) on your device so your coursework list or draft remains available across browser reloads. This stored data stays on your local device and is not sent to any server, and you can erase it at any time using the clear/reset controls inside those tools or by clearing your browser site data.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">3. Hosting &amp; Web Server Logs</h2>
          <p>
            Like virtually all websites, when you visit Tooleora, our web hosting provider (such as Vercel) receives and records standard technical connection data. This may include your IP address, browser type, operating system, referring URL, and the date and time of page requests. This data is processed by the hosting provider to deliver web assets and protect against cyberattacks, automated abuse, and denial-of-service threats.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">4. Third-Party Web Assets &amp; Fonts</h2>
          <p>
            Our web pages load typography from Google Fonts. When your browser fetches these font stylesheets and font files, standard network requests are made to Google&apos;s content delivery servers in accordance with Google&apos;s privacy policies.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">5. Advertising &amp; Cookies</h2>
          <p>
            Tooleora is technically configured for third-party advertising partners (such as Google AdSense). When advertising is active, third-party advertising partners and ad servers may use cookies, web beacons, or unique device identifiers to deliver relevant advertisements based on visits to this and other websites across the internet. Users may choose to manage or opt out of personalized advertising at any time by visiting Google Ads Settings (https://adssettings.google.com) or www.aboutads.info. For regional privacy compliance decisions (such as GDPR/EEA or CCPA/CPRA consent banners), users may configure their advertising preferences through standard browser privacy controls and ad-choice frameworks.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">6. Communications &amp; Feedback</h2>
          <p>
            When you submit feedback or tool suggestions through our feedback form on our <Link to="/contact" className="text-[#0866FF] hover:underline font-semibold">Contact Page</Link>, your message, selected topic, and optional contact details are securely transmitted to our feedback system solely for reviewing suggestions, resolving technical bugs, and improving Tooleora. No account is required and submissions are never sold or shared with advertisers.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">7. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to accurately reflect technical changes or legal standards. The effective date at the top indicates the most recent revision. For questions or terms governing website usage, please refer to our <Link to="/terms" className="text-[#0866FF] hover:underline font-semibold">Terms of Service</Link> and <Link to="/disclaimer" className="text-[#0866FF] hover:underline font-semibold">Tool Disclaimer</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <SEO
        title="Terms of Service — Tooleora"
        description={`Read the Tooleora Terms of Service covering usage permissions, intellectual property, and conditions governing our ${TOOLS.length} free client-side browser tools.`}
        canonicalPath="/terms"
        schema={getStaticBreadcrumbSchema('Terms of Service', '/terms')}
      />

      <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

      <div className="space-y-3 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs text-[#374151] font-mono">Effective Date: October 2026</p>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-sm text-[#374151] leading-relaxed">
        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing or using Tooleora, you agree to comply with and be bound by these Terms of Service and general website terms of use. If you do not agree to these terms, you should discontinue using the website and its utilities.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">2. Free Use License &amp; Permitted Usages</h2>
          <p>
            Tooleora grants you a free, non-exclusive, revocable license to utilize our browser-based tools for personal, educational, creative, and commercial projects without subscription fees. Under these Tooleora usage terms, you are welcome to use our calculators, file converters, image editors, and text utilities for daily academic, professional, and personal productivity.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">3. User Responsibility &amp; Content Rights</h2>
          <p>
            You retain full ownership of all images, documents, and text processed through our tools. Because files are handled client-side in your local browser memory, you are solely responsible for ensuring you possess the necessary legal rights, licenses, or permissions for any materials you process.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">4. In-Browser Execution &amp; Device Performance</h2>
          <p>
            Tooleora operates using client-side execution in your browser rather than remote server queues. Consequently, performance and memory handling depend directly on your device&apos;s available RAM, processor speed, operating system, and web browser capabilities. Extremely large photo files or multi-hundred-page PDFs may exceed local browser memory limits.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">5. Availability, Disclaimer &amp; &quot;As Is&quot; Provision</h2>
          <p>
            While we strive for high reliability and continuous availability, all free online tools are provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind. Tooleora does not provide formal academic certification, legal advice, or financial guarantees. For complete details on tool limitations and calculation verification, please review our official <Link to="/disclaimer" className="text-[#0866FF] hover:underline font-semibold">Tool Disclaimer</Link>.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
          <h2 className="text-base font-bold text-[#111111] mb-2">6. Related Information &amp; Inquiries</h2>
          <p>
            To understand how technical connection logs and local storage are handled, consult our <Link to="/privacy" className="text-[#0866FF] hover:underline font-semibold">Privacy Policy</Link>. If you have questions regarding these terms or wish to suggest an enhancement, visit our <Link to="/contact" className="text-[#0866FF] hover:underline font-semibold">Contact Page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <SEO
        title="Tooleora Website Disclaimer & Tool Limitations"
        description="Read the official Tooleora disclaimer covering tool limitations, calculation accuracy, client-side browser processing, and general usage conditions."
        canonicalPath="/disclaimer"
        schema={getStaticBreadcrumbSchema('Disclaimer', '/disclaimer')}
      />

      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

      <div className="space-y-3 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Tooleora Website Disclaimer &amp; Tool Limitations
        </h1>
        <p className="text-xs text-[#374151] font-mono">Effective Date: October 2026</p>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-sm text-[#374151] leading-relaxed">
        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">1. Educational &amp; General Utility Only</h2>
          <p>
            All tools, calculators, format converters, and text utilities provided on Tooleora are offered strictly for general informational, educational, and convenience purposes. While our formulas and conversion routines are tested against standard mathematical and algorithmic conventions, Tooleora does not provide formal legal, financial, architectural, or certified academic advice.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">2. Tool Limitations &amp; In-Browser Processing Boundaries</h2>
          <p>
            Tooleora operates without server-side processing queues; operations run directly within your web browser using HTML5 Canvas, WebAssembly, and JavaScript APIs. Consequently, processing capacity, execution speed, and file handling depend directly upon your individual device hardware, available RAM, operating system, and browser version. Extremely large files or complex documents may exceed browser memory allocations.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">3. Verification of Calculations &amp; File Conversions</h2>
          <p>
            Users are advised to independently verify critical numbers—such as university GPA calculations, scientific unit conversions, financial figures, or official print resolution specifications—against institutional guidelines and authoritative source documentation before taking formal action.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#111111] mb-2">4. Limitation of Liability &amp; &quot;As Is&quot; Provision</h2>
          <p>
            Tooleora and its operators provide all utilities on an &quot;as is&quot; and &quot;as available&quot; basis without express or implied warranties of any kind. Under no circumstances shall Tooleora be liable for direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our tools, including data loss or unintended file transformations.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB]">
          <h2 className="text-base font-bold text-[#111111] mb-2">5. Related Legal Information &amp; Terms of Use</h2>
          <p className="mb-3">
            Your use of Tooleora is also subject to our general platform rules and privacy disclosures:
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5">
            <li>
              To understand how tool data and technical connection logs are handled, read our{' '}
              <Link to="/privacy" className="font-semibold text-[#0866FF] hover:underline">
                Privacy Policy
              </Link>.
            </li>
            <li>
              To review user responsibilities and acceptable use rules, please see our{' '}
              <Link to="/terms" className="font-semibold text-[#0866FF] hover:underline">
                Terms of Service
              </Link>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('submitted') === 'true') {
        setSubmitted(true);
        window.history.replaceState({}, '', '/contact');
      }
    }
  }, []);

  return (
    <div className="bg-[#FFFFFF] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <SEO
        title="Contact & Feedback — Tooleora"
        description={`Contact the Tooleora team to suggest new client-side browser utilities, report technical bugs, or share feedback on our ${TOOLS.length} free online tools.`}
        canonicalPath="/contact"
        schema={getStaticBreadcrumbSchema('Contact & Feedback', '/contact')}
      />

      <Breadcrumbs items={[{ label: 'Contact & Feedback' }]} />

      <div className="space-y-4 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Contact &amp; Feedback
        </h1>
        <p className="text-base text-[#374151] max-w-2xl leading-relaxed">
          Have an idea for a new free tool or noticed something that could be improved? Send your feedback below or email us directly at{' '}
          <a
            href="mailto:contact@tooleora.online"
            className="font-semibold text-[#0866FF] hover:underline"
          >
            contact@tooleora.online
          </a>
          .
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3.5 p-5 bg-emerald-50 border border-[#16A34A]/30 rounded-2xl"
        >
          <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
          <div className="space-y-1 text-[#111111]">
            <h2 className="font-bold text-base text-[#111111]">
              Message Sent to Tooleora
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
              Thank you! Your feedback has been sent to <strong>contact@tooleora.online</strong>.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8">
          <form
            action="https://formsubmit.co/contact@tooleora.online"
            method="POST"
            className="space-y-4.5"
          >
            {/* FormSubmit official hidden fields */}
            <input
              type="hidden"
              name="_subject"
              value={`[Tooleora - ${topic}] New Website Feedback`}
            />
            <input
              type="hidden"
              name="_next"
              value="https://www.tooleora.online/contact?submitted=true"
            />
            <input
              type="hidden"
              name="_template"
              value="table"
            />
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
            />

            {/* Feedback Topic */}
            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-[#111111] mb-1.5"
              >
                Feedback Topic <span className="text-[#DC2626]" aria-hidden="true">*</span>
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-sm text-[#111111] focus:bg-[#FFFFFF] focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15"
              >
                <option value="Tool Suggestion">Suggest a New Free Tool</option>
                <option value="Bug Report">Bug Report / Technical Issue</option>
                <option value="General Feedback">General Feedback</option>
                <option value="Feature Improvement">Feature Improvement</option>
                <option value="Other">Other Inquiry</option>
              </select>
            </div>

            {/* Name field (optional) */}
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-[#111111] mb-1.5"
              >
                Your Name <span className="text-[#374151] font-normal">(optional)</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-sm text-[#111111] focus:bg-[#FFFFFF] focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15"
              />
            </div>

            {/* Email field (optional) */}
            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-[#111111] mb-1.5"
              >
                Your Email Address <span className="text-[#374151] font-normal">(optional — for follow-up only)</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-sm text-[#111111] focus:bg-[#FFFFFF] focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15"
              />
            </div>

            {/* Feedback Message (required) */}
            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#111111] mb-1.5"
              >
                Feedback or Tool Suggestion <span className="text-[#DC2626]" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={5000}
                aria-required="true"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your suggestion or technical feedback..."
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-sm text-[#111111] focus:bg-[#FFFFFF] focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15"
              />
            </div>

            {/* Privacy and delivery notice */}
            <div className="p-3 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-xs text-[#374151] leading-relaxed">
              Feedback is delivered directly to{' '}
              <a
                href="mailto:contact@tooleora.online"
                className="font-semibold text-[#0866FF] hover:underline"
              >
                contact@tooleora.online
              </a>
              . No account is required.
            </div>

            {/* Action button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-[#0866FF] hover:bg-[#0654D4] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Feedback</span>
            </button>
          </form>
        </div>

        {/* Sidebar / Helpful Guidance */}
        <div className="space-y-4">
          <div className="p-6 bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] space-y-2">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <Send className="w-4 h-4 text-[#0866FF]" />
              Direct Email Contact
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              Prefer email? Reach Abdullah and the Tooleora team directly at:
            </p>
            <a
              href="mailto:contact@tooleora.online"
              className="inline-block text-xs sm:text-sm font-bold text-[#0866FF] hover:underline break-all"
            >
              contact@tooleora.online
            </a>
          </div>

          <div className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#0866FF]" />
              How Feedback Helps
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              We review every suggestion to improve existing utilities, fix edge cases, and prioritize new tool requests.
            </p>
          </div>

          <div className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D97706]" />
              Technical Issues &amp; Bugs
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              When reporting a bug, including your browser version, operating system, and the specific tool name or input file format helps us resolve it quickly.
            </p>
          </div>

          <div className="p-5 bg-[#EFF5FF] rounded-2xl border border-blue-200 space-y-1.5">
            <h3 className="font-semibold text-[#111111] text-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0866FF]" />
              Secure Submission
            </h3>
            <p className="text-xs text-[#374151] leading-relaxed">
              Feedback is submitted securely to our feedback system. No account is required.
            </p>
          </div>

          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2.5">
            <h3 className="font-semibold text-[#374151] text-xs uppercase tracking-wider">
              Quick Navigation
            </h3>
            <div className="flex flex-col gap-1.5 text-xs">
              <Link
                to="/about"
                className="text-[#0866FF] hover:underline font-semibold flex items-center justify-between"
              >
                <span>About Tooleora &amp; Mission</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/tools"
                className="text-[#0866FF] hover:underline font-semibold flex items-center justify-between"
              >
                <span>Browse All Free Online Tools</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
