import React, { useState } from 'react';
import { RefreshCw, ShieldCheck, AlertCircle, Copy, Check, Hash } from 'lucide-react';
import { formatBytes, validatePdfFile } from '../../../utils/fileHelpers';

interface PageDimension {
  pageNumber: number;
  widthPt: number;
  heightPt: number;
  widthInches: number;
  heightInches: number;
  widthMm: number;
  heightMm: number;
  orientation: 'Portrait' | 'Landscape' | 'Square';
}

interface PdfPageResult {
  fileName: string;
  fileSizeBytes: number;
  pageCount: number;
  pageDimensions: PageDimension[];
}

export function PdfPageCounter() {
  const [result, setResult] = useState<PdfPageResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const handleFile = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const val = validatePdfFile(file, 100);
    if (!val.valid) {
      setErrorMessage(val.error || 'Please select a valid PDF file.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const { PDFDocument } = await import('pdf-lib');
      const buffer = await file.arrayBuffer();
      const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
      const pages = doc.getPages();
      const pageCount = pages.length;

      const dimensions: PageDimension[] = pages.slice(0, 10).map((page, idx) => {
        const { width, height } = page.getSize();
        const widthInches = Number((width / 72).toFixed(2));
        const heightInches = Number((height / 72).toFixed(2));
        const widthMm = Math.round(widthInches * 25.4);
        const heightMm = Math.round(heightInches * 25.4);

        let orientation: 'Portrait' | 'Landscape' | 'Square' = 'Portrait';
        if (width > height) orientation = 'Landscape';
        else if (width === height) orientation = 'Square';

        return {
          pageNumber: idx + 1,
          widthPt: Math.round(width),
          heightPt: Math.round(height),
          widthInches,
          heightInches,
          widthMm,
          heightMm,
          orientation,
        };
      });

      setResult({
        fileName: file.name,
        fileSizeBytes: file.size,
        pageCount,
        pageDimensions: dimensions,
      });
    } catch {
      setErrorMessage('Could not parse PDF. The document may be password-protected or have damaged tables.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopySummary = () => {
    if (!result) return;
    const avgKb = (result.fileSizeBytes / (result.pageCount || 1) / 1024).toFixed(1);
    const p1 = result.pageDimensions[0];
    const lines = [
      `File Name: ${result.fileName}`,
      `Total Pages: ${result.pageCount}`,
      `File Size: ${formatBytes(result.fileSizeBytes)} (${avgKb} KB/page average)`,
      p1 ? `Page 1 Size: ${p1.widthMm} × ${p1.heightMm} mm (${p1.widthInches} × ${p1.heightInches} in, ${p1.orientation})` : '',
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard
      .writeText(lines)
      .then(() => {
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">PDF Page Counter &amp; Size Inspector</h2>
        <p className="text-sm text-slate-500 mt-1">
          Count total PDF pages, check file size and average KB per page, and inspect page dimensions in mm, inches, and points.
        </p>
      </div>

      {!result ? (
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-8 text-center bg-slate-50/50 hover:bg-blue-50/20 transition-all cursor-pointer relative mb-6">
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              handleFile(e.target.files);
              e.target.value = '';
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Hash className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-slate-800">
              {isLoading ? 'Counting pages & analyzing dimensions...' : 'Click or drop a PDF file to count pages'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Supports PDF documents up to 100 MB. Local client-side inspection.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6 mb-6">
          {/* File Header + Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Selected Document</p>
              <p className="text-sm font-semibold text-slate-900 font-mono truncate max-w-md">{result.fileName}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSummary ? 'Copied' : 'Copy Summary'}
              </button>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Check another file
              </button>
            </div>
          </div>

          {/* Top Key Metric Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-blue-50/60 border border-blue-200">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">Total Pages</p>
              <p className="text-3xl font-extrabold text-blue-900 mt-1">{result.pageCount}</p>
              <p className="text-2xs text-blue-600/80 mt-1">
                {result.pageCount === 1 ? 'Single-page document' : `Multi-page document (${result.pageCount} pages)`}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">File Size</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{formatBytes(result.fileSizeBytes)}</p>
              <p className="text-2xs text-slate-500 mt-1">
                Average {(result.fileSizeBytes / (result.pageCount || 1) / 1024).toFixed(1)} KB per page
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Page 1 Dimensions</p>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {result.pageDimensions[0] ? `${result.pageDimensions[0].widthMm} × ${result.pageDimensions[0].heightMm} mm` : 'N/A'}
              </p>
              <p className="text-2xs text-slate-500 mt-1">
                {result.pageDimensions[0] ? `${result.pageDimensions[0].orientation} (${result.pageDimensions[0].widthInches} × ${result.pageDimensions[0].heightInches} in)` : ''}
              </p>
            </div>
          </div>

          {/* Per-Page Dimensions Breakdown */}
          {result.pageDimensions.length > 0 && (
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  {result.pageDimensions.length === 1
                    ? 'Page Dimensions Breakdown'
                    : `Per-Page Dimensions Preview (Pages 1–${result.pageDimensions.length})`}
                </span>
                {result.pageCount > result.pageDimensions.length && (
                  <span className="text-2xs text-slate-500">
                    Total Pages ({result.pageCount}) reflects the full document; dimensions preview shows first {result.pageDimensions.length} pages.
                  </span>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/60 border-b border-slate-200 text-slate-500 font-semibold">
                    <tr>
                      <th className="px-4 py-2">Page</th>
                      <th className="px-4 py-2">Millimeters (mm)</th>
                      <th className="px-4 py-2">Inches (in)</th>
                      <th className="px-4 py-2">Points (pt)</th>
                      <th className="px-4 py-2">Orientation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.pageDimensions.map((dim) => (
                      <tr key={dim.pageNumber} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2 font-mono font-semibold text-slate-800">#{dim.pageNumber}</td>
                        <td className="px-4 py-2 font-mono text-slate-700">{dim.widthMm} × {dim.heightMm} mm</td>
                        <td className="px-4 py-2 font-mono text-slate-700">{dim.widthInches} × {dim.heightInches} in</td>
                        <td className="px-4 py-2 font-mono text-slate-500">{dim.widthPt} × {dim.heightPt} pt</td>
                        <td className="px-4 py-2 text-slate-600">{dim.orientation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div className="p-4 mb-6 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Security Guarantee */}
      <div className="flex items-center gap-2 pt-4 border-t border-slate-200 text-xs text-slate-500">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Client-Side Processing. The file is read locally using your browser JavaScript engine without server file upload.</span>
      </div>
    </div>
  );
}
