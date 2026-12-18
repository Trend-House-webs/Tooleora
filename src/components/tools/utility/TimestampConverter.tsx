import React, { useState, useEffect } from 'react';
import { Copy, Check, Clock, Calendar, Info } from 'lucide-react';

function parseDateTimeLocalParts(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  return new Date(Date.UTC(year, month - 1, day, hour, minute, 0, 0));
}

export function TimestampConverter() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [currentSec, setCurrentSec] = useState<number | null>(null);
  const [inputTimestamp, setInputTimestamp] = useState<string>('1700000000');
  const [inputDate, setInputDate] = useState<string>('2023-11-14T22:13');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Sync with client clock and live ticking timer after hydration
  useEffect(() => {
    setMounted(true);
    const nowMs = Date.now();
    const nowSec = Math.floor(nowMs / 1000);
    setCurrentSec(nowSec);
    setInputTimestamp(nowSec.toString());

    const d = new Date(nowMs);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setInputDate(d.toISOString().slice(0, 16));

    const timer = setInterval(() => {
      setCurrentSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Parse input timestamp
  const hasTsInput = inputTimestamp.trim().length > 0;
  const tsNum = Number(inputTimestamp);
  // If timestamp has > 11 digits, parse as milliseconds
  const isMs = tsNum > 99999999999;
  const parsedDate = new Date(isMs ? tsNum : tsNum * 1000);
  const isValidDate = hasTsInput && Number.isFinite(tsNum) && !isNaN(parsedDate.getTime());

  // Convert Date picker to timestamp (deterministic UTC before mount, browser local after mount)
  const dateObj = mounted ? new Date(inputDate) : parseDateTimeLocalParts(inputDate) ?? new Date(0);
  const calculatedSec = !isNaN(dateObj.getTime()) ? Math.floor(dateObj.getTime() / 1000) : 0;
  const calculatedMs = !isNaN(dateObj.getTime()) ? dateObj.getTime() : 0;

  // Relative time helper (only runs post-mount to keep SSR/hydration deterministic)
  const getRelativeTime = (d: Date) => {
    if (!mounted) return 'Calculates relative time in browser';
    const diffSec = Math.round((d.getTime() - Date.now()) / 1000);
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    if (Math.abs(diffSec) < 60) return rtf.format(diffSec, 'second');
    const diffMin = Math.round(diffSec / 60);
    if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute');
    const diffHr = Math.round(diffMin / 60);
    if (Math.abs(diffHr) < 24) return rtf.format(diffHr, 'hour');
    const diffDays = Math.round(diffHr / 24);
    return rtf.format(diffDays, 'day');
  };

  const copyVal = (text: string, key: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 shadow-xs space-y-6 min-w-0 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-lg font-bold text-slate-900">Unix Timestamp Converter</p>
          <p className="text-sm text-slate-500 mt-1">
            Convert Unix epoch timestamps (seconds & milliseconds) to human-readable dates and vice-versa.
          </p>
        </div>
      </div>

      {/* Current Live Epoch Banner */}
      <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E5E7EB] text-[#111111] flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#374151] uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#0866FF]" /> Current Unix Epoch Time
          </span>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#0866FF] mt-1 tabular-nums">
            {currentSec !== null ? currentSec : 'Loading…'}
          </div>
          <p className="text-2xs text-[#374151] mt-0.5">Elapsed seconds since Jan 01 1970 00:00:00 (UTC)</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={currentSec === null}
            onClick={() => currentSec !== null && copyVal(currentSec.toString(), 'live')}
            className="px-3.5 py-2 rounded-xl bg-[#0866FF] hover:bg-[#0654D4] disabled:opacity-60 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedKey === 'live' ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === 'live' ? 'Copied' : 'Copy Epoch Seconds'}
          </button>
          <button
            type="button"
            onClick={() => copyVal(Date.now().toString(), 'live-ms')}
            className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#EFF5FF] border border-[#E5E7EB] text-[#111111] font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedKey === 'live-ms' ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5 text-[#0866FF]" />}
            {copiedKey === 'live-ms' ? 'Copied' : 'Copy Milliseconds'}
          </button>
        </div>
      </div>

      {/* Two-Way Converter Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Timestamp to Human Date */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" /> Convert Timestamp to Date
            </p>
            {isValidDate && (
              <span className={`px-2 py-0.5 rounded text-3xs font-bold uppercase tracking-wider ${
                isMs ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}>
                {isMs ? '13-Digit (Milliseconds)' : '10-Digit (Seconds)'}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Enter Unix Timestamp (Seconds or Milliseconds)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputTimestamp}
                onChange={(e) => setInputTimestamp(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="e.g. 1700000000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm font-bold text-slate-900 focus:outline-hidden focus:border-blue-500 bg-white"
              />
              <button
                type="button"
                onClick={() => setInputTimestamp(Math.floor(Date.now() / 1000).toString())}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold shrink-0 cursor-pointer"
              >
                Now
              </button>
            </div>
            {/* Quick preset buttons */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[
                { label: 'Now (Seconds)', action: () => setInputTimestamp(Math.floor(Date.now() / 1000).toString()) },
                { label: 'Now (Milliseconds)', action: () => setInputTimestamp(Date.now().toString()) },
                { label: '1,700,000,000 (Nov 2023)', action: () => setInputTimestamp('1700000000') },
                { label: 'Year 2030 (1893456000)', action: () => setInputTimestamp('1893456000') },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={p.action}
                  className="px-2 py-0.5 rounded text-3xs font-medium bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 border border-slate-200 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {isValidDate ? (
            <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs sm:text-sm">
              <div className="p-3 bg-slate-50 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-slate-500 font-medium block text-2xs">Coordinated Universal Time</span>
                  <span className="font-mono text-slate-900 font-bold break-words">{parsedDate.toUTCString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(parsedDate.toUTCString(), 'utc')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedKey === 'utc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'utc' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="p-3 bg-white flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-slate-500 font-medium block text-2xs">Local Browser Time</span>
                  <span className="font-mono text-slate-900 font-bold break-words">
                    {mounted ? parsedDate.toString() : parsedDate.toUTCString()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(mounted ? parsedDate.toString() : parsedDate.toUTCString(), 'local')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedKey === 'local' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'local' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="p-3 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-medium block text-2xs">ISO 8601 Extended Format</span>
                  <span className="font-mono text-slate-800">{parsedDate.toISOString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(parsedDate.toISOString(), 'iso')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'iso' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'iso' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="p-3 bg-white flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-medium block text-2xs">Relative Elapsed Time</span>
                  <span className="font-semibold text-blue-700">{getRelativeTime(parsedDate)}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-red-500">Please enter a valid numeric Unix timestamp.</p>
          )}
        </div>

        {/* Right: Date to Timestamp */}
        <div className="space-y-4">
          <p className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" /> Convert Date to Timestamp
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Local Calendar Date & Time
            </label>
            <input
              type="datetime-local"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="w-full min-w-0 max-w-full box-border px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-hidden focus:border-blue-500 bg-white"
            />
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs sm:text-sm">
            <div className="p-4 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-slate-500 font-medium block text-2xs">Seconds (Standard Unix Epoch)</span>
                <span className="font-mono text-blue-900 font-extrabold text-lg sm:text-xl">{calculatedSec}</span>
                <p className="text-3xs text-slate-400 mt-0.5">Used in Python, Linux, PHP, MySQL, and Nginx</p>
              </div>
              <button
                type="button"
                onClick={() => copyVal(calculatedSec.toString(), 'sec')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs"
              >
                {copiedKey === 'sec' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'sec' ? 'Copied' : 'Copy Seconds'}
              </button>
            </div>

            <div className="p-4 bg-white flex items-center justify-between">
              <div>
                <span className="text-slate-500 font-medium block text-2xs">Milliseconds (JavaScript Date.now())</span>
                <span className="font-mono text-slate-800 font-bold text-base sm:text-lg">{calculatedMs}</span>
                <p className="text-3xs text-slate-400 mt-0.5">Used in JavaScript, Node.js, and Java System.currentTimeMillis()</p>
              </div>
              <button
                type="button"
                onClick={() => copyVal(calculatedMs.toString(), 'ms')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-800 flex items-center gap-1 cursor-pointer bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs"
              >
                {copiedKey === 'ms' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'ms' ? 'Copied' : 'Copy Milliseconds'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reference Card */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-2xs text-slate-600 space-y-1">
        <div className="font-semibold text-slate-800 flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>Seconds vs. Milliseconds in Software Development</span>
        </div>
        <p>
          Standard Unix systems, Linux kernel calls, and backend languages (Python, PHP, Go, C) store timestamps in 10-digit <strong>seconds</strong>. Web browsers, JavaScript (<code className="font-mono">Date.now()</code>), and Java use 13-digit <strong>milliseconds</strong>. If your timestamp has 10 digits, multiply by 1,000 for JavaScript; if it has 13 digits, divide by 1,000 for Unix APIs.
        </p>
      </div>
    </div>
  );
}
