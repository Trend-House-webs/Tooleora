import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sliders,
} from 'lucide-react';
import { ImageDropzone } from './ImageDropzone';
import { formatBytes, validateImageFile, downloadBlob } from '../../../utils/fileHelpers';
import { compressImageClientSide, CompressionResult } from '../../../utils/imageCompression';

export function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [originalPreviewUrl, setOriginalPreviewUrl] = useState<string>('');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [quality, setQuality] = useState<number>(75);
  const [exportAsWebp, setExportAsWebp] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'compressed' | 'original'>('compressed');
  const originalPreviewUrlRef = useRef<string>('');
  const compressedUrlRef = useRef<string>('');

  useEffect(() => {
    originalPreviewUrlRef.current = originalPreviewUrl;
  }, [originalPreviewUrl]);

  useEffect(() => {
    compressedUrlRef.current = compressedUrl;
  }, [compressedUrl]);

  useEffect(() => {
    return () => {
      if (originalPreviewUrlRef.current) URL.revokeObjectURL(originalPreviewUrlRef.current);
      if (compressedUrlRef.current) URL.revokeObjectURL(compressedUrlRef.current);
    };
  }, []);

  const handleSelectFile = (selectedFile: File) => {
    setError(null);
    const val = validateImageFile(selectedFile);
    if (!val.valid) {
      setError(val.error || 'Invalid image file.');
      return;
    }

    if (originalPreviewUrlRef.current) URL.revokeObjectURL(originalPreviewUrlRef.current);
    if (compressedUrlRef.current) URL.revokeObjectURL(compressedUrlRef.current);

    setFile(selectedFile);
    const objUrl = URL.createObjectURL(selectedFile);
    setOriginalPreviewUrl(objUrl);
    setCompressedUrl('');
    setResult(null);

    runCompression(selectedFile, quality, exportAsWebp);
  };

  const runCompression = async (targetFile: File, q: number, toWebp: boolean) => {
    setIsProcessing(true);
    setError(null);

    try {
      let desiredFormat: 'image/jpeg' | 'image/png' | 'image/webp' | undefined = undefined;
      if (toWebp) {
        desiredFormat = 'image/webp';
      }

      const res = await compressImageClientSide(targetFile, q, desiredFormat);
      setResult(res);

      if (compressedUrlRef.current) URL.revokeObjectURL(compressedUrlRef.current);
      const newUrl = URL.createObjectURL(res.blob);
      setCompressedUrl(newUrl);
    } catch (err: any) {
      console.error('Compression error:', err);
      setError(err?.message || 'Failed to compress image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (file) {
      runCompression(file, newQuality, exportAsWebp);
    }
  };

  const handleWebpToggle = (checked: boolean) => {
    setExportAsWebp(checked);
    if (file) {
      runCompression(file, quality, checked);
    }
  };

  const handleDownload = () => {
    if (!compressedUrl || !file) return;

    let extension = 'jpg';
    if (result) {
      extension =
        result.outputFormat === 'image/png'
          ? 'png'
          : result.outputFormat === 'image/webp'
          ? 'webp'
          : 'jpg';
    } else {
      extension = file.name.substring(file.name.lastIndexOf('.') + 1) || 'jpg';
    }

    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || 'image';
    downloadBlob(compressedUrl, `${baseName}-compressed.${extension}`);
  };

  const handleReset = () => {
    if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
    if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    setFile(null);
    setOriginalPreviewUrl('');
    setCompressedUrl('');
    setResult(null);
    setError(null);
    setQuality(75);
    setExportAsWebp(false);
  };

  const isPng = file ? file.type === 'image/png' || file.name.toLowerCase().endsWith('.png') : false;

  return (
    <div className="space-y-6">
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] p-5 sm:p-8 shadow-[0_12px_36px_rgba(17,17,17,0.04)] space-y-6">
        {!file ? (
          <div className="space-y-4">
            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <ImageDropzone
              onImageSelected={handleSelectFile}
              accept="image/jpeg,image/jpg,image/png,image/webp,image/bmp"
              title="Upload Your Image"
              subtitle="Supports JPG, PNG, WebP, and BMP up to 50 MB · Browser-only processing"
            />
          </div>
        ) : (
          <>
            {/* Top File Summary & Reset */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E7EB]">
              <div className="min-w-0">
                <h2 className="text-base font-bold text-[#111111] truncate max-w-sm">
                  {file.name}
                </h2>
                <p className="text-xs text-[#374151] mt-0.5 tabular-nums">
                  {result ? `${result.width} × ${result.height} px` : 'Decoding dimensions...'} · Format:{' '}
                  {file.type.replace('image/', '').toUpperCase() || 'IMAGE'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111111] bg-[#F7F9FC] hover:bg-[#EFF5FF] border border-[#E5E7EB] rounded-xl transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Choose Another Image
              </button>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Compression Result KPI Strip */}
            {result && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB]">
                <div className="text-center p-2">
                  <span className="text-[11px] font-bold text-[#374151] uppercase tracking-wider block mb-1">
                    Original File Size
                  </span>
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[#111111]">
                    {formatBytes(result.originalSize)}
                  </span>
                </div>

                <div className="text-center p-2 border-y sm:border-y-0 sm:border-x border-[#E5E7EB]">
                  <span className="text-[11px] font-bold text-[#374151] uppercase tracking-wider block mb-1">
                    Compressed Output
                  </span>
                  <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-[#0866FF]">
                    {formatBytes(result.outputSize)}
                  </span>
                </div>

                <div className="text-center p-2">
                  <span className="text-[11px] font-bold text-[#374151] uppercase tracking-wider block mb-1">
                    Storage Saved
                  </span>
                  <span
                    className={`text-lg sm:text-xl font-bold font-mono tabular-nums ${
                      result.savingsPercent > 0
                        ? 'text-[#16A34A]'
                        : 'text-[#374151]'
                    }`}
                  >
                    {result.savingsPercent > 0 ? `-${result.savingsPercent}%` : '0%'}
                  </span>
                </div>
              </div>
            )}

            {/* Explanatory notice if already optimized */}
            {result?.isAlreadyOptimized && (
              <div className="p-4 bg-amber-50/90 border border-amber-200 text-amber-900 text-xs sm:text-sm rounded-xl flex items-start gap-2.5 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-950 mb-0.5">
                    Image Already Highly Optimized
                  </p>
                  <p>
                    Re-compressing this file with current settings would increase its byte size rather than decrease it. The original file has been preserved to avoid unnecessary quality degradation.
                  </p>
                </div>
              </div>
            )}

            {/* Controls: Quality Slider & Options */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="quality-slider"
                  className="text-sm font-bold text-[#111111] flex items-center gap-2"
                >
                  <Sliders className="w-4 h-4 text-[#0866FF]" />
                  Compression Quality:{' '}
                  <span className="text-[#0866FF] font-mono tabular-nums">
                    {quality}%
                  </span>
                </label>
                <span className="text-xs text-[#374151] font-medium">
                  {quality >= 85
                    ? 'High Clarity'
                    : quality >= 65
                    ? 'Recommended Balance'
                    : 'Maximum Compression'}
                </span>
              </div>

              <input
                id="quality-slider"
                type="range"
                min="10"
                max="100"
                step="5"
                value={quality}
                onChange={(e) => handleQualityChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0866FF] focus:outline-hidden"
              />

              {/* Quality presets */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#374151] pt-1">
                <button
                  type="button"
                  onClick={() => handleQualityChange(50)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    quality === 50
                      ? 'bg-[#0866FF] text-white border-[#0866FF] font-bold'
                      : 'bg-[#F7F9FC] border-[#E5E7EB] hover:border-[#0866FF]'
                  }`}
                >
                  Max Compression (50%)
                </button>
                <button
                  type="button"
                  onClick={() => handleQualityChange(75)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    quality === 75
                      ? 'bg-[#0866FF] text-white border-[#0866FF] font-bold'
                      : 'bg-[#F7F9FC] border-[#E5E7EB] hover:border-[#0866FF]'
                  }`}
                >
                  Balanced (75%)
                </button>
                <button
                  type="button"
                  onClick={() => handleQualityChange(90)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    quality === 90
                      ? 'bg-[#0866FF] text-white border-[#0866FF] font-bold'
                      : 'bg-[#F7F9FC] border-[#E5E7EB] hover:border-[#0866FF]'
                  }`}
                >
                  High Clarity (90%)
                </button>
              </div>

              {/* PNG specific controls */}
              {isPng && (
                <div className="p-4 bg-[#F7F9FC] rounded-2xl border border-[#E5E7EB] space-y-2.5 text-xs text-[#374151]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[#111111]">
                      PNG Color Quantization Active
                    </span>
                    <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Preserves Alpha Transparency
                    </span>
                  </div>
                  <p className="text-[#374151] leading-relaxed">
                    PNG files are compressed using 8-bit adaptive palette quantization with DEFLATE encoding. Transparent layers and crisp graphic edges remain intact.
                  </p>
                  <label className="flex items-center gap-2 pt-1 font-medium cursor-pointer text-[#111111]">
                    <input
                      type="checkbox"
                      checked={exportAsWebp}
                      onChange={(e) => handleWebpToggle(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0866FF] focus:ring-[#0866FF]"
                    />
                    <span>Convert PNG to modern WebP format for smaller web files</span>
                  </label>
                </div>
              )}
            </div>

            {/* Preview Section */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 p-1 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('compressed')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'compressed'
                        ? 'bg-[#FFFFFF] text-[#111111] shadow-xs'
                        : 'text-[#374151] hover:text-[#111111]'
                    }`}
                  >
                    Compressed Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('original')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'original'
                        ? 'bg-[#FFFFFF] text-[#111111] shadow-xs'
                        : 'text-[#374151] hover:text-[#111111]'
                    }`}
                  >
                    Original View
                  </button>
                </div>

                {isProcessing && (
                  <span className="text-xs text-[#0866FF] font-semibold flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Processing locally...
                  </span>
                )}
              </div>

              <div className="relative rounded-2xl border border-[#E5E7EB] overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] min-h-[220px] max-h-[460px] flex items-center justify-center p-4">
                <img
                  src={activeTab === 'compressed' && compressedUrl ? compressedUrl : originalPreviewUrl}
                  alt="Compression Preview"
                  className="max-h-[420px] max-w-full object-contain rounded-lg shadow-sm"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isProcessing || !compressedUrl}
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0866FF] hover:bg-[#0654D4] disabled:opacity-50 text-white font-bold rounded-xl text-sm transition-colors cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4" />
                Download Compressed Image
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-3.5 bg-[#F7F9FC] hover:bg-[#EFF5FF] border border-[#E5E7EB] text-[#111111] font-semibold rounded-xl text-sm transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Privacy note */}
            <div className="pt-4 border-t border-[#E5E7EB] flex items-center gap-2 text-xs text-[#374151]">
              <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>Processed locally in your browser memory. No images are uploaded to external servers.</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
