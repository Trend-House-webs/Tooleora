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
        title="About Tooleora — Practical Browser-Based Tools"
        description="Learn why Abdullah Tunio created Tooleora, how its browser-based utilities work, and the approach behind its everyday digital tools."
        canonicalPath="/about"
        schema={getStaticBreadcrumbSchema('About Tooleora', '/about')}
      />

      <Breadcrumbs items={[{ label: 'About Tooleora' }]} />

      <div className="space-y-4 pb-6 border-b border-[#E5E7EB]">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0866FF]">
          Platform Overview · {TOOLS.length} Browser Utilities
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          About Tooleora
        </h1>
        <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
          Tooleora was created by Abdullah Tunio to make everyday digital tasks more accessible through practical browser-based utilities.
        </p>
        <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
          Simple activities such as resizing a photograph, organizing PDF pages, checking academic calculations, or cleaning copied text should not require installing a separate application for every task.
        </p>
      </div>

      <div className="space-y-8 text-sm sm:text-base text-[#374151] leading-relaxed">
        {/* What We Build */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-4">
          <h2 className="text-xl font-extrabold text-[#111111]">What We Build</h2>
          <p>
            Tooleora provides individual tools for image editing, document preparation, academic calculations, writing, and everyday technical work.
          </p>
          <p>
            Each utility is intended to address a specific task with relevant controls, explanations, and practical examples.
          </p>
        </section>

        {/* Our Approach to Browser Processing */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-5">
          <h2 className="text-xl font-extrabold text-[#111111]">Our Approach to Browser Processing</h2>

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
              <text x="320" y="68" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Canvas · PDF Engine · WebCrypto</text>
              <text x="320" y="88" textAnchor="middle" fill="#374151" fontSize="10" fontFamily="JetBrains Mono, monospace">Local device processing</text>

              <path d="M418 60H458M452 54L459 60L452 66" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="468" y="16" width="164" height="88" rx="14" fill="#ECFDF5" stroke="#16A34A" strokeWidth="1.5" />
              <text x="550" y="50" textAnchor="middle" fill="#16A34A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. LOCAL RESULT</text>
              <text x="550" y="72" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Instant Download / Copy</text>
              <text x="550" y="90" textAnchor="middle" fill="#374151" fontSize="10" fontFamily="JetBrains Mono, monospace">Direct local memory</text>
            </svg>
          </div>

          <p>
            The platform uses browser technologies to perform its main tool operations locally on the user&apos;s device.
          </p>
          <p>
            Selected files do not need to be uploaded to a remote processing service for the image and PDF operations provided by Tooleora.
          </p>
          <p>
            Some features may use local browser storage. Normal website traffic, third-party resources, and feedback submissions involve network communication, as explained in our{' '}
            <Link to="/privacy" className="text-[#0866FF] hover:underline font-semibold">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <ShieldCheck className="w-6 h-6 text-[#16A34A] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">Local Tool Execution</h3>
            <p className="text-xs text-[#374151] mt-1">Image and PDF operations run locally in browser memory without remote file uploads.</p>
          </div>
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <Zap className="w-6 h-6 text-[#D97706] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">Direct Browser Controls</h3>
            <p className="text-xs text-[#374151] mt-1">Task-focused controls with immediate previews and worked explanations.</p>
          </div>
          <div className="p-5 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] text-center">
            <Lock className="w-6 h-6 text-[#0866FF] mx-auto mb-2" />
            <h3 className="font-bold text-[#111111] text-sm">No Account Required</h3>
            <p className="text-xs text-[#374151] mt-1">Use every available calculator, converter, and editor without signing up.</p>
          </div>
        </div>

        {/* Accuracy and Transparency */}
        <section className="p-6 sm:p-8 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#0866FF] text-white font-extrabold text-lg flex items-center justify-center shrink-0">
                AT
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0866FF] block">
                  Created &amp; Maintained By
                </span>
                <div className="text-base sm:text-lg font-bold text-[#111111]">
                  Abdullah Tunio — Creator of Tooleora
                </div>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] hover:border-[#0866FF] text-[#111111] text-xs font-bold transition-colors self-start sm:self-center shrink-0"
            >
              <span>Visit Contact Page</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <h2 className="text-xl font-extrabold text-[#111111]">Accuracy and Transparency</h2>
          <p>
            We aim to explain what our tools can do, where their limitations apply, and when users should independently verify a result.
          </p>
          <p>
            Suggestions and reproducible bug reports help identify areas where the platform can be improved.
          </p>
          <p>
            If you encounter an unexpected result or have an idea for a useful feature, please visit our{' '}
            <Link to="/contact" className="text-[#0866FF] hover:underline font-semibold">
              Contact page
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
                  Compress, resize, convert between JPG, PNG, WebP, and BMP, crop, rotate, and inspect image dimensions directly in your browser.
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
            If you encounter an unexpected result or have an idea for improving a utility, share reproducible steps or workflow details with us.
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
        title="Privacy Policy | Tooleora"
        description="Understand Tooleora's browser-based processing, local storage, hosting requests, third-party resources, advertising, and contact form data handling."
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
            <strong>Local Browser Processing:</strong> Tooleora&apos;s image, PDF, calculation, and text-processing utilities perform their main operations locally within your browser. Files selected for local processing are not uploaded to Tooleora&apos;s remote file-processing infrastructure.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">1. Scope</h2>
          <p>
            This policy explains how information is handled when you visit Tooleora, use its utilities, or contact us.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">2. Tool Processing</h2>
          <p>
            Tooleora&apos;s image, PDF, calculation, and text-processing utilities perform their main operations locally within your browser.
          </p>
          <p>
            Files selected for local processing are not uploaded to Tooleora&apos;s remote file-processing infrastructure.
          </p>
          <p>
            Local processing is separate from the network communication required to load the website or submit feedback.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">3. Browser Storage</h2>
          <p>
            Certain features, including GPA entries and optional Word Counter draft autosaving, use local browser storage.
          </p>
          <p>
            Information stored by these features can remain available after a page reload. You can remove stored information using applicable tool controls or by clearing the website&apos;s browser data.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">4. Hosting and Technical Information</h2>
          <p>
            Our hosting infrastructure may receive technical information required to deliver and maintain the website, including IP addresses, browser information, requested pages, and access timestamps.
          </p>
          <p>
            Such information may also be processed for operational security and abuse prevention.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">5. Third-Party Resources</h2>
          <p>
            Tooleora uses third-party web resources, including Google Fonts. Loading these resources can involve network requests to their providers.
          </p>
          <p>
            Third-party services process information according to their applicable privacy policies.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">6. Advertising and Cookies</h2>
          <p>
            Tooleora is configured to use advertising services such as Google AdSense.
          </p>
          <p>
            When advertising is active, third-party vendors, including Google, may use cookies or similar technologies to serve advertisements based on previous visits to this or other websites.
          </p>
          <p>
            Users can review personalized advertising preferences at:{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0866FF] hover:underline font-medium break-all"
            >
              https://adssettings.google.com/
            </a>
          </p>
          <p>
            Information about how Google uses data from partner websites is available at:{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0866FF] hover:underline font-medium break-all"
            >
              https://policies.google.com/technologies/partner-sites
            </a>
          </p>
          <p>
            Where required, applicable advertising disclosures and consent mechanisms must be provided.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">7. Contact and Feedback</h2>
          <p>
            Submitting a contact form or sending an email transmits the information you choose to provide for communication, feedback review, and technical support.
          </p>
          <p>
            Avoid including confidential or unnecessary personal information in your message.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">8. Policy Updates and Contact</h2>
          <p>
            This policy may be updated when our features, services, or data-handling practices change.
          </p>
          <p>
            For privacy-related questions, contact{' '}
            <a
              href="mailto:contact@tooleora.online"
              className="text-[#0866FF] hover:underline font-semibold"
            >
              contact@tooleora.online
            </a>
            . You can also review our{' '}
            <Link to="/terms" className="text-[#0866FF] hover:underline font-semibold">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/disclaimer" className="text-[#0866FF] hover:underline font-semibold">
              Website Disclaimer
            </Link>
            .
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
        title="Terms of Service | Tooleora"
        description="Read the conditions governing use of Tooleora's online tools, user responsibilities, permitted use, service availability, and result verification."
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
        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">1. Acceptance</h2>
          <p>
            By accessing or using Tooleora, you agree to these Terms of Service. If you disagree with these terms, discontinue use of the website.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">2. Permitted Use</h2>
          <p>
            Tooleora grants a free, non-exclusive, revocable permission to use its available utilities for lawful personal, educational, creative, and commercial purposes.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">3. User Content and Responsibility</h2>
          <p>
            You retain the rights you hold in the files and information you process.
          </p>
          <p>
            You are responsible for ensuring that you possess the necessary rights or permissions to use the material submitted to any utility.
          </p>
          <p>
            You must not use the website in ways that violate applicable law or infringe the rights of others.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">4. Browser and Device Limitations</h2>
          <p>
            The performance of browser-based utilities depends on device resources, supported web technologies, and the condition of the selected files.
          </p>
          <p>
            Large, damaged, unsupported, or protected files may not process successfully.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">5. Service Availability and Accuracy</h2>
          <p>
            Tooleora provides its tools on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis, without warranties of uninterrupted availability or suitability for every purpose.
          </p>
          <p>
            Users should independently verify important calculations, converted documents, and other outputs before relying on them.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
          <h2 className="text-base font-bold text-[#111111]">6. Related Information</h2>
          <p>
            Read the{' '}
            <Link to="/privacy" className="text-[#0866FF] hover:underline font-semibold">
              Privacy Policy
            </Link>{' '}
            to understand information-handling practices and the{' '}
            <Link to="/disclaimer" className="text-[#0866FF] hover:underline font-semibold">
              Disclaimer
            </Link>{' '}
            for additional explanations of tool limitations.
          </p>
          <p>
            Questions regarding these terms can be sent to{' '}
            <a
              href="mailto:contact@tooleora.online"
              className="text-[#0866FF] hover:underline font-semibold"
            >
              contact@tooleora.online
            </a>
            .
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
        title="Website Disclaimer & Tool Limitations | Tooleora"
        description="Understand the limitations of Tooleora's utilities, calculation estimates, image transformations, file conversions, and general informational content."
        canonicalPath="/disclaimer"
        schema={getStaticBreadcrumbSchema('Disclaimer', '/disclaimer')}
      />

      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

      <div className="space-y-3 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Website Disclaimer
        </h1>
        <p className="text-xs text-[#374151] font-mono">Effective Date: October 2026</p>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-sm text-[#374151] leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">General Information and Utilities</h2>
          <p>
            Tooleora provides tools and educational explanations for general convenience and informational purposes.
          </p>
          <p>
            The platform does not provide certified academic assessments, legal advice, financial advice, or official document approval.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">Tool Results and Limitations</h2>
          <p>
            Calculated results depend on the accuracy of the entered information and the applicable calculation method.
          </p>
          <p>
            Image and document transformations can alter visual quality, format characteristics, file properties, or compatibility.
          </p>
          <p>
            Browser resource limitations may prevent particularly large or complex files from processing successfully.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111111]">Independent Verification</h2>
          <p>
            Verify important outputs against relevant official instructions before relying on them.
          </p>
          <p>
            Passport and application photographs must meet the requirements of the issuing authority. Academic calculations should be checked against institutional grading rules.
          </p>
          <p>
            Keep original copies of important files before performing conversions or edits.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
          <h2 className="text-base font-bold text-[#111111]">Limitation of Liability</h2>
          <p>
            Tooleora&apos;s tools are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without express or implied warranties.
          </p>
          <p>
            To the extent permitted by applicable law, Tooleora and its operators are not liable for direct, indirect, incidental, special, or consequential damages resulting from the use of, or inability to use, the utilities, including data loss or unintended file transformations.
          </p>
          <p>
            For further information, consult our{' '}
            <Link to="/terms" className="font-semibold text-[#0866FF] hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="font-semibold text-[#0866FF] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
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
        title="Contact Tooleora — Feedback and Tool Support"
        description="Contact Tooleora to report a tool issue, suggest an improvement, or ask a question about the platform and its browser-based utilities."
        canonicalPath="/contact"
        schema={getStaticBreadcrumbSchema('Contact Tooleora', '/contact')}
      />

      <Breadcrumbs items={[{ label: 'Contact Tooleora' }]} />

      <div className="space-y-4 pb-5 border-b border-[#E5E7EB]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
          Contact Tooleora
        </h1>
        <p className="text-base text-[#374151] max-w-2xl leading-relaxed">
          Have a question about a utility, encountered an unexpected result, or noticed an explanation that needs correction? Use the contact form or email us at{' '}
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
                <option value="Tool Suggestion">Suggest an Improvement</option>
                <option value="Bug Report">Report a Tool Issue</option>
                <option value="General Feedback">General Question or Feedback</option>
                <option value="Content Correction">Explanation or Content Correction</option>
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
                Message <span className="text-[#DC2626]" aria-hidden="true">*</span>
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
                placeholder="Describe the tool URL, browser/device, steps taken, or workflow suggestion using non-sensitive sample information..."
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-sm text-[#111111] focus:bg-[#FFFFFF] focus:outline-hidden focus:border-[#0866FF] focus:ring-2 focus:ring-[#0866FF]/15"
              />
            </div>

            {/* Privacy and delivery notice */}
            <div className="p-3 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-xs text-[#374151] leading-relaxed">
              Information submitted through the contact form is transmitted for feedback and communication purposes. Please review the{' '}
              <Link to="/privacy" className="font-semibold text-[#0866FF] hover:underline">
                Privacy Policy
              </Link>{' '}
              for details. Do not send passwords, access tokens, personal identity documents, or confidential files.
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
          <div className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2.5">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D97706]" />
              Report a Tool Issue
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed">
              A useful bug report includes:
            </p>
            <ul className="text-xs text-[#374151] space-y-1 list-disc pl-4 leading-relaxed">
              <li>The name or URL of the affected tool.</li>
              <li>The browser and device you were using.</li>
              <li>The settings or steps that led to the issue.</li>
              <li>The result you expected and what happened instead.</li>
            </ul>
            <p className="text-xs text-[#374151] leading-relaxed pt-1">
              Where possible, describe the problem using non-sensitive sample information. Please do not send passwords, access tokens, personal identity documents, or confidential files through the contact form.
            </p>
          </div>

          <div className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#0866FF]" />
              Suggest an Improvement
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              If a particular task is difficult to complete using the existing tools, explain what you are trying to achieve. Specific workflow suggestions are more helpful than general requests for additional features.
            </p>
          </div>

          <div className="p-6 bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] space-y-2">
            <h2 className="font-bold text-[#111111] text-sm flex items-center gap-2">
              <Send className="w-4 h-4 text-[#0866FF]" />
              Contact Information
            </h2>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              Email:{' '}
              <a
                href="mailto:contact@tooleora.online"
                className="font-bold text-[#0866FF] hover:underline break-all"
              >
                contact@tooleora.online
              </a>
            </p>
            <p className="text-xs text-[#374151] leading-relaxed font-normal">
              Information submitted through the contact form is transmitted for feedback and communication purposes. Please review the{' '}
              <Link to="/privacy" className="font-semibold text-[#0866FF] hover:underline">
                Privacy Policy
              </Link>{' '}
              for details.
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
                <span>About Tooleora</span>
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
