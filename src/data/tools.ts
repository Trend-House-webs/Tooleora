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
    introParagraph: 'Tooleora\'s 22 online image tools handle photo optimization, resizing, conversion, and technical inspection locally via the HTML5 Canvas API without sending files to external servers. Each tool addresses a specific graphical workflow: compression reduces byte weight while preserving original pixel dimensions; resizing scales pixel width and height or applies platform and passport presets; cropping isolates framing; format conversion transcodes between JPG, PNG, WebP, and BMP with transparent background controls; orientation tools rotate by 90°/180°/270° or mirror across horizontal and vertical axes; and inspection utilities audit file dimensions, print DPI, and alpha transparency channels.',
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
    comparisonTable: [
      {
        task: 'Reduce byte size while keeping original pixel width & height',
        recommendedTool: 'Image Compressor',
        toolSlug: 'image-compressor',
        outputFormat: 'JPG, PNG (8-bit UPNG), WebP',
        whyChoose: 'Quality slider (10%–100%) shrinks file weight without shrinking pixel resolution.',
      },
      {
        task: 'Fit a photo or signature under a strict KB cap (20 KB, 50 KB, 100 KB)',
        recommendedTool: 'Photo Size Reducer (KB Limit)',
        toolSlug: 'photo-size-reducer',
        outputFormat: 'JPG (Verified ≤ Target KB)',
        whyChoose: 'Binary-search quality stepping + progressive downscaling targets exact portal KB limits.',
      },
      {
        task: 'Change pixel width × height or scale by 25%, 50%, 75%, or 200%',
        recommendedTool: 'Image Resizer',
        toolSlug: 'image-resizer',
        outputFormat: 'JPEG, PNG, WebP (1–10,000 px)',
        whyChoose: 'Proportional aspect-ratio lock prevents stretching when changing pixel dimensions.',
      },
      {
        task: 'Crop a portrait to US (2×2 in), UK/EU (35×45 mm), or India (51×51 mm) ID specs',
        recommendedTool: 'Passport Photo Resizer',
        toolSlug: 'passport-photo-resizer',
        outputFormat: '300 DPI Print JPG (600×600 px, etc.)',
        whyChoose: 'Interactive zoom and drag alignment mapped to 300 DPI country templates.',
      },
      {
        task: 'Convert photos to next-gen WebP or flatten PNG transparency onto a solid color',
        recommendedTool: 'PNG to JPG / JPG to WebP',
        toolSlug: 'png-to-jpg',
        outputFormat: 'JPG, PNG, WebP',
        whyChoose: 'Custom HEX background fill for transparent PNGs or high-efficiency WebP encoding.',
      },
    ],
    workflows: [
      {
        title: 'Government Exam & Visa Portal Photo Preparation',
        scenario: 'When an application portal requires specific pixel dimensions (e.g., 600 × 600 px at 300 DPI) AND a strict file size ceiling (such as 20 KB–50 KB):',
        steps: [
          'Frame and export your portrait at 300 DPI using Passport Photo Resizer (or Crop Image for signature strips).',
          'Upload the cropped JPG into Photo Size Reducer and select the Under 20 KB or Under 50 KB preset.',
          'Verify the pixel dimensions and physical print resolution in Image DPI Checker before uploading to the portal.',
        ],
        toolSlugs: ['passport-photo-resizer', 'photo-size-reducer', 'image-dpi-checker'],
      },
      {
        title: 'Website Core Web Vitals & E-Commerce Product Image Optimization',
        scenario: 'When publishing high-resolution camera photos to a store or blog without hurting Largest Contentful Paint (LCP):',
        steps: [
          'Scale oversized 4000 px camera photos down to display width (e.g., 1200 px or 1600 px) in Image Resizer with Ratio Locked.',
          'Convert JPEG or transparent PNG graphics to WebP in JPG to WebP or PNG to WebP for 25%–35% smaller payloads.',
          'Fine-tune visual quality at 75% Balanced mode in Image Compressor while comparing Original vs. Compressed previews.',
        ],
        toolSlugs: ['image-resizer', 'jpg-to-webp', 'image-compressor'],
      },
      {
        title: 'Logo & Transparent Graphic Verification Workflow',
        scenario: 'When preparing brand logos or UI assets that require genuine alpha transparency or custom background flattening:',
        steps: [
          'Drop your PNG or WebP file into Transparent Background Checker to confirm true alpha pixels vs. fake baked-in checkerboards.',
          'Overlay a copyright notice or proof stamp in Add Watermark to Image before sending client previews.',
          'If a legacy portal only accepts JPEG, flatten the transparent canvas onto a custom brand HEX color in PNG to JPG.',
        ],
        toolSlugs: ['transparent-background-checker', 'add-watermark', 'png-to-jpg'],
      },
    ],
    faq: [
      {
        question: 'What is the difference between Image Compressor and Photo Size Reducer?',
        answer: 'Image Compressor lets you control visual quality (10%–100%) while keeping your original pixel width and height 100% unchanged across JPG, PNG, and WebP. Photo Size Reducer is built for strict upload limits (20 KB, 50 KB, 100 KB, 200 KB) and automatically combines JPEG quality stepping with progressive dimensional scaling if needed to fit under your KB cap.',
      },
      {
        question: 'Does converting a JPG to PNG make the background transparent or improve quality?',
        answer: 'No. Converting JPG to PNG creates a lossless container so future edits will not add new JPEG block artifacts, but it cannot recover detail already lost in the source JPG, nor does it automatically remove a solid white background.',
      },
      {
        question: 'Are my photos uploaded to a server when I compress or resize them?',
        answer: 'No. All 22 image utilities run locally inside your web browser using the HTML5 Canvas API, FileReader, and UPNG quantization. Your images stay in local browser memory on your device.',
      },
    ],
    lastModified: '2026-12-07',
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
    introParagraph: 'Tooleora\'s 7 online PDF tools allow you to assemble, split, rotate, convert, and inspect PDF documents locally in browser memory using client-side pdf-lib processing without uploading confidential files to remote servers. Combine multiple PDF files in custom sequence, extract specific page ranges or odd/even sheets into a new PDF, permanently save 90°/180°/270° page rotations, compile JPG or PNG images into A4 or US Letter PDF documents, and inspect page counts, physical sheet sizes, and document metadata.',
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
    comparisonTable: [
      {
        task: 'Combine 2 or more PDF files in a specific page order',
        recommendedTool: 'Merge PDF',
        toolSlug: 'merge-pdf',
        outputFormat: 'Single Merged PDF (up to 100 MB/file)',
        whyChoose: 'Move Up / Move Down row ordering preserves native vector text, fonts, and sheet sizes.',
      },
      {
        task: 'Extract specific pages (e.g. 1-3, 5) or odd/even sheets into a new PDF',
        recommendedTool: 'Split PDF (Extract Pages)',
        toolSlug: 'split-pdf',
        outputFormat: 'Extracted Standalone PDF',
        whyChoose: 'Custom range parser and odd/even filters pull exact pages without modifying your source file.',
      },
      {
        task: 'Fix sideways (90°/270°) or upside-down (180°) scanned PDF pages permanently',
        recommendedTool: 'Rotate PDF',
        toolSlug: 'rotate-pdf',
        outputFormat: 'Rotated PDF Document',
        whyChoose: 'Applies rotation to all pages or custom page ranges and writes the updated orientation to the PDF.',
      },
      {
        task: 'Package JPG, PNG, or WebP photos into an A4 or US Letter PDF',
        recommendedTool: 'Image to PDF / JPG to PDF',
        toolSlug: 'image-to-pdf',
        outputFormat: 'A4, US Letter, or Fit-to-Image PDF',
        whyChoose: 'Supports multi-image ordering, Portrait/Landscape orientation, and 0/5/10/20 mm margins.',
      },
      {
        task: 'Audit total page count, millimeter/inch sheet sizes, or PDF metadata fields',
        recommendedTool: 'PDF Page Counter & Metadata Viewer',
        toolSlug: 'pdf-page-counter',
        outputFormat: 'Browser Inspection Report',
        whyChoose: 'Reads per-page dimensions (A4, Letter, custom) and embedded Title, Author, and Producer fields.',
      },
    ],
    workflows: [
      {
        title: 'Assembling a Clean Application Packet from Scanned Receipts & Contracts',
        scenario: 'When combining smartphone photo scans and existing PDF forms into a single submission packet:',
        steps: [
          'Convert receipt or ID photos into standardized A4 or US Letter sheets using JPG to PDF or PNG to PDF.',
          'If any scanned PDF page is sideways or upside down, fix its orientation permanently in Rotate PDF.',
          'Combine your cover letter, converted image PDFs, and signed forms in sequence using Merge PDF.',
        ],
        toolSlugs: ['jpg-to-pdf', 'rotate-pdf', 'merge-pdf'],
      },
      {
        title: 'Extracting & Auditing Chapters from a Large Report',
        scenario: 'When you only need to share specific pages from a 50-page report and want to verify document properties:',
        steps: [
          'Check total page counts and per-page physical sheet dimensions in PDF Page Counter.',
          'Extract only the required pages (for example, 1-3, 12, 20-25) into a lightweight file using Split PDF.',
          'Inspect the extracted file in PDF Metadata Viewer to review embedded Author, Title, and creation timestamps.',
        ],
        toolSlugs: ['pdf-page-counter', 'split-pdf', 'pdf-metadata-viewer'],
      },
      {
        title: 'Duplex Scanning Recovery (Odd & Even Page Separation)',
        scenario: 'When scanning single-sided batches of a double-sided document or separating alternating pages:',
        steps: [
          'Load the PDF in Split PDF and choose Even / Odd Pages mode to extract Odd pages (1, 3, 5...) or Even pages (2, 4, 6...).',
          'Rotate any inverted scan batch by 180° in Rotate PDF.',
          'Re-combine the separated sections in Merge PDF.',
        ],
        toolSlugs: ['split-pdf', 'rotate-pdf', 'merge-pdf'],
      },
    ],
    faq: [
      {
        question: 'Are my confidential PDF contracts or statements uploaded to a cloud server?',
        answer: 'No. Every PDF tool on Tooleora processes documents locally inside your browser tab using client-side pdf-lib and ArrayBuffer memory. Your files remain on your device and are not transmitted over the network.',
      },
      {
        question: 'Why does a password-protected or encrypted PDF show an error when merging or splitting?',
        answer: 'Client-side pdf-lib cannot modify encrypted PDF streams without decrypting them first. If a PDF requires an open password or has owner permission locks, remove the password in your desktop PDF reader before loading it into Merge PDF, Split PDF, or Rotate PDF.',
      },
      {
        question: 'What is the maximum PDF file size supported in the browser?',
        answer: 'Merge PDF, Split PDF, Rotate PDF, PDF Page Counter, and PDF Metadata Viewer accept unencrypted PDF files up to 100 MB per file. Because processing happens in your device\'s RAM, closing unused browser tabs helps when merging multiple large files on mobile devices.',
      },
    ],
    lastModified: '2026-12-07',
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
    metaTitle: 'Student Tools & Calculators — GPA, Grade & Math Solvers | Tooleora',
    metaDescription: 'Free online student tools and calculators: compute semester GPA, cumulative CGPA, weighted grades, percentages, fractions, and study timers.',
    introParagraph: 'Tooleora\'s 18 student tools and calculators help high school and college students compute coursework standing, verify homework arithmetic, and manage study sessions directly in the browser. Calculate credit-weighted semester GPA and multi-term CGPA across 4.0, 5.0, and 10.0 scales, find the exact final exam score needed to reach a target course grade, solve fraction and ratio problems with step-by-step greatest common divisor (GCD) reductions, evaluate percentage changes and dataset averages, and structure study intervals with Pomodoro and custom timers.',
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
    comparisonTable: [
      {
        task: 'Calculate single-semester GPA from course credit hours & letter grades (A+ to F)',
        recommendedTool: 'GPA Calculator',
        toolSlug: 'gpa-calculator',
        outputFormat: '4.0, 4.33, or 5.0 Semester & Cumulative GPA',
        whyChoose: 'Weights individual course letter grades by credit hours (0.5–12) with optional prior GPA inputs.',
      },
      {
        task: 'Combine multiple completed semester SGPAs into an overall multi-term CGPA',
        recommendedTool: 'CGPA Calculator',
        toolSlug: 'cgpa-calculator',
        outputFormat: '4.0, 5.0, or 10.0 Credit-Weighted CGPA',
        whyChoose: 'Designed for multi-semester SGPA tables with credit weighting and estimated percentage reference.',
      },
      {
        task: 'Find your current weighted class percentage or required final exam score',
        recommendedTool: 'Grade Calculator',
        toolSlug: 'grade-calculator',
        outputFormat: 'Weighted Class % & Required Final Exam %',
        whyChoose: 'Handles syllabus category weights (homework, midterm, final) and Mode A/B final exam projections.',
      },
      {
        task: 'Convert raw exam marks (e.g., 435 / 500) or subject scores into a percentage',
        recommendedTool: 'Marks Percentage Calculator',
        toolSlug: 'marks-percentage-calculator',
        outputFormat: 'Exam % (Obtained ÷ Max × 100)',
        whyChoose: 'Supports both aggregate total marks and multi-subject report cards with instant percentage output.',
      },
      {
        task: 'Spell out numbers in Indian (Lakhs/Crores), Western, or cheque currency words',
        recommendedTool: 'Number to Words Converter',
        toolSlug: 'number-to-words',
        outputFormat: 'Western, Indian & INR/USD/EUR/GBP Words',
        whyChoose: 'Converts numeric figures into formal English words for bank cheques, invoices, and accounting.',
      },
    ],
    workflows: [
      {
        title: 'End-of-Semester Exam Target & Transcript GPA Projection',
        scenario: 'When preparing for final exams and checking how your expected course grades will impact your cumulative GPA:',
        steps: [
          'Enter your syllabus weights and current scores in Grade Calculator to find the exact Final Exam score needed for an A or B+.',
          'Convert raw test paper scores into percentages using Marks Percentage Calculator.',
          'Enter your projected course letter grades and credit hours into GPA Calculator (or multi-term SGPAs into CGPA Calculator) to see your updated cumulative standing.',
        ],
        toolSlugs: ['grade-calculator', 'marks-percentage-calculator', 'gpa-calculator', 'cgpa-calculator'],
      },
      {
        title: 'Quantitative Homework Verification (Fractions, Ratios & Trigonometry)',
        scenario: 'When checking step-by-step algebra, geometry, or statistics homework problems:',
        steps: [
          'Verify fraction addition, subtraction, multiplication, and Euclidean GCD reductions in Fraction Calculator.',
          'Cross-multiply missing proportion terms (A:B = C:D) in Ratio Calculator or evaluate trig/log equations in Scientific Calculator.',
          'Analyze dataset mean, median, mode, and range in Average Calculator or percent changes in Percentage Increase Calculator.',
        ],
        toolSlugs: ['fraction-calculator', 'ratio-calculator', 'scientific-calculator', 'average-calculator'],
      },
      {
        title: 'Structured Revision & Essay Presentation Prep',
        scenario: 'When scheduling exam study blocks and preparing a timed class presentation or essay:',
        steps: [
          'Count calendar and business days remaining until your exam date in Date Difference Calculator.',
          'Run focused 25-minute revision sprints with automatic 5-minute breaks in Pomodoro Timer.',
          'Paste your speech or essay draft into Reading Time Calculator and Sentence Counter to check speaking duration at 130 WPM and sentence readability.',
        ],
        toolSlugs: ['date-difference-calculator', 'pomodoro-timer', 'reading-time-calculator', 'sentence-counter'],
      },
    ],
    faq: [
      {
        question: 'When should I use GPA Calculator vs. CGPA Calculator vs. Grade Calculator?',
        answer: 'Use Grade Calculator for a single class syllabus (homework, quizzes, final exam weights). Use GPA Calculator to compute one semester\'s GPA from individual course letter grades (A+ to F) and credit hours. Use CGPA Calculator when you already know your semester GPAs (SGPAs) across multiple terms on a 4.0, 5.0, or 10.0 scale.',
      },
      {
        question: 'Are CGPA-to-percentage conversions (like multiplying by 9.5) official for every university?',
        answer: 'No. While CBSE and several Indian engineering boards use Percentage = CGPA × 9.5 on a 10.0 scale, other universities use formulas such as (CGPA − 0.75) × 10, CGPA × 10, or custom registrar tables. Always treat percentage conversions as estimates and verify your institution\'s official transcript policy.',
      },
      {
        question: 'Does the GPA Calculator save my courses if I refresh the browser tab?',
        answer: 'Yes. The GPA Calculator stores your course rows locally in your browser\'s localStorage on your own device so you do not lose your draft on refresh, and you can reset it anytime with one click.',
      },
    ],
    lastModified: '2026-12-07',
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
    metaTitle: 'Online Utility Tools — Text, Developer & Daily Converters | Tooleora',
    metaDescription: 'Free online utility tools: count words and characters, format JSON, encode Base64 and URLs, generate UUIDs, passwords, QR codes, and convert units.',
    introParagraph: 'Tooleora\'s 16 online utility tools provide fast client-side text formatting, developer encoding, cryptographic generation, and everyday conversions in your browser. Count words, characters, and UTF-8 byte sizes against platform limits; convert text across 8 letter cases; strip duplicate lines, extra spaces, and HTML tags; validate, beautify, or minify JSON; encode and decode UTF-8 Base64 and URL strings; generate Web Crypto passwords, RFC 4122 v4 UUIDs, random strings, and static PNG QR codes; and convert Unix timestamps, chronological dates, color codes, and physical units.',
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
    comparisonTable: [
      {
        task: 'Count words, characters, sentences, reading time, and word frequency',
        recommendedTool: 'Word Counter',
        toolSlug: 'word-counter',
        outputFormat: 'Live Text Metrics + .txt Export',
        whyChoose: 'Tracks target word goals, social character limits, Flesch Reading Ease, and keyword density.',
      },
      {
        task: 'Check strict character and UTF-8 byte limits for X, SMS, Meta SEO & JSON',
        recommendedTool: 'Character Counter',
        toolSlug: 'character-counter',
        outputFormat: 'Character, No-Space & UTF-8 Byte Counts',
        whyChoose: 'Shows visual progress bars for 160-char SMS, 155-char Meta Description, 280-char X, and UTF-8 bytes.',
      },
      {
        task: 'Validate, pretty-print (2 or 4 spaces), or minify JSON API payloads',
        recommendedTool: 'JSON Formatter & Validator',
        toolSlug: 'json-formatter',
        outputFormat: 'Formatted or Minified .json',
        whyChoose: 'Instant JSON.parse() syntax error diagnostics with one-click copy and file download.',
      },
      {
        task: 'Encode/decode UTF-8 strings in Base64 or escape URL query parameters',
        recommendedTool: 'Base64 / URL Encoder & Decoder',
        toolSlug: 'base64-encoder-decoder',
        outputFormat: 'UTF-8 Base64 or RFC 3986 Percent-Encoded String',
        whyChoose: 'Handles multi-byte Unicode text safely and supports both encodeURIComponent and encodeURI.',
      },
      {
        task: 'Generate cryptographic passwords, v4 UUIDs, or static 400×400 PNG QR codes',
        recommendedTool: 'Password / UUID / QR Code Generator',
        toolSlug: 'password-generator',
        outputFormat: 'Web Crypto Strings or Static PNG QR',
        whyChoose: 'Uses browser window.crypto.getRandomValues() and generates non-expiring static QR codes.',
      },
    ],
    workflows: [
      {
        title: 'SEO Content & Social Copy Editing Pipeline',
        scenario: 'When cleaning pasted draft text, normalizing headline casing, and verifying SEO meta tag lengths:',
        steps: [
          'Strip extra spaces, smart quotes, or pasted HTML tags in Text Cleaner (and deduplicate keyword lists in Remove Duplicate Lines).',
          'Convert headings to Title Case or URL slugs to kebab-case in Text Case Converter.',
          'Audit total word count and keyword density in Word Counter, then verify your 60-char Title and 155-char Meta Description in Character Counter.',
        ],
        toolSlugs: ['text-cleaner', 'text-case-converter', 'word-counter', 'character-counter'],
      },
      {
        title: 'REST API & Webhook Debugging Workflow',
        scenario: 'When inspecting raw API responses, decoding authentication tokens, and converting log timestamps:',
        steps: [
          'Paste minified JSON responses into JSON Formatter & Validator to check syntax and indent with 2 or 4 spaces.',
          'Decode UTF-8 payloads in Base64 Encoder & Decoder or test query parameter escaping in URL Encoder & Decoder.',
          'Convert 10-digit Unix seconds or 13-digit milliseconds into UTC and local ISO 8601 dates in Timestamp Converter, and generate test keys in UUID Generator.',
        ],
        toolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder', 'timestamp-converter', 'uuid-generator'],
      },
      {
        title: 'Security Credential & Wi-Fi QR Provisioning',
        scenario: 'When creating strong account or Wi-Fi credentials and sharing guest network access:',
        steps: [
          'Generate a high-entropy passphrase using Web Crypto in Password Generator (with Ambiguous Characters excluded for easier typing).',
          'Switch to QR Code Generator, select the Wi-Fi tab, and encode your SSID and password into a static 400×400 PNG QR code.',
          'Customize the QR foreground and background HEX colors using values checked in Color Converter.',
        ],
        toolSlugs: ['password-generator', 'qr-code-generator', 'color-converter'],
      },
    ],
    faq: [
      {
        question: 'What is the difference between Word Counter and Number to Words Converter?',
        answer: 'Word Counter analyzes a block of text to count how many words, characters, sentences, and paragraphs it contains. Number to Words Converter takes a numerical value (such as 125000.50) and spells it out in English words (such as One Lakh Twenty-Five Thousand Rupees and Fifty Paise Only) for cheques and invoices.',
      },
      {
        question: 'Do the QR codes created in QR Code Generator ever expire?',
        answer: 'No. QR Code Generator encodes your URL, text, Wi-Fi config, email, or phone number directly into the static QR matrix modules in your browser without using third-party tracking redirects, so the downloaded PNG works permanently.',
      },
      {
        question: 'Are my JSON payloads, passwords, or Base64 strings sent to a backend server?',
        answer: 'No. All text formatting, JSON validation, encoding, and Web Crypto random generation execute locally in your browser tab.',
      },
    ],
    lastModified: '2026-12-07',
    get count() {
      return TOOLS.filter((t) => t.category === 'utility').length;
    },
  },
  {
    id: 'student-utility',
    slug: 'student-utility',
    title: 'Productivity Hub',
    description: 'Cross-category workspace pairing all 18 academic calculators and 16 text and developer utilities with instant tab filtering.',
    icon: 'GraduationCapIcon',
    metaTitle: 'Productivity Hub — 34 Calculators & Everyday Text Utilities | Tooleora',
    metaDescription: 'Browse all 34 Tooleora academic calculators and everyday text/developer utilities in one filterable Productivity Hub for writing, coding, and coursework.',
    introParagraph: 'The Productivity Hub brings together all 18 academic calculators and 16 everyday text and developer utilities into a single filterable workspace (34 tools total). While the dedicated Student Tools page focuses purely on coursework grades and math solvers and the Daily & Text Utilities page focuses on developer encoding and text processing, this hub is designed for multi-step workflows that span both domains—such as writing an academic paper (combining Word Counter, Sentence Counter, Reading Time Calculator, and Pomodoro Timer) or completing a computer science lab (combining Scientific Calculator, JSON Formatter, UUID Generator, and Timestamp Converter). Use the instant tabs above to filter between All Productivity (34), Academic Solvers (18), and Daily Utilities (16).',
    highlights: [
      'Unified 34-tool directory with instant tab switching between Academic Solvers (18) and Daily Utilities (16)',
      'Writing & Research Suite: Word Counter, Character Counter, Sentence Counter, Reading Time, and Text Cleaner',
      'Computer Science & Data Lab Suite: JSON Formatter, Base64/URL Encoders, UUIDs, Timestamps, and Scientific Calculator',
      'Coursework & Exam Planning Suite: GPA, CGPA, Weighted Grade, Marks Percentage, Fractions, Ratios, and Study Timers',
    ],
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
    comparisonTable: [
      {
        task: 'Write, clean, and check length & readability of essays or documentation',
        recommendedTool: 'Word Counter + Sentence Counter + Text Cleaner',
        toolSlug: 'word-counter',
        outputFormat: 'Words, Chars, Sentences & Flesch Score',
        whyChoose: 'Combines academic readability scoring with utility text cleanup and case conversion.',
      },
      {
        task: 'Format JSON, encode URLs/Base64, generate UUIDs, and evaluate scientific math',
        recommendedTool: 'JSON Formatter + Scientific Calculator + UUID Generator',
        toolSlug: 'json-formatter',
        outputFormat: 'Validated JSON, RFC 4122 UUIDs & Math Results',
        whyChoose: 'Pairs developer data utilities with scientific and unit conversion calculators in one hub.',
      },
      {
        task: 'Track semester GPA, cumulative CGPA, weighted course grades & exam percentages',
        recommendedTool: 'GPA + CGPA + Grade + Marks Percentage Calculators',
        toolSlug: 'gpa-calculator',
        outputFormat: '4.0/5.0/10.0 GPA & Required Final Exam Score',
        whyChoose: 'Covers every stage from single exam marks and syllabus weights to multi-year transcript CGPA.',
      },
      {
        task: 'Convert numbers to cheque words or convert across 8 physical unit categories',
        recommendedTool: 'Number to Words + Unit Converter',
        toolSlug: 'number-to-words',
        outputFormat: 'Indian/Western Words & Metric/Imperial Units',
        whyChoose: 'Handles financial cheque phrasing (INR/USD/EUR/GBP) and scientific unit conversions.',
      },
    ],
    workflows: [
      {
        title: 'Academic Research Paper & Speech Polishing Workflow',
        scenario: 'Combine Daily Utilities and Student Tools when drafting, cleaning, and timing an essay or presentation:',
        steps: [
          'Clean raw notes copied from PDFs using Text Cleaner and normalize headings in Text Case Converter.',
          'Check total word count, character limits, and keyword density in Word Counter and sentence length balance in Sentence Counter.',
          'Estimate live speech delivery time (130 WPM) in Reading Time Calculator and practice using Study Timer.',
        ],
        toolSlugs: ['text-cleaner', 'word-counter', 'sentence-counter', 'reading-time-calculator'],
      },
      {
        title: 'Computer Science & Data Engineering Lab Suite',
        scenario: 'Switch seamlessly between mathematical evaluators and developer data encoders during technical coursework:',
        steps: [
          'Evaluate logarithmic, exponential, and trigonometric formulas in Scientific Calculator or convert units in Unit Converter.',
          'Validate and format lab JSON fixtures in JSON Formatter & Validator and generate v4 primary keys in UUID Generator.',
          'Convert Unix epoch timestamps in Timestamp Converter and test URL query escaping in URL Encoder & Decoder.',
        ],
        toolSlugs: ['scientific-calculator', 'json-formatter', 'uuid-generator', 'timestamp-converter'],
      },
      {
        title: 'Financial & Quantitative Analysis Workflow',
        scenario: 'Evaluate percentage growth, averages, and formal currency wording for business or accounting tasks:',
        steps: [
          'Compute salary raises or year-over-year revenue changes in Percentage Increase Calculator and Percentage Decrease Calculator.',
          'Calculate dataset mean, median, mode, and range in Average Calculator.',
          'Convert final invoice or cheque amounts into Indian (Lakhs/Crores) or Western currency words in Number to Words Converter.',
        ],
        toolSlugs: ['percentage-increase-calculator', 'average-calculator', 'number-to-words'],
      },
    ],
    faq: [
      {
        question: 'How is the Productivity Hub different from the Student Tools and Utility Tools pages?',
        answer: 'Student Tools lists the 18 academic calculators and math solvers, while Daily & Text Utilities lists the 16 text, developer, and conversion utilities. The Productivity Hub brings all 34 tools together on one page with instant filter tabs (All 34, Academic Solvers 18, Daily Utilities 16) for workflows that use both.',
      },
      {
        question: 'Can I use all 34 tools on mobile without creating an account?',
        answer: 'Yes. Every calculator and text utility loads directly above the fold on mobile and desktop browsers with no sign-up, login wall, or file upload queue.',
      },
      {
        question: 'Do any of the calculators or developer tools store my inputs on a remote server?',
        answer: 'No. Calculations, text transformations, and encoding run locally in your browser tab.',
      },
    ],
    lastModified: '2026-12-07',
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
    description: 'Compress JPG, PNG, WebP, and BMP images in your browser without changing pixel dimensions, with 8-bit PNG support and original-size protection.',
    detailedDescription: 'Compress JPG, PNG, WebP, and BMP images in your browser to reduce file byte size while keeping 100% of your original pixel width and height intact—with 8-bit alpha PNG support, side-by-side preview toggle, and original-size protection.',
    metaTitle: 'Image Compressor Online – JPG, PNG, WebP & BMP | Tooleora',
    metaDescription: 'Compress JPG, PNG, WebP, and BMP images in your browser without changing pixel dimensions, with 8-bit PNG support and original-size protection.',
    icon: 'Minimize2',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this image compressor online free to shrink website graphics, product photos, and transparent UI assets for faster page loads without altering pixel dimensions. If an application portal enforces a strict kilobyte cap (such as Under 20 KB, 50 KB, or 100 KB) or you need to change pixel width and height, pair this tool with our [Photo Size Reducer](/tools/photo-size-reducer), [Image Resizer](/tools/image-resizer), [JPG to WebP](/tools/jpg-to-webp), [PNG to WebP](/tools/png-to-webp), and [Crop Image](/tools/crop-image), or read our guides on [How to Compress Images Online](/guides/how-to-compress-images-online) and [JPG vs PNG vs WebP](/guides/jpg-vs-png-vs-webp).',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG, PNG, WebP, or BMP File',
        description: 'Drop your image into the workspace to inspect its native file size and pixel resolution.',
      },
      {
        step: 2,
        title: 'Choose a Quality Preset or Slider Level',
        description: 'Adjust the Compression Level slider (10% to 100% in 5% steps, default 75%) or click Max Compression (50%), Balanced (75%), or High Clarity (90%).',
      },
      {
        step: 3,
        title: 'Compare Previews & Optional WebP Toggle',
        description: 'Toggle between Compressed Preview and Original View to check visual sharpness, or enable Convert to WebP on PNG uploads.',
      },
      {
        step: 4,
        title: 'Download Compressed Image',
        description: 'Verify the exact KB/MB and percentage saved, then click Download Compressed Image.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Compressing a 4K Photograph (3840 × 2160 px) at 75% Quality',
      caption: 'Reducing a 2.40 MB camera JPEG down to 480 KB while keeping the full 3840 × 2160 pixel grid unchanged.',
      inputLabel: 'Original Image',
      inputValue: 'product-photo.jpg (2.40 MB · 3840 × 2160 px)',
      inputDetail: 'Uncompressed 4K camera JPEG export (8.29 MP).',
      processLabel: 'Balanced 75% Quantization',
      processDetail: 'HTML5 Canvas chroma/frequency quantization at 75% quality · Pixel grid preserved at 3840 × 2160 px.',
      outputLabel: 'Compressed Output',
      outputValue: 'product-photo-compressed.jpg (480 KB · 3840 × 2160 px)',
      outputDetail: 'Saved 1.92 MB (80.0% reduction) with zero change in pixel dimensions.',
      metrics: [
        { label: 'Original Weight', value: '2.40 MB', subtext: '3840 × 2160 px (4K)' },
        { label: 'Quality Setting', value: '75% Balanced', subtext: '10%–100% slider range' },
        { label: 'Compressed Size', value: '480 KB', subtext: '3840 × 2160 px retained' },
        { label: 'Total Savings', value: '1.92 MB (80%)', subtext: 'Size-increase guarded' },
      ],
    },
    referenceTable: {
      heading: 'JPG, PNG, WebP & BMP Browser Compression Reference',
      caption: 'How each input format is encoded, whether alpha transparency is kept, and typical byte savings.',
      headers: ['Input Format', 'Encoding Pipeline', 'Alpha Transparency', 'Typical Savings & Best Use Case'],
      rows: [
        ['JPG / JPEG', 'HTML5 Canvas lossy chroma quantization', 'Not supported (opaque)', '60%–85% smaller at 75%; photographs and hero banners'],
        ['PNG', '8-bit UPNG adaptive palette (16–256 RGBA colors) or WebP', 'Preserved (full alpha)', '50%–75% smaller than 32-bit PNG; logos, icons, and UI screenshots'],
        ['WebP', 'Predictive lossy/alpha WebP encoding', 'Preserved (lossy + alpha)', '25%–35% smaller than equivalent JPG/PNG; modern web assets'],
        ['BMP', 'Transcoded from uncompressed bitmap via Canvas', 'Opaque bitmap', '80%–95% smaller; converting legacy raw bitmaps for web use'],
      ],
    },
    methodologySection: {
      heading: 'Quantization Logic, Original-Size Protection & Limitations',
      intro: 'How lossy chroma compression and 8-bit PNG palette reduction work—along with quality trade-offs and strict KB limit guidance.',
      items: [
        {
          title: 'Chroma Quantization vs. 8-Bit UPNG Palette Reduction',
          body: 'Because native browser `canvas.toBlob("image/png")` is strictly lossless and ignores quality parameters, this tool routes PNG files through **UPNG 8-bit adaptive palette quantization** (scaling between `16` and `256` RGBA colors based on your slider while keeping transparency intact), whereas JPG, WebP, and BMP files use standard HTML5 Canvas quality quantization.',
        },
        {
          title: 'Automatic Original-Size Protection',
          body: 'Re-encoding an already optimized image at a high quality setting (such as `90%–100%`) can sometimes generate a larger blob than the source file. Whenever the re-encoded output exceeds your input byte size, the workspace automatically retains your smaller original file (`0 B saved`).',
        },
        {
          title: 'Low-Quality Artifact Caveat & Strict KB Caps',
          body: 'Pushing the quality slider down toward `10%–35%` can introduce visible blockiness in smooth gradients and color banding in 8-bit PNGs. This tool targets visual quality percentages at full pixel resolution—if you must fit a photo or signature under an exact kilobyte ceiling (like `20 KB` or `50 KB`), use our Photo Size Reducer instead.',
        },
        {
          title: 'Local Browser Execution',
          body: 'All image decoding, UPNG palette quantization, and canvas compression execute locally in your browser without uploading files to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Does compressing an image reduce its pixel width and height?',
        answer: 'No. Image Compressor keeps your original pixel dimensions unchanged (for example, `3840 × 2160 px` stays `3840 × 2160 px`) and reduces file size by optimizing color and frequency data.',
      },
      {
        question: 'How does the tool compress PNG files without losing transparent backgrounds?',
        answer: 'It converts 32-bit RGBA PNGs into indexed 8-bit RGBA PNGs (up to 256 colors including alpha values) using UPNG quantization, or lets you toggle Convert to WebP for even smaller transparent files.',
      },
      {
        question: 'Why did my file show 0% saved at 90% or 95% quality?',
        answer: 'If your uploaded photo was already compressed at a lower quality level, re-encoding at `90%+` would inflate the file size. Automatic size-increase protection keeps your smaller original file instead.',
      },
      {
        question: 'Are my images uploaded to an external server during compression?',
        answer: 'No. Every compression pass runs locally in your browser memory using HTML5 Canvas and WebAssembly/JS quantization.',
      },
    ],
    relatedSlugs: ['photo-size-reducer', 'image-resizer', 'jpg-to-webp', 'png-to-webp', 'crop-image'],
  },

  // 2. IMAGE RESIZER
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    h1: 'Image Resizer',
    slug: 'image-resizer',
    category: 'image',
    description: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixels (1–10,000 px) or percentage presets (25%, 50%, 75%, 200%) with ratio lock in your browser.',
    detailedDescription: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixel width and height or one-click percentage scale presets with proportional aspect ratio locking and JPEG, PNG, or WebP export locally in your browser.',
    metaTitle: 'Image Resizer Online – Pixels, % Scale & Ratio Lock | Tooleora',
    metaDescription: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixels (1–10,000 px) or percentage presets (25%, 50%, 75%, 200%) with ratio lock in your browser.',
    icon: 'Scaling',
    isFeatured: true,
    isPopular: true,
    badge: 'Essential',
    lastModified: '2026-12-09',
    usageGuide: 'Use this image resizer online free to downscale high-megapixel photos for websites, email attachments, and social cards without distorting proportions. Need to calculate missing pixel dimensions first, trim margins, target a specific kilobyte ceiling, or resize for social banners? Pair this tool with our [Aspect Ratio Calculator](/tools/aspect-ratio-calculator), [Crop Image](/tools/crop-image), [Social Media Image Resizer](/tools/social-media-resizer), [Passport Photo Resizer](/tools/passport-photo-resizer), and [Image Compressor](/tools/image-compressor), or read our guide on [How to Resize an Image Without Losing Quality](/guides/how-to-resize-an-image-without-losing-quality).',
    howToUse: [
      {
        step: 1,
        title: 'Upload Your Image File',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP image from your device to inspect its native pixel dimensions and file size.',
      },
      {
        step: 2,
        title: 'Enter Pixel Dimensions or Choose a % Preset',
        description: 'Type a target Width or Height (1 to 10,000 px) or click one of the percentage scale buttons (25%, 50%, 75%, or 200%).',
      },
      {
        step: 3,
        title: 'Set Aspect Ratio Lock & Target Format',
        description: 'Keep Ratio Locked active to prevent stretching (or switch to Ratio Unlocked for custom dimensions) and choose JPEG, PNG, or WebP.',
      },
      {
        step: 4,
        title: 'Compare Estimated Size & Download',
        description: 'Review the live New Target resolution and estimated byte size, then click Download Resized Image.',
      },
    ],
    visualExample: {
      title: 'Worked Example: 50% Ratio-Locked Downscale of a 4000 × 3000 px Photo',
      caption: 'Halving both width and height with Ratio Locked preserves the 4:3 aspect ratio while reducing total pixel area by 75%.',
      inputLabel: 'Original Image',
      inputValue: '4000 × 3000 px (12.0 MP · 4:3)',
      inputDetail: '12,000,000 total pixels · Source file weight: 3.10 MB.',
      processLabel: '50% Scale (Ratio Locked)',
      processDetail: 'New Width = 2000 px · Height = Math.round(2000 ÷ (4000 ÷ 3000)) = 1500 px.',
      outputLabel: 'Resized Output',
      outputValue: '2000 × 1500 px (3.0 MP · 4:3)',
      outputDetail: 'Exported as `{name}-2000x1500.jpg` · 3,000,000 total pixels with zero distortion.',
      metrics: [
        { label: 'Original Resolution', value: '4000 × 3000 px', subtext: '12.0 Megapixels (4:3)' },
        { label: 'Applied Preset', value: '50% Ratio Locked', subtext: 'Halves width & height' },
        { label: 'Resized Resolution', value: '2000 × 1500 px', subtext: '3.0 Megapixels (75% fewer px)' },
        { label: 'Dimension Range', value: '1 – 10,000 px', subtext: 'JPEG, PNG, or WebP export' },
      ],
    },
    referenceTable: {
      heading: 'Common Web, Social Media & Print Pixel Dimensions Reference',
      caption: 'Standard pixel targets, aspect ratios, and recommended export formats for everyday resizing tasks.',
      headers: ['Use Case / Placement', 'Target Dimensions (W × H)', 'Aspect Ratio', 'Recommended Format'],
      rows: [
        ['Full HD Hero Banner / Slide Deck', '1920 × 1080 px', '16:9', 'WebP or JPEG'],
        ['OpenGraph / Social Link Preview Card', '1200 × 630 px', '1.91:1', 'JPEG or PNG'],
        ['Square Product Photo / Feed Post', '1080 × 1080 px', '1:1', 'JPEG or WebP'],
        ['Vertical Feed Portrait Post', '1080 × 1350 px', '4:5', 'JPEG'],
        ['Vertical Story / Reels / Shorts Cover', '1080 × 1920 px', '9:16', 'JPEG or PNG'],
        ['2 × 2 Inch ID / Passport Print (at 300 DPI)', '600 × 600 px', '1:1', 'JPEG'],
      ],
    },
    methodologySection: {
      heading: 'Proportional Scaling Math, Upscaling Limits & Format Caveats',
      intro: 'How ratio-locked dimensions are calculated on an HTML5 Canvas and key limitations regarding upscaling, memory, and transparency.',
      items: [
        {
          title: 'Proportional Ratio-Lock Formula vs. Ratio Unlocked',
          body: 'With **Ratio Locked** enabled, typing a new width calculates `Height = Math.round(newWidth ÷ (originalWidth ÷ originalHeight))`, and typing a new height calculates `Width = Math.round(newHeight × (originalWidth ÷ originalHeight))`. Switching to **Ratio Unlocked** allows independent width and height entry (`1` to `10,000 px`), which will stretch or squash the image if the ratio changes.',
        },
        {
          title: 'Upscaling (200%) Cannot Add New Optical Detail',
          body: 'Downscaling (`25%`, `50%`, `75%`) consolidates source pixels cleanly and lowers file size. Enlarging an image above `100%` (such as the `200%` preset) interpolates existing pixels across a wider canvas—it cannot recover missing sharpness or optical detail from a low-resolution source.',
        },
        {
          title: 'Transparency Flattening in JPEG & Large Canvas Memory',
          body: 'If your source PNG or WebP has a transparent background, choose **PNG** or **WebP** under Target Format; exporting as **JPEG** flattens transparent pixels because the JPEG standard does not support an alpha channel. Also note that resizing near the upper `10,000 × 10,000 px` limit (`100 MP`) allocates substantial uncompressed RGBA memory in your browser tab.',
        },
        {
          title: 'Local Browser Execution',
          body: 'All image decoding, HTML5 Canvas resampling, and file encoding run locally in your browser without uploading photos to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Why does reducing width and height by 50% cut total megapixels by 75%?',
        answer: 'Image area equals `Width × Height`. Halving both dimensions multiplies the area by `0.5 × 0.5 = 0.25`, leaving one-quarter of the original pixel count (for example, `12.0 MP` down to `3.0 MP`).',
      },
      {
        question: 'What is the difference between resizing an image and cropping an image?',
        answer: 'Resizing scales the entire image frame up or down to new pixel dimensions while keeping the full composition visible. Cropping trims away outer pixel margins to isolate a smaller region without scaling the remaining pixels.',
      },
      {
        question: 'Which Target Format should I pick after resizing?',
        answer: 'Choose WebP or JPEG for photographs to keep file sizes compact, and choose PNG (or WebP) for logos, UI screenshots, and graphics that require crisp text edges or alpha transparency.',
      },
      {
        question: 'Are my photos uploaded to a server when I resize them?',
        answer: 'No. Every resize operation happens locally inside your browser using the HTML5 Canvas API.',
      },
    ],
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
    metaTitle: 'PNG to WebP Converter — Convert Transparent PNG to WebP | Tooleora',
    metaDescription: 'Convert PNG to WebP online while preserving transparent backgrounds. Adjust WebP quality from 10% to 100% and compare file sizes directly in your browser.',
    icon: 'Layers',
    usageGuide: 'Select a `.png` graphic, logo, or screenshot and adjust the Output Quality slider from 10% to 100% (default 90%) to re-encode the image into `.webp` format while retaining its transparent alpha channel. The converter shows a live preview on a dotted canvas along with the Original File Size, Converted WEBP Size, and percentage reduction so you can verify visual clarity before clicking Download WEBP Image.',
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
    h1: 'Crop Image',
    slug: 'crop-image',
    category: 'image',
    description: 'Crop JPG, PNG, WebP, GIF, and BMP images with Freeform or 1:1, 4:3, 16:9, and 3:2 presets, exact X/Y offsets, and lossless PNG export in your browser.',
    detailedDescription: 'Trim outer margins and extract exact rectangular pixel regions from JPG, PNG, WebP, GIF, and BMP images using Freeform or aspect ratio presets, pixel width/height and X/Y offset controls, and lossless PNG export locally in your browser.',
    metaTitle: 'Crop Image Online – Exact Pixels, X/Y Offset & Ratios | Tooleora',
    metaDescription: 'Crop JPG, PNG, WebP, GIF, and BMP images with Freeform or 1:1, 4:3, 16:9, and 3:2 presets, exact X/Y offsets, and lossless PNG export in your browser.',
    icon: 'Crop',
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this online image cropper to remove unwanted background borders, frame square avatars, or isolate exact pixel coordinates from screenshots and photos. If you need to scale the cropped output to a specific display resolution or compress the lossless PNG afterward, pair this tool with our [Image Resizer](/tools/image-resizer), [Social Media Image Resizer](/tools/social-media-resizer), [Passport Photo Resizer](/tools/passport-photo-resizer), [Aspect Ratio Calculator](/tools/aspect-ratio-calculator), and [Image Compressor](/tools/image-compressor), or read our guide on [How to Resize an Image Without Losing Quality](/guides/how-to-resize-an-image-without-losing-quality).',
    howToUse: [
      {
        step: 1,
        title: 'Upload Your Image',
        description: 'Select a JPG, PNG, WebP, GIF, or BMP file from your device to load it into the visual crop workspace.',
      },
      {
        step: 2,
        title: 'Choose Freeform or an Aspect Ratio Preset',
        description: 'Select Freeform or click 1:1 Square, 4:3 Standard, 16:9 Wide, or 3:2 Photo to center a proportional crop box.',
      },
      {
        step: 3,
        title: 'Fine-Tune Crop Width, Height & X/Y Offsets',
        description: 'Enter exact pixel values for Crop Width (px), Crop Height (px), Offset X (Left), and Offset Y (Top) while checking the overlay.',
      },
      {
        step: 4,
        title: 'Click Crop & Download PNG',
        description: 'Click Crop & Download PNG to save your extracted selection as a lossless `{filename}-cropped.png` file.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Cropping a 1920 × 1080 Photo Into a Centered 1:1 Square',
      caption: 'Applying the 1:1 Square preset centers a 1080 × 1080 px box by shifting Offset X right by 420 pixels.',
      inputLabel: 'Original Image',
      inputValue: '1920 × 1080 px (16:9 Landscape)',
      inputDetail: 'Full HD frame with 840 px of excess horizontal width relative to height.',
      processLabel: '1:1 Square Crop Box',
      processDetail: 'Crop Width: 1080 px · Crop Height: 1080 px · Offset X: (1920 − 1080) ÷ 2 = 420 px · Offset Y: 0 px.',
      outputLabel: 'Cropped PNG Output',
      outputValue: 'photo-cropped.png (1080 × 1080 px)',
      outputDetail: 'Extracted at native 1:1 pixel sharpness with zero resampling.',
      metrics: [
        { label: 'Source Frame', value: '1920 × 1080 px', subtext: '16:9 widescreen input' },
        { label: 'Selected Preset', value: '1:1 Square', subtext: 'Centers largest square' },
        { label: 'X / Y Coordinates', value: 'X: 420 px, Y: 0 px', subtext: 'Top-left crop origin' },
        { label: 'Exported File', value: '1080 × 1080 PNG', subtext: 'Lossless photo-cropped.png' },
      ],
    },
    referenceTable: {
      heading: 'Crop Aspect Ratio Presets & Coordinate Controls Reference',
      caption: 'How each preset frames the source canvas and what each pixel coordinate input controls.',
      headers: ['Preset / Control', 'Ratio / Parameter', 'Framing & Clamping Behavior', 'Common Use Cases'],
      rows: [
        ['Freeform', 'Unconstrained `W × H`', 'Allows any custom width and height inside the source image bounds', 'Trimming browser chrome or uneven screenshot margins'],
        ['1:1 Square', '`1 : 1` (`Width = Height`)', 'Centers the largest square (`Math.min(imgW, imgH)`) on the canvas', 'Profile avatars, product thumbnails, and square feeds'],
        ['4:3 Standard', '`4 : 3` (`1.333:1`)', 'Fits and centers the largest 4:3 rectangle within the source frame', 'Tablet displays, presentation slides, and classic prints'],
        ['16:9 Wide', '`16 : 9` (`1.778:1`)', 'Fits and centers a widescreen frame inside taller photos', 'YouTube thumbnails, video stills, and hero banners'],
        ['3:2 Photo', '`3 : 2` (`1.500:1`)', 'Fits and centers a classic 35mm photography frame', '4 × 6 inch photo prints and editorial blog headers'],
        ['Offset X & Offset Y', 'Left (`X`) & Top (`Y`) px', 'Clamped from `0` up to `SourceDimension − CropDimension`', 'Positioning the crop box at an exact pixel origin'],
      ],
    },
    methodologySection: {
      heading: 'Sub-Grid Pixel Extraction, Boundary Clamping & PNG Export Caveats',
      intro: 'How canvas sub-region extraction works and important notes on cropping vs. resizing, coordinate boundaries, and lossless PNG file sizes.',
      items: [
        {
          title: 'Cropping Trims Pixels Without Rescaling (`ctx.drawImage` Sub-Grid)',
          body: 'Cropping extracts the exact rectangular sub-grid `(Offset X, Offset Y, Crop Width, Crop Height)` at `1:1` native pixel fidelity onto a new canvas of size `Crop Width × Crop Height`. It does **not** stretch or resize the remaining pixels—if you need a `1080 × 1080 px` cropped square scaled down to `400 × 400 px`, pass the cropped file through our Image Resizer afterward.',
        },
        {
          title: 'Source Boundary Clamping (`Offset + Size ≤ Source Dimension`)',
          body: 'All four numeric inputs are automatically clamped to valid image coordinates: `Crop Width` and `Crop Height` must be at least `1 px` and cannot exceed the source width or height, while `Offset X` and `Offset Y` are constrained so `Offset X + Crop Width ≤ Image Width` and `Offset Y + Crop Height ≤ Image Height`.',
        },
        {
          title: 'Lossless `.png` Export File Size Caveat',
          body: 'To prevent generational compression artifacts around newly cut edges and preserve any existing alpha transparency, the cropper always exports a lossless `image/png` file (`{name}-cropped.png`). When cropping a high-resolution photographic JPEG, the resulting lossless PNG can sometimes have a larger byte size than the lossy source JPEG—use our Image Compressor or PNG to JPG converter if you need a smaller JPEG/WebP file.',
        },
        {
          title: 'Local Browser Execution',
          body: 'All coordinate calculations, preview overlays, and PNG exports run locally in your browser without uploading images to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'How do Offset X (Left) and Offset Y (Top) work?',
        answer: 'Image coordinates start at `(0, 0)` in the top-left corner. Offset X measures how many pixels from the left edge the crop box begins, and Offset Y measures how many pixels down from the top edge it begins.',
      },
      {
        question: 'Why is my cropped PNG file larger in KB/MB than my original JPG photo?',
        answer: 'The cropper exports a lossless `.png` file so your cropped pixels suffer zero quality loss. Because PNG uses lossless compression whereas JPG uses lossy compression, photographic crops can weigh more in PNG format until compressed or converted to JPG/WebP.',
      },
      {
        question: 'Does choosing a ratio preset like 16:9 or 1:1 stretch my image?',
        answer: 'No. Selecting a ratio preset resizes and centers the selection box inside your existing image so only the pixels inside that proportional window are kept.',
      },
      {
        question: 'Are my photos uploaded to a server when cropping?',
        answer: 'No. Your image is decoded and cropped locally inside your browser using the HTML5 Canvas API.',
      },
    ],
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
    metaTitle: 'Rotate and Flip Image Online — Orientation & Mirror Tool | Tooleora',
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
    h1: 'Add Watermark',
    slug: 'add-watermark',
    category: 'image',
    description: 'Add custom copyright or brand text watermarks to JPG, PNG, WebP, GIF, and BMP images with 9-point placement, opacity, and PNG export in your browser.',
    detailedDescription: 'Stamp custom copyright notices, brand names, or attribution text onto JPG, PNG, WebP, GIF, and BMP images with adjustable font size, opacity, color, and 9-point grid placement locally in your browser.',
    metaTitle: 'Add Watermark Online – Custom Text, Opacity & 9 Grid | Tooleora',
    metaDescription: 'Add custom copyright or brand text watermarks to JPG, PNG, WebP, GIF, and BMP images with 9-point placement, opacity, and PNG export in your browser.',
    icon: 'Stamp',
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this online photo watermark tool to stamp copyright attribution, portfolio URLs, or "PROOF / DRAFT" labels onto photography and digital art before sharing online. Need to resize, crop, or compress the exported PNG before uploading to social media or client galleries? Pair this tool with our [Image Compressor](/tools/image-compressor), [Social Media Image Resizer](/tools/social-media-resizer), [Crop Image](/tools/crop-image), and [Image Resizer](/tools/image-resizer) inside [Image Tools](/category/image-tools), or read our [How to Compress Images Online Guide](/guides/how-to-compress-images-online).',
    howToUse: [
      {
        step: 1,
        title: 'Select Your Base Image',
        description: 'Upload a JPG, PNG, WebP, GIF, or BMP file from your device into the watermarking preview.',
      },
      {
        step: 2,
        title: 'Enter Your Watermark Text',
        description: 'Type your copyright notice, brand handle, or website URL into the Watermark Text input field.',
      },
      {
        step: 3,
        title: 'Adjust Font Size, Opacity & Color',
        description: 'Configure the Font Size and Opacity sliders and pick a preset or custom hex text color.',
      },
      {
        step: 4,
        title: 'Pick a 9-Point Anchor & Download PNG',
        description: 'Click one of the 9 grid placement positions and click Download Watermarked Image to save `{filename}-watermarked.png`.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Stamping "© Studio 2026" in the Bottom-Right Corner of a 2400 × 1600 px Photo',
      caption: 'Compositing a 36px white copyright label at 75% opacity onto a 2400 × 1600 px image at full native resolution.',
      inputLabel: 'Original Photograph',
      inputValue: 'portfolio-shot.jpg (2400 × 1600 px)',
      inputDetail: '3.84 MP landscape photograph prepared for client proofing.',
      processLabel: 'Canvas Text Compositing',
      processDetail: 'Text: "© Studio 2026" · Font Size: 36px · Opacity: 75% · Color: #ffffff · Anchor: Bottom Right.',
      outputLabel: 'Watermarked PNG Output',
      outputValue: 'portfolio-shot-watermarked.png (2400 × 1600 px)',
      outputDetail: 'Exported at full 2400 × 1600 px resolution with drop-shadow legibility.',
      metrics: [
        { label: 'Font Size Slider', value: '14px – 120px', subtext: '36px bold default' },
        { label: 'Opacity Range', value: '10% – 100%', subtext: '75% alpha default' },
        { label: 'Anchor Grid', value: '9 Positions', subtext: 'Top/Mid/Bottom × L/C/R' },
        { label: 'Export Format', value: 'Lossless PNG', subtext: '{name}-watermarked.png' },
      ],
    },
    referenceTable: {
      heading: 'Watermark Controls, Default Values & Placement Reference',
      caption: 'Summary of the typography, transparency, color, and 9-point coordinate anchor settings in the workspace.',
      headers: ['Control', 'Range / Options', 'Default Setting', 'Canvas Rendering Behavior'],
      rows: [
        ['Watermark Text', 'Any UTF-8 string (`©`, `@handle`, URL)', '`© Tooleora`', 'Rendered in bold sans-serif (`Inter, system-ui`) with subtle drop shadow'],
        ['Font Size', '`14px` to `120px`', '`36px`', 'Measured in native source canvas pixels (use `60–120px` on 4K photos)'],
        ['Opacity', '`10%` to `100%`', '`75%`', 'Sets `ctx.globalAlpha` (`0.10` to `1.00`) so background detail shows through'],
        ['Text Color', 'White (`#ffffff`), Black (`#000000`), Blue (`#2563eb`), or Custom Picker', 'White (`#ffffff`)', 'Applies solid fill paired with `rgba(0,0,0,0.35)` shadow for contrast'],
        ['9-Point Position Grid', '`Top/Mid/Bottom` × `Left/Center/Right`', '`Bottom Right`', 'Applies proportional edge padding (`max(20px, 3% of width/height)`)'],
      ],
    },
    methodologySection: {
      heading: 'Canvas Text Compositing, Visual Deterrence & File Size Caveats',
      intro: 'How watermarks are rendered onto the pixel grid and important caveats on cropping deterrence, font scaling, and lossless PNG output.',
      items: [
        {
          title: 'Native-Resolution Canvas Compositing & Drop-Shadow Contrast',
          body: 'The workspace draws your image onto an HTML5 Canvas at `100%` of its original pixel width and height, sets `ctx.globalAlpha` to your chosen opacity, and renders the text with a `4px` blur drop shadow (`rgba(0,0,0,0.35)`) so white or colored text stays legible over bright highlights.',
        },
        {
          title: 'Visual Attribution vs. Cropping or Cryptographic DRM',
          body: 'A visual watermark permanently flattens your text into the exported pixels as visible attribution, not cryptographic DRM or invisible steganography. Corner watermarks (`Bottom Right`, `Bottom Left`) keep the subject clean for portfolios, whereas placing a watermark across the **Center** of the subject provides stronger deterrence against simple edge cropping.',
        },
        {
          title: 'Lossless `.png` Export Size Caveat',
          body: 'To keep text edges razor-sharp without JPEG mosquito artifacts around letters, the tool exports `{filename}-watermarked.png`. Because lossless PNG encoding of a high-resolution photograph can produce a larger file than a compressed source JPEG, run the exported file through our Image Compressor if you need a compact JPG or WebP.',
        },
        {
          title: 'Local Browser Execution',
          body: 'All image rendering, text stamping, and PNG file generation happen locally in your browser without uploading photos to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Why does a 36px watermark look smaller on a 4000 × 3000 px camera photo than on a 1080 × 1080 px image?',
        answer: 'Font Size (`14px` to `120px`) is measured in actual image pixels so your photo is never downscaled. On high-megapixel 4K or 12 MP photos, slide the Font Size up toward `72px–120px` for proportional visibility.',
      },
      {
        question: 'Where should I position my watermark to prevent someone from cropping it out?',
        answer: 'Use Bottom Right or Bottom Center for unobtrusive brand attribution, or choose Center with `30%–50%` opacity when sharing unpurchased client proofs so the watermark overlaps the main subject.',
      },
      {
        question: 'Why is the watermarked image downloaded as a PNG file?',
        answer: 'Lossless PNG preserves crisp typography edges and any transparency present in the original image without introducing lossy compression ringing around the letters.',
      },
      {
        question: 'Are my photos uploaded to a server when adding a watermark?',
        answer: 'No. Your photo and watermark text are composited locally in your browser using the HTML5 Canvas API.',
      },
    ],
    relatedSlugs: ['image-compressor', 'social-media-resizer', 'crop-image', 'image-resizer'],
  },

  // 13. SOCIAL MEDIA RESIZER
  {
    id: 'social-media-resizer',
    name: 'Social Media Image Resizer',
    slug: 'social-media-resizer',
    category: 'image',
    h1: 'Social Media Image Resizer – Presets & Fit/Cover',
    description: 'Resize photos for Instagram, Facebook, YouTube, LinkedIn, and X/Twitter or custom sizes (50–5,000 px) with Cover or Fit padding locally in your browser.',
    detailedDescription: 'Resize and frame photos for Instagram, Facebook, YouTube, LinkedIn, and X/Twitter feeds, stories, and thumbnails—or custom dimensions from 50 to 5,000 px—using Cover (Fill) or Fit (Pad) mode locally in your browser without server uploads.',
    metaTitle: 'Social Media Image Resizer – Presets & Fit/Cover | Tooleora',
    metaDescription: 'Resize photos for Instagram, Facebook, YouTube, LinkedIn, and X/Twitter or custom sizes (50–5,000 px) with Cover or Fit padding locally in your browser.',
    icon: 'Share2',
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this browser-based social media photo resizer to fit landscape, portrait, or square graphics into exact platform aspect ratios without stretching your subject. For freeform crop boxes, multi-format exports (PNG/WebP), or file-size reduction after resizing, pair this tool with our [Image Resizer](/tools/image-resizer), [Crop Image](/tools/crop-image), [Aspect Ratio Calculator](/tools/aspect-ratio-calculator), and [Image Compressor](/tools/image-compressor), or read our guide on [How to Resize an Image Without Losing Quality](/guides/how-to-resize-an-image-without-losing-quality).',
    howToUse: [
      {
        step: 1,
        title: 'Select Your Image File',
        description: 'Drop a JPG, PNG, WebP, GIF, or BMP photo into the browser workspace.',
      },
      {
        step: 2,
        title: 'Pick a Platform Preset or Custom Size',
        description: 'Choose one of the 8 social platform presets or enter custom Width and Height dimensions (50 to 5,000 px).',
      },
      {
        step: 3,
        title: 'Select Cover (Fill) or Fit (Pad) Framing',
        description: 'Choose Cover (Fill) for an edge-to-edge center crop, or select Fit (Pad) and pick White, Black, or a custom hex background color.',
      },
      {
        step: 4,
        title: 'Preview & Download Resized JPEG',
        description: 'Inspect the live canvas preview and click Download Resized Image to save `{filename}-{W}x{H}.jpg`.',
      },
    ],
    visualExample: {
      title: 'Worked Example: 1600 × 1200 px Photo Into 1080 × 1080 px Fit (Pad)',
      caption: 'How a 4:3 landscape photo is fitted inside a 1:1 Instagram square canvas without cropping off the left and right edges.',
      inputLabel: 'Original Landscape Photo',
      inputValue: 'event-recap.jpg (1600 × 1200 px)',
      inputDetail: '4:3 aspect ratio photo loaded in browser memory.',
      processLabel: 'Fit (Pad, #ffffff) Scaling',
      processDetail: 'Scales width to 1080 px and height proportionally to (1200 ÷ 1600) × 1080 = 810 px, centering with 135 px top/bottom white bars.',
      outputLabel: 'Exported Social JPEG',
      outputValue: 'event-recap-1080x1080.jpg (1080 × 1080 px)',
      outputDetail: 'Exported at 92% JPEG quality with zero side cropping.',
      metrics: [
        { label: 'Source Photo', value: '1600 × 1200 px', subtext: '4:3 landscape input' },
        { label: 'Scaled Subject', value: '1080 × 810 px', subtext: 'Fit (Pad) inside 1080×1080' },
        { label: 'Padding Bars', value: '135 px Top/Bottom', subtext: 'Filled with #ffffff' },
        { label: 'Export Format', value: '92% Quality JPG', subtext: '{filename}-1080x1080.jpg' },
      ],
    },
    referenceTable: {
      heading: 'Built-In Social Media Dimension Presets Reference',
      caption: 'All 8 platform presets included in the dropdown menu, along with their pixel dimensions and aspect ratios.',
      headers: ['Platform Preset', 'Pixel Dimensions (W × H)', 'Aspect Ratio', 'Primary Feed / Placement'],
      rows: [
        ['Instagram Square Post', '1080 × 1080 px', '1:1', 'Standard square grid and carousel posts'],
        ['Instagram Portrait Post', '1080 × 1350 px', '4:5', 'Maximum vertical feed height on Instagram mobile'],
        ['Instagram Landscape Post', '1080 × 566 px', '1.91:1', 'Wide horizontal feed photos and shared banners'],
        ['Instagram Story / Reel', '1080 × 1920 px', '9:16', 'Full-screen vertical Stories, Reels, TikTok, and Shorts covers'],
        ['Facebook Feed Post', '1200 × 630 px', '1.91:1', 'Shared link previews and timeline image posts'],
        ['YouTube Video Thumbnail', '1280 × 720 px', '16:9', 'HD video cover thumbnails and widescreen previews'],
        ['LinkedIn Shared Post', '1200 × 627 px', '1.91:1', 'Company updates, article cards, and feed graphics'],
        ['X / Twitter Feed Post', '1200 × 675 px', '16:9', 'Single-image timeline posts and summary cards'],
      ],
    },
    methodologySection: {
      heading: 'Cover vs. Fit Framing, Export Rules & Limitations',
      intro: 'How proportional scaling works on the HTML5 canvas and what to keep in mind regarding JPEG compression and platform re-encoding.',
      items: [
        {
          title: 'Cover (Fill) vs. Fit (Pad) Scaling Math',
          body: '**Cover (Fill)** scales the image by `Math.max(targetW / srcW, targetH / srcH)` so the canvas is completely covered from edge to edge, trimming excess overflow equally from the center. **Fit (Pad)** scales by `Math.min(targetW / srcW, targetH / srcH)` so 100% of the original photo remains visible, filling the remaining letterbox or pillarbox bars with your selected hex color.',
        },
        {
          title: '92% JPEG Export & Transparency Flattening',
          body: 'Resized images are exported via `canvas.toBlob("image/jpeg", 0.92)` as `{filename}-{W}x{H}.jpg`. Because the JPEG format does not support alpha transparency and applies lossy compression, transparent regions in PNG or WebP uploads are flattened onto the canvas background color (`#ffffff` in Cover mode or your chosen padding color in Fit mode).',
        },
        {
          title: 'Platform Re-Compression & Safe Zones',
          body: 'Social networks re-encode uploaded JPEGs and may crop edges slightly on mobile vs. desktop previews (for example, 9:16 Reels covers cropped to 4:5 in the main feed grid). Keep key text and logos away from the outer 10% border of your frame.',
        },
        {
          title: 'Local Browser Canvas Processing',
          body: 'All image decoding, proportional scaling, padding, and JPEG encoding run locally in your browser via the HTML5 Canvas API without uploading photos to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'When should I choose Fit (Pad) instead of Cover (Fill)?',
        answer: 'Choose Fit (Pad) when your photo has a different aspect ratio than the target preset (such as a wide 16:9 or 4:3 group photo going into a 1:1 square post) and you cannot afford to crop out people or text near the edges. Choose Cover (Fill) when you want a full-bleed image with no background bars.',
      },
      {
        question: 'Can I enter custom pixel dimensions outside the 8 platform presets?',
        answer: 'Yes. Typing any width or height between 50 px and 5,000 px into the Width (px) and Height (px) inputs automatically switches the preset selector to Custom Dimensions while keeping Cover and Fit modes active.',
      },
      {
        question: 'Why does downloading produce a .jpg file even if I upload a PNG?',
        answer: 'The tool exports a standardized 92% quality JPEG (`image/jpeg`) optimized for fast social media uploads. If you need to preserve a transparent PNG or WebP background while resizing, use our [Image Resizer](/tools/image-resizer) instead.',
      },
      {
        question: 'Are my photos uploaded to a server when I resize them?',
        answer: 'No. Your image is rendered on an in-memory HTML5 `<canvas>` inside your browser tab and never leaves your device.',
      },
    ],
    relatedSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator', 'image-compressor'],
  },

  // 14. PERCENTAGE CALCULATOR
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: 'percentage-calculator',
    category: 'student',
    h1: 'Percentage Calculator',
    description: 'Calculate X% of Y, find what percentage X is of Y, or compute directional percentage increase and decrease locally in your browser.',
    detailedDescription: 'Calculate X% of any number Y, find what percentage a part X represents of a whole Y, or compute directional percentage increase and decrease locally in your browser with no sign-up required.',
    metaTitle: 'Percentage Calculator – % of Y, Share & % Change | Tooleora',
    metaDescription: 'Calculate X% of Y, find what percentage X is of Y, or compute directional percentage increase and decrease locally in your browser.',
    icon: 'Percent',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this three-mode percentage calculator online for retail discounts, sales tax, exam score shares, and period-over-period growth checks. For specialized step-by-step workflows, pair this tool with our [Percentage Increase Calculator](/tools/percentage-increase-calculator), [Percentage Decrease Calculator](/tools/percentage-decrease-calculator), [Marks Percentage Calculator](/tools/marks-percentage-calculator), and [Ratio Calculator](/tools/ratio-calculator) in [Student & Academic Tools](/category/student-tools), or read our [How to Calculate GPA and CGPA Guide](/guides/how-to-calculate-gpa-and-cgpa).',
    howToUse: [
      {
        step: 1,
        title: 'Select One of the 3 Percentage Tabs',
        description: 'Choose What is X% of Y?, X is what % of Y?, or % Increase / Decrease at the top of the workspace.',
      },
      {
        step: 2,
        title: 'Enter Your Values',
        description: 'Type your numbers into the two input fields for your selected mode (integers, decimals, and negative numbers are supported).',
      },
      {
        step: 3,
        title: 'Review the Live Result & Difference',
        description: 'Read the calculated answer and formula summary, plus the raw numeric difference in % Increase / Decrease mode.',
      },
      {
        step: 4,
        title: 'Copy Result or Clear Inputs',
        description: 'Click Copy Result to copy the output to your clipboard, or click Clear to reset the active tab.',
      },
    ],
    visualExample: {
      title: 'Worked Examples: All Three Percentage Modes Side by Side',
      caption: 'Solving part-of-whole, percentage share, and directional change with the default workspace inputs.',
      inputLabel: 'Inputs Across 3 Tabs',
      inputValue: 'Mode 1: 20% of 150 | Mode 2: 45 of 180 | Mode 3: 120 → 150',
      inputDetail: 'Part-of-whole (Mode 1), percentage share (Mode 2), and directional change (Mode 3).',
      processLabel: 'Mode Formulas',
      processDetail: 'M1: (20 ÷ 100) × 150 = 30 · M2: (45 ÷ 180) × 100 = 25% · M3: ((150 − 120) ÷ 120) × 100 = +25.00% (+30).',
      outputLabel: 'Calculated Outputs',
      outputValue: '30  |  25%  |  +25.00% Increase (+30)',
      outputDetail: 'Reversing Mode 3 from 150 → 120 yields −20.00% (−30) because the starting baseline is 150.',
      metrics: [
        { label: 'What is X% of Y?', value: '20% of 150 = 30', subtext: '(20 ÷ 100) × 150' },
        { label: 'X is What % of Y?', value: '45 of 180 = 25%', subtext: '(45 ÷ 180) × 100' },
        { label: '% Increase / Decrease', value: '120 → 150 = +25.00%', subtext: '+30 numeric difference' },
        { label: 'Reverse Direction', value: '150 → 120 = -20.00%', subtext: 'Asymmetric baseline' },
      ],
      svgPath: '/images/percentage-calculator/percentage-calculator-modes.svg',
      svgAlt: 'Diagram comparing the three percentage calculation modes: X% of Y, X is what % of Y, and Percentage Change from X to Y',
    },
    referenceTable: {
      heading: 'Three Percentage Calculation Modes & Formula Reference',
      caption: 'Which tab to select, its exact mathematical formula, rounding precision, and typical use case.',
      headers: ['Calculator Tab', 'Mathematical Formula', 'Output Precision', 'Common Use Cases'],
      rows: [
        ['What is X% of Y?', '`(X ÷ 100) × Y`', 'Up to `4` decimal places', 'Sales tax, restaurant tips, commission payouts, and discount amounts'],
        ['X is what % of Y?', '`(X ÷ Y) × 100`', 'Up to `2` decimal places (`%`)', 'Exam score share, budget allocation, and completion rate'],
        ['% Increase / Decrease', '`((Final − Initial) ÷ Initial) × 100`', 'Up to `2` decimal places (`%`) + raw difference', 'Price changes, revenue growth, and metric drops over time'],
      ],
    },
    methodologySection: {
      heading: 'Asymmetric Percentage Change, Rounding & Edge Cases',
      intro: 'Why forward and reverse percentage changes differ, how zero denominators are guarded, and how negative or decimal inputs behave.',
      items: [
        {
          title: 'Asymmetric Directional Percentage Change (`120 → 150` vs. `150 → 120`)',
          body: 'Directional percentage change always divides the difference (`Final − Initial`) by the starting **Initial Value**. Moving from `120` to `150` (`+30`) divides by `120` to yield `+25.00%`, whereas reversing from `150` back to `120` (`−30`) divides by the higher baseline `150` to yield `−20.00%`.',
        },
        {
          title: 'Zero-Denominator Safe `0%` Fallback',
          body: 'Dividing by zero is mathematically undefined. When **Total / Whole (Y)** is `0` in the second tab or **Initial Value (From)** is `0` in the third tab, the calculator safely returns `0%` instead of `Infinity` or `NaN`.',
        },
        {
          title: 'Decimals, Negative Values & Rounding Precision',
          body: 'All input fields accept floating-point decimals and negative numbers. Part-of-whole results round up to `4` decimal places (`parseFloat(res.toFixed(4))`) to preserve exact cents, while percentage shares and directional changes round up to `2` decimal places.',
        },
        {
          title: 'Local Browser Calculation',
          body: 'All calculations execute immediately in your browser using client-side JavaScript without transmitting numbers to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Which tab should I use to find a sale discount or tip amount?',
        answer: 'Select What is X% of Y?, enter the discount or tip percentage in X, and enter the pre-tax bill or sticker price in Y to get the exact dollar amount.',
      },
      {
        question: 'How do I find the original price before a percentage markup or discount was applied?',
        answer: 'Taking X% of the final price will not reverse a markup or discount because the baseline changed. Divide the final price by `1 + (P ÷ 100)` to undo a P% markup, or divide by `1 − (P ÷ 100)` to undo a P% discount.',
      },
      {
        question: 'Can I enter decimal percentages like 7.25% or values above 100%?',
        answer: 'Yes. You can enter fractional rates such as `7.25` for sales tax or values above `100` (such as `250%`) to calculate multiples of a base number.',
      },
      {
        question: 'Are my percentage calculations sent to an external server?',
        answer: 'No. Every calculation updates live inside your browser tab with zero network requests.',
      },
    ],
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
    relatedSlugs: ['date-difference-calculator', 'timestamp-converter', 'study-timer', 'pomodoro-timer'],
  },

  // 16. GPA CALCULATOR
  {
    id: 'gpa-calculator',
    name: 'GPA Calculator',
    h1: 'College GPA Calculator (Semester & Cumulative)',
    slug: 'gpa-calculator',
    category: 'student',
    description: 'Calculate credit-weighted semester GPA and cumulative CGPA on Standard 4.0, Honors 4.33, and Weighted 5.0 grading scales.',
    detailedDescription: 'Compute your credit-weighted semester GPA and optional cumulative CGPA across Standard 4.0, Honors 4.33, and 5.0 weighted grading scales directly in your browser with no sign-up required. Enter your courses, credit hours, and letter grades—plus optional prior credits and GPA—for instant two-decimal transcript results.',
    metaTitle: 'College GPA Calculator – Semester & Cumulative GPA | Tooleora',
    metaDescription: 'Calculate credit-weighted semester GPA and cumulative CGPA on 4.0, 4.33, or 5.0 scales. Add courses, credit hours, and prior GPA locally in your browser.',
    icon: 'GraduationCap',
    isFeatured: true,
    isPopular: true,
    badge: 'Academic',
    usageGuide: 'Use this semester GPA calculator with credit hours to evaluate a single academic term or combine current coursework with prior completed credits. Add or remove rows in **Current Semester Courses**, switch between the **4.0**, **4.33**, and **5.0** grading scales at any time, and optionally fill in **Prior Academic History** to see how your current term shifts your overall cumulative standing. Need to combine multiple completed term GPAs, calculate weighted syllabus assignments, or convert raw exam scores? Use our [CGPA Calculator](/tools/cgpa-calculator), [Grade Calculator](/tools/grade-calculator), [Marks Percentage Calculator](/tools/marks-percentage-calculator), [Percentage Calculator](/tools/percentage-calculator), or read our [How to Calculate GPA and CGPA](/guides/how-to-calculate-gpa-and-cgpa) guide.',
    howToUse: [
      {
        step: 1,
        title: 'Choose 4.0, 4.33, or 5.0 Scale',
        description: 'Choose the Standard 4.0 Scale, Honors 4.33 Scale, or 5.0 Scale (Weighted/High School) at the top of the workspace.',
      },
      {
        step: 2,
        title: 'Enter Courses, Credit Hours & Grades',
        description: 'Enter course titles, credit hours (0.5 to 12 in 0.5 steps), and letter grades (A+ through F) for each class.',
      },
      {
        step: 3,
        title: 'Add Prior Credits & GPA (Optional)',
        description: 'Optionally enter prior completed credits and prior cumulative GPA to calculate your overall cumulative CGPA.',
      },
      {
        step: 4,
        title: 'Review Semester & Cumulative GPA',
        description: 'Review your semester GPA, total quality points, and cumulative CGPA rounded to two decimal places.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Credit-Weighted Semester GPA & Cumulative CGPA (4.0 Scale)',
      caption: 'Each course\'s credit hours are multiplied by its letter grade point value to compute quality points before dividing by total credits.',
      inputLabel: '4 Semester Courses (14 Credits)',
      inputValue: 'Calc I (4cr, A=4.0 → 16.0) · CS 101 (3cr, A-=3.7 → 11.1) · Physics (4cr, B+=3.3 → 13.2) · Writing (3cr, A=4.0 → 12.0)',
      inputDetail: 'Total Semester Credits = 4 + 3 + 4 + 3 = 14 credit hours · Prior History: 30 credits at 3.50 GPA (105.0 pts).',
      processLabel: 'Weighted GPA Math',
      processDetail: 'Semester: (16.0 + 11.1 + 13.2 + 12.0) = 52.3 pts ÷ 14 cr = 3.74 · Cumulative: (105.0 + 52.3) ÷ (30 + 14) = 157.3 ÷ 44 cr.',
      outputLabel: 'Semester & Cumulative Result',
      outputValue: '3.74 Semester GPA  |  3.58 Cumulative CGPA',
      outputDetail: '52.3 semester quality points across 14 credits · 157.3 cumulative quality points across 44 total credits.',
      metrics: [
        { label: 'Semester Quality Pts', value: '52.3 Points', subtext: '16.0 + 11.1 + 13.2 + 12.0' },
        { label: 'Semester GPA (14 cr)', value: '3.74 / 4.00', subtext: '52.3 pts ÷ 14 credits' },
        { label: 'Prior History (30 cr)', value: '105.0 Points', subtext: '30 credits × 3.50 GPA' },
        { label: 'Cumulative CGPA (44 cr)', value: '3.58 / 4.00', subtext: '157.3 pts ÷ 44 total credits' },
      ],
    },
    referenceTable: {
      heading: 'Letter Grade to Grade Point Reference Table (4.0, 4.33 & 5.0 Scales)',
      intro: 'Quality points assigned per credit hour across the Standard 4.0, Honors 4.33, and 5.0 weighted grading scales:',
      headers: ['Letter Grade', 'Standard 4.0 Scale', 'Honors 4.33 Scale', 'Weighted 5.0 Scale', 'Typical Course % Range (Estimate)'],
      rows: [
        ['A+', '4.00', '4.33', '5.00', '97% – 100%'],
        ['A', '4.00', '4.00', '5.00', '93% – 96.9%'],
        ['A-', '3.70', '3.67', '4.70', '90% – 92.9%'],
        ['B+', '3.30', '3.33', '4.30', '87% – 89.9%'],
        ['B', '3.00', '3.00', '4.00', '83% – 86.9%'],
        ['B-', '2.70', '2.67', '3.70', '80% – 82.9%'],
        ['C+', '2.30', '2.33', '3.30', '77% – 79.9%'],
        ['C', '2.00', '2.00', '3.00', '73% – 76.9%'],
        ['C-', '1.70', '1.67', '2.70', '70% – 72.9%'],
        ['D+ / D', '1.30 / 1.00', '1.33 / 1.00', '2.30 / 2.00', '60% – 69.9%'],
        ['F', '0.00', '0.00', '0.00', 'Below 60%'],
      ],
    },
    methodologySection: {
      heading: 'Formulas, Credit-Hour Weighting & Transcript Limitations',
      intro: 'Understanding how credit hours weight your semester and cumulative GPA helps avoid common transcript calculation mistakes:',
      items: [
        {
          title: 'Semester GPA Formula & Credit-Hour Weighting',
          body: 'Semester GPA is calculated as **Semester GPA = ∑(Course Credits × Grade Points) ÷ Total Credits**. Because quality points are multiplied by credit hours, a 4-credit lab or lecture carries twice the GPA weight of a 2-credit seminar.',
        },
        {
          title: 'Cumulative CGPA Formula with Prior Credits',
          body: 'When combining prior coursework with your current term, **Cumulative CGPA = (Prior Credits × Prior GPA + Current Semester Quality Points) ÷ (Prior Credits + Current Credits)**. This credit-weighted formula is more accurate than a simple unweighted average of semester GPAs whenever credit loads differ between semesters.',
        },
        {
          title: 'Choosing Between GPA, CGPA & Weighted Grade Calculators',
          body: 'Use this calculator to compute a single term\'s GPA from individual course letter grades and credit hours. If you already know your semester GPAs across multiple terms (or use a 10.0 scale), use the [CGPA Calculator](/tools/cgpa-calculator). To calculate weighted syllabus categories and required final exam scores inside one class, use the [Grade Calculator](/tools/grade-calculator).',
        },
        {
          title: 'Limitations, Edge Cases & Registrar Policies',
          body: 'Grading scales, plus/minus point assignments (such as 3.7 vs. 3.67 for A-), Pass/No Pass (P/NP), withdrawal (W) grades, and repeated-course grade forgiveness policies vary by university and registrar. Letter-grade-to-percentage ranges shown in the table above are reference estimates only, not official transcript conversions.',
        },
      ],
      privacyNote: 'Your current course rows are stored locally in your browser\'s localStorage under the key toolora_gpa_courses so your draft persists across page refreshes without sending data to any server.',
    },
    faq: [
      {
        question: 'What is the difference between semester GPA and cumulative GPA?',
        answer: 'Semester GPA measures your credit-weighted grade point average for a single academic term using only the courses taken in that term. Cumulative GPA (CGPA) combines total quality points from all completed semesters and divides by your total cumulative credit hours across your entire academic career.',
      },
      {
        question: 'Why does cumulative CGPA differ from a simple average of semester GPAs?',
        answer: 'A simple average treats every semester equally regardless of credit load. If you earned a 3.50 GPA across 30 prior credits and a 3.74 GPA across 14 current credits, the 30-credit block carries more than twice the weight of the 14-credit term, resulting in a 3.58 cumulative CGPA rather than an unweighted 3.62 average.',
      },
      {
        question: 'How do credit hours affect my GPA impact?',
        answer: 'Each course contributes (Credit Hours × Grade Points) to your total quality points. Earning an A (4.0) or F (0.0) in a 4-credit course shifts your semester GPA four times as much as the same grade in a 1-credit lab.',
      },
      {
        question: 'Do my grades and course entries stay local in my browser?',
        answer: 'Yes. All GPA and CGPA calculations run client-side in your browser, and your current course table is saved locally in your browser\'s localStorage (key: toolora_gpa_courses) on your device. Clicking the Reset button restores the default sample courses immediately.',
      },
    ],
    lastModified: '2026-12-08',
    relatedSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator', 'percentage-calculator'],
  },

  // 17. WORD COUNTER
  {
    id: 'word-counter',
    name: 'Word Counter',
    h1: 'Word Counter Online',
    slug: 'word-counter',
    category: 'utility',
    description: 'Count words, characters, sentences, and paragraphs in real time with reading/speaking speed controls, Flesch readability, word goals, and .txt import/export.',
    detailedDescription: 'Count words, characters (with and without spaces), sentences, and paragraphs in real time while tracking essay word goals, Flesch Reading Ease, reading/speaking durations, and top word frequency locally in your browser with no login required.',
    metaTitle: 'Word Counter Online – Words, Characters, Readability & Goals | Tooleora',
    metaDescription: 'Count words, characters, sentences, and paragraphs in real time with reading/speaking speed controls, Flesch readability, word goals, and .txt import/export.',
    icon: 'AlignLeft',
    isPopular: true,
    badge: 'Essential',
    lastModified: '2026-12-09',
    usageGuide: 'Use this word counter online free to check essay length, monitor platform character limits, and audit keyword density before publishing. Need UTF-8 byte counts, dedicated sentence-length checks, side-by-side WPM comparisons, or whitespace cleanup? Pair this editor with our [Character Counter](/tools/character-counter), [Sentence Counter](/tools/sentence-counter), [Reading Time Calculator](/tools/reading-time-calculator), [Text Cleaner](/tools/text-cleaner), and [Remove Duplicate Lines](/tools/remove-duplicate-lines) inside [Text & Utility Tools](/category/utility-tools) and [Student & Academic Tools](/category/student-tools).',
    howToUse: [
      {
        step: 1,
        title: 'Type, Paste, or Import a .TXT File',
        description: 'Enter text directly into the editor, click Load Sample Text, or click Import .txt to open a plain text file.',
      },
      {
        step: 2,
        title: 'Review Live Word, Character & Structure Counts',
        description: 'Check real-time cards for Words, Characters, No Spaces, Sentences, Paragraphs, Read Time, and Speaking Pace.',
      },
      {
        step: 3,
        title: 'Set Word Goals, Limits & WPM Pacing',
        description: 'Use the bottom drawers to set a Target Word Goal or Character Limit and customize Reading or Speaking WPM sliders.',
      },
      {
        step: 4,
        title: 'Audit Word Frequency, Autosave, or Export',
        description: 'Inspect Word Frequency & Density, toggle Autosave Draft in your browser, or click Copy Text / Export .txt.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Tokenizing a 10-Word, 74-Character Sample Paragraph',
      caption: 'How whitespace tokenization, character length, pacing defaults, and Flesch Reading Ease evaluate a two-sentence paragraph.',
      inputLabel: 'Sample Paragraph',
      inputValue: '"Well-structured essays don\'t waste words. Every clear sentence adds value!"',
      inputDetail: '1 paragraph containing 1 hyphenated compound ("Well-structured") and 1 contraction ("don\'t").',
      processLabel: 'Counting & Readability Evaluation',
      processDetail: '10 whitespace tokens · 74 total chars (65 without 9 spaces) · 2 sentences · Flesch Reading Ease ≈ 60.7.',
      outputLabel: 'Live Counter Metrics',
      outputValue: '10 Words · 74 Characters · 65 No Spaces · 2 Sentences',
      outputDetail: '1 Paragraph · Read Time (225 WPM): 0m 3s · Speaking Pace (130 WPM): 0m 5s · Readability: 60.7 (Standard).',
      metrics: [
        { label: 'Words (Whitespace)', value: '10 Words', subtext: 'Hyphen & contraction = 1 each' },
        { label: 'Characters (Total)', value: '74 Chars', subtext: 'Includes 9 spaces' },
        { label: 'No Spaces', value: '65 Chars', subtext: 'Visible letters & punctuation' },
        { label: 'Read / Speech Time', value: '0m 3s / 0m 5s', subtext: 'At 225 WPM & 130 WPM defaults' },
      ],
      svgPath: '/images/word-counter/how-word-counting-works.svg',
      svgAlt: 'Diagram illustrating how Tooleora Word Counter tokenizes words, contractions, hyphenated compounds, characters, and sentences',
    },
    referenceTable: {
      heading: 'Counter Metrics, Pacing Defaults & Goal Presets Reference',
      caption: 'Summary of how each live metric and drawer control is evaluated in the workspace.',
      headers: ['Metric / Control', 'Default / Presets', 'Counting Rule or Formula', 'Typical Use Case'],
      rows: [
        ['Words', 'Live integer tally', 'Whitespace tokenization (`trimmed.split(/\\s+/).filter(Boolean)`)', 'Academic essays, blog posts, and grant proposals'],
        ['Characters / No Spaces', 'Preset limits: `160`, `280`, `500`, `1000`', '`text.length` (with spaces) vs. `text.replace(/\\s+/g, "").length`', 'SMS, X/Twitter posts, meta descriptions, and bios'],
        ['Read & Speaking Time', '`225 WPM` read (`100–450`) · `130 WPM` speech (`90–220`)', '`Math.ceil((words ÷ WPM) × 60)` formatted as `Xm Ys`', 'Article reading badges and keynote speech timing'],
        ['Flesch Reading Ease', 'Evaluated at `10+` words & `1+` sentence', '`206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words)`', 'Checking prose accessibility (`60–70` = Standard 8th–9th grade)'],
        ['Word Goals & Frequency', 'Goal presets: `250w`, `500w`, `750w`, `1000w`, `2000w`', 'Progress `%` toward goal + unique word counts & `%` density', 'Hitting assignment word targets and avoiding repetition'],
      ],
    },
    methodologySection: {
      heading: 'Tokenization Rules, Readability Math, Limitations & Privacy',
      intro: 'Why word counts can vary slightly across editors, how Flesch readability and file imports work, and how local browser autosave protects your draft.',
      items: [
        {
          title: 'Whitespace Tokenization vs. MS Word, Google Docs & Space-Less Scripts',
          body: 'Because the counter splits trimmed text on contiguous whitespace, hyphenated compounds (`peer-reviewed`) and contractions (`don\'t`) count as single tokens. Counts can differ slightly from Microsoft Word or Google Docs when text contains unspaced em-dashes (`word—word`) or slash-separated terms. Languages written without spaces between words (such as Chinese, Japanese, or Thai) are counted by whitespace blocks rather than dictionary segmentation.',
        },
        {
          title: 'Sentences, Paragraphs & Flesch Reading Ease Threshold',
          body: 'Sentences are split on terminal punctuation (`.`, `!`, `?`), and paragraphs count non-empty line blocks separated by line breaks. Once your draft contains at least `10` words and `1` sentence, the Flesch Reading Ease score (`0–100`) updates live using English vowel-cluster syllable estimation.',
        },
        {
          title: 'Plain .TXT File Import (Up to 5 MB) & Editorial Scope',
          body: '**Import .txt** loads plain UTF-8 `.txt` files up to `5 MB` via the browser `FileReader` API (for `.docx` or `.pdf` files, copy and paste your text into the editor). This tool measures length, pacing, frequency, and readability only—it does not perform grammar checking, spell checking, plagiarism scanning, or AI authorship detection.',
        },
        {
          title: 'Local Browser Execution & Optional Autosave',
          body: 'All text counting and frequency analysis run locally in your browser without server uploads. When you toggle **Autosave Draft** on, your draft is saved only in your browser\'s local storage on your device and is removed immediately when you click **Clear Text** or **Erase Draft**.',
        },
      ],
    },
    faq: [
      {
        question: 'Why does my word count differ by a few words from Microsoft Word or Google Docs?',
        answer: 'Different editors apply slightly different rules to hyphenated words, slashes (`and/or`), and unspaced em-dashes (`first—second`). Splitting strictly on whitespace treats any unbroken sequence of characters as one word token.',
      },
      {
        question: 'How does the Word Frequency & Density drawer work?',
        answer: 'It lists every unique word in your draft along with its occurrence count and percentage share of total words. You can toggle Exclude common stop words (`the`, `and`, `is`) to focus on your core topic keywords.',
      },
      {
        question: 'What Flesch Reading Ease score should I target?',
        answer: 'Aim for `60 to 70` (Standard, 8th–9th grade level) for general web articles, blog posts, and business writing. Scores above `80` suit conversational prose, while scores below `50` are typical of dense academic, technical, or legal documents.',
      },
      {
        question: 'Is my pasted essay or imported .txt file uploaded to any server?',
        answer: 'No. Every word count, readability score, and `.txt` file import/export executes locally in your browser.',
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
    h1: 'Character Counter – Count Characters, Bytes & Limits',
    description: 'Count characters with and without spaces, words, lines, and UTF-8 bytes online. Check limits for X, SEO tags, Instagram, LinkedIn, and SMS in your browser.',
    detailedDescription: 'Count characters with and without spaces, words, lines, and UTF-8 byte size in real time while checking your text against custom or preset character limits locally in your browser with no sign-up required.',
    metaTitle: 'Character Counter – Count Characters, Bytes & Limits | Tooleora',
    metaDescription: 'Count characters with and without spaces, words, lines, and UTF-8 bytes online. Check limits for X, SEO tags, Instagram, LinkedIn, and SMS in your browser.',
    icon: 'Type',
    badge: 'Popular',
    lastModified: '2026-12-08',
    usageGuide: 'Use this online character counter and character limit checker to audit social posts, search snippets, SMS messages, and database strings as you type. Toggle the limit gauge to monitor remaining capacity, apply one-click case or whitespace formatting below the editor, or switch to our [Word Counter](/tools/word-counter), [Sentence Counter](/tools/sentence-counter), [Reading Time Calculator](/tools/reading-time-calculator), and [Text Cleaner](/tools/text-cleaner) inside [Text & Utility Tools](/category/utility-tools) and [Student & Academic Tools](/category/student-tools).',
    howToUse: [
      {
        step: 1,
        title: 'Type or Paste Your Text',
        description: 'Type or paste your text into the editor to calculate character, word, line, and byte counts live.',
      },
      {
        step: 2,
        title: 'Select a Limit Preset or Custom Ceiling',
        description: 'Select a character limit preset (X / Twitter 280, SMS 160, SEO Title 60, Meta Description 160, Instagram Bio 150, or LinkedIn Post 3000) or enter a custom limit (1 to 100,000).',
      },
      {
        step: 3,
        title: 'Apply Case or Whitespace Formatting',
        description: 'Optionally apply UPPERCASE, lowercase, Title Case, or Clean Spaces to adjust formatting.',
      },
      {
        step: 4,
        title: 'Copy Text or Clear the Editor',
        description: 'Click Copy Text to copy the text or Clear to reset the editor.',
      },
    ],
    visualExample: {
      title: 'Worked Example: 111-Character Sample Against the 280-Character Limit',
      caption: 'Exact character, word, space, and UTF-8 byte breakdown for the default sample sentence against a 280-character ceiling.',
      inputLabel: 'Default Sample Sentence',
      inputValue: '"Simple, fast, free tools for everyday tasks. Designed to run completely client-side in your modern web browser."',
      inputDetail: '1 line containing 17 words and 16 spaces (111 total characters).',
      processLabel: 'Character, Space & Byte Audit',
      processDetail: '111 total characters − 16 spaces = 95 characters without spaces · 111 UTF-8 bytes · 280 limit − 111 = 169 remaining.',
      outputLabel: 'Live Counter & Limit Output',
      outputValue: '111 / 280 Characters (169 Characters Remaining)',
      outputDetail: 'No Spaces: 95 · Words: 17 · Lines: 1 · Size (Bytes): 111.',
      metrics: [
        { label: 'Total Characters', value: '111 Chars', subtext: '95 chars + 16 spaces' },
        { label: 'No Spaces & Words', value: '95 Chars · 17 Words', subtext: '1 line in editor' },
        { label: 'UTF-8 Byte Size', value: '111 Bytes', subtext: '1 byte per ASCII char' },
        { label: '280-Char Limit Bar', value: '169 Remaining', subtext: '39.6% of 280 limit used' },
      ],
    },
    referenceTable: {
      heading: 'Platform & SEO Character Limit Reference Table',
      caption: 'Built-in character ceiling presets and when the progress gauge switches from blue to amber (>85%) or red (>100%).',
      headers: ['Preset Name', 'Character Limit', 'Amber Warning (>85%)', 'Primary Use Case'],
      rows: [
        ['SEO Title', '60 chars', '52+ chars', 'Search engine `<title>` tag display before SERP truncation'],
        ['Instagram Bio', '150 chars', '128+ chars', 'Instagram profile bio text capacity'],
        ['SMS (1 Segment)', '160 chars', '137+ chars', 'Standard 7-bit GSM single-segment text message'],
        ['Meta Description', '160 chars', '137+ chars', 'Search snippet summary under page titles'],
        ['X / Twitter', '280 chars', '239+ chars', 'Standard public post length on X (formerly Twitter)'],
        ['LinkedIn Post', '3,000 chars', '2,551+ chars', 'Long-form LinkedIn feed update ceiling'],
      ],
    },
    methodologySection: {
      heading: 'Metrics, Limit Gauge Rules, Limitations & Edge Cases',
      intro: 'How each counter card and UTF-8 byte calculation works in your browser, along with multi-byte encoding and in-place formatter notes.',
      items: [
        {
          title: 'Characters, No Spaces, Words & Lines',
          body: '**Characters** measures total string length (`text.length`), including spaces, tabs, and line breaks. **No Spaces** strips all whitespace (`text.replace(/\\s+/g, "")`) to count visible non-whitespace characters only, while **Words** splits trimmed text on whitespace and **Lines** counts newline-separated rows (`\\n`).',
        },
        {
          title: 'UTF-8 Size (Bytes) & Limit Bar Thresholds',
          body: '**Size (Bytes)** evaluates `new Blob([text]).size` in UTF-8 encoding: basic ASCII letters, digits, punctuation, and spaces use `1 byte` each, accented Latin/Cyrillic/Arabic characters use `2 bytes`, CJK characters use `3 bytes`, and emojis use `4 bytes`. When **Maximum Character Limit** is enabled, the gauge stays blue up to `85%`, turns amber above `85%`, and turns red once the limit is exceeded.',
        },
        {
          title: 'Multi-Byte Characters, Emojis & SMS Segment Limits',
          body: 'Multi-byte characters or emojis increase UTF-8 byte size beyond the visible character count (`text.length` counts UTF-16 code units, where a single emoji typically adds `2` to `Characters` and `4` to `Size (Bytes)`). In SMS messaging, including even one non-GSM character or emoji switches encoding from 7-bit GSM (`160` characters per segment) to UCS-2 (`70` characters per segment).',
        },
        {
          title: 'In-Place Text Formatters & Local Browser Execution',
          body: 'Clicking **UPPERCASE**, **lowercase**, **Title Case**, or **Clean Spaces** (which collapses repeated spaces and line breaks into single spaces) modifies the text in the editor in place—review your changes before copying or publishing. All text counting and formatting run locally in your browser without sending input to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Why can UTF-8 Size (Bytes) be higher than the character count?',
        answer: 'Standard English ASCII letters, numbers, and spaces occupy 1 byte each in UTF-8, so a plain-ASCII sentence has matching character and byte counts. Accented letters, non-Latin scripts, currency symbols, and emojis require 2 to 4 bytes per character, causing the UTF-8 byte size to exceed the character count.',
      },
      {
        question: 'What does the No Spaces metric count?',
        answer: 'No Spaces removes all standard spaces, tabs, and line breaks (`\\s+`) before measuring length, giving you the exact count of visible letters, digits, and punctuation marks.',
      },
      {
        question: 'Do the case and Clean Spaces buttons change my text in the editor?',
        answer: 'Yes. UPPERCASE, lowercase, Title Case, and Clean Spaces update the active editor text in place and immediately recalculate all five metrics. Note that Clean Spaces collapses line breaks and extra spaces into single spaces.',
      },
      {
        question: 'Is my pasted text uploaded to a server?',
        answer: 'No. Every character count, UTF-8 byte measurement, limit check, and text transformation runs locally in your browser using client-side JavaScript.',
      },
    ],
    relatedSlugs: ['word-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner'],
  },

  // 19. UNIT CONVERTER
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    slug: 'unit-converter',
    category: 'utility',
    h1: 'Unit Converter – Length, Weight, Temp, Data & More',
    description: 'Convert metric and imperial units across Length, Weight, Temperature, Area, Volume, Time, Data, and Speed with exact formulas and swap controls in your browser.',
    detailedDescription: 'Convert metric and imperial values across 8 measurement categories—Length, Weight, Temperature, Area, Volume, Time, Data, and Speed—with instant unit swapping and live equivalence equations locally in your browser with no sign-up required.',
    metaTitle: 'Unit Converter – Length, Weight, Temp, Data & More | Tooleora',
    metaDescription: 'Convert metric and imperial units across Length, Weight, Temperature, Area, Volume, Time, Data, and Speed with exact formulas and swap controls in your browser.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    lastModified: '2026-12-08',
    usageGuide: 'Use this multi-category unit converter for engineering, study, cooking, and data storage conversions in real time. Select a category tab, enter your value, and swap source and target units in one click. For proportional ratios, screen dimensions, or advanced trigonometric math, explore our [Percentage Calculator](/tools/percentage-calculator), [Aspect Ratio Calculator](/tools/aspect-ratio-calculator), [Scientific Calculator](/tools/scientific-calculator), and [Ratio Calculator](/tools/ratio-calculator) across [Text & Utility Tools](/category/utility-tools) and [Student & Academic Tools](/category/student-tools).',
    howToUse: [
      {
        step: 1,
        title: 'Select a Measurement Category',
        description: 'Select one of the 8 measurement categories (Length, Weight, Temperature, Area, Volume, Time, Data, or Speed) at the top.',
      },
      {
        step: 2,
        title: 'Enter Your From Value',
        description: 'Enter any integer, decimal, or negative number into the From input field.',
      },
      {
        step: 3,
        title: 'Choose Source & Target Units or Swap',
        description: 'Choose your source and target units from the dropdowns, or click Swap Units to reverse direction.',
      },
      {
        step: 4,
        title: 'Read the Result & Equivalence Equation',
        description: 'Read the converted result in the To box and the full equivalence statement below.',
      },
    ],
    visualExample: {
      title: 'Worked Examples: 5 Kilometer to Mile & 25 °C to Fahrenheit / Kelvin',
      caption: 'Linear categories scale through a base-unit multiplier, while Temperature converts through Celsius offset equations.',
      inputLabel: 'Length & Temperature Inputs',
      inputValue: '5 Kilometer (km) → Mile (mi) | 25 °C → °F & K',
      inputDetail: '5 km distance conversion and 25 °C room-temperature conversion.',
      processLabel: 'Base-Unit & Offset Math',
      processDetail: 'Length: (5 × 1000) ÷ 1609.344 = 3.106856 mi · Temp: (25 × 9/5) + 32 = 77 °F and 25 + 273.15 = 298.15 K.',
      outputLabel: 'Converted Outputs',
      outputValue: '5 Kilometer = 3.106856 Mile | 25 °C = 77 °F (298.15 K)',
      outputDetail: 'Linear conversions round up to 6 decimal places; temperature rounds up to 4 decimal places.',
      metrics: [
        { label: '5 km to Miles', value: '3.106856 mi', subtext: '(5 × 1000) ÷ 1609.344' },
        { label: '25 °C to Fahrenheit', value: '77 °F', subtext: '(25 × 9/5) + 32' },
        { label: '25 °C to Kelvin', value: '298.15 K', subtext: '25 + 273.15' },
        { label: 'Output Precision', value: '6 / 4 Decimals', subtext: 'Scientific notation < 1e-6' },
      ],
    },
    referenceTable: {
      heading: 'Measurement Categories, Base Units & Supported Symbols',
      caption: 'Reference guide for all 8 categories, internal base units, and standard conversion factors.',
      headers: ['Category', 'Base Unit', 'Supported Units & Symbols', 'Key Conversion Factor'],
      rows: [
        ['Length', 'Meter (`m`)', '`km`, `m`, `cm`, `mm`, `mi`, `yd`, `ft`, `in`', '`1 mi = 1,609.344 m` · `1 ft = 0.3048 m` · `1 in = 0.0254 m`'],
        ['Weight', 'Kilogram (`kg`)', '`kg`, `g`, `mg`, `lb`, `oz`, `t` (Metric Ton)', '`1 lb = 0.45359237 kg` · `1 oz = 28.34952 g` · `1 t = 1,000 kg`'],
        ['Temperature', 'Celsius (`°C`)', '`°C` (Celsius), `°F` (Fahrenheit), `K` (Kelvin)', '`°F = (°C × 9/5) + 32` · `K = °C + 273.15`'],
        ['Area', 'Square Meter (`m²`)', '`m²`, `km²`, `ft²`, `yd²`, `ac` (Acre), `ha` (Hectare)', '`1 ha = 10,000 m²` · `1 ac = 4,046.86 m²` · `1 ft² = 0.092903 m²`'],
        ['Volume', 'Liter (`L`)', '`L`, `mL`, `m³`, `gal` (US), `fl oz` (US), `cup` (US)', '`1 US gal = 3.78541 L` · `1 US cup = 236.588 mL` · `1 m³ = 1,000 L`'],
        ['Time', 'Second (`s`)', '`ms`, `s`, `min`, `h`, `d`, `wk`, `mo` (Avg), `yr` (365d)', '`1 d = 86,400 s` · `1 mo (avg) = 2,629,800 s` · `1 yr = 31,536,000 s`'],
        ['Data', 'Megabyte (`MB`)', '`B`, `KB`, `MB`, `GB`, `TB`, `PB`', 'Decimal SI `1,000×` steps (`1 GB = 1,000 MB`, `1 TB = 1,000 GB`)'],
        ['Speed', 'Meters/sec (`m/s`)', '`m/s`, `km/h`, `mph`, `kn` (Knot), `ft/s`', '`1 m/s = 3.6 km/h` · `1 mph = 0.44704 m/s` · `1 kn = 0.514444 m/s`'],
      ],
    },
    methodologySection: {
      heading: 'Conversion Rules, Limitations & Edge Cases',
      intro: 'How linear base-unit scaling and temperature offset equations work—plus important notes on decimal SI data units, US liquid volume, and fixed time intervals.',
      items: [
        {
          title: 'Linear Base-Unit Scaling vs. Temperature Offset Formulas',
          body: 'Seven categories (Length, Weight, Area, Volume, Time, Data, and Speed) convert through a category base unit using `targetVal = (value × fromFactor) ÷ toFactor`, rounded up to `6` decimal places (or 4-digit scientific notation when `|targetVal| < 0.000001`). Temperature converts through Celsius using `°C = (°F − 32) × 5/9`, `°C = K − 273.15`, `°F = (°C × 9/5) + 32`, and `K = °C + 273.15`, rounded up to `4` decimal places.',
        },
        {
          title: 'Decimal SI Data Units (1,000× vs. Binary 1,024×)',
          body: 'Data units (`B`, `KB`, `MB`, `GB`, `TB`, `PB`) use decimal SI powers of `1,000` (`1 KB = 1,000 B`, `1 MB = 1,000 KB`, `1 GB = 1,000 MB`) as used by storage manufacturers and network transfer standards, rather than binary IEC `1,024` (`KiB`, `MiB`, `GiB`) memory blocks.',
        },
        {
          title: 'US Liquid Volume & Fixed Average Month/Year Factors',
          body: 'Volume conversions use US customary liquid definitions (`1 US gal = 3.78541 L`, `1 US cup = 236.588 mL`, `1 US fl oz = 29.5735 mL`) rather than UK Imperial gallons (`4.54609 L`). In the Time tab, `Month (Avg)` uses `30.4375 days` (`2,629,800 s`) and `Year (365d)` uses `365 days` (`31,536,000 s`) rather than calendar-specific dates—use our [Date Difference Calculator](/tools/date-difference-calculator) for exact calendar spans.',
        },
        {
          title: 'Negative Values & Local Browser Execution',
          body: 'Negative numbers are accepted in the **From** field and apply meaningfully to temperature scales (for example, `-40 °C = -40 °F = 233.15 K`). All conversions run locally in your browser without sending input to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Why does Temperature use offset formulas instead of a single multiplier?',
        answer: 'Unlike meters or kilograms—which both start at zero—Celsius, Fahrenheit, and Kelvin have different zero points (`0 °C = 32 °F = 273.15 K`). Converting between them requires both scaling the degree size (`9/5` or `5/9`) and adding or subtracting the zero-point offset.',
      },
      {
        question: 'Do the Data storage units use decimal (1,000) or binary (1,024) steps?',
        answer: 'The Data category uses standard decimal SI multiples of 1,000 (`1 KB = 1,000 B`, `1 MB = 1,000 KB`, `1 GB = 1,000 MB`, `1 TB = 1,000 GB`, `1 PB = 1,000 TB`).',
      },
      {
        question: 'Are the Volume units based on US liquid or UK Imperial measurements?',
        answer: 'The Gallon (`gal`), Fluid Ounce (`fl oz`), and Cup (`cup`) options use US customary liquid measurements (`3.78541 L` per US gallon and `29.5735 mL` per US fluid ounce) rather than UK Imperial units.',
      },
      {
        question: 'Are the numbers I enter sent to an external server?',
        answer: 'No. Every unit conversion updates immediately inside your browser using client-side JavaScript.',
      },
    ],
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
    metaTitle: 'Study Timer Online — Custom Study & Break Interval Timer | Tooleora',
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
    h1: 'QR Code Generator',
    slug: 'qr-code-generator',
    category: 'utility',
    description: 'Generate static 400×400 px PNG QR codes for URLs, plain text, Wi-Fi networks, email, and phone numbers with custom colors locally in your browser.',
    detailedDescription: 'Generate scannable static 400×400 px PNG QR codes for website URLs, plain text, Wi-Fi networks, email addresses, and phone numbers with custom foreground and background colors locally in your browser with no sign-up required.',
    metaTitle: 'QR Code Generator – URL, Wi-Fi, Text, Email & Phone | Tooleora',
    metaDescription: 'Generate static 400×400 px PNG QR codes for URLs, plain text, Wi-Fi networks, email, and phone numbers with custom colors locally in your browser.',
    icon: 'QrCode',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    lastModified: '2026-12-09',
    usageGuide: 'Use this QR code generator online free to create permanent, non-expiring barcodes for restaurant menus, guest Wi-Fi cards, product packaging, and business cards. Need to generate a strong Wi-Fi passphrase first, percent-encode URL query parameters, or test hex color contrast? Pair this generator with our [Password Generator](/tools/password-generator), [URL Encoder & Decoder](/tools/url-encoder-decoder), [Color Converter](/tools/color-converter), and [Image Compressor](/tools/image-compressor) inside [Text & Utility Tools](/category/utility-tools).',
    howToUse: [
      {
        step: 1,
        title: 'Select a QR Content Type',
        description: 'Choose Website URL, Plain Text, Wi-Fi Network, Email, or Phone Number in the top tab bar.',
      },
      {
        step: 2,
        title: 'Enter Your Destination or Wi-Fi Details',
        description: 'Fill in the URL, text note, Wi-Fi SSID/password/security protocol, email recipient/subject, or phone number.',
      },
      {
        step: 3,
        title: 'Customize Foreground & Background Colors',
        description: 'Pick custom Foreground and Background hex colors while keeping high dark-on-light contrast for camera scanning.',
      },
      {
        step: 4,
        title: 'Download 400×400 PNG or Copy Image',
        description: 'Click Download PNG to save `qrcode-{type}.png` or click Copy Image to copy the PNG directly to your clipboard.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Creating a Static 400×400 px Wi-Fi Network QR Code',
      caption: 'Encoding a WPA Wi-Fi network into a static 400×400 px PNG with Level H (30%) error correction and a 2-module quiet zone.',
      inputLabel: 'Wi-Fi Network Fields',
      inputValue: 'SSID: MyHomeWiFi · Pass: SuperSecret123 · Security: WPA',
      inputDetail: 'Foreground Color: #000000 · Background Color: #ffffff.',
      processLabel: 'Static Matrix Encoding',
      processDetail: 'Payload: WIFI:T:WPA;S:MyHomeWiFi;P:SuperSecret123;; → 400×400 px PNG (margin: 2, errorCorrectionLevel: "H").',
      outputLabel: 'Generated Static QR Code',
      outputValue: 'qrcode-wifi.png (400 × 400 px Static PNG)',
      outputDetail: 'Guests scan with their smartphone camera to join MyHomeWiFi without typing the password.',
      metrics: [
        { label: 'Barcode Type', value: 'Static QR Code', subtext: 'Direct payload (never expires)' },
        { label: 'PNG Dimensions', value: '400 × 400 px', subtext: '2-module quiet zone margin' },
        { label: 'Error Correction', value: 'Level H (30%)', subtext: 'Highest damage tolerance' },
        { label: 'Content Modes', value: '5 Payload Tabs', subtext: 'URL, Text, Wi-Fi, Email, Phone' },
      ],
    },
    referenceTable: {
      heading: 'Five Supported QR Code Content Types & URI Payload Formats',
      caption: 'Exact standard URI schemes encoded into the QR matrix for each workspace tab.',
      headers: ['Content Tab', 'Input Fields', 'Encoded QR Payload Format', 'Smartphone Scanner Action'],
      rows: [
        ['Website URL', 'Website Address (`https://` auto-added if omitted)', '`https://www.tooleora.online`', 'Opens the link in the mobile web browser'],
        ['Plain Text', 'Text or Note Content', 'Raw UTF-8 text string', 'Displays the text note on screen for copying'],
        ['Wi-Fi Network', 'Network SSID, Password, Security (`WPA`, `WEP`, `nopass`)', '`WIFI:T:WPA;S:<SSID>;P:<Password>;;`', 'Prompts to join the Wi-Fi network automatically'],
        ['Email', 'Recipient Email, Optional Default Subject', '`mailto:<email>?subject=<encoded_subject>`', 'Opens the default mail app addressed to recipient'],
        ['Phone Number', 'Phone Number (with country/area code)', '`tel:<phone_number>`', 'Opens the phone dialer ready to place the call'],
      ],
    },
    methodologySection: {
      heading: 'Static vs. Dynamic QR Codes, Error Correction & Scanning Caveats',
      intro: 'Why static QR codes never expire, how Level H error correction works, and important caveats for Wi-Fi strings and color contrast.',
      items: [
        {
          title: 'Static Direct-Payload Encoding (No Redirects, No Expiration, No Tracking)',
          body: 'This generator creates **static QR codes**: your URL, Wi-Fi credentials, or contact URI is written directly into the black-and-white data modules of the `400 × 400 px` PNG (`margin: 2`, `errorCorrectionLevel: "H"` restoring up to `30%` damaged modules). Because no intermediary short-link server is used, the code never expires and works offline—however, static QR codes **cannot** have their destination edited after printing and do **not** provide scan analytics.',
        },
        {
          title: 'Wi-Fi Special Character & Hidden Network Caveats',
          body: 'In the `WIFI:T:WPA;S:...;P:...;;` specification, reserved delimiter characters such as semicolons (`;`), colons (`:`), or backslashes (`\\`) inside an SSID or password can be misinterpreted by some older camera apps unless escaped, and hidden SSIDs that do not broadcast their network name may require manual entry on certain devices.',
        },
        {
          title: 'Color Contrast & Inverted Foreground/Background Warning',
          body: 'Standard optical QR scanners expect dark foreground modules against a significantly lighter background (`#000000` on `#ffffff` is ideal). Using low-contrast pastel pairings or inverting the scheme (a light foreground on a dark background) can prevent iOS and Android camera apps from detecting the three corner finder patterns.',
        },
        {
          title: 'Local Browser Execution',
          body: 'All QR matrix rendering, color customization, and PNG exporting execute locally in your browser without sending Wi-Fi passwords, phone numbers, or links to a server.',
        },
      ],
    },
    faq: [
      {
        question: 'Do the QR codes generated here ever expire?',
        answer: 'No. Because these are static QR codes that encode your data directly into the image modules rather than routing through a paid redirect service, they continue working permanently.',
      },
      {
        question: 'Can I change the URL of a static QR code after printing it?',
        answer: 'No. A static QR code encodes the exact text or URL directly into its pattern. If the destination URL changes, you must generate and print a new QR code.',
      },
      {
        question: 'Why won\'t my phone camera scan a custom-colored QR code?',
        answer: 'Most camera scanners require high luminance contrast with a dark foreground color and a light background color. If the foreground is lighter than the background or the two colors are too similar in brightness, the scanner cannot read the modules.',
      },
      {
        question: 'Are my Wi-Fi password or contact details uploaded to a server?',
        answer: 'No. The QR image is rendered locally on an HTML5 Canvas inside your browser with zero network requests.',
      },
    ],
    relatedSlugs: ['password-generator', 'url-encoder-decoder', 'color-converter', 'image-compressor'],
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
