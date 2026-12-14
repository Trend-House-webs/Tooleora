import React, { useState } from 'react';
import { Copy, Check, Scaling, ArrowRightLeft, Info, Monitor, Video } from 'lucide-react';

export function AspectRatioCalc() {
  const [calcMode, setCalcMode] = useState<'findDim' | 'findRatio'>('findDim');

  // Mode 1: Given ratio W:H and one dimension, calculate the other
  const [ratioW, setRatioW] = useState<string>('16');
  const [ratioH, setRatioH] = useState<string>('9');
  const [knownW, setKnownW] = useState<string>('1920');
  const [knownH, setKnownH] = useState<string>('1080');
  const [solveFor, setSolveFor] = useState<'height' | 'width'>('height');

  // Mode 2: Given W & H, find reduced ratio
  const [customW, setCustomW] = useState<string>('1920');
  const [customH, setCustomH] = useState<string>('1080');

  const [copied, setCopied] = useState<boolean>(false);

  // Common aspect ratio presets
  const presets = [
    { label: '16:9 (Widescreen HD/4K)', w: '16', h: '9' },
    { label: '9:16 (TikTok / Reels / Shorts)', w: '9', h: '16' },
    { label: '4:3 (Classic TV / iPad)', w: '4', h: '3' },
    { label: '1:1 (Square / Instagram)', w: '1', h: '1' },
    { label: '21:9 (Ultrawide Cinema)', w: '21', h: '9' },
    { label: '3:2 (35mm DSLR Classic)', w: '3', h: '2' },
  ];

  // Mode 2 common pixel resolution presets
  const resolutionPresets = [
    { label: '1920 × 1080 (1080p FHD)', w: '1920', h: '1080' },
    { label: '3840 × 2160 (4K UHD)', w: '3840', h: '2160' },
    { label: '1280 × 720 (720p HD)', w: '1280', h: '720' },
    { label: '1080 × 1920 (Vertical 9:16)', w: '1080', h: '1920' },
    { label: '1024 × 768 (Standard 4:3)', w: '1024', h: '768' },
    { label: '1080 × 1080 (Square 1:1)', w: '1080', h: '1080' },
  ];

  // Calculations
  const parsedRW = parseFloat(ratioW);
  const parsedRH = parseFloat(ratioH);
  const parsedKW = parseFloat(knownW);
  const parsedKH = parseFloat(knownH);

  const isRatioValid = Number.isFinite(parsedRW) && parsedRW > 0 && Number.isFinite(parsedRH) && parsedRH > 0;
  const isKnownDimValid =
    solveFor === 'height'
      ? Number.isFinite(parsedKW) && parsedKW > 0
      : Number.isFinite(parsedKH) && parsedKH > 0;
  const isFindDimValid = isRatioValid && isKnownDimValid;

  const calculatedHeight = isFindDimValid ? Math.round((parsedKW * parsedRH) / parsedRW) : null;
  const calculatedWidth = isFindDimValid ? Math.round((parsedKH * parsedRW) / parsedRH) : null;

  const gcd = (a: number, b: number): number => {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    return b === 0 ? a : gcd(b, a % b);
  };

  const parsedCW = parseInt(customW, 10);
  const parsedCH = parseInt(customH, 10);
  const isFindRatioValid = Number.isFinite(parsedCW) && parsedCW > 0 && Number.isFinite(parsedCH) && parsedCH > 0;
  const divisor = isFindRatioValid ? gcd(parsedCW, parsedCH) || 1 : 1;
  const reducedRatio = isFindRatioValid ? `${parsedCW / divisor}:${parsedCH / divisor}` : '—';
  const decimalRatio = isFindRatioValid ? (parsedCW / parsedCH).toFixed(3) : '—';

  const handleCopy = (text: string) => {
    if (!text || text.includes('—')) return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Mode Switcher */}
      <div className="flex border-b border-slate-200 gap-2 pb-4 overflow-x-auto">
        <button
          type="button"
          onClick={() => setCalcMode('findDim')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
            calcMode === 'findDim'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Calculate Missing Dimension (Width or Height)
        </button>
        <button
          type="button"
          onClick={() => setCalcMode('findRatio')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
            calcMode === 'findRatio'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          Find Aspect Ratio from Pixels (W × H)
        </button>
      </div>

      {calcMode === 'findDim' ? (
        <div className="max-w-xl mx-auto space-y-6">
          {/* Preset Buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Common Display Aspect Ratios
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {presets.map((p) => {
                const isActive = ratioW === p.w && ratioH === p.h;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setRatioW(p.w);
                      setRatioH(p.h);
                    }}
                    className={`p-2 rounded-lg text-xs text-left border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="font-mono font-bold block">{p.w}:{p.h}</span>
                    <span className="text-[10px] text-slate-500 truncate block">{p.label.slice(p.label.indexOf('('))}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ratio Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="ratio-w" className="block text-xs font-semibold text-slate-700 mb-1">Ratio Width</label>
              <input
                id="ratio-w"
                type="number"
                step="any"
                value={ratioW}
                onChange={(e) => setRatioW(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-center font-bold"
              />
            </div>
            <div>
              <label htmlFor="ratio-h" className="block text-xs font-semibold text-slate-700 mb-1">Ratio Height</label>
              <input
                id="ratio-h"
                type="number"
                step="any"
                value={ratioH}
                onChange={(e) => setRatioH(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-center font-bold"
              />
            </div>
          </div>

          {/* Solve For Radio */}
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-700">
            <span>Known Dimension:</span>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="solve-type"
                checked={solveFor === 'height'}
                onChange={() => setSolveFor('height')}
                className="text-blue-600"
              />
              <span>Enter Width → Get Height</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="solve-type"
                checked={solveFor === 'width'}
                onChange={() => setSolveFor('width')}
                className="text-blue-600"
              />
              <span>Enter Height → Get Width</span>
            </label>
          </div>

          {/* Known Input & Result */}
          {solveFor === 'height' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <label htmlFor="known-w" className="block text-xs font-semibold text-slate-700 mb-1">Enter Width (px)</label>
                <input
                  id="known-w"
                  type="number"
                  value={knownW}
                  onChange={(e) => setKnownW(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base font-mono font-bold"
                  placeholder="e.g. 1920"
                />
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
                <span className="text-[11px] font-semibold text-blue-700 uppercase">Calculated Height</span>
                {isFindDimValid && calculatedHeight !== null ? (
                  <>
                    <p className="text-2xl sm:text-3xl font-bold font-mono text-blue-600 mt-1">{calculatedHeight} px</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Proportion: {parsedKW} × {calculatedHeight} ({ratioW}:{ratioH})
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(`${parsedKW}x${calculatedHeight}`)}
                      className="mt-2 text-2xs font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      {copied ? 'Copied!' : 'Copy Dimensions'}
                    </button>
                  </>
                ) : (
                  <p className="text-xs font-medium text-rose-600 mt-2">
                    Enter positive numbers greater than 0 for ratio and width.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <label htmlFor="known-h" className="block text-xs font-semibold text-slate-700 mb-1">Enter Height (px)</label>
                <input
                  id="known-h"
                  type="number"
                  value={knownH}
                  onChange={(e) => setKnownH(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base font-mono font-bold"
                  placeholder="e.g. 1080"
                />
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
                <span className="text-[11px] font-semibold text-blue-700 uppercase">Calculated Width</span>
                {isFindDimValid && calculatedWidth !== null ? (
                  <>
                    <p className="text-2xl sm:text-3xl font-bold font-mono text-blue-600 mt-1">{calculatedWidth} px</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Proportion: {calculatedWidth} × {parsedKH} ({ratioW}:{ratioH})
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(`${calculatedWidth}x${parsedKH}`)}
                      className="mt-2 text-2xs font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      {copied ? 'Copied!' : 'Copy Dimensions'}
                    </button>
                  </>
                ) : (
                  <p className="text-xs font-medium text-rose-600 mt-2">
                    Enter positive numbers greater than 0 for ratio and height.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* MODE 2: Find Ratio from Pixels */
        <div className="max-w-xl mx-auto space-y-6">
          {/* Resolution Presets */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Common Pixel Resolutions
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {resolutionPresets.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => {
                    setCustomW(r.w);
                    setCustomH(r.h);
                  }}
                  className={`p-2 rounded-lg text-xs text-left border transition-colors cursor-pointer ${
                    customW === r.w && customH === r.h
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="font-mono font-bold block">{r.w} × {r.h}</span>
                  <span className="text-[10px] text-slate-500 truncate block">{r.label.slice(r.label.indexOf('('))}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="custom-w" className="block text-xs font-semibold text-slate-700 mb-1">Image Width (px)</label>
              <input
                id="custom-w"
                type="number"
                value={customW}
                onChange={(e) => setCustomW(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base font-mono font-bold"
                placeholder="1920"
              />
            </div>
            <div>
              <label htmlFor="custom-h" className="block text-xs font-semibold text-slate-700 mb-1">Image Height (px)</label>
              <input
                id="custom-h"
                type="number"
                value={customH}
                onChange={(e) => setCustomH(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base font-mono font-bold"
                placeholder="1080"
              />
            </div>
          </div>

          <div className="p-6 bg-blue-50/70 rounded-2xl border border-blue-200 text-center space-y-3">
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Simplified Aspect Ratio</span>
            {isFindRatioValid ? (
              <>
                <div className="text-5xl font-extrabold font-mono text-blue-900">
                  {reducedRatio}
                </div>
                <p className="text-xs text-slate-600">
                  Decimal ratio: <strong className="font-mono text-slate-800">{decimalRatio}:1</strong> · GCD factor: <strong className="font-mono text-slate-800">{divisor}</strong>
                </p>

                <button
                  type="button"
                  onClick={() => handleCopy(reducedRatio)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-blue-200 rounded-lg text-xs font-medium text-blue-700 hover:bg-blue-50 shadow-2xs cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy Aspect Ratio'}
                </button>
              </>
            ) : (
              <p className="text-sm font-medium text-rose-600">
                Enter positive width and height pixel values greater than 0.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
