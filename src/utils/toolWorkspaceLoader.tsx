import React from 'react';

export type WorkspaceComponentType = React.ComponentType<any>;

export async function loadToolWorkspace(slug: string): Promise<WorkspaceComponentType | null> {
  switch (slug) {
    case 'image-compressor':
      return (await import('../components/tools/image/ImageCompressor')).ImageCompressor;
    case 'image-resizer':
      return (await import('../components/tools/image/ImageResizer')).ImageResizer;
    case 'jpg-to-png': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function JpgToPngWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="JPG"
            targetFormatName="PNG"
            targetMime="image/png"
            targetExtension="png"
            accept="image/jpeg"
          />
        );
      };
    }
    case 'png-to-jpg': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function PngToJpgWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="PNG"
            targetFormatName="JPG"
            targetMime="image/jpeg"
            targetExtension="jpg"
            accept="image/png"
          />
        );
      };
    }
    case 'jpg-to-webp': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function JpgToWebpWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="JPG"
            targetFormatName="WebP"
            targetMime="image/webp"
            targetExtension="webp"
            accept="image/jpeg"
          />
        );
      };
    }
    case 'png-to-webp': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function PngToWebpWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="PNG"
            targetFormatName="WebP"
            targetMime="image/webp"
            targetExtension="webp"
            accept="image/png"
          />
        );
      };
    }
    case 'webp-to-jpg': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function WebpToJpgWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="WebP"
            targetFormatName="JPG"
            targetMime="image/jpeg"
            targetExtension="jpg"
            accept="image/webp"
          />
        );
      };
    }
    case 'webp-to-png': {
      const { FormatConverter } = await import('../components/tools/image/FormatConverter');
      return function WebpToPngWorkspace() {
        return (
          <FormatConverter
            sourceFormatName="WebP"
            targetFormatName="PNG"
            targetMime="image/png"
            targetExtension="png"
            accept="image/webp"
          />
        );
      };
    }
    case 'image-to-pdf':
      return (await import('../components/tools/image/ImageToPdf')).ImageToPdf;
    case 'crop-image':
      return (await import('../components/tools/image/CropImage')).CropImage;
    case 'rotate-flip-image':
      return (await import('../components/tools/image/RotateFlipImage')).RotateFlipImage;
    case 'rotate-image':
      return (await import('../components/tools/image/RotateTool')).RotateTool;
    case 'flip-image':
      return (await import('../components/tools/image/FlipTool')).FlipTool;
    case 'image-metadata-viewer':
    case 'image-dimension-checker':
      return (await import('../components/tools/image/ImageMetadataViewer')).ImageMetadataViewer;
    case 'passport-photo-resizer':
      return (await import('../components/tools/image/PassportPhotoResizer')).PassportPhotoResizer;
    case 'photo-size-reducer':
      return (await import('../components/tools/image/PhotoSizeReducer')).PhotoSizeReducer;
    case 'bmp-to-jpg':
      return (await import('../components/tools/image/BmpToJpgTool')).BmpToJpgTool;
    case 'transparent-background-checker':
      return (await import('../components/tools/image/TransparentBgChecker')).TransparentBgChecker;
    case 'aspect-ratio-calculator':
      return (await import('../components/tools/image/AspectRatioCalc')).AspectRatioCalc;
    case 'add-watermark':
      return (await import('../components/tools/image/WatermarkTool')).WatermarkTool;
    case 'social-media-resizer':
      return (await import('../components/tools/image/SocialMediaResizer')).SocialMediaResizer;
    case 'image-dpi-checker':
      return (await import('../components/tools/image/ImageDpiChecker')).ImageDpiChecker;
    case 'jpg-to-pdf':
      return (await import('../components/tools/pdf/JpgToPdfTool')).JpgToPdfTool;
    case 'png-to-pdf':
      return (await import('../components/tools/pdf/PngToPdfTool')).PngToPdfTool;
    case 'pdf-metadata-viewer':
      return (await import('../components/tools/pdf/PdfMetadataViewer')).PdfMetadataViewer;
    case 'merge-pdf':
      return (await import('../components/tools/pdf/MergePdfTool')).MergePdfTool;
    case 'split-pdf':
      return (await import('../components/tools/pdf/SplitPdfTool')).SplitPdfTool;
    case 'rotate-pdf':
      return (await import('../components/tools/pdf/RotatePdfTool')).RotatePdfTool;
    case 'pdf-page-counter':
      return (await import('../components/tools/pdf/PdfPageCounter')).PdfPageCounter;
    case 'percentage-calculator':
      return (await import('../components/tools/utility/PercentageCalculator')).PercentageCalculator;
    case 'age-calculator':
      return (await import('../components/tools/utility/AgeCalculator')).AgeCalculator;
    case 'gpa-calculator':
      return (await import('../components/tools/utility/GpaCalculator')).GpaCalculator;
    case 'word-counter':
      return (await import('../components/tools/utility/WordCounter')).WordCounter;
    case 'character-counter':
      return (await import('../components/tools/utility/CharacterCounter')).CharacterCounter;
    case 'unit-converter':
      return (await import('../components/tools/utility/UnitConverter')).UnitConverter;
    case 'study-timer':
      return (await import('../components/tools/utility/StudyTimer')).StudyTimer;
    case 'qr-code-generator':
      return (await import('../components/tools/utility/QrCodeGenerator')).QrCodeGenerator;
    case 'password-generator':
      return (await import('../components/tools/utility/PasswordGen')).PasswordGen;
    case 'base64-encoder-decoder':
      return (await import('../components/tools/utility/Base64Tool')).Base64Tool;
    case 'url-encoder-decoder':
      return (await import('../components/tools/utility/UrlEncodeTool')).UrlEncodeTool;
    case 'json-formatter':
      return (await import('../components/tools/utility/JsonFormatter')).JsonFormatter;
    case 'color-converter':
      return (await import('../components/tools/utility/ColorConverterTool')).ColorConverterTool;
    case 'text-case-converter':
      return (await import('../components/tools/utility/TextCaseConverter')).TextCaseConverter;
    case 'remove-duplicate-lines':
      return (await import('../components/tools/utility/RemoveDuplicateLines')).RemoveDuplicateLines;
    case 'uuid-generator':
      return (await import('../components/tools/utility/UuidGenerator')).UuidGenerator;
    case 'timestamp-converter':
      return (await import('../components/tools/utility/TimestampConverter')).TimestampConverter;
    case 'text-cleaner':
      return (await import('../components/tools/utility/TextCleaner')).TextCleaner;
    case 'random-string-generator':
      return (await import('../components/tools/utility/RandomStringGenerator')).RandomStringGenerator;
    case 'percentage-increase-calculator':
      return (await import('../components/tools/student/PercentageIncreaseCalc')).PercentageIncreaseCalc;
    case 'percentage-decrease-calculator':
      return (await import('../components/tools/student/PercentageDecreaseCalc')).PercentageDecreaseCalc;
    case 'marks-percentage-calculator':
      return (await import('../components/tools/student/MarksPercentageCalc')).MarksPercentageCalc;
    case 'date-difference-calculator':
      return (await import('../components/tools/student/DateDifferenceCalc')).DateDifferenceCalc;
    case 'reading-time-calculator':
      return (await import('../components/tools/student/ReadingTimeCalc')).ReadingTimeCalc;
    case 'average-calculator':
      return (await import('../components/tools/student/AverageCalc')).AverageCalc;
    case 'random-number-generator':
      return (await import('../components/tools/student/RandomNumberGen')).RandomNumberGen;
    case 'pomodoro-timer':
      return (await import('../components/tools/student/PomodoroTimerTool')).PomodoroTimerTool;
    case 'cgpa-calculator':
      return (await import('../components/tools/student/CgpaCalculator')).CgpaCalculator;
    case 'grade-calculator':
      return (await import('../components/tools/student/GradeCalculator')).GradeCalculator;
    case 'fraction-calculator':
      return (await import('../components/tools/student/FractionCalculator')).FractionCalculator;
    case 'ratio-calculator':
      return (await import('../components/tools/student/RatioCalculator')).RatioCalculator;
    case 'scientific-calculator':
      return (await import('../components/tools/student/ScientificCalculator')).ScientificCalculator;
    case 'sentence-counter':
      return (await import('../components/tools/student/SentenceCounter')).SentenceCounter;
    case 'number-to-words':
      return (await import('../components/tools/student/NumberToWords')).NumberToWords;
    default:
      return null;
  }
}
