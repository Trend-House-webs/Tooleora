import React from 'react';

type WorkspaceLoader = () => Promise<{ default: React.ComponentType }>;

const createFormatLoader = (
  sourceFormatName: string,
  targetFormatName: string,
  targetMime: 'image/jpeg' | 'image/png' | 'image/webp',
  targetExtension: 'jpg' | 'png' | 'webp',
  accept: string
): WorkspaceLoader => () =>
  import('./image/FormatConverter').then((m) => ({
    default: () => (
      <m.FormatConverter
        sourceFormatName={sourceFormatName}
        targetFormatName={targetFormatName}
        targetMime={targetMime}
        targetExtension={targetExtension}
        accept={accept}
      />
    ),
  }));

const WORKSPACE_LOADERS: Record<string, WorkspaceLoader> = {
  'image-compressor': () => import('./image/ImageCompressor').then((m) => ({ default: m.ImageCompressor })),
  'image-resizer': () => import('./image/ImageResizer').then((m) => ({ default: m.ImageResizer })),
  'jpg-to-png': createFormatLoader('JPG', 'PNG', 'image/png', 'png', 'image/jpeg'),
  'png-to-jpg': createFormatLoader('PNG', 'JPG', 'image/jpeg', 'jpg', 'image/png'),
  'jpg-to-webp': createFormatLoader('JPG', 'WebP', 'image/webp', 'webp', 'image/jpeg'),
  'png-to-webp': createFormatLoader('PNG', 'WebP', 'image/webp', 'webp', 'image/png'),
  'webp-to-jpg': createFormatLoader('WebP', 'JPG', 'image/jpeg', 'jpg', 'image/webp'),
  'webp-to-png': createFormatLoader('WebP', 'PNG', 'image/png', 'png', 'image/webp'),
  'image-to-pdf': () => import('./image/ImageToPdf').then((m) => ({ default: m.ImageToPdf })),
  'crop-image': () => import('./image/CropImage').then((m) => ({ default: m.CropImage })),
  'rotate-flip-image': () => import('./image/RotateFlipImage').then((m) => ({ default: m.RotateFlipImage })),
  'rotate-image': () => import('./image/RotateTool').then((m) => ({ default: m.RotateTool })),
  'flip-image': () => import('./image/FlipTool').then((m) => ({ default: m.FlipTool })),
  'image-metadata-viewer': () => import('./image/ImageMetadataViewer').then((m) => ({ default: m.ImageMetadataViewer })),
  'image-dimension-checker': () => import('./image/ImageMetadataViewer').then((m) => ({ default: m.ImageMetadataViewer })),
  'passport-photo-resizer': () => import('./image/PassportPhotoResizer').then((m) => ({ default: m.PassportPhotoResizer })),
  'photo-size-reducer': () => import('./image/PhotoSizeReducer').then((m) => ({ default: m.PhotoSizeReducer })),
  'bmp-to-jpg': () => import('./image/BmpToJpgTool').then((m) => ({ default: m.BmpToJpgTool })),
  'transparent-background-checker': () => import('./image/TransparentBgChecker').then((m) => ({ default: m.TransparentBgChecker })),
  'aspect-ratio-calculator': () => import('./image/AspectRatioCalc').then((m) => ({ default: m.AspectRatioCalc })),
  'add-watermark': () => import('./image/WatermarkTool').then((m) => ({ default: m.WatermarkTool })),
  'social-media-resizer': () => import('./image/SocialMediaResizer').then((m) => ({ default: m.SocialMediaResizer })),
  'image-dpi-checker': () => import('./image/ImageDpiChecker').then((m) => ({ default: m.ImageDpiChecker })),

  'jpg-to-pdf': () => import('./pdf/JpgToPdfTool').then((m) => ({ default: m.JpgToPdfTool })),
  'png-to-pdf': () => import('./pdf/PngToPdfTool').then((m) => ({ default: m.PngToPdfTool })),
  'pdf-metadata-viewer': () => import('./pdf/PdfMetadataViewer').then((m) => ({ default: m.PdfMetadataViewer })),
  'merge-pdf': () => import('./pdf/MergePdfTool').then((m) => ({ default: m.MergePdfTool })),
  'split-pdf': () => import('./pdf/SplitPdfTool').then((m) => ({ default: m.SplitPdfTool })),
  'rotate-pdf': () => import('./pdf/RotatePdfTool').then((m) => ({ default: m.RotatePdfTool })),
  'pdf-page-counter': () => import('./pdf/PdfPageCounter').then((m) => ({ default: m.PdfPageCounter })),

  'percentage-calculator': () => import('./utility/PercentageCalculator').then((m) => ({ default: m.PercentageCalculator })),
  'age-calculator': () => import('./utility/AgeCalculator').then((m) => ({ default: m.AgeCalculator })),
  'gpa-calculator': () => import('./utility/GpaCalculator').then((m) => ({ default: m.GpaCalculator })),
  'word-counter': () => import('./utility/WordCounter').then((m) => ({ default: m.WordCounter })),
  'character-counter': () => import('./utility/CharacterCounter').then((m) => ({ default: m.CharacterCounter })),
  'unit-converter': () => import('./utility/UnitConverter').then((m) => ({ default: m.UnitConverter })),
  'study-timer': () => import('./utility/StudyTimer').then((m) => ({ default: m.StudyTimer })),
  'qr-code-generator': () => import('./utility/QrCodeGenerator').then((m) => ({ default: m.QrCodeGenerator })),
  'password-generator': () => import('./utility/PasswordGen').then((m) => ({ default: m.PasswordGen })),
  'base64-encoder-decoder': () => import('./utility/Base64Tool').then((m) => ({ default: m.Base64Tool })),
  'url-encoder-decoder': () => import('./utility/UrlEncodeTool').then((m) => ({ default: m.UrlEncodeTool })),
  'json-formatter': () => import('./utility/JsonFormatter').then((m) => ({ default: m.JsonFormatter })),
  'color-converter': () => import('./utility/ColorConverterTool').then((m) => ({ default: m.ColorConverterTool })),
  'text-case-converter': () => import('./utility/TextCaseConverter').then((m) => ({ default: m.TextCaseConverter })),
  'remove-duplicate-lines': () => import('./utility/RemoveDuplicateLines').then((m) => ({ default: m.RemoveDuplicateLines })),
  'uuid-generator': () => import('./utility/UuidGenerator').then((m) => ({ default: m.UuidGenerator })),
  'timestamp-converter': () => import('./utility/TimestampConverter').then((m) => ({ default: m.TimestampConverter })),
  'text-cleaner': () => import('./utility/TextCleaner').then((m) => ({ default: m.TextCleaner })),
  'random-string-generator': () => import('./utility/RandomStringGenerator').then((m) => ({ default: m.RandomStringGenerator })),

  'percentage-increase-calculator': () => import('./student/PercentageIncreaseCalc').then((m) => ({ default: m.PercentageIncreaseCalc })),
  'percentage-decrease-calculator': () => import('./student/PercentageDecreaseCalc').then((m) => ({ default: m.PercentageDecreaseCalc })),
  'marks-percentage-calculator': () => import('./student/MarksPercentageCalc').then((m) => ({ default: m.MarksPercentageCalc })),
  'date-difference-calculator': () => import('./student/DateDifferenceCalc').then((m) => ({ default: m.DateDifferenceCalc })),
  'reading-time-calculator': () => import('./student/ReadingTimeCalc').then((m) => ({ default: m.ReadingTimeCalc })),
  'average-calculator': () => import('./student/AverageCalc').then((m) => ({ default: m.AverageCalc })),
  'random-number-generator': () => import('./student/RandomNumberGen').then((m) => ({ default: m.RandomNumberGen })),
  'pomodoro-timer': () => import('./student/PomodoroTimerTool').then((m) => ({ default: m.PomodoroTimerTool })),
  'cgpa-calculator': () => import('./student/CgpaCalculator').then((m) => ({ default: m.CgpaCalculator })),
  'grade-calculator': () => import('./student/GradeCalculator').then((m) => ({ default: m.GradeCalculator })),
  'fraction-calculator': () => import('./student/FractionCalculator').then((m) => ({ default: m.FractionCalculator })),
  'ratio-calculator': () => import('./student/RatioCalculator').then((m) => ({ default: m.RatioCalculator })),
  'scientific-calculator': () => import('./student/ScientificCalculator').then((m) => ({ default: m.ScientificCalculator })),
  'sentence-counter': () => import('./student/SentenceCounter').then((m) => ({ default: m.SentenceCounter })),
  'number-to-words': () => import('./student/NumberToWords').then((m) => ({ default: m.NumberToWords })),
};

const resolvedCache = new Map<string, React.ComponentType>();
const lazyCache = new Map<string, React.LazyExoticComponent<React.ComponentType>>();

/**
 * Preload a single tool workspace module before hydrateRoot so client hydration
 * matches prerendered HTML synchronously without Suspense fallback or extra chunks.
 */
export async function preloadToolWorkspace(slug: string): Promise<void> {
  if (resolvedCache.has(slug)) return;
  const loader = WORKSPACE_LOADERS[slug];
  if (!loader) return;
  const mod = await loader();
  resolvedCache.set(slug, mod.default);
}

export function getResolvedToolWorkspace(slug: string): React.ComponentType | null {
  return resolvedCache.get(slug) || null;
}

export function getLazyToolWorkspace(slug: string): React.LazyExoticComponent<React.ComponentType> | null {
  const existing = lazyCache.get(slug);
  if (existing) return existing;
  const loader = WORKSPACE_LOADERS[slug];
  if (!loader) return null;
  const lazyComp = React.lazy(async () => {
    const mod = await loader();
    resolvedCache.set(slug, mod.default);
    return mod;
  });
  lazyCache.set(slug, lazyComp);
  return lazyComp;
}
