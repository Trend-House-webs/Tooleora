import { ToolItem, CategoryInfo } from '../types';
import { ADDITIONAL_TOOLS } from './additionalTools';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'image',
    slug: 'image-tools',
    title: 'Image Tools',
    description: 'Compress, resize, crop, rotate, flip, watermark, and convert JPG, PNG, WebP, and BMP images directly in your browser without server uploads.',
    icon: 'ImageIcon',
    metaTitle: 'Online Image Tools — Compress, Resize & Convert Photos | Tooleora',
    metaDescription: 'Free online image tools: compress, resize, crop, rotate, flip, watermark, and convert JPG, PNG, WebP, and BMP photos in your browser.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'image').length;
      return `Tooleora's ${count} online image tools handle photo optimization, resizing, conversion, and technical inspection locally via the HTML5 Canvas API without sending files to external servers. Each tool addresses a specific graphical workflow: compression reduces byte weight while preserving original pixel dimensions; resizing scales pixel width and height or applies platform and passport presets; cropping isolates framing; format conversion transcodes between JPG, PNG, WebP, and BMP with transparent background controls; orientation tools rotate by 90°/180°/270° or mirror across horizontal and vertical axes; and inspection utilities audit file dimensions, print DPI, and alpha transparency channels.`;
    },
    highlights: [
      'Quality-slider compression (10%–100%) and iterative kilobyte-cap reduction (20 KB to 500 KB presets)',
      'Proportional pixel resizing, aspect ratio math, passport photo templates, and social media dimension presets',
      '90°, 180°, and 270° photo rotation and horizontal/vertical canvas flipping with batch ZIP support',
      'Format conversion across JPG, PNG, WebP, and BMP with custom background fill for transparent PNGs',
      'Technical inspection for file dimensions, 300/150/72 DPI physical print sizes, and alpha channel transparency',
    ],
    toolTypes: [
      {
        title: 'Image Compression & Target KB Size Reduction',
        description: 'Shrink photo file sizes for faster web pages, email attachments, and strict portal upload quotas.',
        whenToChoose: 'Choose Image Compressor to tune visual quality from 10% to 100% at original dimensions, or Photo Size Reducer to meet strict kilobyte limits (20 KB, 50 KB, 100 KB, 200 KB, or 500 KB).',
        toolSlugs: ['image-compressor', 'photo-size-reducer'],
      },
      {
        title: 'Image Resizing, Aspect Ratios & Cropping',
        description: 'Scale pixel width and height, compute proportional aspect ratios, trim canvas edges, and apply standard presets.',
        whenToChoose: 'Choose Image Resizer to change pixel or percentage dimensions, Aspect Ratio Calculator to prevent stretching, Crop Image to reframe subjects, or Passport and Social Media resizers for preset frames.',
        toolSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator', 'passport-photo-resizer', 'social-media-resizer'],
      },
      {
        title: 'Image Format Conversion & PDF Packaging',
        description: 'Convert photos and graphics between JPG, PNG, WebP, BMP, and printable PDF documents in browser memory.',
        whenToChoose: 'Choose format converters when an upload portal requires a specific extension, when flattening or retaining transparency, or when packaging images into a multi-page PDF.',
        toolSlugs: ['jpg-to-png', 'png-to-jpg', 'jpg-to-webp', 'png-to-webp', 'webp-to-jpg', 'webp-to-png', 'bmp-to-jpg', 'image-to-pdf'],
      },
      {
        title: 'Rotation, Flipping, Watermarking & Inspection',
        description: 'Fix sideways orientations, mirror images, overlay customizable text watermarks, and check DPI or transparency.',
        whenToChoose: 'Choose Rotate or Flip tools to correct orientation, Add Watermark to apply custom text overlays, or Metadata, DPI, and Transparency checkers to inspect technical image properties.',
        toolSlugs: ['rotate-image', 'flip-image', 'rotate-flip-image', 'add-watermark', 'image-metadata-viewer', 'image-dpi-checker', 'transparent-background-checker'],
      },
    ],
    get count() {
      return TOOLS.filter((t) => t.category === 'image').length;
    },
  },
  {
    id: 'pdf',
    slug: 'pdf-tools',
    title: 'PDF Tools',
    description: 'Merge, split, rotate, convert images to PDF, and inspect PDF page counts and metadata locally in your browser.',
    icon: 'FileText',
    metaTitle: 'Online PDF Tools — Merge, Split, Rotate & Convert PDFs | Tooleora',
    metaDescription: 'Free online PDF tools: merge PDF files in order, split or extract page ranges, rotate pages, convert JPG/PNG to PDF, and view PDF metadata.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'pdf').length;
      return `Tooleora's ${count} online PDF tools allow you to assemble, split, rotate, convert, and inspect PDF documents locally in browser memory using client-side pdf-lib processing without uploading confidential files to remote servers. Combine multiple PDF files in custom sequence, extract specific page ranges or odd/even sheets into a new PDF, permanently save 90°/180°/270° page rotations, compile JPG or PNG images into A4 or US Letter PDF documents, and inspect page counts, physical sheet sizes, and document metadata.`;
    },
    highlights: [
      'Combine multiple unencrypted PDF documents in custom order with Move Up and Move Down controls',
      'Extract custom page ranges (e.g. 1-3, 5), individual pages, or odd/even pages into a clean new PDF',
      'Permanently rotate all pages or selected page ranges by 90°, 180°, or 270° clockwise',
      'Convert JPG and PNG images into A4, US Letter, or Fit-to-Image PDFs with 0, 5, 10, or 20 mm margins',
      'Inspect total page counts, per-page millimeter and inch dimensions, PDF format version, and metadata',
    ],
    toolTypes: [
      {
        title: 'PDF Merging & Page Extraction',
        description: 'Combine separate PDF files into one unified document or extract specific page ranges from larger packets.',
        whenToChoose: 'Choose Merge PDF to combine contracts, chapters, or forms in order. Choose Split PDF to extract specific pages, page ranges, or odd/even sheets into a standalone PDF.',
        toolSlugs: ['merge-pdf', 'split-pdf'],
      },
      {
        title: 'PDF Page Orientation Correction',
        description: 'Permanently rotate upside-down or sideways pages across an entire PDF or on selected page ranges.',
        whenToChoose: 'Choose Rotate PDF when scanned contracts, receipts, or slides appear sideways (90°/270°) or upside down (180°).',
        toolSlugs: ['rotate-pdf'],
      },
      {
        title: 'JPG & PNG Image to PDF Conversion',
        description: 'Compile single or multiple JPG and PNG images into standardized A4, US Letter, or Fit-to-Image PDFs.',
        whenToChoose: 'Choose JPG to PDF for camera photos, PNG to PDF for screenshots and transparent graphics, or Image to PDF when mixing JPG, PNG, and WebP files.',
        toolSlugs: ['jpg-to-pdf', 'png-to-pdf', 'image-to-pdf'],
      },
      {
        title: 'PDF Page Counting & Metadata Inspection',
        description: 'Audit total page counts, per-page physical dimensions (mm and inches), author fields, and encryption flags.',
        whenToChoose: 'Choose PDF Page Counter to verify exact sheet counts and paper sizes, or PDF Metadata Viewer to inspect embedded title, author, Producer, and creation timestamps.',
        toolSlugs: ['pdf-page-counter', 'pdf-metadata-viewer'],
      },
    ],
    get count() {
      return TOOLS.filter((t) => t.category === 'pdf').length;
    },
  },
  {
    id: 'student',
    slug: 'student-tools',
    title: 'Student & Academic Tools',
    description: 'Calculators for GPA, CGPA, weighted course grades, percentages, fractions, ratios, scientific math, reading time, and study timers.',
    icon: 'GraduationCapIcon',
    metaTitle: 'Student Tools & Calculators — GPA & Math Solvers | Tooleora',
    metaDescription: 'Free online student tools and calculators: compute semester GPA, cumulative CGPA, weighted grades, percentages, fractions, and study timers.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'student').length;
      return `Tooleora's ${count} student tools and calculators help high school and college students compute coursework standing, verify homework arithmetic, and manage study sessions directly in the browser. Calculate credit-weighted semester GPA and multi-term CGPA across 4.0, 5.0, and 10.0 scales, find the exact final exam score needed to reach a target course grade, solve fraction and ratio problems with step-by-step greatest common divisor (GCD) reductions, evaluate percentage changes and dataset averages, and structure study intervals with Pomodoro and custom timers.`;
    },
    highlights: [
      'Semester GPA and cumulative multi-term CGPA calculators with 4.0, 5.0, and 10.0 grading scales',
      'Weighted course Grade Calculator with Final Exam Target Score calculation and Marks Percentage converter',
      'Step-by-step Fraction Calculator, Ratio Calculator, and full Scientific Calculator (DEG/RAD trigonometry)',
      'Percentage, Percentage Increase/Decrease, Average (mean, median, mode, range), and Random Number tools',
      'Pomodoro (25/5/15m), custom Study Timer, Reading Time & Speaking Pace estimator, and Sentence Counter',
    ],
    toolTypes: [
      {
        title: 'GPA, CGPA & Coursework Grade Calculators',
        description: 'Calculate credit-hour semester GPA, multi-semester CGPA, weighted assignment grades, and test marks percentages.',
        whenToChoose: 'Choose GPA Calculator for a single semester, CGPA Calculator to combine multiple terms, Grade Calculator to find what score you need on a final exam, or Marks Percentage Calculator for exam scores.',
        toolSlugs: ['gpa-calculator', 'cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
      },
      {
        title: 'Percentage, Average & Random Number Calculators',
        description: 'Compute percentage of a number, percentage increases and decreases, dataset averages, and random integers.',
        whenToChoose: 'Choose Percentage Calculator for multi-mode percent problems, Percentage Increase or Decrease for directional changes, Average Calculator for mean/median/mode, or Random Number Generator for sampling.',
        toolSlugs: ['percentage-calculator', 'percentage-increase-calculator', 'percentage-decrease-calculator', 'average-calculator', 'random-number-generator'],
      },
      {
        title: 'Fractions, Ratios & Scientific Math',
        description: 'Solve fraction arithmetic with GCD steps, simplify and scale ratios, and evaluate scientific expressions.',
        whenToChoose: 'Choose Fraction Calculator for step-by-step mixed numbers and simplification, Ratio Calculator to solve A:B = C:D proportions, or Scientific Calculator for trigonometry, logarithms, and roots.',
        toolSlugs: ['fraction-calculator', 'ratio-calculator', 'scientific-calculator'],
      },
      {
        title: 'Study Timers, Reading Time & Date Planning',
        description: 'Manage focused revision sessions, estimate essay reading and speaking durations, count sentences, and check date spans.',
        whenToChoose: 'Choose Pomodoro Timer or Study Timer for timed revision blocks, Reading Time Calculator or Sentence Counter when drafting essays and speeches, or Date Difference Calculator to count days until exams.',
        toolSlugs: ['pomodoro-timer', 'study-timer', 'reading-time-calculator', 'sentence-counter', 'date-difference-calculator'],
      },
    ],
    get count() {
      return TOOLS.filter((t) => t.category === 'student').length;
    },
  },
  {
    id: 'utility',
    slug: 'utility-tools',
    title: 'Daily & Text Utilities',
    description: 'Online utility tools for word and character counting, text cleaning, JSON formatting, Base64/URL encoding, UUIDs, passwords, and unit conversion.',
    icon: 'Wrench',
    metaTitle: 'Online Utility Tools — Text, Dev & Unit Converters | Tooleora',
    metaDescription: 'Free online utility tools: count words and characters, format JSON, encode Base64 and URLs, generate UUIDs, passwords, QR codes, and convert units.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'utility').length;
      return `Tooleora's ${count} online utility tools provide fast client-side text formatting, developer encoding, cryptographic generation, and everyday conversions in your browser. Count words, characters, and UTF-8 byte sizes against platform limits; convert text across 8 letter cases; strip duplicate lines, extra spaces, and HTML tags; validate, beautify, or minify JSON; encode and decode UTF-8 Base64 and URL strings; generate Web Crypto passwords, RFC 4122 v4 UUIDs, random strings, and static PNG QR codes; and convert Unix timestamps, chronological dates, color codes, and physical units.`;
    },
    highlights: [
      'Word Counter and Character Counter with live UTF-8 byte sizes, readability metrics, and platform limit bars',
      'Text Case Converter (8 cases), Remove Duplicate Lines (A–Z / Z–A sort), and 6-rule Text Cleaner',
      'JSON Formatter & Validator (2/4 spaces or minify), UTF-8 Base64 Encoder/Decoder, and URL Encoder/Decoder',
      'Web Crypto Password Generator, RFC 4122 v4 UUID Generator, Random String Generator, and 400×400 PNG QR Code Generator',
      'Unix Timestamp Converter, 8-category Unit Converter, Color Converter (HEX/RGB/HSL), and chronological Age Calculator',
    ],
    toolTypes: [
      {
        title: 'Text Counting, Case Conversion & Cleanup',
        description: 'Count words, characters, lines, and UTF-8 bytes, switch between 8 text cases, deduplicate lines, and strip formatting.',
        whenToChoose: 'Choose Word Counter or Character Counter to check length limits, Text Case Converter for camelCase/snake_case/Title Case, Remove Duplicate Lines for list deduplication, or Text Cleaner to strip HTML and whitespace.',
        toolSlugs: ['word-counter', 'character-counter', 'text-case-converter', 'remove-duplicate-lines', 'text-cleaner'],
      },
      {
        title: 'Developer Formatting, Encoding & Color Conversion',
        description: 'Validate and format JSON payloads, encode and decode UTF-8 Base64 and URL strings, and convert HEX, RGB, and HSL colors.',
        whenToChoose: 'Choose JSON Formatter to debug or minify JSON, Base64 Encoder/Decoder for text-to-Base64 strings, URL Encoder/Decoder for query parameters, or Color Converter for CSS color values.',
        toolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder', 'color-converter'],
      },
      {
        title: 'Security, Identifier & QR Code Generators',
        description: 'Generate Web Crypto passwords, RFC 4122 version 4 UUIDs, random alphanumeric strings, and customizable static QR codes.',
        whenToChoose: 'Choose Password Generator for strong account passwords, UUID Generator for v4 database keys, Random String Generator for test tokens, or QR Code Generator for URL, Wi-Fi, email, phone, and text QR PNGs.',
        toolSlugs: ['password-generator', 'uuid-generator', 'random-string-generator', 'qr-code-generator'],
      },
      {
        title: 'Timestamps, Unit Conversion & Age Calculation',
        description: 'Convert Unix epoch timestamps, switch between 8 physical measurement categories, and calculate chronological age.',
        whenToChoose: 'Choose Timestamp Converter for 10-digit/13-digit Unix epoch dates, Unit Converter for length, weight, temperature, area, volume, time, data, and speed, or Age Calculator for exact years, months, and days.',
        toolSlugs: ['timestamp-converter', 'unit-converter', 'age-calculator'],
      },
    ],
    get count() {
      return TOOLS.filter((t) => t.category === 'utility').length;
    },
  },
  {
    id: 'student-utility',
    slug: 'student-utility',
    title: 'Productivity Hub',
    get description() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      return `Cross-category workspace pairing all ${sCount} academic calculators and ${uCount} text and developer utilities with instant tab filtering.`;
    },
    icon: 'GraduationCapIcon',
    metaTitle: 'Productivity Hub — Calculators & Text Utilities | Tooleora',
    get metaDescription() {
      const total = TOOLS.filter((t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility').length;
      return `Browse all ${total} Tooleora academic calculators and everyday text/developer utilities in one filterable Productivity Hub for writing, coding, and coursework.`;
    },
    get introParagraph() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      const total = TOOLS.filter((t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility').length;
      return `The Productivity Hub brings together all ${sCount} academic calculators and ${uCount} everyday text and developer utilities into a single filterable workspace (${total} tools total). While the dedicated Student Tools page focuses purely on coursework grades and math solvers and the Daily & Text Utilities page focuses on developer encoding and text processing, this hub is designed for multi-step workflows that span both domains—such as writing an academic paper (combining Word Counter, Sentence Counter, Reading Time Calculator, and Pomodoro Timer) or completing a computer science lab (combining Scientific Calculator, JSON Formatter, UUID Generator, and Timestamp Converter). Use the instant tabs above to filter between All Productivity (${total}), Academic Solvers (${sCount}), and Daily Utilities (${uCount}).`;
    },
    get highlights() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      const total = TOOLS.filter((t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility').length;
      return [
        `Unified ${total}-tool directory with instant tab switching between Academic Solvers (${sCount}) and Daily Utilities (${uCount})`,
        'Writing & Research Suite: Word Counter, Character Counter, Sentence Counter, Reading Time, and Text Cleaner',
        'Computer Science & Data Lab Suite: JSON Formatter, Base64/URL Encoders, UUIDs, Timestamps, and Scientific Calculator',
        'Coursework & Exam Planning Suite: GPA, CGPA, Weighted Grade, Marks Percentage, Fractions, Ratios, and Study Timers',
      ];
    },
    toolTypes: [
      {
        title: 'Writing, Essay & Research Workflow Tools',
        description: 'Draft, clean, and audit essays, speeches, and articles across both academic and utility text analyzers.',
        whenToChoose: 'Use this combined cluster when writing papers: clean pasted notes with Text Cleaner, track length and readability in Word Counter, verify sentence structure in Sentence Counter, and check speech timing in Reading Time Calculator.',
        toolSlugs: ['word-counter', 'character-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'text-case-converter', 'remove-duplicate-lines'],
      },
      {
        title: 'Computer Science, Web Dev & Technical Lab Tools',
        description: 'Pair mathematical calculators with developer encoders, JSON validators, and cryptographic generators.',
        whenToChoose: 'Use this cluster during coding and engineering labs to format JSON payloads, encode URLs and Base64 strings, generate v4 UUIDs and random tokens, convert Unix timestamps, and run scientific or unit calculations.',
        toolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder', 'uuid-generator', 'timestamp-converter', 'random-string-generator', 'password-generator', 'color-converter'],
      },
      {
        title: 'Quantitative Math, Statistics & Measurement',
        description: 'Evaluate fractions, proportions, percentages, averages, physical units, and trigonometric expressions.',
        whenToChoose: 'Use this cluster for quantitative coursework and everyday math: solve fractions and ratios step by step, evaluate dataset averages and percentage changes, or convert physical units across 8 measurement categories.',
        toolSlugs: ['scientific-calculator', 'fraction-calculator', 'ratio-calculator', 'percentage-calculator', 'percentage-increase-calculator', 'percentage-decrease-calculator', 'average-calculator', 'random-number-generator', 'unit-converter'],
      },
      {
        title: 'Academic Standing, Time Management & Everyday Planning',
        description: 'Track semester GPA, cumulative CGPA, weighted course grades, study intervals, and chronological dates.',
        whenToChoose: 'Use this cluster to plan your semester: compute GPA/CGPA and required final exam scores, count calendar and business days until deadlines, generate QR codes for presentations, and run Pomodoro study sessions.',
        toolSlugs: ['gpa-calculator', 'cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator', 'pomodoro-timer', 'study-timer', 'date-difference-calculator', 'age-calculator', 'qr-code-generator'],
      },
    ],
    get count() {
      return TOOLS.filter(
        (t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility'
      ).length;
    },
  },
];

export const TOOLS: ToolItem[] = [
  // 1. IMAGE COMPRESSOR
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    h1: 'Image Compressor Online',
    slug: 'image-compressor',
    category: 'image',
    description: 'Compress JPG, PNG, WebP, and BMP images online to reduce file size while keeping original pixel dimensions unchanged.',
    detailedDescription: 'Compress JPG, PNG, WebP, and BMP files in your browser to reduce byte weight without changing pixel width or height. Adjust visual quality from 10% to 100% (or apply 8-bit adaptive palette quantization for transparent PNGs), compare the Compressed Preview against the Original View, and keep your original file automatically if an image is already optimized.',
    metaTitle: 'Image Compressor Online — Compress JPG, PNG & WebP | Tooleora',
    metaDescription: 'Compress JPG, PNG, WebP, and BMP images online without changing pixel dimensions. Adjust quality from 10% to 100% and compare previews in your browser.',
    icon: 'Minimize2',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, or BMP image and set the Compression Level slider between 10% and 100% (in 5% steps, defaulting to 75%) or click Max Compression (50%), Balanced (75%), or High Clarity (90%). Unlike resizing, compression reduces byte size while keeping your exact pixel width and height intact—using lossy chroma encoding for JPEG/WebP and 8-bit UPNG adaptive palette quantization (or an optional Convert to WebP toggle) for transparent PNGs. Toggle between Compressed Preview and Original View to inspect sharpness, verify your exact KB/MB savings, and download the result. If you need a strict upload ceiling (such as 50 KB or 100 KB), use our [Photo Size Reducer](/tools/photo-size-reducer), or see our [How to Compress Images Online](/guides/how-to-compress-images-online) guide.',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG, PNG, WebP, or BMP',
        description: 'Drop your image into the workspace to inspect its current file size and pixel dimensions.',
      },
      {
        step: 2,
        title: 'Adjust Quality Slider or Preset',
        description: 'Slide from 10% to 100% (default 75%) or pick Max Compression (50%), Balanced (75%), or High Clarity (90%).',
      },
      {
        step: 3,
        title: 'Compare Compressed vs. Original',
        description: 'Switch between Compressed Preview and Original View and optionally toggle WebP export for PNG files.',
      },
      {
        step: 4,
        title: 'Download Lighter Image File',
        description: 'Click Download Compressed Image to save the reduced file at 100% of its original pixel resolution.',
      },
    ],
    visualExample: {
      title: 'Compressing a 4K Photograph at 75% Balanced Quality',
      caption: 'Compression reduces byte size via color and frequency quantization while keeping pixel width and height identical.',
      inputLabel: 'Original Image',
      inputValue: 'product-photo.jpg (2.40 MB)',
      inputDetail: 'Resolution: 3840 × 2160 px · Uncompressed camera JPEG export.',
      processLabel: 'Canvas Quantization',
      processDetail: 'Balanced 75% quality preset · PNG inputs use 8-bit adaptive palette (up to 256 colors) with alpha.',
      outputLabel: 'Compressed Output',
      outputValue: 'product-photo-compressed.jpg (480 KB)',
      outputDetail: 'Resolution: 3840 × 2160 px unchanged · 1.92 MB saved (80% smaller).',
      metrics: [
        { label: 'Original Size', value: '2.40 MB', subtext: '3840 × 2160 px' },
        { label: 'Quality Slider', value: '75% (10–100%)', subtext: 'Balanced preset' },
        { label: 'Output Size', value: '480 KB', subtext: '3840 × 2160 px kept' },
        { label: 'Bytes Saved', value: '80.0%', subtext: '1.92 MB reduction' },
      ],
    },
    methodologySection: {
      heading: 'How Browser Image Compression Works',
      intro: 'Image compression reduces file byte weight by optimizing color palettes and frequency data while preserving the original pixel width and height:',
      items: [
        {
          title: 'JPEG & WebP Chroma Quantization (10%–100%)',
          body: 'For JPG, WebP, and BMP uploads, the HTML5 Canvas encoder applies the selected 10%–100% quality factor (default 75%). Lower settings discard high-frequency visual detail to shrink file weight while keeping exact pixel dimensions.',
        },
        {
          title: 'PNG 8-Bit Adaptive Palette Quantization (UPNG)',
          body: 'Standard HTML5 Canvas PNG export is lossless and ignores quality sliders. To compress transparent PNGs without losing the alpha channel, this tool applies UPNG 8-bit color quantization (scaling from 16 to 256 colors based on your slider) or lets you toggle Convert to WebP.',
        },
        {
          title: 'Automatic Size-Increase Protection',
          body: 'If an uploaded image is already heavily compressed and re-encoding at a high slider setting would produce a larger byte size than the original file, the tool automatically retains the smaller original blob.',
        },
      ],
      privacyNote: 'All image decoding and compression execute locally inside your browser tab via HTML5 Canvas and UPNG. Your photos are never uploaded to external servers.',
    },
    relatedSlugs: ['photo-size-reducer', 'image-resizer', 'jpg-to-webp', 'png-to-webp', 'crop-image'],
  },

  // 2. IMAGE RESIZER
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    h1: 'Image Resizer Online',
    slug: 'image-resizer',
    category: 'image',
    description: 'Resize image dimensions in pixels (1 to 10,000 px) or scale by percentage while locking aspect ratio proportions.',
    detailedDescription: 'Change the pixel width and height of JPG, PNG, WebP, GIF, and BMP images in your browser. Enter custom pixel dimensions or use 25%, 50%, 75%, and 200% quick scale presets, keep Ratio Locked enabled to prevent distortion, and export as JPEG, PNG, or WebP.',
    metaTitle: 'Image Resizer Online — Dimensions & Aspect Ratio | Tooleora',
    metaDescription: 'Resize images online by exact pixel width and height or percentage scale (25%, 50%, 75%, 200%) with aspect ratio lock. Export as JPEG, PNG, or WebP.',
    icon: 'Scaling',
    isFeatured: true,
    isPopular: true,
    badge: 'Essential',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP file and enter a target Width or Height between 1 and 10,000 pixels, or click a quick percentage scale button (25%, 50%, 75%, or 200%). Keep Ratio Locked active so the paired dimension recalculates proportionally without stretching your subject—or switch to Ratio Unlocked for custom non-proportional dimensions. Select JPEG, PNG, or WebP under Target Format, inspect the live New Target resolution and estimated file size, and click Download Resized Image. Read our [How to Resize an Image Without Losing Quality](/guides/how-to-resize-an-image-without-losing-quality) guide for scaling best practices.',
    howToUse: [
      {
        step: 1,
        title: 'Upload Your Image File',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP image to read its original pixel width, height, and file size.',
      },
      {
        step: 2,
        title: 'Set Pixel Dimensions or % Scale',
        description: 'Type a Width or Height (1–10,000 px) or click 25%, 50%, 75%, or 200% for instant proportional scaling.',
      },
      {
        step: 3,
        title: 'Verify Ratio Lock & Output Format',
        description: 'Keep Ratio Locked enabled to preserve aspect ratio, and choose JPEG, PNG, or WebP as the target format.',
      },
      {
        step: 4,
        title: 'Download Resized Image',
        description: 'Review the New Target dimensions and estimated byte weight, then click Download Resized Image.',
      },
    ],
    visualExample: {
      title: 'Proportional 50% Downscaling with Aspect Ratio Locked',
      caption: 'Scaling width and height by 50% keeps the 4:3 aspect ratio intact while reducing total canvas pixels by 75%.',
      inputLabel: 'Original Image',
      inputValue: '4000 × 3000 px (12.0 MP)',
      inputDetail: 'Aspect Ratio: 4:3 · Source file weight: 3.10 MB.',
      processLabel: 'Ratio-Locked Scale',
      processDetail: '50% quick scale · Ratio Locked: Height = Math.round(2000 ÷ (4000 / 3000)) = 1500 px.',
      outputLabel: 'Resized Output',
      outputValue: '2000 × 1500 px (3.0 MP)',
      outputDetail: 'Exported as `{name}-2000x1500.jpg` · Zero stretching or distortion.',
      metrics: [
        { label: 'Original Pixels', value: '4000 × 3000', subtext: '12,000,000 pixels' },
        { label: 'Scale Preset', value: '50% (Ratio Locked)', subtext: '25%, 50%, 75%, 200%' },
        { label: 'New Target Size', value: '2000 × 1500', subtext: '3,000,000 pixels' },
        { label: 'Target Formats', value: 'JPEG, PNG, WebP', subtext: '1 to 10,000 px range' },
      ],
    },
    methodologySection: {
      heading: 'How Pixel Resizing & Aspect Ratio Locking Work',
      intro: 'Resizing alters the physical pixel grid (width × height) of an image rather than just adjusting compression quality:',
      items: [
        {
          title: 'Proportional Aspect Ratio Formula',
          body: 'When Ratio Locked is active, changing Width automatically computes Height = Math.round(newWidth / (originalWidth / originalHeight)), and changing Height computes Width = Math.round(newHeight × (originalWidth / originalHeight)).',
        },
        {
          title: 'Downscaling vs. Upscaling Limitations',
          body: 'Downscaling (e.g., 50% or 75%) reduces total pixel count and file weight cleanly. Upscaling above 100% (e.g., 200%) interpolates existing pixels on an HTML5 Canvas and cannot generate new optical detail.',
        },
      ],
      privacyNote: 'All pixel resampling happens locally in browser memory via HTML5 Canvas without server uploads.',
    },
    relatedSlugs: ['image-compressor', 'aspect-ratio-calculator', 'crop-image', 'social-media-resizer', 'passport-photo-resizer'],
  },

  // 3. JPG TO PNG
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image',
    description: 'Convert JPG and JPEG images to lossless PNG format online while preserving exact pixel dimensions.',
    detailedDescription: 'Transcode JPG and JPEG photos into lossless PNG files directly in your browser. Converting to PNG prevents additional compression artifacts during future edits, though it does not restore detail already lost in the source JPEG or automatically remove solid backgrounds.',
    metaTitle: 'JPG to PNG Converter — Convert JPEG to PNG Online | Tooleora',
    metaDescription: 'Convert JPG and JPEG images to lossless PNG format online in your browser. Preserve exact pixel dimensions and compare original vs. converted file sizes.',
    icon: 'FileImage',
    isPopular: true,
    usageGuide: 'Select a `.jpg` or `.jpeg` image to decode it onto an HTML5 Canvas and re-encode it as a lossless `.png` file at the exact same pixel width and height. Please note that converting a lossy JPEG to PNG preserves the current pixel state without adding new compression artifacts, but it cannot recover detail already lost during prior JPEG compression and does not automatically make a solid background transparent. Compare the Original File Size and Converted PNG Size in the summary bar, then click Download PNG Image. Learn more in our [JPG vs PNG vs WebP Format Guide](/guides/jpg-vs-png-vs-webp).',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG or JPEG File',
        description: 'Drop any `.jpg` or `.jpeg` image from your device into the browser dropzone.',
      },
      {
        step: 2,
        title: 'Lossless PNG Canvas Encoding',
        description: 'The tool renders your JPEG at native pixel dimensions and encodes a lossless `image/png` stream.',
      },
      {
        step: 3,
        title: 'Compare Original & PNG File Sizes',
        description: 'Review the Original File Size, Converted PNG Size, and percentage size difference.',
      },
      {
        step: 4,
        title: 'Download Converted PNG',
        description: 'Click Download PNG Image to save `{filename}-converted.png` to your device.',
      },
    ],
    visualExample: {
      title: 'Transcoding a JPEG Graphic into a Lossless PNG Container',
      caption: 'Lossless PNG encoding preserves every existing decoded pixel without further generational loss, often increasing byte size compared to lossy JPG.',
      inputLabel: 'Source JPEG',
      inputValue: 'ui-diagram.jpg (310 KB)',
      inputDetail: 'MIME: image/jpeg · 1920 × 1080 px · Lossy 8-bit RGB.',
      processLabel: 'Canvas PNG Export',
      processDetail: 'Decoded at 1920 × 1080 px and encoded via lossless canvas.toBlob("image/png").',
      outputLabel: 'Converted PNG',
      outputValue: 'ui-diagram-converted.png (940 KB)',
      outputDetail: 'MIME: image/png · 1920 × 1080 px · Opaque RGB pixels preserved without re-compression loss.',
      metrics: [
        { label: 'Source Format', value: 'JPG / JPEG', subtext: '310 KB lossy input' },
        { label: 'Target Format', value: 'PNG (Lossless)', subtext: '940 KB DEFLATE output' },
        { label: 'Pixel Dimensions', value: '1920 × 1080 px', subtext: '100% preserved' },
        { label: 'Background Note', value: 'Opaque Kept', subtext: 'Does not auto-remove bg' },
      ],
    },
    relatedSlugs: ['png-to-jpg', 'png-to-webp', 'image-compressor', 'transparent-background-checker', 'image-resizer'],
  },

  // 4. PNG TO JPG
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image',
    description: 'Convert PNG to JPG online with customizable background color fill for transparent areas and adjustable JPEG quality.',
    detailedDescription: 'Convert PNG images into lightweight JPG files in your browser. Fill transparent PNG areas with a solid background color (White #FFFFFF, Black #000000, or custom hex) and tune JPEG output quality from 10% to 100% (default 90%).',
    metaTitle: 'PNG to JPG Converter — Convert PNG to JPEG Online | Tooleora',
    metaDescription: 'Convert PNG to JPG online in your browser. Fill transparent PNG backgrounds with white, black, or a custom hex color and adjust JPEG quality.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    usageGuide: 'Upload a `.png` image, select a Background Color for Transparent Areas (using the color picker, hex input, or White `#ffffff` / Black `#000000` buttons, defaulting to white), and set the Output Quality slider between 10% and 100% (in 5% steps, default 90%). Because the JPEG specification does not support alpha transparency, transparent pixels are composited cleanly onto your chosen solid color before encoding, and you can compare the Original File Size and Converted JPG Size before clicking Download JPG Image.',
    howToUse: [
      {
        step: 1,
        title: 'Select Your PNG Image',
        description: 'Drop an opaque or transparent `.png` photo, screenshot, or cutout into the converter.',
      },
      {
        step: 2,
        title: 'Choose Background Fill Color',
        description: 'Select White (#ffffff), Black (#000000), or enter any custom hex color to fill transparent regions.',
      },
      {
        step: 3,
        title: 'Set JPEG Output Quality (10%–100%)',
        description: 'Adjust the Output Quality slider (default 90%) to balance visual sharpness and byte reduction.',
      },
      {
        step: 4,
        title: 'Download Converted JPG',
        description: 'Inspect the live preview and percentage reduction, then click Download JPG Image.',
      },
    ],
    visualExample: {
      title: 'Flattening a Transparent PNG onto a White Matte at 90% JPEG Quality',
      caption: 'Compositing RGBA pixels onto a solid background color prevents black-box artifacts when encoding to baseline JPEG.',
      inputLabel: 'Source PNG',
      inputValue: 'hero-screenshot.png (3.45 MB)',
      inputDetail: 'MIME: image/png · 2560 × 1440 px · 32-bit RGBA with transparent margins.',
      processLabel: 'Matte & JPEG Encode',
      processDetail: 'Background fill: #ffffff (White) · Output Quality slider: 90% (`image/jpeg`).',
      outputLabel: 'Converted JPG',
      outputValue: 'hero-screenshot-converted.jpg (465 KB)',
      outputDetail: 'MIME: image/jpeg · 2560 × 1440 px · 86.5% file size reduction.',
      metrics: [
        { label: 'PNG Input Size', value: '3.45 MB', subtext: '2560 × 1440 RGBA' },
        { label: 'Transparency Fill', value: '#FFFFFF / Custom', subtext: 'White, Black, or Hex' },
        { label: 'Output Quality', value: '90% (10–100%)', subtext: '5% slider increments' },
        { label: 'JPG Output Size', value: '465 KB', subtext: '86.5% smaller file' },
      ],
    },
    relatedSlugs: ['jpg-to-png', 'png-to-webp', 'image-compressor', 'transparent-background-checker', 'bmp-to-jpg'],
  },

  // 5. JPG TO WEBP
  {
    id: 'jpg-to-webp',
    name: 'JPG to WebP',
    slug: 'jpg-to-webp',
    category: 'image',
    description: 'Convert JPG and JPEG photos to modern WebP format online with adjustable 10%–100% output quality.',
    detailedDescription: 'Convert JPG and JPEG images into WebP format directly in your browser. Adjust the WebP Output Quality slider from 10% to 100% (default 90%) and compare the exact original JPEG and converted WebP file sizes before downloading.',
    metaTitle: 'JPG to WebP Converter — Convert JPEG to WebP Online | Tooleora',
    metaDescription: 'Convert JPG and JPEG images to WebP format online in your browser. Adjust WebP output quality from 10% to 100% and compare file sizes before downloading.',
    icon: 'Zap',
    isFeatured: true,
    badge: 'Next-Gen',
    usageGuide: 'Upload a `.jpg` or `.jpeg` image and use the Output Quality slider (10% to 100% in 5% increments, defaulting to 90%) to control WebP compression. Actual file-size changes depend on how heavily your source JPEG was already compressed and the quality setting you select—lowering the slider reduces byte weight further, while high settings on an already-compressed JPG may result in a similar or larger file size. Check the Original File Size, Converted WEBP Size, and percentage badge in real time, then click Download WEBP Image.',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG or JPEG Image',
        description: 'Upload a `.jpg` or `.jpeg` photo from your device into the browser workspace.',
      },
      {
        step: 2,
        title: 'Adjust WebP Output Quality',
        description: 'Slide the Output Quality control between 10% and 100% (default 90%) to tune visual fidelity and size.',
      },
      {
        step: 3,
        title: 'Compare Original & WebP Sizes',
        description: 'Inspect the live Original File Size, Converted WEBP Size, and percentage reduction or increase.',
      },
      {
        step: 4,
        title: 'Download Converted WebP',
        description: 'Click Download WEBP Image to save `{filename}-converted.webp` at its original pixel dimensions.',
      },
    ],
    visualExample: {
      title: 'Transcoding a High-Resolution Camera JPEG to WebP',
      caption: 'File-size changes vary based on the source JPEG compression level and your selected 10%–100% WebP quality slider setting.',
      inputLabel: 'Source JPEG',
      inputValue: 'store-banner.jpg (820 KB)',
      inputDetail: 'MIME: image/jpeg · 1920 × 1080 px · High-bitrate camera export.',
      processLabel: 'WebP Re-Encoding',
      processDetail: 'Rendered at 1920 × 1080 px and encoded via canvas.toBlob("image/webp", 0.90).',
      outputLabel: 'Converted WebP',
      outputValue: 'store-banner-converted.webp (540 KB)',
      outputDetail: 'MIME: image/webp · 1920 × 1080 px · Size compared live before download.',
      metrics: [
        { label: 'Input Format', value: 'JPG / JPEG', subtext: '1920 × 1080 px' },
        { label: 'Quality Slider', value: '10% to 100%', subtext: 'Default 90% (step 5%)' },
        { label: 'Output Format', value: 'WebP (.webp)', subtext: 'Modern web format' },
        { label: 'Size Verification', value: 'Live Byte Diff', subtext: 'Varies by source JPG' },
      ],
    },
    relatedSlugs: ['webp-to-jpg', 'png-to-webp', 'image-compressor', 'jpg-to-png'],
  },

  // 6. PNG TO WEBP
  {
    id: 'png-to-webp',
    name: 'PNG to WebP',
    slug: 'png-to-webp',
    category: 'image',
    description: 'Convert PNG images to WebP online while preserving transparent backgrounds and adjusting output quality.',
    detailedDescription: 'Convert opaque or transparent PNG images into WebP format in your browser. Adjust the Output Quality slider from 10% to 100% (default 90%) while keeping full alpha-channel transparency intact.',
    metaTitle: 'PNG to WebP Converter — Transparent PNG to WebP | Tooleora',
    metaDescription: 'Convert PNG to WebP online while preserving transparent backgrounds. Adjust WebP quality from 10% to 100% and compare file sizes directly in your browser.',
    icon: 'Layers',
    usageGuide: 'Select a `.png` graphic, logo, or screenshot and adjust the Output Quality slider from 10% to 100% (default 90%) to re-encode the image into `.webp` format while retaining its transparent alpha channel. The converter shows a live preview on a dotted canvas along with the Original File Size, Converted WEBP Size, and percentage reduction so you can verify visual clarity before clicking Download WEBP Image. For merchants preparing transparent product cutouts and managing online catalog workflows, you can also explore e-commerce seller utilities on [SellersKit](https://sellerskit.online).',
    howToUse: [
      {
        step: 1,
        title: 'Select a PNG Graphic or Photo',
        description: 'Upload any opaque or transparent `.png` file into the conversion workspace.',
      },
      {
        step: 2,
        title: 'Set WebP Output Quality (10%–100%)',
        description: 'Adjust the quality slider (default 90%) while keeping full RGBA alpha transparency preserved.',
      },
      {
        step: 3,
        title: 'Review Preview & Size Reduction',
        description: 'Compare the Original File Size and Converted WEBP Size in the live status cards.',
      },
      {
        step: 4,
        title: 'Download WebP Image',
        description: 'Click Download WEBP Image to save `{filename}-converted.webp` with transparency intact.',
      },
    ],
    visualExample: {
      title: 'Converting a Transparent Product Cutout PNG to Alpha WebP',
      caption: 'WebP supports 8-bit alpha transparency alongside adjustable compression quality, significantly reducing large PNG-32 file weights.',
      inputLabel: 'Transparent PNG',
      inputValue: 'shoe-cutout.png (1.65 MB)',
      inputDetail: 'MIME: image/png · 1600 × 1600 px · 32-bit RGBA with transparent background.',
      processLabel: 'Alpha WebP Encode',
      processDetail: 'Output Quality: 90% (`image/webp`) · Transparent alpha channel preserved without flattening.',
      outputLabel: 'Transparent WebP',
      outputValue: 'shoe-cutout-converted.webp (310 KB)',
      outputDetail: 'MIME: image/webp · 1600 × 1600 px · Alpha intact · 81.2% smaller file.',
      metrics: [
        { label: 'PNG Input Size', value: '1.65 MB', subtext: '1600 × 1600 RGBA' },
        { label: 'Alpha Channel', value: 'Preserved', subtext: 'No solid matte added' },
        { label: 'Quality Setting', value: '90% (10–100%)', subtext: 'Adjustable in 5% steps' },
        { label: 'WebP Output', value: '310 KB', subtext: '81.2% byte reduction' },
      ],
    },
    relatedSlugs: ['webp-to-png', 'png-to-jpg', 'transparent-background-checker', 'jpg-to-webp', 'image-compressor'],
  },

  // 7. WEBP TO JPG
  {
    id: 'webp-to-jpg',
    name: 'WebP to JPG',
    slug: 'webp-to-jpg',
    category: 'image',
    description: 'Convert WebP images to universally compatible JPG format with background color fill and quality controls.',
    detailedDescription: 'Convert downloaded WebP pictures into standard JPEG files in your browser. Choose a solid background color (White, Black, or custom hex) for transparent WebP graphics and adjust JPEG Output Quality from 10% to 100% (default 90%).',
    metaTitle: 'WebP to JPG Converter — Convert WebP to JPEG Online | Tooleora',
    metaDescription: 'Convert WebP images to universal JPG format online. Fill transparent WebP backgrounds with white, black, or custom hex colors and adjust JPEG quality.',
    icon: 'Repeat',
    usageGuide: 'Drop a `.webp` image into the converter, choose a Background Color for Transparent Areas (White `#ffffff`, Black `#000000`, or a custom color picker/hex value) in case the WebP file has transparent regions, and set the Output Quality slider from 10% to 100% (default 90%). Check the Original File Size and Converted JPG Size in the comparison bar, then click Download JPG Image for universal compatibility with older software, upload forms, and print labs.',
    howToUse: [
      {
        step: 1,
        title: 'Select a WebP File',
        description: 'Upload any `.webp` photo or graphic saved from a website or app.',
      },
      {
        step: 2,
        title: 'Pick Background Color for Alpha',
        description: 'Choose White (#ffffff), Black (#000000), or a custom hex color to fill any transparent WebP areas.',
      },
      {
        step: 3,
        title: 'Set JPEG Output Quality (10%–100%)',
        description: 'Adjust the Output Quality slider (default 90%) to control visual clarity and file weight.',
      },
      {
        step: 4,
        title: 'Download Standard JPG',
        description: 'Click Download JPG Image to save `{filename}-converted.jpg` at full native pixel dimensions.',
      },
    ],
    visualExample: {
      title: 'Converting a WebP Product Image to Standard JPEG at 90% Quality',
      caption: 'Transcoding WebP to baseline JPEG ensures broad compatibility with document portals, desktop apps, and print workflows.',
      inputLabel: 'Source WebP',
      inputValue: 'catalog-item.webp (280 KB)',
      inputDetail: 'MIME: image/webp · 1500 × 1000 px · Web-optimized image.',
      processLabel: 'Canvas JPEG Export',
      processDetail: 'Background fill: #ffffff · Encoded via canvas.toBlob("image/jpeg", 0.90).',
      outputLabel: 'Converted JPG',
      outputValue: 'catalog-item-converted.jpg (365 KB)',
      outputDetail: 'MIME: image/jpeg · 1500 × 1000 px · Universal software & portal support.',
      metrics: [
        { label: 'Input Format', value: 'WebP (.webp)', subtext: '280 KB source file' },
        { label: 'Alpha Fill', value: '#FFFFFF / Custom', subtext: 'White, Black, or Hex' },
        { label: 'JPEG Quality', value: '90% (10–100%)', subtext: 'Adjustable slider' },
        { label: 'Output Format', value: 'JPG (.jpg)', subtext: '1500 × 1000 px kept' },
      ],
    },
    relatedSlugs: ['webp-to-png', 'jpg-to-webp', 'png-to-webp', 'image-compressor'],
  },

  // 8. WEBP TO PNG
  {
    id: 'webp-to-png',
    name: 'WebP to PNG',
    slug: 'webp-to-png',
    category: 'image',
    description: 'Convert WebP images to lossless PNG format online while preserving transparent backgrounds.',
    detailedDescription: 'Convert WebP graphics, stickers, and photos into lossless PNG files in your browser. Preserves full RGBA alpha-channel transparency and original pixel dimensions without uploading files to a server.',
    metaTitle: 'WebP to PNG Converter — Convert WebP to Lossless PNG | Tooleora',
    metaDescription: 'Convert WebP to lossless PNG online in your browser. Preserve transparent backgrounds and original pixel dimensions with live file size comparison.',
    icon: 'RefreshCw',
    usageGuide: 'Select a `.webp` image from your device to decode it onto an HTML5 Canvas at its original pixel resolution and re-encode it as a lossless `.png` file with all transparent alpha pixels preserved. Review the Original File Size, Converted PNG Size, and live image preview, then click Download PNG Image to save `{filename}-converted.png` for graphic design editors, slide decks, or applications that do not accept WebP.',
    howToUse: [
      {
        step: 1,
        title: 'Select a WebP Image',
        description: 'Drop any opaque or transparent `.webp` graphic, sticker, or photo into the converter.',
      },
      {
        step: 2,
        title: 'Lossless RGBA Decoding',
        description: 'The browser decodes the full RGBA pixel grid onto an HTML5 Canvas, retaining alpha transparency.',
      },
      {
        step: 3,
        title: 'Compare WebP & PNG File Sizes',
        description: 'Inspect the Original File Size and lossless Converted PNG Size in the summary cards.',
      },
      {
        step: 4,
        title: 'Download Lossless PNG',
        description: 'Click Download PNG Image to save `{filename}-converted.png` at 100% original resolution.',
      },
    ],
    visualExample: {
      title: 'Decoding a Transparent WebP Badge into Lossless PNG-32',
      caption: 'Converting an alpha-channel WebP to PNG produces a universally editable lossless graphic with transparency intact.',
      inputLabel: 'Source WebP',
      inputValue: 'brand-badge.webp (64 KB)',
      inputDetail: 'MIME: image/webp · 1024 × 1024 px · Transparent background icon.',
      processLabel: 'Lossless PNG Export',
      processDetail: 'Rendered onto 1024 × 1024 RGBA canvas and encoded as lossless image/png.',
      outputLabel: 'Converted PNG',
      outputValue: 'brand-badge-converted.png (210 KB)',
      outputDetail: 'MIME: image/png · 1024 × 1024 px · Full 8-bit alpha channel preserved.',
      metrics: [
        { label: 'Source Format', value: 'WebP (Alpha)', subtext: '64 KB input' },
        { label: 'Target Format', value: 'PNG (Lossless)', subtext: '210 KB output' },
        { label: 'Dimensions', value: '1024 × 1024 px', subtext: 'Exact pixel match' },
        { label: 'Transparency', value: '100% Preserved', subtext: 'RGBA alpha channel' },
      ],
    },
    relatedSlugs: ['png-to-webp', 'webp-to-jpg', 'transparent-background-checker', 'image-compressor'],
  },

  // 9. IMAGE TO PDF
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    slug: 'image-to-pdf',
    category: 'image',
    description: 'Convert one or multiple JPG, PNG, WebP, GIF, and BMP images into a multi-page PDF document online.',
    detailedDescription: 'Combine single or multiple JPG, PNG, WebP, GIF, and BMP images into a single ordered PDF file in your browser. Arrange page order with Move Up and Move Down controls, select Portrait or Landscape orientation, choose A4 or US Letter paper format, and configure 0mm, 10mm, or 20mm page margins.',
    metaTitle: 'Image to PDF Converter — Combine Images into One PDF | Tooleora',
    metaDescription: 'Convert one or multiple JPG, PNG, WebP, GIF, and BMP images to PDF in your browser. Reorder pages and set Portrait/Landscape, A4/US Letter, and margins.',
    icon: 'FileText',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Upload one or multiple JPG, PNG, WebP, GIF, or BMP images (or click Add More Images to append files) and order your pages using the Move Up, Move Down, and Remove buttons on each thumbnail card. Configure Page Orientation (Portrait or Landscape), Paper Format (A4 or US Letter), and Page Margins (None 0mm, 10mm, or 20mm)—each image is automatically centered and scaled proportionally onto its page with a clean white background—then click Download PDF Document to save `tooleora-images.pdf`. See our [How to Convert Images to PDF](/guides/how-to-convert-images-to-pdf) guide for document preparation tips.',
    howToUse: [
      {
        step: 1,
        title: 'Select One or Multiple Images',
        description: 'Drop JPG, PNG, WebP, GIF, or BMP files into the workspace, or click Add More Images to expand your queue.',
      },
      {
        step: 2,
        title: 'Arrange Page Order',
        description: 'Use the Move Up, Move Down, and Remove buttons on each numbered card to set the exact page sequence.',
      },
      {
        step: 3,
        title: 'Set Orientation, Paper & Margins',
        description: 'Choose Portrait or Landscape orientation, A4 or US Letter paper format, and None (0mm), 10mm, or 20mm margins.',
      },
      {
        step: 4,
        title: 'Download Multi-Page PDF',
        description: 'Click Download PDF Document to generate and save your combined `tooleora-images.pdf` file.',
      },
    ],
    visualExample: {
      title: 'Compiling 4 Multi-Format Image Scans into an A4 Portrait PDF',
      caption: 'Each queued image is drawn onto a white canvas at 92% JPEG quality and proportionally centered inside the printable A4 or US Letter margin area.',
      inputLabel: '4 Queued Images',
      inputValue: '2× JPG + 1× PNG + 1× WebP',
      inputDetail: 'Pages ordered 1 → 4 via Move Up / Move Down controls.',
      processLabel: 'jsPDF Document Build',
      processDetail: 'Orientation: Portrait · Paper Format: A4 (210 × 297 mm) · Page Margins: 10mm.',
      outputLabel: 'Compiled PDF',
      outputValue: 'tooleora-images.pdf (4 Pages)',
      outputDetail: '1 image centered proportionally per page · Ready for printing or upload.',
      metrics: [
        { label: 'Supported Inputs', value: 'JPG, PNG, WebP', subtext: 'Plus GIF & BMP files' },
        { label: 'Paper Formats', value: 'A4 & US Letter', subtext: '210×297mm / 8.5×11in' },
        { label: 'Orientation', value: 'Portrait / Land.', subtext: 'Per-document layout' },
        { label: 'Page Margins', value: 'None, 10mm, 20mm', subtext: 'Proportional page fit' },
      ],
    },
    relatedSlugs: ['jpg-to-pdf', 'png-to-pdf', 'merge-pdf', 'image-compressor'],
  },

  // 10. CROP IMAGE
  {
    id: 'crop-image',
    name: 'Crop Image',
    slug: 'crop-image',
    category: 'image',
    description: 'Crop images online using exact pixel width, height, and X/Y offset inputs or aspect ratio presets (1:1, 4:3, 16:9, 3:2).',
    detailedDescription: 'Trim outer margins and isolate regions of JPG, PNG, WebP, GIF, and BMP images in your browser. Choose Freeform or standard aspect ratio presets (1:1 Square, 4:3 Standard, 16:9 Wide, 3:2 Photo), fine-tune exact Crop Width, Crop Height, Offset X, and Offset Y pixel values, and download a lossless PNG.',
    metaTitle: 'Crop Image Online — Aspect Ratios & Pixel Crop | Tooleora',
    metaDescription: 'Crop images online in your browser with aspect ratio presets (Freeform, 1:1, 4:3, 16:9, 3:2) and exact pixel width, height, and X/Y offset controls.',
    icon: 'Crop',
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image and select an Aspect Ratio Preset—Freeform, 1:1 Square, 4:3 Standard, 16:9 Wide, or 3:2 Photo—to center a proportional crop frame on your image. Fine-tune the exact Crop Width (px), Crop Height (px), Offset X (Left), and Offset Y (Top) numeric inputs while monitoring the blue visual selection overlay and live pixel readout, then click Crop & Download PNG to save `{filename}-cropped.png` at native 1:1 pixel resolution.',
    howToUse: [
      {
        step: 1,
        title: 'Upload Your Image',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP photo to load it into the visual crop preview.',
      },
      {
        step: 2,
        title: 'Choose an Aspect Ratio Preset',
        description: 'Click Freeform, 1:1 Square, 4:3 Standard, 16:9 Wide, or 3:2 Photo to frame the selection box.',
      },
      {
        step: 3,
        title: 'Set Exact Pixel Width, Height & Offsets',
        description: 'Adjust Crop Width (px), Crop Height (px), Offset X (Left), and Offset Y (Top) with live visual feedback.',
      },
      {
        step: 4,
        title: 'Crop & Download PNG',
        description: 'Click Crop & Download PNG to extract the selected region as a lossless `.png` file.',
      },
    ],
    visualExample: {
      title: 'Extracting a Centered 1:1 Square Avatar from a 1920×1080 Photo',
      caption: 'Cropping extracts the exact rectangular pixel sub-grid `(Offset X, Offset Y, Crop Width, Crop Height)` without resampling.',
      inputLabel: 'Original Canvas',
      inputValue: '1920 × 1080 px (16:9)',
      inputDetail: 'Landscape photo with extra horizontal background on left and right.',
      processLabel: '1:1 Square Preset',
      processDetail: 'Crop Width: 1080 px · Crop Height: 1080 px · Offset X: 420 px · Offset Y: 0 px.',
      outputLabel: 'Cropped PNG Output',
      outputValue: 'photo-cropped.png (1080 × 1080 px)',
      outputDetail: 'Lossless 1:1 square graphic exported at native pixel sharpness.',
      metrics: [
        { label: 'Original Size', value: '1920 × 1080 px', subtext: 'Full source frame' },
        { label: 'Ratio Presets', value: '1:1, 4:3, 16:9, 3:2', subtext: 'Plus Freeform mode' },
        { label: 'Offset (X, Y)', value: '420 px, 0 px', subtext: 'Exact pixel coordinates' },
        { label: 'Cropped Output', value: '1080 × 1080 px', subtext: 'Lossless PNG export' },
      ],
    },
    relatedSlugs: ['image-resizer', 'social-media-resizer', 'passport-photo-resizer', 'aspect-ratio-calculator', 'image-compressor'],
  },

  // 11. ROTATE & FLIP IMAGE
  {
    id: 'rotate-flip-image',
    name: 'Rotate & Flip Image',
    slug: 'rotate-flip-image',
    category: 'image',
    description: 'Rotate images 90° left or right and flip horizontally or vertically in a single browser workspace.',
    detailedDescription: 'Combine 90° clockwise and counter-clockwise rotation with horizontal and vertical mirror flipping in one editing session. Automatically swaps canvas width and height on 90°/270° turns and exports a lossless PNG.',
    metaTitle: 'Rotate & Flip Image Online — Orientation & Mirror | Tooleora',
    metaDescription: 'Rotate images 90° left or right and flip horizontally or vertically online in one workspace. Automatic dimension swapping and lossless PNG download.',
    icon: 'RotateCw',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image and combine the 90° Left, 90° Right, Flip Horizontal, and Flip Vertical buttons in any order to fix sideways scans and mirrored camera shots at the same time. The workspace tracks your cumulative Rotation angle (`0°`, `90°`, `180°`, `270°`) and active flip axes, swaps canvas width and height automatically on 90° and 270° turns so nothing gets cut off, and downloads `{filename}-transformed.png` when you click Download Transformed Image.',
    howToUse: [
      {
        step: 1,
        title: 'Load Your Image File',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP photo that needs rotation, mirroring, or both.',
      },
      {
        step: 2,
        title: 'Apply 90° Left or 90° Right Turns',
        description: 'Click 90° Left or 90° Right to rotate the canvas in 90-degree increments without cropping.',
      },
      {
        step: 3,
        title: 'Toggle Horizontal or Vertical Flip',
        description: 'Click Flip Horizontal or Flip Vertical to mirror the image across its X or Y axis.',
      },
      {
        step: 4,
        title: 'Download Transformed PNG',
        description: 'Review the live transform summary badge and click Download Transformed Image.',
      },
    ],
    visualExample: {
      title: 'Combining a 90° Right Rotation with a Horizontal Mirror Flip',
      caption: 'Applying both rotation and axis reflection in one canvas pass prevents multiple save-and-reupload cycles.',
      inputLabel: 'Source Image',
      inputValue: '3024 × 4032 px (0°)',
      inputDetail: 'Sideways front-camera capture requiring both rotation and un-mirroring.',
      processLabel: 'Combined Transform',
      processDetail: 'Rotation: 90° Right (+90°) · Flip: Horizontal (ScaleX -1) · Axes swapped.',
      outputLabel: 'Transformed PNG',
      outputValue: 'photo-transformed.png (4032 × 3024 px)',
      outputDetail: 'Upright, un-mirrored landscape image with 100% of original pixels kept.',
      metrics: [
        { label: 'Input Dimensions', value: '3024 × 4032 px', subtext: 'Vertical orientation' },
        { label: 'Rotation Controls', value: '90° Left / Right', subtext: '0°, 90°, 180°, 270°' },
        { label: 'Flip Toggles', value: 'Horiz. & Vertical', subtext: 'Combinable in 1 pass' },
        { label: 'Output Dimensions', value: '4032 × 3024 px', subtext: 'Lossless PNG download' },
      ],
    },
    relatedSlugs: ['rotate-image', 'flip-image', 'crop-image', 'image-resizer', 'image-compressor'],
  },

  // 12. ADD WATERMARK
  {
    id: 'add-watermark',
    name: 'Add Watermark',
    slug: 'add-watermark',
    category: 'image',
    description: 'Add a custom text watermark to images online with adjustable font size, opacity, color, and 9-point positioning.',
    detailedDescription: 'Stamp custom copyright or brand text onto JPG, PNG, WebP, GIF, and BMP images in your browser. Adjust font size (14px–120px), opacity (10%–100%), text color (White, Black, Blue, or custom picker), and 9-point grid alignment with live preview.',
    metaTitle: 'Add Watermark to Image Online — Custom Text Tool | Tooleora',
    metaDescription: 'Add custom text watermarks to photos online in your browser. Adjust font size (14px–120px), opacity (10%–100%), text color, and 9 anchor positions.',
    icon: 'Stamp',
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image and enter your attribution or copyright label into the Watermark Text box. Customize the Font Size slider (14px to 120px, default 36px), Opacity slider (10% to 100%, default 75%), Text Color (White, Black, Blue, or custom color picker), and select one of the 9 Position Anchor buttons (Top Left, Top Center, Top Right, Mid Left, Center, Mid Right, Bottom Left, Bottom Center, or Bottom Right). The canvas automatically renders a subtle drop shadow behind the text for readability and exports `{filename}-watermarked.png` when you click Download Watermarked Image.',
    howToUse: [
      {
        step: 1,
        title: 'Select Your Base Image',
        description: 'Upload a JPG, PNG, WebP, GIF, or BMP photo into the watermarking workspace.',
      },
      {
        step: 2,
        title: 'Type Your Watermark Text',
        description: 'Enter your copyright notice, brand name, or website handle (e.g., "© Studio 2026").',
      },
      {
        step: 3,
        title: 'Customize Font Size, Opacity & Color',
        description: 'Set Font Size (14px–120px), Opacity (10%–100%), and pick White, Black, Blue, or any custom color.',
      },
      {
        step: 4,
        title: 'Choose 9-Point Position & Download',
        description: 'Click one of the 9 grid anchor positions and click Download Watermarked Image to save your PNG.',
      },
    ],
    visualExample: {
      title: 'Stamping a 75% Opacity Copyright Notice in the Bottom-Right Corner',
      caption: 'Canvas text compositing embeds your watermark with subtle drop-shadow contrast at the original image resolution.',
      inputLabel: 'Original Photograph',
      inputValue: 'portfolio-shot.jpg (2400 × 1600 px)',
      inputDetail: 'Unmarked photograph before publishing to social media or client galleries.',
      processLabel: 'Canvas Text Overlay',
      processDetail: 'Text: "© Studio 2026" · Font Size: 36px · Opacity: 75% · Color: #ffffff · Anchor: Bottom Right.',
      outputLabel: 'Watermarked PNG',
      outputValue: 'portfolio-shot-watermarked.png',
      outputDetail: '2400 × 1600 px lossless PNG with permanently embedded corner attribution.',
      metrics: [
        { label: 'Font Size Range', value: '14px to 120px', subtext: 'Default 36px bold' },
        { label: 'Opacity Slider', value: '10% to 100%', subtext: 'Default 75% alpha' },
        { label: 'Position Grid', value: '9 Anchor Points', subtext: 'Top/Mid/Bottom × L/C/R' },
        { label: 'Output Format', value: 'Lossless PNG', subtext: 'Original dimensions kept' },
      ],
    },
    relatedSlugs: ['image-compressor', 'social-media-resizer', 'crop-image', 'image-resizer'],
  },

  // 13. SOCIAL MEDIA RESIZER
  {
    id: 'social-media-resizer',
    name: 'Social Media Image Resizer',
    slug: 'social-media-resizer',
    category: 'image',
    description: 'Resize images for Instagram, Facebook, YouTube, LinkedIn, and X/Twitter using 8 platform presets or custom dimensions.',
    detailedDescription: 'Format photos for social media feeds, thumbnails, and stories in your browser. Choose from 8 built-in platform presets—Instagram Square (1080×1080), Portrait (1080×1350), Landscape (1080×566), Story/Reel (1080×1920), Facebook (1200×630), YouTube (1280×720), LinkedIn (1200×627), and X/Twitter (1200×675)—or custom dimensions with Cover (Fill) and Fit (Pad) framing modes.',
    metaTitle: 'Social Media Image Resizer — IG, YouTube & X Sizes | Tooleora',
    metaDescription: 'Resize images for Instagram (1080×1080, 1080×1350, 1080×1920), YouTube (1280×720), LinkedIn (1200×627), Facebook (1200×630), and X/Twitter (1200×675).',
    icon: 'Share2',
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image and select one of the 8 platform presets—Instagram Square Post (1080×1080), Instagram Portrait Post (1080×1350), Instagram Landscape Post (1080×566), Facebook Feed Post (1200×630), YouTube Video Thumbnail (1280×720), LinkedIn Shared Post (1200×627), X/Twitter Feed Post (1200×675), or Instagram Story/Reel (1080×1920)—or enter custom Width and Height dimensions (50 to 5,000 px). Toggle Fit Mode between Cover (Fill) to fill the canvas edge-to-edge or Fit (Pad) to keep the entire uncropped image inside the frame with a White, Black, or custom Background Padding Color, then click Download Resized Image.',
    howToUse: [
      {
        step: 1,
        title: 'Upload Your Photo or Graphic',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP image to load it into the social formatting canvas.',
      },
      {
        step: 2,
        title: 'Select a Platform Preset or Custom Size',
        description: 'Pick one of the 8 presets (Instagram, Facebook, YouTube, LinkedIn, or X/Twitter) or type 50–5,000 px dimensions.',
      },
      {
        step: 3,
        title: 'Choose Cover (Fill) or Fit (Pad) Mode',
        description: 'Use Cover (Fill) for edge-to-edge cropping or Fit (Pad) with White, Black, or custom background bars.',
      },
      {
        step: 4,
        title: 'Download Platform-Ready JPG',
        description: 'Click Download Resized Image to export `{filename}-{W}x{H}.jpg` at 92% JPEG quality.',
      },
    ],
    visualExample: {
      title: 'Formatting a 1600×1200 Photo into an Instagram 1080×1080 Square Post',
      caption: 'Fit (Pad) mode scales the entire uncropped image proportionally inside the target preset and fills the remaining bars with your chosen padding color.',
      inputLabel: 'Original Photo',
      inputValue: 'event-recap.jpg (1600 × 1200 px)',
      inputDetail: '4:3 landscape photo that would be clipped on the sides by a 1:1 feed crop.',
      processLabel: 'Preset & Fit Mode',
      processDetail: 'Preset: Instagram Square Post (1080 × 1080 px) · Fit Mode: Fit (Pad) · Padding: #ffffff.',
      outputLabel: 'Social-Ready Output',
      outputValue: 'event-recap-1080x1080.jpg',
      outputDetail: 'Exact 1080 × 1080 px JPEG (92% quality) with zero subject cutoff.',
      metrics: [
        { label: 'Instagram Presets', value: '1080×1080 / 1350', subtext: 'Plus 1080×566 & 1080×1920' },
        { label: 'YouTube Thumbnail', value: '1280 × 720 px', subtext: '16:9 HD video cover' },
        { label: 'FB / LinkedIn / X', value: '1200×630 / 627 / 675', subtext: 'Verified feed link sizes' },
        { label: 'Framing Modes', value: 'Cover or Fit (Pad)', subtext: 'Custom padding colors' },
      ],
    },
    relatedSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator', 'add-watermark', 'image-compressor'],
  },

  // 14. PERCENTAGE CALCULATOR
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: 'percentage-calculator',
    category: 'student',
    description: 'Calculate X% of Y, find what percentage one number is of another, and calculate directional percentage increase or decrease online.',
    detailedDescription: 'Solve three distinct percentage calculations in your browser: find X% of a number Y, determine what percentage a part X represents of a whole Y, or calculate the directional percentage change (increase or decrease) from an initial value to a final value.',
    metaTitle: 'Percentage Calculator — % of Number & % Change | Tooleora',
    metaDescription: 'Free online percentage calculator with 3 modes: calculate X% of Y, find what percentage X is of Y, and calculate percentage increase or decrease.',
    icon: 'Percent',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Choose one of the three calculation tabs to match your math problem: (1) What is X% of Y? multiplies a percentage share by a total value (`(X ÷ 100) × Y`, rounded up to 4 decimal places); (2) X is what % of Y? divides a part by a whole (`(X ÷ Y) × 100`, rounded to 2 decimal places); and (3) % Increase / Decrease computes directional percentage change from an Initial Value (`From`) to a Final Value (`To`) using `((Final − Initial) ÷ Initial) × 100` (which measures change relative to the starting value rather than symmetric percentage difference). If a zero denominator is entered (`Total Y = 0` in Mode 2 or `Initial Value = 0` in Mode 3), the calculator safely returns `0%` instead of dividing by zero. For dedicated step-by-step growth or discount breakdowns, use our [Percentage Increase Calculator](/tools/percentage-increase-calculator) or [Percentage Decrease Calculator](/tools/percentage-decrease-calculator).',
    howToUse: [
      {
        step: 1,
        title: 'Mode 1: What is X% of Y?',
        description: 'Enter Percentage (X) and Of Value (Y) to compute `(X ÷ 100) × Y` (e.g., 20% of 150 = 30).',
      },
      {
        step: 2,
        title: 'Mode 2: X is What % of Y?',
        description: 'Enter Part Value (X) and Total / Whole (Y) to compute `(X ÷ Y) × 100` (returns 0% if Y = 0).',
      },
      {
        step: 3,
        title: 'Mode 3: % Increase / Decrease',
        description: 'Enter Initial Value (From) and Final Value (To) to find directional change `((To − From) ÷ From) × 100`.',
      },
      {
        step: 4,
        title: 'Copy Result or Clear Inputs',
        description: 'Click Copy Result to copy the calculated number or percentage, or click Clear to reset the active tab to 0.',
      },
    ],
    visualExample: {
      title: 'Comparing All Three Percentage Calculation Modes Side by Side',
      caption: 'Mode 1 finds a part of a whole, Mode 2 expresses a ratio out of 100, and Mode 3 measures directional change relative to the initial value.',
      inputLabel: 'Inputs Across 3 Tabs',
      inputValue: 'Mode 1: 20% of 150 · Mode 2: 45 of 180 · Mode 3: 120 → 150',
      inputDetail: 'Default values in each tab demonstrating part-of-whole, share percentage, and directional change.',
      processLabel: 'Mode Formulas',
      processDetail: 'M1: (20 / 100) × 150 · M2: (45 / 180) × 100 · M3: ((150 − 120) / 120) × 100.',
      outputLabel: 'Calculated Outputs',
      outputValue: '30  |  25%  |  +25.00% Increase (+30)',
      outputDetail: 'Zero denominators (Y = 0 in Mode 2 or Initial = 0 in Mode 3) safely evaluate to 0%.',
      metrics: [
        { label: 'Mode 1 (X% of Y)', value: '20% of 150 = 30', subtext: '(X ÷ 100) × Y' },
        { label: 'Mode 2 (X of Y)', value: '45 of 180 = 25%', subtext: '(X ÷ Y) × 100' },
        { label: 'Mode 3 (% Change)', value: '120 → 150 = +25.00%', subtext: '(Final − Initial) ÷ Initial' },
        { label: 'Zero Denominator', value: 'Safe 0% Fallback', subtext: 'When Y=0 or Initial=0' },
      ],
      svgPath: '/images/percentage-calculator/percentage-calculator-modes.svg',
      svgAlt: 'Diagram comparing the three percentage calculation modes: X% of Y, X is what % of Y, and Percentage Change from X to Y',
    },
    relatedSlugs: ['percentage-increase-calculator', 'percentage-decrease-calculator', 'marks-percentage-calculator', 'ratio-calculator'],
  },

  // 15. AGE CALCULATOR
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    h1: 'Age Calculator by Date of Birth',
    slug: 'age-calculator',
    category: 'utility',
    description: 'Calculate exact chronological age in years, months, and days between a Date of Birth and any target date, with next birthday countdown, total days, weeks, hours, birth weekday, and zodiac sign.',
    detailedDescription: 'Calculate chronological age in completed years, calendar months, and days from a Date of Birth to today or any comparison date. Automatically accounts for 28-, 29-, 30-, and 31-day month lengths and leap years, and displays your birth day of the week, Western zodiac sign, days until your next birthday, and cumulative totals in days, weeks, and hours.',
    metaTitle: 'Age Calculator by Date of Birth — Exact Years & Days | Tooleora',
    metaDescription: 'Calculate exact age in years, months, and days from your date of birth to any date. View next birthday countdown, birth weekday, and total days.',
    icon: 'Calendar',
    isPopular: true,
    usageGuide: 'Select your **Date of Birth** and keep **Age as of Date (Today)** set to today—or pick any past or future comparison date—to calculate your exact **Chronological Age** in completed `years`, `months`, and `days`. When the target day of the month is earlier than your birth day, the calculator borrows the exact day count of the preceding calendar month (`new Date(year, month, 0).getDate()`), automatically respecting 28-, 30-, and 31-day months as well as 29-day Februaries in leap years (and alerting you with a **Future Date Selected** notice if the birth date is after the comparison date). Beneath the main breakdown, view the day of the week you were born (`Sunday`–`Saturday`), your Western **Zodiac** sign, and four milestone cards: **Next Birthday** (days remaining), **Total Days**, **Total Weeks**, and **Total Hours**. To count working business days or exclude holidays between two dates, use our [Date Difference Calculator](/tools/date-difference-calculator) or convert epoch times with our [Timestamp Converter](/tools/timestamp-converter).',
    howToUse: [
      {
        step: 1,
        title: 'Select Your Date of Birth',
        description: 'Pick your birth year, month, and day in the Date of Birth input field.',
      },
      {
        step: 2,
        title: 'Choose Age as of Date (Today or Custom)',
        description: 'Keep today\'s date selected or pick any past or future cutoff date to check age eligibility on that date.',
      },
      {
        step: 3,
        title: 'Read Years, Months, Days & Birth Weekday',
        description: 'View your exact completed years, calendar months, and days along with your birth weekday and zodiac sign.',
      },
      {
        step: 4,
        title: 'Check Next Birthday & Total Days, Weeks & Hours',
        description: 'Inspect the 4 bottom cards showing days until your Next Birthday, Total Days, Total Weeks, and Total Hours.',
      },
    ],
    visualExample: {
      title: 'Chronological Age Calculation From Default Birth Date (2000-01-15)',
      caption: 'Calendar subtraction borrows the exact length of the prior month (28, 29, 30, or 31 days) while cumulative cards divide total elapsed milliseconds.',
      inputLabel: 'Date of Birth & Target Date',
      inputValue: 'Date of Birth: 2000-01-15 → Age as of Date: 2026-11-20',
      inputDetail: 'Spans 7 leap years (2000, 2004, 2008, 2012, 2016, 2020, 2024).',
      processLabel: 'Calendar & Elapsed Time Math',
      processDetail: '2026 − 2000 = 26 yrs · Nov (11) − Jan (1) = 10 mos · 20 − 15 = 5 days · 9,806 total days.',
      outputLabel: 'Chronological Age & Milestones',
      outputValue: '26 Years, 10 Months, 5 Days',
      outputDetail: 'Born on a Saturday · Zodiac: Capricorn ♑ · Next Birthday: 56 days.',
      metrics: [
        { label: 'Chronological Age', value: '26y 10m 5d', subtext: 'Completed calendar span' },
        { label: 'Next Birthday', value: '56 Days', subtext: 'Countdown to Jan 15' },
        { label: 'Total Days & Weeks', value: '9,806d / 1,400w', subtext: 'Includes 7 leap-year days' },
        { label: 'Total Hours', value: '235,344 Hours', subtext: 'totalDays × 24 hours' },
      ],
    },
    methodologySection: {
      heading: 'How Chronological Age & Month Borrowing Are Calculated',
      intro: 'Unlike simple 365-day division, chronological age counts completed calendar years, months, and days across variable month lengths:',
      items: [
        {
          title: 'Exact Month-Length Borrowing',
          body: 'When the comparison day of the month is less than the birth day, the calculator borrows the exact day count of the month immediately preceding the comparison date (28, 29, 30, or 31 days via new Date(year, month, 0).getDate()).',
        },
        {
          title: 'Total Days, Weeks & Hours',
          body: 'Total Days measures exact elapsed 24-hour calendar days between the two dates (including all leap-year Feb 29 days). Total Weeks equals Math.floor(totalDays / 7), and Total Hours equals totalDays × 24.',
        },
      ],
      privacyNote: 'Date of birth entries are evaluated exclusively in browser memory and are never stored or transmitted.',
    },
    relatedSlugs: ['date-difference-calculator', 'timestamp-converter', 'study-timer'],
  },

  // 16. GPA CALCULATOR
  {
    id: 'gpa-calculator',
    name: 'GPA Calculator',
    h1: 'College GPA Calculator (Semester & Cumulative)',
    slug: 'gpa-calculator',
    category: 'student',
    description: 'Calculate credit-weighted semester GPA and cumulative CGPA on Standard 4.0, Honors 4.33, and Weighted 5.0 grading scales.',
    detailedDescription: 'Calculate your semester GPA from course credit hours and letter grades (A+ through F) on the Standard 4.0 Scale, Honors 4.33 Scale, or 5.0 Scale (Weighted/High School), and optionally include prior completed credits and prior GPA to project your cumulative CGPA.',
    metaTitle: 'College GPA Calculator — Semester & Weighted GPA | Tooleora',
    metaDescription: 'Calculate credit-weighted semester GPA and cumulative GPA on Standard 4.0, Honors 4.33, and 5.0 scales with courses, credit hours, and grades.',
    icon: 'GraduationCap',
    isFeatured: true,
    isPopular: true,
    badge: 'Academic',
    usageGuide: 'Select one of the three supported Grading Scale Systems—Standard 4.0 Scale (`A+/A = 4.0`, `A- = 3.7`, `B+ = 3.3`, `B = 3.0`, `B- = 2.7`, `C+ = 2.3`, `C = 2.0`, `C- = 1.7`, `D+ = 1.3`, `D = 1.0`, `F = 0.0`), Honors 4.33 Scale (`A+ = 4.33`, `A = 4.0`, `A- = 3.67`, `B+ = 3.33`, etc.), or 5.0 Scale (Weighted/High School, where `A+/A = 5.0`). For each class in Current Semester Courses, enter the Course Title, Credits (`0.5` to `12` in `0.5` steps), and letter Grade to compute `Semester GPA = ∑(Course Credits × Grade Points) ÷ Total Credits`. You can also enter Prior Total Credits Completed and Prior Cumulative GPA to calculate your updated overall Cumulative CGPA, or use our multi-term [CGPA Calculator](/tools/cgpa-calculator) and course-level [Grade Calculator](/tools/grade-calculator). Note: grading policies and plus/minus grade points vary across universities, so always verify point assignments against your school registrar.',
    howToUse: [
      {
        step: 1,
        title: 'Choose 4.0, 4.33, or 5.0 Scale',
        description: 'Pick Standard 4.0 Scale, Honors 4.33 Scale, or 5.0 Scale (Weighted/High School) at the top.',
      },
      {
        step: 2,
        title: 'Enter Courses, Credits & Grades',
        description: 'Add each class, its credit hours (0.5–12), and letter grade (A+ to F) to compute quality points.',
      },
      {
        step: 3,
        title: 'Add Prior Academic History (Optional)',
        description: 'Enter Prior Total Credits Completed and Prior Cumulative GPA to project your combined CGPA.',
      },
      {
        step: 4,
        title: 'Review Semester & Cumulative GPA',
        description: 'Read your credit-weighted Semester GPA, total grade points, and Cumulative CGPA rounded to 2 decimals.',
      },
    ],
    visualExample: {
      title: 'Credit-Hour Weighted Semester GPA Calculation (Standard 4.0 Scale)',
      caption: 'Each course\'s letter grade point value is multiplied by its credit hours before dividing by total semester credits.',
      inputLabel: '4 Default Semester Courses',
      inputValue: 'Calc I (4cr, A=4.0) · CS 101 (3cr, A-=3.7) · Physics (4cr, B+=3.3) · Writing (3cr, A=4.0)',
      inputDetail: 'Total Semester Credits = 4 + 3 + 4 + 3 = 14 credit hours.',
      processLabel: 'Quality Points Formula',
      processDetail: '(4×4.0) + (3×3.7) + (4×3.3) + (3×4.0) = 16.0 + 11.1 + 13.2 + 12.0 = 52.3 grade points ÷ 14 credits.',
      outputLabel: 'Semester & Cumulative GPA',
      outputValue: '3.74 Semester GPA  |  3.58 Cumulative CGPA',
      outputDetail: 'With 30 prior credits at 3.50 GPA: (105.0 + 52.3) ÷ 44 total credits = 3.58 CGPA.',
      metrics: [
        { label: 'Standard 4.0 Scale', value: 'A+/A = 4.0 to F = 0', subtext: 'A-=3.7, B+=3.3, B=3.0' },
        { label: 'Honors 4.33 Scale', value: 'A+ = 4.33, A = 4.0', subtext: 'A-=3.67, B+=3.33' },
        { label: 'Weighted 5.0 Scale', value: 'A+/A = 5.0, B = 4.0', subtext: 'High school / honors' },
        { label: 'Credit Weighting', value: '0.5 to 12 Credits', subtext: 'Saved in browser storage' },
      ],
    },
    methodologySection: {
      heading: 'Semester GPA vs. Cumulative CGPA & Grading Scale Rules',
      intro: 'Understanding how course-level GPA differs from multi-semester CGPA and single-course weighted grades prevents transcript calculation errors:',
      items: [
        {
          title: 'Course-Level Semester GPA Formula',
          body: 'Semester GPA = ∑(Course Credit Hours × Letter Grade Points) ÷ ∑(Course Credit Hours). A 4-credit lab course carries twice the GPA weight of a 2-credit seminar.',
        },
        {
          title: 'How GPA Calculator Differs from CGPA & Grade Calculators',
          body: 'Use this GPA Calculator when entering individual classes and letter grades (A+ to F) for a term. If you already know your semester GPAs across multiple terms (or use a 10.0 grading scale), use the CGPA Calculator. To calculate your percentage inside a single course syllabus, use the Weighted Grade Calculator.',
        },
        {
          title: 'Institution-Specific Grade Point Scales',
          body: 'In the Standard 4.0 scale, A+ and A both equal 4.00, A- = 3.70, B+ = 3.30, B = 3.00, B- = 2.70, C+ = 2.30, C = 2.00, C- = 1.70, D+ = 1.30, D = 1.00, and F = 0.00. In the 4.33 scale, A+ = 4.33 and A- = 3.67. In the 5.0 scale, A+/A = 5.00 down to D = 2.00. Because universities set their own registrar tables, verify your institution\'s official syllabus.',
        },
      ],
      privacyNote: 'Your course list is saved locally in your browser\'s localStorage (under toolora_gpa_courses) so your draft persists on refresh without transmitting data to any server.',
    },
    relatedSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator', 'percentage-calculator'],
  },

  // 17. WORD COUNTER
  {
    id: 'word-counter',
    name: 'Word Counter',
    h1: 'Word Counter Online',
    slug: 'word-counter',
    category: 'utility',
    description: 'Count words, characters (with and without spaces), sentences, paragraphs, reading time, and word frequency online.',
    detailedDescription: 'Free online word counter and character count checker. Count whitespace-delimited words, characters with and without spaces, sentences, and paragraphs in real time. Includes customizable reading (225 WPM) and speaking (130 WPM) sliders, Flesch Reading Ease scoring, word goal and character limit progress bars, top word frequency counts, and .txt import/export.',
    metaTitle: 'Word Counter Online — Word & Character Count Checker | Tooleora',
    metaDescription: 'Count words, characters with and without spaces, sentences, and paragraphs online. Track word goals, character limits, reading time, and word frequency.',
    icon: 'AlignLeft',
    isPopular: true,
    badge: 'Essential',
    usageGuide: 'Type or paste your text into the editor—or click **Import .txt** (UTF-8 files up to 5 MB)—to count **Words**, **Characters** (total length including spaces and line breaks), **No Spaces** (visible non-whitespace characters only), **Sentences** (split on `.`, `!`, and `?`), **Paragraphs** (non-empty line blocks), and **Read Time** in real time. Word counting splits trimmed text on whitespace (`trimmed.split(/\\s+/).filter(Boolean)`), which treats standard contractions (`don\'t`) and hyphenated words (`peer-reviewed`) as a single word in space-delimited scripts (note that CJK scripts written without spaces between words are not segmented into individual lexical words). Use the three bottom drawers to set a **Target Word Goal** (`250w`–`2000w` presets) or **Character Limit** (`160 SMS`, `280 X/Twitter`, `500 Bio`, `1000 Meta`), adjust **Reading Speed** (`100–450` WPM, default `225` WPM) and **Speaking Speed** (`90–220` WPM, default `130` WPM), inspect the English **Flesch Reading Ease** score (calculated once your draft has `10+` words and at least `1` sentence), and filter **Word Frequency & Density** with optional stop-word exclusion. This tool measures counts and readability metrics only—it does not perform grammar checking, spell checking, plagiarism checking, or AI detection. For dedicated limit bars or sentence metrics, try our [Character Counter](/tools/character-counter), [Sentence Counter](/tools/sentence-counter), [Reading Time Calculator](/tools/reading-time-calculator), and [Text Cleaner](/tools/text-cleaner).',
    howToUse: [
      {
        step: 1,
        title: 'Type, Paste, or Import a .TXT File',
        description: 'Enter text directly, click Load Sample Text, or import a plain .txt file (up to 5 MB) into the editor.',
      },
      {
        step: 2,
        title: 'Compare Words, Characters & No-Spaces',
        description: 'Read live cards for whitespace-separated Words, total Characters (with spaces), No Spaces, Sentences, and Paragraphs.',
      },
      {
        step: 3,
        title: 'Set Word Goals & Character Limits',
        description: 'Open Word Goals & Character Limits to track a target essay word count or platform character ceiling with live progress bars.',
      },
      {
        step: 4,
        title: 'Adjust WPM Pacing & Check Word Frequency',
        description: 'Customize Reading (default 225 WPM) and Speaking (default 130 WPM) sliders, check Flesch readability, and audit top repeated words.',
      },
    ],
    visualExample: {
      title: 'How Whitespace Tokenization Separates Words vs. Character Counts',
      caption: 'Words are counted by splitting on whitespace, while Characters and No Spaces measure exact string length with and without whitespace.',
      inputLabel: 'Sample Paragraph',
      inputValue: '"Well-structured essays don\'t waste words. Every clear sentence adds value!"',
      inputDetail: '1 paragraph containing 1 hyphenated term ("Well-structured") and 1 contraction ("don\'t").',
      processLabel: 'Counting & Pacing Rules',
      processDetail: 'split(/\\s+/) = 10 words · text.length = 74 chars · replace(/\\s+/g, "") = 65 chars · Read time at 225 WPM.',
      outputLabel: 'Live Counter Metrics',
      outputValue: '10 Words · 74 Characters · 65 No Spaces · 2 Sentences',
      outputDetail: '1 Paragraph · Read Time (225 wpm): 0m 3s · Speaking Pace (130 wpm): 0m 5s · Readability: 60.7 (Standard).',
      metrics: [
        { label: 'Words (Whitespace)', value: '10 Words', subtext: 'Hyphen & contraction = 1 each' },
        { label: 'Characters (Total)', value: '74 Chars', subtext: 'Includes 9 spaces' },
        { label: 'No Spaces', value: '65 Chars', subtext: 'Letters & punctuation only' },
        { label: 'Default Pacing', value: '225 / 130 WPM', subtext: 'Adjustable reading & speech' },
      ],
      svgPath: '/images/word-counter/how-word-counting-works.svg',
      svgAlt: 'Diagram illustrating how Tooleora Word Counter tokenizes words, contractions, hyphenated compounds, characters, and sentences',
    },
    methodologySection: {
      heading: 'How Word, Character, Sentence & Readability Counting Works',
      intro: 'Different word processors (Microsoft Word, Google Docs, character-limited social portals) can report slightly different counts on the same draft. Here is the exact counting logic used by this tool:',
      items: [
        {
          title: 'Word Tokenization (Whitespace Splitting)',
          body: 'Trimmed text is split on one or more contiguous whitespace characters (trimmed.split(/\\s+/).filter(Boolean)). Standard contractions ("don\'t", "it\'s"), hyphenated compounds ("well-known"), numbers ("2026"), and URLs without spaces count as 1 word each. Scripts written without spaces between words (such as Chinese, Japanese, or Thai) are counted by whitespace blocks rather than dictionary segmentation.',
        },
        {
          title: 'Characters (With Spaces) vs. No Spaces & Unicode / Emojis',
          body: 'Characters measures JavaScript UTF-16 code units (text.length), which counts every letter, digit, punctuation mark, space, tab, and line break. No Spaces strips all whitespace first (text.replace(/\\s+/g, "").length). Note that supplementary Unicode characters and multi-codepoint emojis (such as 👨‍👩‍👧‍👦 or 👍) consist of 2 or more UTF-16 code units; if you need exact UTF-8 byte lengths, use our Character Counter.',
        },
        {
          title: 'Sentences, Paragraphs & Flesch Reading Ease',
          body: 'Sentences are counted by splitting on terminal punctuation (. ! ?) and keeping segments with at least 2 characters. Paragraphs count non-empty line blocks separated by line breaks. Once a draft contains at least 10 words and 1 sentence, the tool calculates the English Flesch Reading Ease formula: 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (estimatedSyllables ÷ words), clamped from 0 to 100.',
        },
        {
          title: 'Supported File Import (.TXT Only) & Scope',
          body: 'The Import .txt button reads plain UTF-8 text files (.txt) up to 5 MB directly via the browser FileReader API. For PDF or Word (.docx) documents, copy and paste your text into the editor. This utility does not perform grammar checking, spell checking, plagiarism scanning, or AI-writing detection.',
        },
      ],
      privacyNote: 'Your text is analyzed 100% locally in your browser. If you toggle "Autosave in Browser" on, your draft is saved only to your local device\'s localStorage (toolora_word_counter_draft_v2) and is deleted immediately when you turn Autosave off or click Clear.',
    },
    faq: [
      {
        question: 'Why do hyphenated words and contractions count as one word?',
        answer: 'Because the counter splits text on whitespace (spaces, tabs, and line breaks), any unbroken string of characters such as "state-of-the-art" or "wouldn\'t" is evaluated as a single word token, matching standard web form and academic word counters.',
      },
      {
        question: 'When should I use Word Counter vs. Reading Time Calculator or Character Counter?',
        answer: 'Use Word Counter for full essay and article drafting (word goals, word frequency, Flesch readability, and .txt import/export). Use Character Counter when auditing UTF-8 byte sizes and social/SEO character limits, or Reading Time Calculator for a focused side-by-side comparison of 225 WPM reading, 130 WPM speaking, 300 WPM skimming, and custom WPM durations.',
      },
    ],
    relatedSlugs: ['character-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'remove-duplicate-lines'],
  },

  // 18. CHARACTER COUNTER
  {
    id: 'character-counter',
    name: 'Character Counter',
    slug: 'character-counter',
    category: 'utility',
    description: 'Count characters with and without spaces, words, lines, and UTF-8 byte size with a customizable character limit bar.',
    detailedDescription: 'Online character counter with live counts for total characters, characters without spaces, words, lines, and UTF-8 byte size. Features an interactive Maximum Character Limit progress bar with 6 platform presets (X/Twitter 280, SMS 160, SEO Title 60, Meta Description 160, Instagram Bio 150, LinkedIn Post 3000) and quick case/whitespace formatters.',
    metaTitle: 'Character Counter Online — Characters, Bytes & Caps | Tooleora',
    metaDescription: 'Count characters with and without spaces, words, lines, and UTF-8 byte size online. Track character limits for X/Twitter, SMS, and SEO tags.',
    icon: 'Type',
    badge: 'Popular',
    usageGuide: 'Type or paste your text into the editor to view five live metric cards: **Characters** (total string length including spaces and line breaks), **No Spaces** (visible non-whitespace characters via `text.replace(/\\s+/g, "")`), **Words**, **Lines**, and **Size (Bytes)** (exact UTF-8 byte length via `new Blob([text]).size`, where standard ASCII characters take 1 byte and multi-byte accents or emojis take 2–4 bytes). Enable the **Maximum Character Limit** bar to type any custom ceiling (`1` to `100,000`) or click one of the 6 quick presets—**X / Twitter (280)**, **SMS (1 Segment) (160)**, **SEO Title (60)**, **Meta Description (160)**, **Instagram Bio (150)**, or **LinkedIn Post (3000)**—to watch the live progress gauge turn amber above 85% and red if exceeded. Below the editor, use **UPPERCASE**, **lowercase**, **Title Case**, or **Clean Spaces** to format your text in one click, or visit our [Word Counter](/tools/word-counter) and [Text Case Converter](/tools/text-case-converter).',
    howToUse: [
      {
        step: 1,
        title: 'Type or Paste Your Text',
        description: 'Enter your social post, SEO meta description, headline, or SMS message into the text area.',
      },
      {
        step: 2,
        title: 'Compare Characters, No Spaces & Bytes',
        description: 'Inspect the 5 top cards showing total Characters, No Spaces, Words, Lines, and UTF-8 Size (Bytes).',
      },
      {
        step: 3,
        title: 'Set a Custom or Preset Character Limit',
        description: 'Pick X / Twitter (280), SMS (160), SEO Title (60), Meta Description (160), Instagram Bio (150), or LinkedIn (3000), or type a custom limit.',
      },
      {
        step: 4,
        title: 'Clean Spaces, Change Case & Copy',
        description: 'Use UPPERCASE, lowercase, Title Case, or Clean Spaces below the editor, then click Copy Text.',
      },
    ],
    visualExample: {
      title: 'Checking a 109-Character Sample Draft Against the 280-Character Limit',
      caption: 'Every space and punctuation mark counts toward platform character limits and UTF-8 byte size.',
      inputLabel: 'Default Sample Copy',
      inputValue: '"Simple, fast, free tools for everyday tasks. Designed to run completely client-side in your modern web browser."',
      inputDetail: '1 line containing 16 whitespace-separated words and 15 spaces.',
      processLabel: 'Length & Limit Audit',
      processDetail: 'Characters = 111 · No Spaces = 96 · Size = 111 Bytes · Limit: 111 / 280 (169 remaining).',
      outputLabel: 'Counter & Limit Status',
      outputValue: '111 / 280 Characters (169 Characters Remaining)',
      outputDetail: 'No Spaces: 96 · Words: 16 · Lines: 1 · Size (Bytes): 111.',
      metrics: [
        { label: 'SEO Title Preset', value: '60 Chars', subtext: 'Search title tag ceiling' },
        { label: 'SMS / Meta Preset', value: '160 Chars', subtext: '1 SMS segment & meta desc' },
        { label: 'Instagram Bio', value: '150 Chars', subtext: 'Profile bio limit preset' },
        { label: 'X / LinkedIn Presets', value: '280 / 3,000', subtext: 'Social post limit presets' },
      ],
    },
    relatedSlugs: ['word-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'text-case-converter', 'remove-duplicate-lines'],
  },

  // 19. UNIT CONVERTER
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    slug: 'unit-converter',
    category: 'utility',
    description: 'Convert between metric and imperial units across 8 categories: Length, Weight, Temperature, Area, Volume, Time, Data, and Speed.',
    detailedDescription: 'Interactive online unit converter supporting 8 measurement categories: Length (km, m, cm, mm, mi, yd, ft, in), Weight (kg, g, mg, lb, oz, t), Temperature (°C, °F, K), Area (m², km², ft², yd², ac, ha), Volume (L, mL, m³, US gal, US fl oz, US cup), Time (ms, s, min, h, d, wk, mo, yr), Data (B, KB, MB, GB, TB, PB), and Speed (m/s, km/h, mph, kn, ft/s).',
    metaTitle: 'Unit Converter Online — Length, Weight, Temp & Data | Tooleora',
    metaDescription: 'Convert length, weight, temperature (°C, °F, K), area, volume, time, data, and speed online with instant metric and imperial unit conversions.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    usageGuide: 'Select one of the 8 measurement category tabs at the top—**Length**, **Weight**, **Temperature**, **Area**, **Volume**, **Time**, **Data**, or **Speed**—type a numeric value into the **From** field, and choose your source and target units from the dropdown menus (or click the center **Swap Units** button to reverse direction). Linear categories convert through an exact base-unit factor (`baseVal = value × fromFactor`, `targetVal = baseVal ÷ toFactor`, formatted up to 6 decimal places or scientific notation below `0.000001`, with decimal $1,000\\times$ steps for Data from Byte to Petabyte and US liquid units for Volume). **Temperature** converts directly through Celsius using exact offset formulas: `°C = (°F − 32) × 5/9`, `°C = K − 273.15`, `°F = (°C × 9/5) + 32`, and `K = °C + 273.15` (rounded up to 4 decimal places). For math ratios or scientific expressions, use our [Ratio Calculator](/tools/ratio-calculator) and [Scientific Calculator](/tools/scientific-calculator).',
    howToUse: [
      {
        step: 1,
        title: 'Choose One of the 8 Categories',
        description: 'Click Length, Weight, Temperature, Area, Volume, Time, Data, or Speed in the top category bar.',
      },
      {
        step: 2,
        title: 'Enter Your From Value',
        description: 'Type any positive, decimal, or negative number into the From input field.',
      },
      {
        step: 3,
        title: 'Select From & To Units (or Swap)',
        description: 'Choose your starting unit and target unit from the dropdowns, or click the Swap Units button in the middle.',
      },
      {
        step: 4,
        title: 'Read the Converted Value & Equation',
        description: 'View the converted value in the To box and the full equivalence statement at the bottom.',
      },
    ],
    visualExample: {
      title: 'Base-Unit Factor Conversion (Length) vs. Offset Formula Conversion (Temperature)',
      caption: 'Length, Weight, Area, Volume, Time, Data, and Speed scale by base-unit multipliers, whereas Temperature applies Celsius offset equations.',
      inputLabel: 'Sample Inputs',
      inputValue: 'Length: 5 Kilometer (km) → Mile (mi)  |  Temp: 25 °C → °F & K',
      inputDetail: 'Converting 5 km to international miles and 25 °C room temperature to Fahrenheit and Kelvin.',
      processLabel: 'Conversion Formulas',
      processDetail: 'Length: (5 × 1000 m) ÷ 1609.344 m/mi = 3.106856 mi · Temp: (25 × 9/5) + 32 = 77 °F (25 + 273.15 = 298.15 K).',
      outputLabel: 'Converted Results',
      outputValue: '5 Kilometer = 3.106856 Mile  |  25 Celsius = 77 Fahrenheit',
      outputDetail: 'Linear conversions round up to 6 decimal places; temperature rounds up to 4 decimal places.',
      metrics: [
        { label: 'Length & Weight', value: '8 Length · 6 Weight', subtext: 'km/m/cm/mm/mi/yd/ft/in & kg/g/mg/lb/oz/t' },
        { label: 'Temperature', value: '°C, °F, Kelvin (K)', subtext: 'Exact offset formulas (4 decimals)' },
        { label: 'Area & Volume', value: '6 Area · 6 Volume', subtext: 'm²/km²/ft²/yd²/ac/ha & L/mL/m³/US gal/fl oz/cup' },
        { label: 'Time, Data & Speed', value: '8 Time · 6 Data · 5 Speed', subtext: 'ms–yr, B–PB (×1000), m/s–ft/s' },
      ],
    },
    relatedSlugs: ['percentage-calculator', 'aspect-ratio-calculator', 'scientific-calculator', 'ratio-calculator'],
  },

  // 20. STUDY TIMER
  {
    id: 'study-timer',
    name: 'Study Timer',
    slug: 'study-timer',
    category: 'student',
    description: 'Online study timer with 25-minute Pomodoro, 5-minute Short Break, 15-minute Long Break, and Custom work/break intervals (1–180 min) plus Web Audio chime.',
    detailedDescription: 'Focus timer for studying with preset Pomodoro (25m), Short Break (5m), Long Break (15m), and Custom work (1–180 min) and break (1–60 min) durations. Includes Start, Pause, Resume, Reset, a muteable Web Audio bell chime, and a completed session counter.',
    metaTitle: 'Study Timer Online — Study & Break Interval Timer | Tooleora',
    metaDescription: 'Free online study timer with Pomodoro (25m), Short Break (5m), Long Break (15m), custom work/break intervals (1–180 min), and Web Audio chime.',
    icon: 'Clock',
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Select a preset interval tab—Pomodoro (`25m`), Short Break (`5m`), or Long Break (`15m`)—or click Custom to enter your own Work Duration (`1` to `180` minutes, default `30`) and Break Duration (`1` to `60` minutes, default `10`) and switch between Work Session and Break Session phases. Click Start to run the countdown timer with a live progress bar, use Pause, Resume, or Reset Timer as needed, and toggle the sound button to enable or mute the synthesized 4-note Web Audio bell chime (`C5–E5–G5–C6`) that plays when an interval reaches `00:00`. Every completed Pomodoro or custom Work Session increments your Completed Pomodoros counter. For automatic 4-cycle focus-to-break transitions, try our [Pomodoro Timer](/tools/pomodoro-timer).',
    howToUse: [
      {
        step: 1,
        title: 'Pick Preset or Custom Mode',
        description: 'Select Pomodoro (25m), Short Break (5m), Long Break (15m), or Custom (1–180m work / 1–60m break).',
      },
      {
        step: 2,
        title: 'Start, Pause & Resume Countdown',
        description: 'Click Start to begin the MM:SS countdown and progress bar; use Pause, Resume, or Reset anytime.',
      },
      {
        step: 3,
        title: 'Toggle Web Audio Bell Chime',
        description: 'Keep the speaker icon active for a 4-note Web Audio chime when time expires, or click to mute.',
      },
      {
        step: 4,
        title: 'Track Completed Study Sessions',
        description: 'Each finished 25m Pomodoro or Custom Work Session increments the Completed Pomodoros counter.',
      },
    ],
    visualExample: {
      title: 'Custom 45-Minute Work Session & 10-Minute Break Study Block',
      caption: 'Custom mode lets you configure work intervals up to 180 minutes and break intervals up to 60 minutes.',
      inputLabel: 'Selected Mode & Inputs',
      inputValue: 'Mode: Custom · Work: 45 min · Break: 10 min',
      inputDetail: 'Current Phase toggled to Work Session (45:00 countdown) with Sound Enabled.',
      processLabel: 'Countdown & Audio',
      processDetail: '1-second interval timer with progress bar · Plays C5-E5-G5-C6 Web Audio sine chime at 00:00.',
      outputLabel: 'Session Tracking',
      outputValue: 'Completed Pomodoros: +1 Logged',
      outputDetail: 'Switch Current Phase to Break Session (10:00) for recovery before the next study block.',
      metrics: [
        { label: 'Preset Intervals', value: '25m / 5m / 15m', subtext: 'Pomodoro, Short & Long' },
        { label: 'Custom Work Range', value: '1 to 180 Minutes', subtext: 'Default 30 min work' },
        { label: 'Custom Break Range', value: '1 to 60 Minutes', subtext: 'Default 10 min break' },
        { label: 'Completion Alert', value: 'Web Audio Bell', subtext: 'Muteable in-browser chime' },
      ],
    },
    relatedSlugs: ['pomodoro-timer', 'reading-time-calculator', 'gpa-calculator', 'word-counter'],
  },

  // 21. QR CODE GENERATOR
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    h1: 'QR Code Generator (URL, Wi-Fi, Text, Email & Phone)',
    slug: 'qr-code-generator',
    category: 'utility',
    description: 'Generate static 400×400 px PNG QR codes for website URLs, plain text, Wi-Fi networks, email links, and phone numbers with custom colors.',
    detailedDescription: 'Create scannable static QR codes in your browser across five content types: Website URL, Plain Text, Wi-Fi Network (WPA/WPA2/WPA3, WEP, or None/Open), Email (mailto with subject), and Phone Number (tel). Customize foreground and background hex colors, and download or copy a 400×400 px PNG with Level H error correction.',
    metaTitle: 'QR Code Generator — URL, Wi-Fi & Text | Tooleora',
    metaDescription: 'Create static QR codes for website URLs, Wi-Fi networks, text, email, and phone numbers. Customize foreground and background colors.',
    icon: 'QrCode',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Choose one of the five supported content tabs—**Website URL** (automatically prepends `https://` if omitted), **Plain Text**, **Wi-Fi Network** (`Network SSID`, `Password`, and `Security`: `WPA / WPA2 / WPA3`, `WEP`, or `None (Open Network)`), **Email** (`Recipient Email` and `Default Subject`), or **Phone Number**—and enter your details. Customize the **Foreground Color** (default `#000000`) and **Background Color** (default `#ffffff`), then click **Download PNG** (`qrcode-{type}.png`) or **Copy Image**. This tool generates **static QR codes** at **`400 × 400` pixels** with `margin: 2` and **Level H** (`30%`) error correction: your data is encoded directly into the QR image modules so the code never expires, though static codes do not support dynamic destination editing, scan analytics, or tracking after creation. Need to format query parameters before creating a link QR code? Use our [URL Encoder & Decoder](/tools/url-encoder-decoder) or generate Wi-Fi keys with our [Password Generator](/tools/password-generator).',
    howToUse: [
      {
        step: 1,
        title: 'Select One of the 5 QR Content Types',
        description: 'Click Website URL, Plain Text, Wi-Fi Network, Email, or Phone Number in the top tab bar.',
      },
      {
        step: 2,
        title: 'Enter Your URL, Wi-Fi, or Contact Payload',
        description: 'Fill in the target URL, text, Wi-Fi SSID/password/security, email recipient/subject, or phone number.',
      },
      {
        step: 3,
        title: 'Customize Foreground & Background Colors',
        description: 'Use the Foreground Color and Background Color pickers (keep a dark foreground on a light background for reliable scanning).',
      },
      {
        step: 4,
        title: 'Download 400×400 PNG or Copy Image',
        description: 'Click Download PNG to save qrcode-{type}.png (400×400 px) or Copy Image to copy the PNG to your clipboard.',
      },
    ],
    visualExample: {
      title: 'Encoding a Wi-Fi Network Into a Static 400×400 Level-H PNG QR Code',
      caption: 'Static QR codes embed the payload string directly into the matrix modules without intermediate redirect servers or scan tracking.',
      inputLabel: 'Wi-Fi Network Fields',
      inputValue: 'SSID: MyHomeWiFi · Pass: SuperSecret123 · Security: WPA',
      inputDetail: 'Default Wi-Fi Network mode with Foreground #000000 and Background #ffffff.',
      processLabel: 'Static Payload & Matrix Render',
      processDetail: 'Payload: WIFI:T:WPA;S:MyHomeWiFi;P:SuperSecret123;; → QRCode.toDataURL (width: 400, margin: 2, ECC: H).',
      outputLabel: 'Generated Static QR Image',
      outputValue: '400 × 400 px Static PNG (qrcode-wifi.png)',
      outputDetail: 'Download PNG or Copy Image to clipboard · Static barcode never expires.',
      metrics: [
        { label: 'QR Code Type', value: 'Static QR Code', subtext: 'Direct payload encoding (no tracking)' },
        { label: 'Supported Formats', value: '5 Content Types', subtext: 'URL, Text, Wi-Fi, Email, Phone' },
        { label: 'Image Output', value: '400 × 400 px PNG', subtext: 'Level H error correction, margin 2' },
        { label: 'Color Controls', value: 'FG & BG Hex Pickers', subtext: 'Default #000000 on #ffffff' },
      ],
    },
    methodologySection: {
      heading: 'Static QR Code Encoding & Error Correction Specifications',
      intro: 'Every QR code created by this tool is a self-contained static barcode rendered locally in your browser:',
      items: [
        {
          title: 'Static Direct-Payload Encoding (Never Expires)',
          body: 'Your URL, text, WIFI:T:WPA;S:...;; string, mailto: link, or tel: URI is encoded directly into the black-and-white QR matrix modules. Because no third-party redirect URL is used, the QR code works permanently offline and online, cannot expire, and does not collect scan tracking analytics.',
        },
        {
          title: 'Level H (30%) Error Correction & Contrast Guidelines',
          body: 'Each 400 × 400 px PNG is generated with errorCorrectionLevel: "H" (allowing up to 30% of code modules to be obscured while remaining readable) and a 2-module quiet zone margin. Always maintain high contrast (a dark foreground color on a light background color) so smartphone cameras can detect the finder patterns reliably.',
        },
      ],
      privacyNote: 'Wi-Fi passwords, phone numbers, and URLs are encoded directly in your browser memory and are never sent to any external server.',
    },
    relatedSlugs: ['password-generator', 'url-encoder-decoder', 'image-compressor'],
  },
  ...ADDITIONAL_TOOLS,
];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const FEATURED_TOOLS = TOOLS.filter((t) => t.isFeatured);
export const POPULAR_TOOLS = TOOLS.filter((t) => t.isPopular);
export const IMAGE_TOOLS = TOOLS.filter((t) => t.category === 'image');
export const PDF_TOOLS = TOOLS.filter((t) => t.category === 'pdf');
export const STUDENT_TOOLS = TOOLS.filter((t) => t.category === 'student');
export const UTILITY_TOOLS = TOOLS.filter((t) => t.category === 'utility');
export const STUDENT_UTILITY_TOOLS = TOOLS.filter(
  (t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility'
);
