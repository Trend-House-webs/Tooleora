import React, { useRef, useState } from 'react';
import { UploadCloud, AlertCircle, ShieldCheck } from 'lucide-react';
import { validateImageFile } from '../../../utils/fileHelpers';

interface ImageDropzoneProps {
  onImageSelected: (file: File) => void;
  accept?: string;
  multiple?: boolean;
  onMultipleImagesSelected?: (files: File[]) => void;
  title?: string;
  subtitle?: string;
}

export function ImageDropzone({
  onImageSelected,
  accept = 'image/jpeg,image/png,image/webp,image/gif,image/bmp',
  multiple = false,
  onMultipleImagesSelected,
  title = 'Select an image to start',
  subtitle = 'Drag & drop image here or click to browse (JPG, PNG, WebP)',
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    setErrorMessage(null);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (multiple && onMultipleImagesSelected) {
        const rawFiles = Array.from(e.dataTransfer.files);
        const validFiles: File[] = [];
        for (const f of rawFiles) {
          const val = validateImageFile(f);
          if (val.valid) validFiles.push(f);
        }
        if (validFiles.length > 0) {
          onMultipleImagesSelected(validFiles);
        } else {
          setErrorMessage('No valid image files found in drop.');
        }
      } else {
        const file = e.dataTransfer.files[0];
        const val = validateImageFile(file);
        if (val.valid) {
          onImageSelected(file);
        } else {
          setErrorMessage(val.error || 'Invalid image file.');
        }
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (e.target.files && e.target.files.length > 0) {
      if (multiple && onMultipleImagesSelected) {
        const rawFiles = Array.from(e.target.files);
        const validFiles: File[] = [];
        for (const f of rawFiles) {
          const val = validateImageFile(f);
          if (val.valid) validFiles.push(f);
        }
        if (validFiles.length > 0) {
          onMultipleImagesSelected(validFiles);
        } else {
          setErrorMessage('Please select valid image files.');
        }
      } else {
        const file = e.target.files[0];
        const val = validateImageFile(file);
        if (val.valid) {
          onImageSelected(file);
        } else {
          setErrorMessage(val.error || 'Invalid image file.');
        }
      }
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`group relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer bg-[#FFFFFF] ${
          isDragOver
            ? 'border-[#0866FF] bg-[#EFF5FF] scale-[1.005]'
            : 'border-[#CBD5E1] hover:border-[#0866FF] hover:bg-[#F7F9FC]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-3.5">
          <div className="w-15 h-15 rounded-2xl bg-[#0866FF] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(8,102,255,0.22)] group-hover:scale-105 transition-transform duration-200">
            <UploadCloud className="w-7 h-7" />
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#0866FF] transition-colors">
              {title}
            </h4>
            <p className="text-xs sm:text-sm text-[#374151] mt-1 max-w-md mx-auto">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0866FF] group-hover:bg-[#0654D4] rounded-xl transition-colors pointer-events-none shadow-xs"
          >
            Choose File{multiple ? 's' : ''}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Explicit Privacy Banner */}
      <div className="p-3 bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl flex items-center justify-center gap-2 text-xs text-[#374151] text-center">
        <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
        <span>Your files are processed in your browser and are not uploaded to our server.</span>
      </div>
    </div>
  );
}
