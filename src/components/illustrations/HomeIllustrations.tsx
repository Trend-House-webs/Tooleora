import React from 'react';
import { Image as ImageIcon, FileText, GraduationCap, Code2, ArrowUpRight, Sparkles, Check } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export function HeroWorkflowIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E5E7EB] shadow-[0_20px_48px_rgba(17,17,17,0.06)] p-4 sm:p-5 space-y-3.5">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
          </div>
          <span className="text-[11px] font-mono font-medium text-[#374151]">
            tooleora.online · browser workspace
          </span>
          <span className="text-[11px] font-semibold text-[#16A34A] flex items-center gap-1">
            <Check className="w-3 h-3" /> Client-side
          </span>
        </div>

        {/* 2x2 Visual Multi-Discipline Mini-Workspaces */}
        <div className="grid grid-cols-2 gap-3">
          {/* Image Card */}
          <Link
            to="/tools/image-compressor"
            className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 hover:border-[#0866FF] transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#0866FF] text-white flex items-center justify-center">
                <ImageIcon className="w-4 h-4" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0866FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-xs font-bold text-[#111111]">Image Optimizer</div>
            <p className="text-[11px] text-[#374151] mt-0.5">Compress, resize &amp; convert</p>

            {/* Visual slider bar */}
            <div className="mt-3 space-y-1.5" aria-hidden="true">
              <div className="h-1.5 w-full rounded-full bg-blue-100 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-[#0866FF]" />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#374151]">
                <span>JPG · PNG · WebP</span>
                <span className="text-[#0866FF] font-semibold">Canvas API</span>
              </div>
            </div>
          </Link>

          {/* PDF Card */}
          <Link
            to="/tools/merge-pdf"
            className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 hover:border-rose-500 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-xs font-bold text-[#111111]">PDF Studio</div>
            <p className="text-[11px] text-[#374151] mt-0.5">Merge, split &amp; rotate</p>

            {/* Mini sheet stack */}
            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
              <span className="px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E5E7EB] text-[10px] font-mono text-rose-700">
                p.1–3
              </span>
              <span className="text-rose-500 text-xs">+</span>
              <span className="px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E5E7EB] text-[10px] font-mono text-rose-700">
                p.4–8
              </span>
            </div>
          </Link>

          {/* Student Card */}
          <Link
            to="/tools/gpa-calculator"
            className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 hover:border-violet-500 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-xs font-bold text-[#111111]">Academic Solvers</div>
            <p className="text-[11px] text-[#374151] mt-0.5">GPA, grades &amp; math</p>

            {/* Mini grade bars */}
            <div className="mt-3 flex items-end gap-1.5 h-5" aria-hidden="true">
              <span className="w-3 h-2.5 rounded-t bg-violet-300" />
              <span className="w-3 h-4 rounded-t bg-violet-500" />
              <span className="w-3 h-5 rounded-t bg-violet-600" />
              <span className="ml-auto text-[10px] font-mono font-semibold text-violet-700">
                4.0 Scale
              </span>
            </div>
          </Link>

          {/* Utility / Dev Card */}
          <Link
            to="/tools/json-formatter"
            className="group rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] p-3.5 hover:border-teal-600 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Code2 className="w-4 h-4" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-xs font-bold text-[#111111]">Text &amp; Dev Utilities</div>
            <p className="text-[11px] text-[#374151] mt-0.5">JSON, Base64, UUID &amp; QR</p>

            <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-teal-700" aria-hidden="true">
              <span className="px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E5E7EB]">
                {'{ "valid": true }'}
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom quick indicator */}
        <div className="pt-1 flex items-center justify-between text-[11px] text-[#374151] px-1">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0866FF]" />
            Instant launch · Zero file uploads
          </span>
          <span className="font-mono">HTML5 · pdf-lib · Web Crypto</span>
        </div>
      </div>
    </div>
  );
}

export function CategoryIllustration({ category }: { category: 'image' | 'pdf' | 'student' | 'utility' | 'student-utility' }) {
  if (category === 'image') {
    return (
      <svg viewBox="0 0 120 56" className="w-full h-14" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="52" height="44" rx="8" fill="#EFF5FF" stroke="#0866FF" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="18" cy="20" r="4.5" fill="#0866FF" />
        <path d="M8 42L21 28L31 37L39 30L49 42H8Z" fill="#0866FF" fillOpacity="0.75" />
        <path d="M62 28H76M72 23L77 28L72 33" stroke="#0866FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="84" y="13" width="34" height="30" rx="7" fill="#ECFDF5" stroke="#16A34A" strokeWidth="1.5" />
        <path d="M95 28L99 32L107 23" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (category === 'pdf') {
    return (
      <svg viewBox="0 0 120 56" className="w-full h-14" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="34" height="40" rx="6" fill="#FFF1F2" stroke="#E11D48" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="15" y="17" width="20" height="3" rx="1.5" fill="#E11D48" />
        <rect x="15" y="24" width="16" height="2.5" rx="1.25" fill="#FDA4AF" />
        <rect x="15" y="30" width="18" height="2.5" rx="1.25" fill="#FDA4AF" />
        <path d="M49 28H65M61 23L66 28L61 33" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="10" width="36" height="38" rx="6" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
        <rect x="82" y="18" width="20" height="6" rx="2" fill="#E11D48" />
        <rect x="82" y="29" width="20" height="2.5" rx="1.25" fill="#CBD5E1" />
        <rect x="82" y="35" width="14" height="2.5" rx="1.25" fill="#CBD5E1" />
      </svg>
    );
  }
  if (category === 'student') {
    return (
      <svg viewBox="0 0 120 56" className="w-full h-14" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="44" height="40" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="14" y="16" width="28" height="8" rx="3" fill="#7C3AED" />
        <rect x="14" y="29" width="7" height="5" rx="1.5" fill="#C4B5FD" />
        <rect x="24" y="29" width="7" height="5" rx="1.5" fill="#C4B5FD" />
        <rect x="34" y="29" width="8" height="12" rx="1.5" fill="#7C3AED" />
        <rect x="14" y="36" width="7" height="5" rx="1.5" fill="#C4B5FD" />
        <rect x="24" y="36" width="7" height="5" rx="1.5" fill="#C4B5FD" />
        <path d="M62 42V30M74 42V22M86 42V14M98 42V19" stroke="#7C3AED" strokeWidth="5.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (category === 'student-utility') {
    return (
      <svg viewBox="0 0 120 56" className="w-full h-14" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="48" height="40" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="12" y="16" width="32" height="6" rx="2.5" fill="#4F46E5" />
        <rect x="12" y="27" width="14" height="14" rx="3" fill="#C7D2FE" />
        <rect x="30" y="27" width="14" height="14" rx="3" fill="#6366F1" />
        <path d="M58 28H68M65 24L69 28L65 32" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="8" width="42" height="40" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
        <rect x="82" y="16" width="26" height="4" rx="2" fill="#0D9488" />
        <rect x="82" y="24" width="18" height="4" rx="2" fill="#CBD5E1" />
        <rect x="82" y="32" width="22" height="4" rx="2" fill="#4F46E5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 56" className="w-full h-14" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="54" height="40" rx="8" fill="#F0FDFA" stroke="#0D9488" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="14" y="17" width="16" height="3" rx="1.5" fill="#0D9488" />
      <rect x="14" y="25" width="34" height="3" rx="1.5" fill="#14B8A6" />
      <rect x="14" y="33" width="24" height="3" rx="1.5" fill="#99F6E4" />
      <rect x="70" y="10" width="40" height="36" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeOpacity="0.6" strokeWidth="1.5" />
      <rect x="78" y="17" width="9" height="9" rx="2" fill="#0D9488" />
      <rect x="92" y="17" width="9" height="9" rx="2" fill="#99F6E4" />
      <rect x="78" y="30" width="9" height="9" rx="2" fill="#99F6E4" />
      <rect x="92" y="30" width="9" height="9" rx="2" fill="#0D9488" />
    </svg>
  );
}

export function GuideThumbnail({ slug }: { slug: string }) {
  if (slug.includes('compress')) {
    return (
      <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-between mb-3.5">
        <div className="w-12 h-14 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] flex items-center justify-center font-mono text-[10px] font-bold text-[#374151]">
          RAW
        </div>
        <div className="flex-1 mx-2.5 h-1.5 rounded-full bg-blue-100 overflow-hidden">
          <div className="w-3/4 h-full bg-[#0866FF] rounded-full" />
        </div>
        <div className="w-12 h-10 rounded-lg bg-emerald-50 border border-[#16A34A]/40 flex items-center justify-center font-mono text-[10px] font-bold text-[#16A34A]">
          OPT
        </div>
      </div>
    );
  }
  if (slug.includes('jpg-vs-png')) {
    return (
      <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center gap-2 mb-3.5">
        <span className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] font-mono text-[11px] font-bold text-[#0866FF]">
          JPG
        </span>
        <span className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] font-mono text-[11px] font-bold text-violet-600">
          PNG
        </span>
        <span className="px-2.5 py-1.5 rounded-lg bg-[#0866FF] font-mono text-[11px] font-bold text-white">
          WebP
        </span>
      </div>
    );
  }
  if (slug.includes('resize')) {
    return (
      <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center gap-3 mb-3.5">
        <div className="w-16 h-11 rounded-md border-2 border-dashed border-[#0866FF]/60 bg-[#FFFFFF] flex items-center justify-center font-mono text-[10px] text-[#0866FF]">
          1920px
        </div>
        <span className="text-[#0866FF] font-bold text-xs">→</span>
        <div className="w-11 h-8 rounded-md bg-[#0866FF] text-white flex items-center justify-center font-mono text-[10px] font-bold">
          16:9
        </div>
      </div>
    );
  }
  if (slug.includes('pdf')) {
    return (
      <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center gap-2.5 mb-3.5">
        <div className="w-10 h-12 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] flex items-center justify-center font-mono text-[10px] font-bold text-[#374151]">
          IMG
        </div>
        <span className="text-rose-600 font-bold text-xs">→</span>
        <div className="w-12 h-14 rounded-lg bg-rose-600 text-white flex items-center justify-center font-mono text-[11px] font-bold">
          PDF
        </div>
      </div>
    );
  }
  if (slug.includes('gpa')) {
    return (
      <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center gap-3 mb-3.5">
        <div className="flex items-end gap-1.5 h-10">
          <span className="w-3 h-5 rounded-t bg-violet-300" />
          <span className="w-3 h-8 rounded-t bg-violet-500" />
          <span className="w-3 h-10 rounded-t bg-violet-600" />
        </div>
        <div className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] font-mono text-xs font-bold text-violet-700">
          GPA / CGPA
        </div>
      </div>
    );
  }
  return (
    <div className="h-24 rounded-xl bg-[#F7F9FC] border border-[#E5E7EB] p-3 flex items-center justify-center gap-2.5 mb-3.5">
      <div className="px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] font-mono text-[11px] font-bold text-teal-700">
        {'{ JSON }'}
      </div>
      <span className="text-teal-600 font-bold text-xs">+</span>
      <div className="px-2.5 py-1.5 rounded-lg bg-teal-600 font-mono text-[11px] font-bold text-white">
        Base64
      </div>
    </div>
  );
}
