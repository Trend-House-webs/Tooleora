import React from 'react';
import { ImageCompressor } from '../components/tools/image/ImageCompressor';
import { ImageResizer } from '../components/tools/image/ImageResizer';
import { FormatConverter } from '../components/tools/image/FormatConverter';
import { ImageToPdf } from '../components/tools/image/ImageToPdf';
import { CropImage } from '../components/tools/image/CropImage';
import { RotateFlipImage } from '../components/tools/image/RotateFlipImage';
import { WatermarkTool } from '../components/tools/image/WatermarkTool';
import { SocialMediaResizer } from '../components/tools/image/SocialMediaResizer';
import { RotateTool } from '../components/tools/image/RotateTool';
import { FlipTool } from '../components/tools/image/FlipTool';
import { ImageMetadataViewer } from '../components/tools/image/ImageMetadataViewer';
import { PassportPhotoResizer } from '../components/tools/image/PassportPhotoResizer';
import { PhotoSizeReducer } from '../components/tools/image/PhotoSizeReducer';
import { BmpToJpgTool } from '../components/tools/image/BmpToJpgTool';
import { TransparentBgChecker } from '../components/tools/image/TransparentBgChecker';
import { AspectRatioCalc } from '../components/tools/image/AspectRatioCalc';
import { ImageDpiChecker } from '../components/tools/image/ImageDpiChecker';

import { JpgToPdfTool } from '../components/tools/pdf/JpgToPdfTool';
import { PngToPdfTool } from '../components/tools/pdf/PngToPdfTool';
import { PdfMetadataViewer } from '../components/tools/pdf/PdfMetadataViewer';
import { MergePdfTool } from '../components/tools/pdf/MergePdfTool';
import { SplitPdfTool } from '../components/tools/pdf/SplitPdfTool';
import { RotatePdfTool } from '../components/tools/pdf/RotatePdfTool';
import { PdfPageCounter } from '../components/tools/pdf/PdfPageCounter';

import { PercentageCalculator } from '../components/tools/utility/PercentageCalculator';
import { AgeCalculator } from '../components/tools/utility/AgeCalculator';
import { GpaCalculator } from '../components/tools/utility/GpaCalculator';
import { WordCounter } from '../components/tools/utility/WordCounter';
import { CharacterCounter } from '../components/tools/utility/CharacterCounter';
import { UnitConverter } from '../components/tools/utility/UnitConverter';
import { StudyTimer } from '../components/tools/utility/StudyTimer';
import { QrCodeGenerator } from '../components/tools/utility/QrCodeGenerator';
import { PasswordGen } from '../components/tools/utility/PasswordGen';
import { Base64Tool } from '../components/tools/utility/Base64Tool';
import { UrlEncodeTool } from '../components/tools/utility/UrlEncodeTool';
import { JsonFormatter } from '../components/tools/utility/JsonFormatter';
import { ColorConverterTool } from '../components/tools/utility/ColorConverterTool';
import { TextCaseConverter } from '../components/tools/utility/TextCaseConverter';
import { RemoveDuplicateLines } from '../components/tools/utility/RemoveDuplicateLines';
import { UuidGenerator } from '../components/tools/utility/UuidGenerator';
import { TimestampConverter } from '../components/tools/utility/TimestampConverter';
import { TextCleaner } from '../components/tools/utility/TextCleaner';
import { RandomStringGenerator } from '../components/tools/utility/RandomStringGenerator';

import { PercentageIncreaseCalc } from '../components/tools/student/PercentageIncreaseCalc';
import { PercentageDecreaseCalc } from '../components/tools/student/PercentageDecreaseCalc';
import { MarksPercentageCalc } from '../components/tools/student/MarksPercentageCalc';
import { DateDifferenceCalc } from '../components/tools/student/DateDifferenceCalc';
import { ReadingTimeCalc } from '../components/tools/student/ReadingTimeCalc';
import { AverageCalc } from '../components/tools/student/AverageCalc';
import { RandomNumberGen } from '../components/tools/student/RandomNumberGen';
import { PomodoroTimerTool } from '../components/tools/student/PomodoroTimerTool';
import { CgpaCalculator } from '../components/tools/student/CgpaCalculator';
import { GradeCalculator } from '../components/tools/student/GradeCalculator';
import { FractionCalculator } from '../components/tools/student/FractionCalculator';
import { RatioCalculator } from '../components/tools/student/RatioCalculator';
import { ScientificCalculator } from '../components/tools/student/ScientificCalculator';
import { SentenceCounter } from '../components/tools/student/SentenceCounter';
import { NumberToWords } from '../components/tools/student/NumberToWords';

export function getSyncToolWorkspace(slug: string): React.ComponentType<any> | undefined {
  switch (slug) {
    case 'image-compressor':
      return ImageCompressor;
    case 'image-resizer':
      return ImageResizer;
    case 'jpg-to-png':
      return () => (
        <FormatConverter
          sourceFormatName="JPG"
          targetFormatName="PNG"
          targetMime="image/png"
          targetExtension="png"
          accept="image/jpeg"
        />
      );
    case 'png-to-jpg':
      return () => (
        <FormatConverter
          sourceFormatName="PNG"
          targetFormatName="JPG"
          targetMime="image/jpeg"
          targetExtension="jpg"
          accept="image/png"
        />
      );
    case 'jpg-to-webp':
      return () => (
        <FormatConverter
          sourceFormatName="JPG"
          targetFormatName="WebP"
          targetMime="image/webp"
          targetExtension="webp"
          accept="image/jpeg"
        />
      );
    case 'png-to-webp':
      return () => (
        <FormatConverter
          sourceFormatName="PNG"
          targetFormatName="WebP"
          targetMime="image/webp"
          targetExtension="webp"
          accept="image/png"
        />
      );
    case 'webp-to-jpg':
      return () => (
        <FormatConverter
          sourceFormatName="WebP"
          targetFormatName="JPG"
          targetMime="image/jpeg"
          targetExtension="jpg"
          accept="image/webp"
        />
      );
    case 'webp-to-png':
      return () => (
        <FormatConverter
          sourceFormatName="WebP"
          targetFormatName="PNG"
          targetMime="image/png"
          targetExtension="png"
          accept="image/webp"
        />
      );
    case 'image-to-pdf':
      return ImageToPdf;
    case 'crop-image':
      return CropImage;
    case 'rotate-flip-image':
      return RotateFlipImage;
    case 'rotate-image':
      return RotateTool;
    case 'flip-image':
      return FlipTool;
    case 'image-metadata-viewer':
    case 'image-dimension-checker':
      return ImageMetadataViewer;
    case 'passport-photo-resizer':
      return PassportPhotoResizer;
    case 'photo-size-reducer':
      return PhotoSizeReducer;
    case 'bmp-to-jpg':
      return BmpToJpgTool;
    case 'transparent-background-checker':
      return TransparentBgChecker;
    case 'aspect-ratio-calculator':
      return AspectRatioCalc;
    case 'add-watermark':
      return WatermarkTool;
    case 'social-media-resizer':
      return SocialMediaResizer;
    case 'image-dpi-checker':
      return ImageDpiChecker;
    case 'jpg-to-pdf':
      return JpgToPdfTool;
    case 'png-to-pdf':
      return PngToPdfTool;
    case 'pdf-metadata-viewer':
      return PdfMetadataViewer;
    case 'merge-pdf':
      return MergePdfTool;
    case 'split-pdf':
      return SplitPdfTool;
    case 'rotate-pdf':
      return RotatePdfTool;
    case 'pdf-page-counter':
      return PdfPageCounter;
    case 'percentage-calculator':
      return PercentageCalculator;
    case 'age-calculator':
      return AgeCalculator;
    case 'gpa-calculator':
      return GpaCalculator;
    case 'word-counter':
      return WordCounter;
    case 'character-counter':
      return CharacterCounter;
    case 'unit-converter':
      return UnitConverter;
    case 'study-timer':
      return StudyTimer;
    case 'qr-code-generator':
      return QrCodeGenerator;
    case 'password-generator':
      return PasswordGen;
    case 'base64-encoder-decoder':
      return Base64Tool;
    case 'url-encoder-decoder':
      return UrlEncodeTool;
    case 'json-formatter':
      return JsonFormatter;
    case 'color-converter':
      return ColorConverterTool;
    case 'text-case-converter':
      return TextCaseConverter;
    case 'remove-duplicate-lines':
      return RemoveDuplicateLines;
    case 'uuid-generator':
      return UuidGenerator;
    case 'timestamp-converter':
      return TimestampConverter;
    case 'text-cleaner':
      return TextCleaner;
    case 'random-string-generator':
      return RandomStringGenerator;
    case 'percentage-increase-calculator':
      return PercentageIncreaseCalc;
    case 'percentage-decrease-calculator':
      return PercentageDecreaseCalc;
    case 'marks-percentage-calculator':
      return MarksPercentageCalc;
    case 'date-difference-calculator':
      return DateDifferenceCalc;
    case 'reading-time-calculator':
      return ReadingTimeCalc;
    case 'average-calculator':
      return AverageCalc;
    case 'random-number-generator':
      return RandomNumberGen;
    case 'pomodoro-timer':
      return PomodoroTimerTool;
    case 'cgpa-calculator':
      return CgpaCalculator;
    case 'grade-calculator':
      return GradeCalculator;
    case 'fraction-calculator':
      return FractionCalculator;
    case 'ratio-calculator':
      return RatioCalculator;
    case 'scientific-calculator':
      return ScientificCalculator;
    case 'sentence-counter':
      return SentenceCounter;
    case 'number-to-words':
      return NumberToWords;
    default:
      return undefined;
  }
}
