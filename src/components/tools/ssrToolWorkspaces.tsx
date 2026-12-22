import React from 'react';

import { ImageCompressor } from './image/ImageCompressor';
import { ImageResizer } from './image/ImageResizer';
import { FormatConverter } from './image/FormatConverter';
import { ImageToPdf } from './image/ImageToPdf';
import { CropImage } from './image/CropImage';
import { RotateFlipImage } from './image/RotateFlipImage';
import { WatermarkTool } from './image/WatermarkTool';
import { SocialMediaResizer } from './image/SocialMediaResizer';
import { RotateTool } from './image/RotateTool';
import { FlipTool } from './image/FlipTool';
import { ImageMetadataViewer } from './image/ImageMetadataViewer';
import { PassportPhotoResizer } from './image/PassportPhotoResizer';
import { PhotoSizeReducer } from './image/PhotoSizeReducer';
import { BmpToJpgTool } from './image/BmpToJpgTool';
import { TransparentBgChecker } from './image/TransparentBgChecker';
import { AspectRatioCalc } from './image/AspectRatioCalc';
import { ImageDpiChecker } from './image/ImageDpiChecker';

import { JpgToPdfTool } from './pdf/JpgToPdfTool';
import { PngToPdfTool } from './pdf/PngToPdfTool';
import { PdfMetadataViewer } from './pdf/PdfMetadataViewer';
import { MergePdfTool } from './pdf/MergePdfTool';
import { SplitPdfTool } from './pdf/SplitPdfTool';
import { RotatePdfTool } from './pdf/RotatePdfTool';
import { PdfPageCounter } from './pdf/PdfPageCounter';

import { PercentageCalculator } from './utility/PercentageCalculator';
import { AgeCalculator } from './utility/AgeCalculator';
import { GpaCalculator } from './utility/GpaCalculator';
import { WordCounter } from './utility/WordCounter';
import { CharacterCounter } from './utility/CharacterCounter';
import { UnitConverter } from './utility/UnitConverter';
import { StudyTimer } from './utility/StudyTimer';
import { QrCodeGenerator } from './utility/QrCodeGenerator';
import { PasswordGen } from './utility/PasswordGen';
import { Base64Tool } from './utility/Base64Tool';
import { UrlEncodeTool } from './utility/UrlEncodeTool';
import { JsonFormatter } from './utility/JsonFormatter';
import { ColorConverterTool } from './utility/ColorConverterTool';
import { TextCaseConverter } from './utility/TextCaseConverter';
import { RemoveDuplicateLines } from './utility/RemoveDuplicateLines';
import { UuidGenerator } from './utility/UuidGenerator';
import { TimestampConverter } from './utility/TimestampConverter';
import { TextCleaner } from './utility/TextCleaner';
import { RandomStringGenerator } from './utility/RandomStringGenerator';

import { PercentageIncreaseCalc } from './student/PercentageIncreaseCalc';
import { PercentageDecreaseCalc } from './student/PercentageDecreaseCalc';
import { MarksPercentageCalc } from './student/MarksPercentageCalc';
import { DateDifferenceCalc } from './student/DateDifferenceCalc';
import { ReadingTimeCalc } from './student/ReadingTimeCalc';
import { AverageCalc } from './student/AverageCalc';
import { RandomNumberGen } from './student/RandomNumberGen';
import { PomodoroTimerTool } from './student/PomodoroTimerTool';
import { CgpaCalculator } from './student/CgpaCalculator';
import { GradeCalculator } from './student/GradeCalculator';
import { FractionCalculator } from './student/FractionCalculator';
import { RatioCalculator } from './student/RatioCalculator';
import { ScientificCalculator } from './student/ScientificCalculator';
import { SentenceCounter } from './student/SentenceCounter';
import { NumberToWords } from './student/NumberToWords';

/**
 * Synchronous tool workspace resolver used exclusively by scripts/postbuild.ts
 * during static HTML prerendering so every tool page contains its complete
 * workspace DOM before JavaScript loads without bloating client bundles.
 */
export function renderToolWorkspaceSync(slug: string): React.ReactNode {
  switch (slug) {
    case 'image-compressor':
      return <ImageCompressor />;
    case 'image-resizer':
      return <ImageResizer />;
    case 'jpg-to-png':
      return <FormatConverter sourceFormatName="JPG" targetFormatName="PNG" targetMime="image/png" targetExtension="png" accept="image/jpeg" />;
    case 'png-to-jpg':
      return <FormatConverter sourceFormatName="PNG" targetFormatName="JPG" targetMime="image/jpeg" targetExtension="jpg" accept="image/png" />;
    case 'jpg-to-webp':
      return <FormatConverter sourceFormatName="JPG" targetFormatName="WebP" targetMime="image/webp" targetExtension="webp" accept="image/jpeg" />;
    case 'png-to-webp':
      return <FormatConverter sourceFormatName="PNG" targetFormatName="WebP" targetMime="image/webp" targetExtension="webp" accept="image/png" />;
    case 'webp-to-jpg':
      return <FormatConverter sourceFormatName="WebP" targetFormatName="JPG" targetMime="image/jpeg" targetExtension="jpg" accept="image/webp" />;
    case 'webp-to-png':
      return <FormatConverter sourceFormatName="WebP" targetFormatName="PNG" targetMime="image/png" targetExtension="png" accept="image/webp" />;
    case 'image-to-pdf':
      return <ImageToPdf />;
    case 'crop-image':
      return <CropImage />;
    case 'rotate-flip-image':
      return <RotateFlipImage />;
    case 'rotate-image':
      return <RotateTool />;
    case 'flip-image':
      return <FlipTool />;
    case 'image-metadata-viewer':
    case 'image-dimension-checker':
      return <ImageMetadataViewer />;
    case 'passport-photo-resizer':
      return <PassportPhotoResizer />;
    case 'photo-size-reducer':
      return <PhotoSizeReducer />;
    case 'bmp-to-jpg':
      return <BmpToJpgTool />;
    case 'transparent-background-checker':
      return <TransparentBgChecker />;
    case 'aspect-ratio-calculator':
      return <AspectRatioCalc />;
    case 'add-watermark':
      return <WatermarkTool />;
    case 'social-media-resizer':
      return <SocialMediaResizer />;
    case 'image-dpi-checker':
      return <ImageDpiChecker />;
    case 'jpg-to-pdf':
      return <JpgToPdfTool />;
    case 'png-to-pdf':
      return <PngToPdfTool />;
    case 'pdf-metadata-viewer':
      return <PdfMetadataViewer />;
    case 'percentage-calculator':
      return <PercentageCalculator />;
    case 'percentage-increase-calculator':
      return <PercentageIncreaseCalc />;
    case 'percentage-decrease-calculator':
      return <PercentageDecreaseCalc />;
    case 'marks-percentage-calculator':
      return <MarksPercentageCalc />;
    case 'date-difference-calculator':
      return <DateDifferenceCalc />;
    case 'reading-time-calculator':
      return <ReadingTimeCalc />;
    case 'average-calculator':
      return <AverageCalc />;
    case 'random-number-generator':
      return <RandomNumberGen />;
    case 'pomodoro-timer':
      return <PomodoroTimerTool />;
    case 'password-generator':
      return <PasswordGen />;
    case 'base64-encoder-decoder':
      return <Base64Tool />;
    case 'url-encoder-decoder':
      return <UrlEncodeTool />;
    case 'json-formatter':
      return <JsonFormatter />;
    case 'color-converter':
      return <ColorConverterTool />;
    case 'text-case-converter':
      return <TextCaseConverter />;
    case 'remove-duplicate-lines':
      return <RemoveDuplicateLines />;
    case 'age-calculator':
      return <AgeCalculator />;
    case 'gpa-calculator':
      return <GpaCalculator />;
    case 'word-counter':
      return <WordCounter />;
    case 'character-counter':
      return <CharacterCounter />;
    case 'unit-converter':
      return <UnitConverter />;
    case 'study-timer':
      return <StudyTimer />;
    case 'qr-code-generator':
      return <QrCodeGenerator />;
    case 'merge-pdf':
      return <MergePdfTool />;
    case 'split-pdf':
      return <SplitPdfTool />;
    case 'rotate-pdf':
      return <RotatePdfTool />;
    case 'pdf-page-counter':
      return <PdfPageCounter />;
    case 'cgpa-calculator':
      return <CgpaCalculator />;
    case 'grade-calculator':
      return <GradeCalculator />;
    case 'fraction-calculator':
      return <FractionCalculator />;
    case 'ratio-calculator':
      return <RatioCalculator />;
    case 'scientific-calculator':
      return <ScientificCalculator />;
    case 'sentence-counter':
      return <SentenceCounter />;
    case 'number-to-words':
      return <NumberToWords />;
    case 'uuid-generator':
      return <UuidGenerator />;
    case 'timestamp-converter':
      return <TimestampConverter />;
    case 'text-cleaner':
      return <TextCleaner />;
    case 'random-string-generator':
      return <RandomStringGenerator />;
    default:
      return null;
  }
}
