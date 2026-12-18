import React, { useState } from 'react';
import { FileText, RefreshCw, ShieldCheck, AlertCircle, Copy, Check } from 'lucide-react';
import { formatBytes, validatePdfFile } from '../../../utils/fileHelpers';

interface PdfInfo {
  name: string;
  sizeFormatted: string;
  sizeBytes: number;
  pdfVersion: string;
  pageCount: number;
  isEncrypted: boolean;
  title?: string;
  author?: string;
  subject?: string;
  creator?: string;
  producer?: string;
  creationDate?: string;
  modificationDate?: string;
}

export function PdfMetadataViewer() {
  const [file, setFile] = useState<File | null>(null);
  const [pdfInfo, setPdfInfo] = useState<PdfInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    e.target.value = '';
    if (!selectedFile) return;

    const val = validatePdfFile(selectedFile, 100);
    if (!val.valid) {
      setError(val.error || 'Please select a valid PDF file.');
      return;
    }

    setError(null);
    setFile(selectedFile);
    setIsLoading(true);

    try {
      const buffer = await selectedFile.arrayBuffer();
      const headerChunk = new TextDecoder('latin1').decode(
        new Uint8Array(buffer.slice(0, Math.min(buffer.byteLength, 1024)))
      );

      const sigIndex = headerChunk.indexOf('%PDF-');
      if (sigIndex === -1) {
        setError('Invalid PDF file: missing %PDF- header signature.');
        setFile(null);
        setPdfInfo(null);
        return;
      }

      const verMatch = headerChunk.slice(sigIndex).match(/%PDF-([0-9]+\.[0-9]+)/);
      const pdfVersion = verMatch ? `PDF ${verMatch[1]}` : 'Unknown';

      const { PDFDocument } = await import('pdf-lib');
      let doc;
      let isEncrypted = false;

      try {
        doc = await PDFDocument.load(buffer, { ignoreEncryption: false });
      } catch (loadErr: any) {
        const msg = String(loadErr?.message || '').toLowerCase();
        if (msg.includes('encrypt')) {
          isEncrypted = true;
          try {
            doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
          } catch {
            setError('This PDF is encrypted and requires a password before its internal metadata can be read.');
            setFile(null);
            setPdfInfo(null);
            return;
          }
        } else {
          setError('Could not parse PDF structure. The file may be corrupted or use an unsupported PDF format.');
          setFile(null);
          setPdfInfo(null);
          return;
        }
      }

      const formatMetaDate = (d: Date | undefined): string | undefined => {
        if (!d || isNaN(d.getTime())) return undefined;
        return d.toLocaleString();
      };

      setPdfInfo({
        name: selectedFile.name,
        sizeFormatted: formatBytes(selectedFile.size),
        sizeBytes: selectedFile.size,
        pdfVersion,
        pageCount: doc.getPageCount(),
        isEncrypted,
        title: doc.getTitle() || undefined,
        author: doc.getAuthor() || undefined,
        subject: doc.getSubject() || undefined,
        creator: doc.getCreator() || undefined,
        producer: doc.getProducer() || undefined,
        creationDate: formatMetaDate(doc.getCreationDate()),
        modificationDate: formatMetaDate(doc.getModificationDate()),
      });
    } catch {
      setError('Could not read the selected PDF file. Please try another valid PDF document.');
      setFile(null);
      setPdfInfo(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!pdfInfo) return;
    const summary = [
      `File Name: ${pdfInfo.name}`,
      `File Size: ${pdfInfo.sizeFormatted} (${pdfInfo.sizeBytes.toLocaleString()} bytes)`,
      `PDF Version: ${pdfInfo.pdfVersion}`,
      `Page Count: ${pdfInfo.pageCount}`,
      `Encryption: ${pdfInfo.isEncrypted ? 'Encrypted / Password Protected' : 'Unencrypted'}`,
      pdfInfo.title ? `Title: ${pdfInfo.title}` : '',
      pdfInfo.author ? `Author: ${pdfInfo.author}` : '',
      pdfInfo.subject ? `Subject: ${pdfInfo.subject}` : '',
      pdfInfo.creator ? `Creator Application: ${pdfInfo.creator}` : '',
      pdfInfo.producer ? `Producer: ${pdfInfo.producer}` : '',
      pdfInfo.creationDate ? `Created On: ${pdfInfo.creationDate}` : '',
      pdfInfo.modificationDate ? `Modified On: ${pdfInfo.modificationDate}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard
      .writeText(summary)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  const handleReset = () => {
    setFile(null);
    setPdfInfo(null);
    setError(null);
  };

  if (!file || !pdfInfo) {
    return (
      <div className="space-y-4">
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-8 sm:p-12 text-center transition-colors bg-white">
          <FileText className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-900">
            {isLoading ? 'Reading PDF metadata locally...' : 'Select PDF document to inspect'}
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Inspect document title, author, subject, creator, producer, timestamps, PDF version, and encryption status up to 100 MB client-side.
          </p>
          <label className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors shadow-xs">
            {isLoading ? 'Inspecting...' : 'Browse PDF File'}
            <input type="file" accept="application/pdf,.pdf" onChange={handleSelectFile} className="hidden" />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900 truncate max-w-sm">{pdfInfo.name}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{pdfInfo.sizeFormatted} · {pdfInfo.pdfVersion}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Data'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Inspect Another
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-blue-50/70 border border-blue-200/60 rounded-xl text-center">
          <span className="text-[11px] font-semibold text-blue-700 uppercase">PDF Standard</span>
          <p className="text-xl font-extrabold font-mono text-blue-700 mt-2">{pdfInfo.pdfVersion}</p>
        </div>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Encryption</span>
          <p className="text-sm font-bold text-slate-800 mt-2.5">
            {pdfInfo.isEncrypted ? 'Encrypted' : 'Unencrypted'}
          </p>
        </div>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">File Size</span>
          <p className="text-base font-bold font-mono text-slate-800 mt-2.5">{pdfInfo.sizeFormatted}</p>
        </div>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Pages</span>
          <p className="text-xl font-bold font-mono text-slate-800 mt-2">{pdfInfo.pageCount}</p>
        </div>
      </div>

      {/* Metadata Table */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Internal Metadata Attributes</h3>
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
          <div className="flex justify-between gap-4 p-3 bg-white">
            <span className="text-slate-500 shrink-0">File Name</span>
            <span className="font-semibold text-slate-900 break-all text-right">{pdfInfo.name}</span>
          </div>
          <div className="flex justify-between gap-4 p-3 bg-slate-50/50">
            <span className="text-slate-500 shrink-0">File Size</span>
            <span className="font-mono text-slate-900 text-right">{pdfInfo.sizeFormatted} ({pdfInfo.sizeBytes.toLocaleString()} bytes)</span>
          </div>
          <div className="flex justify-between gap-4 p-3 bg-white">
            <span className="text-slate-500 shrink-0">Document Title</span>
            <span className="font-semibold text-slate-900 text-right">{pdfInfo.title || 'Not embedded'}</span>
          </div>
          <div className="flex justify-between gap-4 p-3 bg-slate-50/50">
            <span className="text-slate-500 shrink-0">Author</span>
            <span className="text-slate-900 text-right">{pdfInfo.author || 'Not embedded'}</span>
          </div>
          {pdfInfo.subject && (
            <div className="flex justify-between gap-4 p-3 bg-white">
              <span className="text-slate-500 shrink-0">Subject</span>
              <span className="text-slate-900 text-right">{pdfInfo.subject}</span>
            </div>
          )}
          {pdfInfo.creator && (
            <div className="flex justify-between gap-4 p-3 bg-slate-50/50">
              <span className="text-slate-500 shrink-0">Creator Application</span>
              <span className="font-mono text-slate-700 text-right">{pdfInfo.creator}</span>
            </div>
          )}
          <div className="flex justify-between gap-4 p-3 bg-white">
            <span className="text-slate-500 shrink-0">Producer / Software</span>
            <span className="font-mono text-slate-700 text-right">{pdfInfo.producer || 'Not embedded'}</span>
          </div>
          {pdfInfo.creationDate && (
            <div className="flex justify-between gap-4 p-3 bg-slate-50/50">
              <span className="text-slate-500 shrink-0">Created On</span>
              <span className="text-slate-800 text-right">{pdfInfo.creationDate}</span>
            </div>
          )}
          {pdfInfo.modificationDate && (
            <div className="flex justify-between gap-4 p-3 bg-white">
              <span className="text-slate-500 shrink-0">Modified On</span>
              <span className="text-slate-800 text-right">{pdfInfo.modificationDate}</span>
            </div>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Inspected locally in your browser memory without server file uploads.</span>
      </div>
    </div>
  );
}
