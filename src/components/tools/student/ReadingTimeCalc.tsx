import React, { useState } from 'react';
import { BookOpen, Copy, Check } from 'lucide-react';

const SAMPLE_TEXT =
  'The pursuit of focused knowledge acquisition requires deliberate cognitive habits and structured reading practices. When students and researchers approach technical literature, comprehension speeds naturally vary depending upon vocabulary density, subject familiarity, and reading purpose. By analyzing word counts and estimated durations, authors can structure presentations, articles, and lectures with realistic pacing and optimal audience retention.';

export function ReadingTimeCalc() {
  const [text, setText] = useState<string>('');
  const [isSampleLoaded, setIsSampleLoaded] = useState<boolean>(false);
  const [customWpmInput, setCustomWpmInput] = useState<string>('225');
  const [copied, setCopied] = useState<boolean>(false);

  const parsedWpm = parseInt(customWpmInput, 10);
  const customWpm = Number.isFinite(parsedWpm) && parsedWpm >= 10 ? Math.min(1000, parsedWpm) : 225;

  const trimmed = text.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const characterCount = text.length;
  const hasText = wordCount > 0;

  const calcDuration = (wpm: number) => {
    const safeWpm = wpm > 0 ? wpm : 225;
    const totalSeconds = Math.round((wordCount / safeWpm) * 60);
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    if (m === 0) return `${s}s`;
    return `${m}m ${s}s`;
  };

  const averageReading = calcDuration(225);
  const fastReading = calcDuration(300);
  const speakingPace = calcDuration(130);
  const customDuration = calcDuration(customWpm);

  const handleTextChange = (value: string) => {
    setText(value);
    if (value !== SAMPLE_TEXT) {
      setIsSampleLoaded(false);
    }
    if (!value.trim()) {
      setCopied(false);
    }
  };

  const handleLoadSample = () => {
    setText(SAMPLE_TEXT);
    setIsSampleLoaded(true);
    setCopied(false);
  };

  const handleClear = () => {
    setText('');
    setIsSampleLoaded(false);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!hasText) return;
    navigator.clipboard
      .writeText(`${wordCount} words · Reading time: ~${averageReading} · Speaking time: ~${speakingPace}`)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Primary Reading Metrics or Clean Initial Instruction */}
      {hasText ? (
        <div className="space-y-3">
          {isSampleLoaded && (
            <div className="px-3.5 py-2 bg-amber-50 border border-amber-200/80 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
              <span>
                <strong>Sample Text Loaded:</strong> Showing pacing estimates for the example passage below.
              </span>
              <button
                type="button"
                onClick={handleClear}
                className="font-semibold text-amber-800 hover:text-amber-950 underline cursor-pointer"
              >
                Clear Sample
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-blue-50/70 border border-blue-200/60 rounded-xl text-center">
              <span className="text-[11px] font-semibold text-blue-700 uppercase">Average Reading</span>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-blue-600 mt-1">{averageReading}</p>
              <span className="text-[10px] text-slate-500 mt-0.5 block">225 words/min</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Speech / Speaking</span>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-800 mt-1">{speakingPace}</p>
              <span className="text-[10px] text-slate-500 mt-0.5 block">130 words/min</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Word Count</span>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-800 mt-1">{wordCount}</p>
              <span className="text-[10px] text-slate-500 mt-0.5 block">{characterCount} characters</span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Fast Skim</span>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-800 mt-1">{fastReading}</p>
              <span className="text-[10px] text-slate-500 mt-0.5 block">300 words/min</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
            <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Enter your text to calculate reading and speaking time.</span>
          </div>
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/70 rounded-lg transition-colors cursor-pointer"
          >
            Load Sample Text
          </button>
        </div>
      )}

      {/* Main Textarea */}
      <div>
        <textarea
          rows={7}
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Paste or type your text here..."
          className="w-full p-4 text-base text-slate-800 bg-slate-50/60 border border-slate-300 rounded-2xl focus:bg-white focus:outline-hidden focus:border-blue-500 leading-relaxed font-sans"
        />
      </div>

      {/* Controls & Custom WPM */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs">
        <div className="flex items-center gap-2">
          <label htmlFor="custom-wpm" className="font-semibold text-slate-700">Custom Reading Speed (WPM):</label>
          <input
            id="custom-wpm"
            type="number"
            min="10"
            max="1000"
            value={customWpmInput}
            onChange={(e) => setCustomWpmInput(e.target.value)}
            onBlur={() => setCustomWpmInput(String(customWpm))}
            className="w-20 px-2 py-1 bg-white border border-slate-300 rounded font-mono text-center"
          />
          <span className="font-mono text-blue-600 font-bold">
            {hasText ? `→ ${customDuration}` : '→ —'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {hasText && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-medium text-slate-700 hover:bg-slate-50 shadow-2xs cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Summary'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
              >
                Clear Text
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
