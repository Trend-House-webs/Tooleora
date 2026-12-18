import React, { useState, useEffect, useRef } from 'react';
import { Download, RefreshCw, ShieldCheck, AlertCircle, Sliders, CheckCircle2 } from 'lucide-react';
import { ImageDropzone } from './ImageDropzone';
import { validateImageFile, downloadBlob, formatBytes } from '../../../utils/fileHelpers';
import { loadImageFromFile } from '../../../utils/imageCompression';
import { Link } from '../../../context/RouterContext';

interface CompressionOutcome {
  blob: Blob;
  size: number;
  width: number;
  height: number;
  targetAchieved: boolean;
  scaleApplied: number;
  qualityApplied: number;
}

export function PhotoSizeReducer() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [targetKb, setTargetKb] = useState<number>(100);
  const [customKbInput, setCustomKbInput] = useState<string>('100');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [outcome, setOutcome] = useState<CompressionOutcome | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const previewUrlRef = useRef<string>('');
  const processedUrlRef = useRef<string>('');

  // Supported preset thresholds (KB)
  const presets = [20, 50, 100, 200, 500];

  useEffect(() => {
    previewUrlRef.current = previewUrl;
  }, [previewUrl]);

  useEffect(() => {
    processedUrlRef.current = processedUrl;
  }, [processedUrl]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      if (processedUrlRef.current) URL.revokeObjectURL(processedUrlRef.current);
    };
  }, []);

  const handleSelectFile = (selectedFile: File) => {
    setError(null);
    const val = validateImageFile(selectedFile);
    if (!val.valid) {
      setError(val.error || 'Invalid image file.');
      return;
    }
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    if (processedUrlRef.current) URL.revokeObjectURL(processedUrlRef.current);

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setOutcome(null);
    setProcessedUrl('');

    // Trigger reduction with current target
    reduceToTargetKb(selectedFile, targetKb);
  };

  /**
   * Adaptive binary search compression algorithm.
   * Tests quality quantization and proportional dimensional scaling.
   * Strictly evaluates whether the final output Blob size <= targetBytes.
   */
  const reduceToTargetKb = async (targetFile: File, maxKb: number) => {
    setIsProcessing(true);
    setError(null);

    const safeTargetKb = Math.max(5, maxKb);
    const maxBytes = safeTargetKb * 1024;

    try {
      const img = await loadImageFromFile(targetFile);
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;

      if (!naturalWidth || !naturalHeight) {
        throw new Error('Could not determine image dimensions.');
      }

      // Scaling steps to attempt: 100%, 85%, 70%, 55%, 40%, 28%, 18%, 10%
      // Minimum safe canvas dimension is 60px so faces/logos remain decipherable
      const scales = [1.0, 0.85, 0.70, 0.55, 0.40, 0.28, 0.18, 0.10];

      let bestBlobUnderTarget: Blob | null = null;
      let bestScale = 1.0;
      let bestQuality = 0.8;
      let bestWidth = naturalWidth;
      let bestHeight = naturalHeight;

      let smallestBlobOverall: Blob | null = null;
      let smallestScale = 1.0;
      let smallestQuality = 0.05;
      let smallestWidth = naturalWidth;
      let smallestHeight = naturalHeight;

      for (const scale of scales) {
        const targetWidth = Math.max(60, Math.round(naturalWidth * scale));
        const targetHeight = Math.max(60, Math.round(naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;

        // Fill solid white background so transparent PNGs/WebPs export cleanly to JPEG without black boxes
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Binary search across JPEG quality levels (0.05 to 0.95)
        let minQ = 0.05;
        let maxQ = 0.95;
        let foundScaleBlob: Blob | null = null;
        let foundQuality = minQ;

        for (let step = 0; step < 6; step++) {
          const midQ = (minQ + maxQ) / 2;
          const blob: Blob | null = await new Promise((resolve) =>
            canvas.toBlob(resolve, 'image/jpeg', midQ)
          );

          if (blob) {
            // Track absolute smallest blob as best-effort fallback
            if (!smallestBlobOverall || blob.size < smallestBlobOverall.size) {
              smallestBlobOverall = blob;
              smallestScale = scale;
              smallestQuality = midQ;
              smallestWidth = targetWidth;
              smallestHeight = targetHeight;
            }

            if (blob.size <= maxBytes) {
              foundScaleBlob = blob;
              foundQuality = midQ;
              minQ = midQ; // Try to retain higher visual quality while still under target
            } else {
              maxQ = midQ; // File exceeds limit, lower the quality
            }
          }
        }

        // If this scale attempt found a compliant blob, store it as the winner and stop downscaling
        if (foundScaleBlob && foundScaleBlob.size <= maxBytes) {
          bestBlobUnderTarget = foundScaleBlob;
          bestScale = scale;
          bestQuality = foundQuality;
          bestWidth = targetWidth;
          bestHeight = targetHeight;
          break;
        }
      }

      // CRITICAL VERIFICATION: Explicitly re-check if the selected output meets maxBytes
      const targetAchieved = Boolean(bestBlobUnderTarget && bestBlobUnderTarget.size <= maxBytes);
      const finalBlob = targetAchieved ? bestBlobUnderTarget! : smallestBlobOverall;

      if (!finalBlob) {
        throw new Error('Unable to compress this image. Please check that the file is not corrupt.');
      }

      // Double-check final Blob size directly from the real blob instance
      const finalSize = finalBlob.size;
      const isGenuinelyUnderTarget = finalSize <= maxBytes;

      if (processedUrlRef.current) URL.revokeObjectURL(processedUrlRef.current);
      const newUrl = URL.createObjectURL(finalBlob);
      setProcessedUrl(newUrl);

      setOutcome({
        blob: finalBlob,
        size: finalSize,
        width: isGenuinelyUnderTarget ? bestWidth : smallestWidth,
        height: isGenuinelyUnderTarget ? bestHeight : smallestHeight,
        targetAchieved: isGenuinelyUnderTarget,
        scaleApplied: isGenuinelyUnderTarget ? bestScale : smallestScale,
        qualityApplied: isGenuinelyUnderTarget ? bestQuality : smallestQuality,
      });
    } catch (err: any) {
      console.error('Photo size reduction error:', err);
      setError(err?.message || 'Failed to reduce photo size.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTargetChange = (kb: number, syncInput = true) => {
    const validKb = Math.max(5, Math.min(10000, Math.round(kb)));
    setTargetKb(validKb);
    if (syncInput) {
      setCustomKbInput(String(validKb));
    }
    if (file) {
      reduceToTargetKb(file, validKb);
    }
  };

  const handleDownload = () => {
    if (!processedUrl || !file || !outcome) return;
    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || 'photo';

    if (outcome.targetAchieved) {
      downloadBlob(processedUrl, `${baseName}-under-${targetKb}kb.jpg`);
    } else {
      const outputKb = Math.round(outcome.size / 1024);
      downloadBlob(processedUrl, `${baseName}-${outputKb}kb-best-effort.jpg`);
    }
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setFile(null);
    setPreviewUrl('');
    setOutcome(null);
    setProcessedUrl('');
    setError(null);
  };

  return (
    <div className="space-y-8">
      {/* Workspace Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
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
              accept="image/jpeg,image/png,image/webp,image/bmp,image/gif"
              title="Select photo to reduce to target file size"
              subtitle="Reduce photo file sizes to meet 20KB, 50KB, 100KB, 200KB, or custom upload limits for government, job, and exam portals."
            />
          </div>
        ) : (
          <>
            {/* Header / Active File Summary */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900 truncate max-w-sm">{file.name}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Original file size: <span className="font-mono font-medium text-slate-700">{formatBytes(file.size)}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Choose Another Photo
              </button>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Target Size Controls */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="target-kb-input" className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-blue-600" />
                  Target Upload Ceiling (KB Limit)
                </label>
                <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  Requested Ceiling: ≤ {targetKb} KB ({formatBytes(targetKb * 1024)})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {presets.map((kb) => (
                  <button
                    key={kb}
                    type="button"
                    onClick={() => handleTargetChange(kb)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      targetKb === kb
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    Under {kb} KB
                  </button>
                ))}
                <div className="flex items-center gap-1.5 ml-auto">
                  <span className="text-xs text-slate-500 font-medium">Custom:</span>
                  <input
                    id="target-kb-input"
                    type="number"
                    min="5"
                    max="10000"
                    value={customKbInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setCustomKbInput(raw);
                      const val = Number(raw);
                      if (raw.trim() !== '' && !isNaN(val) && val >= 5 && val <= 10000) {
                        handleTargetChange(val, false);
                      }
                    }}
                    onBlur={() => {
                      const val = Number(customKbInput);
                      if (!customKbInput.trim() || isNaN(val)) {
                        setCustomKbInput(String(targetKb));
                      } else {
                        handleTargetChange(val, true);
                      }
                    }}
                    className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono text-center focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  />
                  <span className="text-xs text-slate-500">KB</span>
                </div>
              </div>
            </div>

            {/* Result Status & Verification */}
            {outcome && (
              <>
                {outcome.targetAchieved ? (
                  /* Genuinely Meets Target */
                  <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-3">
                    <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>Target Ceiling Achieved: File is strictly under {targetKb} KB</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-1">
                      <div className="p-2 bg-white rounded-lg border border-emerald-100">
                        <span className="text-[11px] font-semibold text-slate-500 uppercase block">Original</span>
                        <p className="text-sm sm:text-base font-bold font-mono text-slate-800 mt-0.5">{formatBytes(file.size)}</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-emerald-100">
                        <span className="text-[11px] font-semibold text-slate-500 uppercase block">Target Ceiling</span>
                        <p className="text-sm sm:text-base font-bold font-mono text-slate-700 mt-0.5">≤ {targetKb} KB</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-emerald-200 shadow-2xs">
                        <span className="text-[11px] font-semibold text-emerald-700 uppercase block">Actual Output</span>
                        <p className="text-sm sm:text-base font-bold font-mono text-emerald-600 mt-0.5">{formatBytes(outcome.size)}</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-emerald-100">
                        <span className="text-[11px] font-semibold text-slate-500 uppercase block">Dimensions</span>
                        <p className="text-sm sm:text-base font-bold font-mono text-slate-700 mt-0.5">{outcome.width} × {outcome.height}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Target NOT Achieved Warning */
                  <div className="p-4 bg-amber-50/90 border border-amber-300 rounded-xl space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-semibold text-amber-950">Target Size Not Fully Achieved</h3>
                        <p className="text-xs text-amber-900 mt-0.5 leading-relaxed">
                          The compressed output is <span className="font-mono font-bold">{formatBytes(outcome.size)}</span>, which exceeds your requested ceiling of <span className="font-mono font-bold">≤ {targetKb} KB ({formatBytes(targetKb * 1024)})</span>. Compressing this image further would render text or facial features illegible.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center pt-1 text-xs">
                      <div className="p-2 bg-white/80 rounded-lg border border-amber-200">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Requested Target</span>
                        <span className="font-mono font-bold text-slate-800">≤ {targetKb} KB</span>
                      </div>
                      <div className="p-2 bg-white/80 rounded-lg border border-amber-200">
                        <span className="text-[10px] text-amber-700 uppercase font-semibold block">Smallest Achieved</span>
                        <span className="font-mono font-bold text-amber-800">{formatBytes(outcome.size)}</span>
                      </div>
                      <div className="p-2 bg-white/80 rounded-lg border border-amber-200 col-span-2 sm:col-span-1">
                        <span className="text-[10px] text-slate-500 uppercase font-semibold block">Excess Over Target</span>
                        <span className="font-mono font-bold text-rose-600">+{formatBytes(outcome.size - targetKb * 1024)}</span>
                      </div>
                    </div>

                    <div className="p-2.5 bg-white/60 rounded-lg text-xs text-slate-700 space-y-1">
                      <p className="font-medium text-slate-900">Recommended solutions:</p>
                      <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
                        <li>
                          Try selecting a slightly higher target (such as{' '}
                          <button
                            type="button"
                            onClick={() => handleTargetChange(targetKb < 50 ? 50 : targetKb < 100 ? 100 : 200)}
                            className="text-blue-600 font-semibold underline hover:text-blue-800 cursor-pointer"
                          >
                            {targetKb < 50 ? '50 KB' : targetKb < 100 ? '100 KB' : '200 KB'}
                          </button>
                          ) if your application portal allows it.
                        </li>
                        <li>
                          Use{' '}
                          <Link to="/tools/crop-image" className="text-blue-600 font-semibold underline hover:text-blue-800">
                            Crop Image
                          </Link>{' '}
                          to trim out empty background margins around your subject before compressing.
                        </li>
                        <li>
                          Use{' '}
                          <Link to="/tools/image-resizer" className="text-blue-600 font-semibold underline hover:text-blue-800">
                            Image Resizer
                          </Link>{' '}
                          to reduce image dimensions (e.g., to 600×600 px) before setting a strict KB target.
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Preview Container */}
            <div className="relative rounded-xl border border-slate-200 overflow-hidden bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] min-h-[220px] max-h-[460px] flex items-center justify-center p-4">
              <img
                src={processedUrl || previewUrl}
                alt="Reduced preview"
                className="max-h-[400px] max-w-full object-contain rounded-lg shadow-sm"
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-2xs flex flex-col items-center justify-center gap-2 text-xs font-semibold text-blue-600">
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Evaluating binary search quantization to reach ≤ {targetKb} KB...</span>
                </div>
              )}
            </div>

            {/* Action Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isProcessing || !outcome}
                className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 disabled:opacity-50 text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer shadow-xs ${
                  outcome?.targetAchieved
                    ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    : 'bg-amber-600 hover:bg-amber-700 active:bg-amber-800'
                }`}
              >
                <Download className="w-4 h-4" />
                {outcome?.targetAchieved ? (
                  <span>Download Photo ({formatBytes(outcome.size)} · Under {targetKb} KB)</span>
                ) : (
                  <span>Download Best-Effort Result ({outcome ? formatBytes(outcome.size) : ''})</span>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Privacy note */}
            <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Reduced locally in your browser memory. No photos are uploaded to external servers.</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
