import { ToolItem, CategoryInfo } from '../types';
import { ADDITIONAL_TOOLS } from './additionalTools';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'image',
    slug: 'image-tools',
    title: 'Image Tools',
    h1: 'Online Image Tools',
    description: 'Everyday image files often need small, specific adjustments before they are ready to share, upload, or print. Compress, resize, crop, convert, rotate, watermark, and inspect images directly in your browser.',
    icon: 'ImageIcon',
    metaTitle: 'Free Online Image Editing & Conversion Tools | Tooleora',
    metaDescription: 'Prepare images for websites, documents, and online forms. Compress, resize, crop, convert, and inspect photos using dedicated browser image tools.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'image').length;
      return `Tooleora's ${count} browser-based image utilities address distinct editing workflows without requiring heavy desktop software: compression reduces file weight while retaining pixel dimensions; photo size reduction targets exact kilobyte limits (20 KB to 500 KB); resizing and cropping adjust dimensions and framing; format converters switch between JPG, PNG, WebP, and BMP with transparency fill options; orientation tools rotate and mirror photos; and inspection utilities check dimensions, physical print DPI sizes, and background transparency.`;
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
        title: 'Reduce File Size Without Changing Workflow Goals',
        description: 'Shrink photo file sizes for faster web pages, email attachments, and strict portal upload quotas.',
        whenToChoose: 'Choose Image Compressor to tune visual quality manually while keeping original pixel dimensions, or Photo Size Reducer when an upload form enforces a hard kilobyte limit (20 KB, 50 KB, 100 KB, 200 KB, or 500 KB).',
        toolSlugs: ['image-compressor', 'photo-size-reducer'],
      },
      {
        title: 'Adjust Dimensions, Aspect Ratios & Framing',
        description: 'Scale pixel width and height, solve missing dimensions proportionally, trim unwanted borders, and apply standard templates.',
        whenToChoose: 'Choose Image Resizer for pixel or percentage scaling, Aspect Ratio Calculator to prevent stretching, Crop Image to reframe subjects, or Passport and Social Media resizers for preset frames.',
        toolSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator', 'passport-photo-resizer', 'social-media-resizer'],
      },
      {
        title: 'Convert Between JPG, PNG, WebP, BMP & PDF',
        description: 'Switch image formats when an application requires a specific extension, needs smaller web files, or handles transparency.',
        whenToChoose: 'Choose JPG to PNG, PNG to JPG, JPG to WebP, PNG to WebP, WebP to JPG, WebP to PNG, BMP to JPG, or pack multiple photos together using Image to PDF.',
        toolSlugs: ['jpg-to-png', 'png-to-jpg', 'jpg-to-webp', 'png-to-webp', 'webp-to-jpg', 'webp-to-png', 'bmp-to-jpg', 'image-to-pdf'],
      },
      {
        title: 'Fix Orientation, Add Attribution & Inspect Properties',
        description: 'Rotate sideways camera photos, mirror images, add customizable text watermarks, and check file metadata, DPI print sizes, or alpha pixels.',
        whenToChoose: 'Choose Rotate Image, Flip Image, Rotate & Flip Image, Add Watermark, Image Metadata Viewer, Image DPI Checker, or Transparent Background Checker.',
        toolSlugs: ['rotate-image', 'flip-image', 'rotate-flip-image', 'add-watermark', 'image-metadata-viewer', 'image-dpi-checker', 'transparent-background-checker'],
      },
    ],
    comparisonTable: [
      {
        recommendedTool: 'Image Compressor',
        toolSlug: 'image-compressor',
        task: 'Lower image file size while keeping pixel dimensions intact',
        whyChoose: 'Slider controls let you balance byte savings and visual detail without resizing.',
        outputFormat: 'JPG / PNG / WebP',
      },
      {
        recommendedTool: 'Photo Size Reducer',
        toolSlug: 'photo-size-reducer',
        task: 'Meet a strict KB limit (20 KB, 50 KB, 100 KB, 200 KB)',
        whyChoose: 'Iteratively lowers quality toward your chosen KB ceiling automatically.',
        outputFormat: 'JPG',
      },
      {
        recommendedTool: 'Image Resizer',
        toolSlug: 'image-resizer',
        task: 'Change pixel width/height or scale by percentage',
        whyChoose: 'Aspect ratio lock prevents stretching when preparing fixed pixel widths.',
        outputFormat: 'JPG / PNG / WebP',
      },
      {
        recommendedTool: 'Crop Image',
        toolSlug: 'crop-image',
        task: 'Trim borders or match aspect ratio framing',
        whyChoose: 'Interactive crop frame supports freeform cuts and common proportions.',
        outputFormat: 'PNG',
      },
      {
        recommendedTool: 'PNG to JPG Converter',
        toolSlug: 'png-to-jpg',
        task: 'Convert PNG to JPEG with solid background color fill',
        whyChoose: 'Lets you pick white, black, or custom color behind transparent areas.',
        outputFormat: 'JPG',
      },
      {
        recommendedTool: 'PNG to WebP Converter',
        toolSlug: 'png-to-webp',
        task: 'Shrink transparent graphics for web publishing',
        whyChoose: 'Keeps alpha transparency intact while reducing file size over PNG.',
        outputFormat: 'WebP',
      },
      {
        recommendedTool: 'Image DPI Checker',
        toolSlug: 'image-dpi-checker',
        task: 'Calculate print width and height at 300, 150, and 72 DPI',
        whyChoose: 'Translates pixel dimensions into inches and centimeters before printing.',
        outputFormat: 'On-screen calculator',
      },
      {
        recommendedTool: 'Transparent Background Checker',
        toolSlug: 'transparent-background-checker',
        task: 'Confirm whether a graphic has real transparent pixels',
        whyChoose: 'Pre-tests cutouts against white, black, checkerboard, and custom backgrounds.',
        outputFormat: 'Visual inspection',
      },
    ],
    workflows: [
      {
        title: 'Prepare Images in the Right Order',
        scenario: 'Avoid compounding quality loss when preparing photos for forms or websites by running orientation and dimension edits before compression.',
        steps: [
          'Fix orientation and framing first using Rotate Image or Crop Image.',
          'Adjust dimensions with Image Resizer or Passport/Social Media presets.',
          'Convert formats if required, then compress or reduce KB size last.',
        ],
        toolSlugs: ['rotate-image', 'image-resizer', 'photo-size-reducer'],
      },
      {
        title: 'Clean Web Graphic & Transparency Pipeline',
        scenario: 'Verify whether a downloaded logo or product graphic genuinely has a clear background before publishing on your site.',
        steps: [
          'Inspect alpha pixels on dark and light previews in Transparent Background Checker.',
          'Convert heavy transparent PNG files into lightweight WebP with PNG to WebP.',
          'Or flatten onto a solid color backdrop with PNG to JPG when JPEG is required.',
        ],
        toolSlugs: ['transparent-background-checker', 'png-to-webp', 'png-to-jpg'],
      },
      {
        title: 'Print Readiness & Document Packaging',
        scenario: 'Check physical print clarity and bundle multi-photo submissions cleanly.',
        steps: [
          'Check expected print size in inches and cm via Image DPI Checker.',
          'Add attribution or notice overlays cleanly with Add Watermark if needed.',
          'Combine ordered photos into A4 or Letter PDF sheets in Image to PDF.',
        ],
        toolSlugs: ['image-dpi-checker', 'add-watermark', 'image-to-pdf'],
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
    h1: 'Online PDF Tools',
    description: 'PDF documents are built for sharing, but they rarely arrive in the exact shape you need. Organize, split, merge, rotate, convert images, and inspect PDFs directly in your browser.',
    icon: 'FileText',
    metaTitle: 'Online PDF Tools for Organizing Documents | Tooleora',
    metaDescription: 'Arrange, split, merge, rotate, and inspect PDF documents. Choose the appropriate browser-based PDF utility for your document workflow.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'pdf').length;
      return `Tooleora's ${count} online PDF tools handle everyday structural document tasks in your browser: combine separate contracts or scanned chapters in custom sequence, extract specific page ranges out of larger reports, permanently correct sideways or upside-down PDF pages, package JPG or PNG images into standardized A4 or US Letter PDFs, and inspect page counts, paper sizes, or embedded document metadata.`;
    },
    highlights: [
      'Combine multiple unencrypted PDF documents in custom order with Move Up and Move Down controls',
      'Extract custom page ranges (e.g. 1-3, 5), individual pages, or odd/even pages into a clean new PDF',
      'Permanently rotate all pages or selected page ranges by 90°, 180°, or 270° clockwise',
      'Convert JPG and PNG images into A4, US Letter, or Fit-to-Image PDFs with configurable margins',
      'Inspect total page counts, per-page physical dimensions, PDF version, and document properties',
    ],
    toolTypes: [
      {
        title: 'Combine or Extract PDF Pages',
        description: 'Join multiple PDF documents into one unified packet or extract specific page ranges from larger files.',
        whenToChoose: 'Choose Merge PDF when assembling separate attachments in order, or Split PDF when keeping only selected chapters or signed sheets.',
        toolSlugs: ['merge-pdf', 'split-pdf'],
      },
      {
        title: 'Correct Sideways or Upside-Down Pages',
        description: 'Permanently rotate pages by 90°, 180°, or 270° across an entire document or selective sheet numbers.',
        whenToChoose: 'Choose Rotate PDF when scanned pages open sideways or upside down so the saved orientation persists for every viewer.',
        toolSlugs: ['rotate-pdf'],
      },
      {
        title: 'Turn Photos & Screenshots Into PDFs',
        description: 'Arrange single or multiple JPG, PNG, WebP, GIF, or BMP images into A4, US Letter, or Fit-to-Image pages.',
        whenToChoose: 'Choose JPG to PDF for photo scans, PNG to PDF for crisp UI screenshots, or Image to PDF when combining mixed image formats.',
        toolSlugs: ['jpg-to-pdf', 'png-to-pdf', 'image-to-pdf'],
      },
      {
        title: 'Count Pages & Inspect PDF Properties',
        description: 'Check exact page counts, paper sizes (mm and inches), author tags, and creation software details.',
        whenToChoose: 'Choose PDF Page Counter to confirm sheet counts and sizes across one or multiple PDFs, or PDF Metadata Viewer to read document Info fields.',
        toolSlugs: ['pdf-page-counter', 'pdf-metadata-viewer'],
      },
    ],
    comparisonTable: [
      {
        recommendedTool: 'Merge PDF',
        toolSlug: 'merge-pdf',
        task: 'Combine two or more PDFs into one ordered file',
        whyChoose: 'Preserves original vector text and lets you reorder queued PDFs cleanly.',
        outputFormat: 'PDF',
      },
      {
        recommendedTool: 'Split PDF',
        toolSlug: 'split-pdf',
        task: 'Extract selected page numbers or ranges (e.g. 1-3, 5)',
        whyChoose: 'Builds a standalone PDF without altering the original source file.',
        outputFormat: 'PDF',
      },
      {
        recommendedTool: 'Rotate PDF',
        toolSlug: 'rotate-pdf',
        task: 'Permanently fix sideways or upside-down scans',
        whyChoose: 'Saves cumulative 90°/180°/270° angles across all or specific pages.',
        outputFormat: 'PDF',
      },
      {
        recommendedTool: 'Image to PDF',
        toolSlug: 'image-to-pdf',
        task: 'Pack mixed JPG, PNG, and WebP files into a PDF',
        whyChoose: 'Supports page reordering, A4/Letter/Fit sizing, and custom margins.',
        outputFormat: 'PDF',
      },
      {
        recommendedTool: 'PDF Page Counter',
        toolSlug: 'pdf-page-counter',
        task: 'Check total pages and physical sheet sizes fast',
        whyChoose: 'Audits batch page counts and A4 vs. Letter sizes in milliseconds.',
        outputFormat: 'Page summary',
      },
      {
        recommendedTool: 'PDF Metadata Viewer',
        toolSlug: 'pdf-metadata-viewer',
        task: 'Inspect Title, Author, Creator, Producer, and dates',
        whyChoose: 'Reveals internal PDF header and Info dictionary properties locally.',
        outputFormat: 'Metadata report',
      },
    ],
    workflows: [
      {
        title: 'Organize Multi-Part Application Packets',
        scenario: 'Assemble separate forms, scanned IDs, and transcripts into one properly oriented PDF.',
        steps: [
          'Convert scanned image sheets into PDF pages using Image to PDF or JPG to PDF.',
          'Fix any sideways pages permanently in Rotate PDF.',
          'Combine all parts in required order inside Merge PDF.',
        ],
        toolSlugs: ['image-to-pdf', 'rotate-pdf', 'merge-pdf'],
      },
      {
        title: 'Trim & Verify Large Reports Before Sending',
        scenario: 'Remove unnecessary cover sheets or appendices and confirm sheet count and metadata.',
        steps: [
          'Extract only the needed page ranges via Split PDF.',
          'Verify final page count and uniform A4/Letter size with PDF Page Counter.',
          'Audit Author and Producer properties with PDF Metadata Viewer.',
        ],
        toolSlugs: ['split-pdf', 'pdf-page-counter', 'pdf-metadata-viewer'],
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
    h1: 'Student Calculators & Study Tools',
    description: 'Coursework often involves checking calculations quickly—from GPA and weighted grades to fractions, percentages, ratios, and focused study intervals.',
    icon: 'GraduationCapIcon',
    metaTitle: 'Student Calculators & Study Tools | Tooleora',
    metaDescription: 'Calculate GPA, CGPA, exam percentages, fractions, ratios, and weighted grades. Explore practical calculators and study utilities for coursework.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'student').length;
      return `Tooleora's ${count} student calculators and study utilities help check coursework arithmetic, track grades across semesters, and structure focused revision blocks in your browser. Compute semester GPA and multi-term CGPA, solve what score you need on a final exam to hit a target grade, simplify fractions and ratios step by step, analyze dataset averages or percentage changes, estimate speech reading duration, and run Pomodoro or custom study timers.`;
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
        title: 'Academic Grading & Exam Planning',
        description: 'Calculate credit-hour semester GPA, multi-term CGPA, weighted assignment averages, and percentage test scores.',
        whenToChoose: 'Choose GPA Calculator for single-term grades, CGPA Calculator to combine semesters, Grade Calculator to see needed final exam scores, or Marks Percentage Calculator for test scores.',
        toolSlugs: ['gpa-calculator', 'cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
      },
      {
        title: 'Percentages, Averages & Sampling',
        description: 'Evaluate percent of a value, percent increase or decrease, mean/median/mode, and random integers.',
        whenToChoose: 'Choose Percentage Calculator for three percent modes, Percentage Increase or Decrease for directional change, Average Calculator for stats, or Random Number Generator.',
        toolSlugs: ['percentage-calculator', 'percentage-increase-calculator', 'percentage-decrease-calculator', 'average-calculator', 'random-number-generator'],
      },
      {
        title: 'Fractions, Ratios & Scientific Expressions',
        description: 'Verify step-by-step fraction arithmetic, simplify proportions, and compute trigonometry or logarithms.',
        whenToChoose: 'Choose Fraction Calculator to inspect GCD and mixed-number steps, Ratio Calculator for A:B = C:D scaling, or Scientific Calculator for trigonometry and logs.',
        toolSlugs: ['fraction-calculator', 'ratio-calculator', 'scientific-calculator'],
      },
      {
        title: 'Study Pacing, Writing & Exam Countdowns',
        description: 'Structure timed focus blocks, estimate reading or speaking duration, count sentences, and count days between dates.',
        whenToChoose: 'Choose Pomodoro Timer or Study Timer for revision intervals, Reading Time Calculator or Sentence Counter for speeches and essays, or Date Difference Calculator.',
        toolSlugs: ['pomodoro-timer', 'study-timer', 'reading-time-calculator', 'sentence-counter', 'date-difference-calculator'],
      },
    ],
    comparisonTable: [
      {
        recommendedTool: 'GPA Calculator',
        toolSlug: 'gpa-calculator',
        task: 'Compute single-semester credit-weighted GPA',
        whyChoose: 'Supports 4.0, 5.0, and 10.0 scales with live course credit weighting.',
        outputFormat: 'GPA score',
      },
      {
        recommendedTool: 'CGPA Calculator',
        toolSlug: 'cgpa-calculator',
        task: 'Combine multiple semesters into cumulative CGPA',
        whyChoose: 'Weights each term by earned credits rather than simple averaging.',
        outputFormat: 'CGPA standing',
      },
      {
        recommendedTool: 'Grade Calculator',
        toolSlug: 'grade-calculator',
        task: 'Check current course average and needed final exam score',
        whyChoose: 'Calculates whether a target grade is achievable given final exam weight.',
        outputFormat: 'Percentage & target',
      },
      {
        recommendedTool: 'Fraction Calculator',
        toolSlug: 'fraction-calculator',
        task: 'Add, subtract, multiply, divide, or simplify fractions',
        whyChoose: 'Displays GCD steps, improper results, and simplified mixed numbers.',
        outputFormat: 'Step-by-step math',
      },
      {
        recommendedTool: 'Percentage Calculator',
        toolSlug: 'percentage-calculator',
        task: 'Solve X% of Y, X as % of Y, and % change',
        whyChoose: 'Combines the three everyday percentage formulas in one view.',
        outputFormat: 'Exact % output',
      },
      {
        recommendedTool: 'Reading Time Calculator',
        toolSlug: 'reading-time-calculator',
        task: 'Estimate silent reading and live speaking duration',
        whyChoose: 'Helps time essays, classroom talks, and recorded scripts accurately.',
        outputFormat: 'Minutes & seconds',
      },
    ],
    workflows: [
      {
        title: 'End-of-Term Grade & Final Exam Check',
        scenario: 'See where you stand before finals and estimate overall cumulative standing.',
        steps: [
          'Enter completed coursework weights in Grade Calculator to find needed final score.',
          'Project semester outcomes inside GPA Calculator using course credits.',
          'Roll projected term results into CGPA Calculator across prior terms.',
        ],
        toolSlugs: ['grade-calculator', 'gpa-calculator', 'cgpa-calculator'],
      },
      {
        title: 'Speech Prep & Focused Study Session',
        scenario: 'Time a presentation draft and run structured revision blocks.',
        steps: [
          'Check spoken pacing and sentence rhythm via Reading Time Calculator & Sentence Counter.',
          'Count business and calendar days left until exam day with Date Difference Calculator.',
          'Track timed 25/5 focus rounds inside Pomodoro Timer.',
        ],
        toolSlugs: ['reading-time-calculator', 'date-difference-calculator', 'pomodoro-timer'],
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
    h1: 'Online Text, Data & Utility Tools',
    description: 'Small formatting, cleaning, encoding, and conversion tasks come up across writing, data preparation, and web workflows. Pick the utility matched to your task below.',
    icon: 'Wrench',
    metaTitle: 'Online Text, Data & Utility Tools | Tooleora',
    metaDescription: 'Clean text, generate identifiers, format JSON, convert measurements, inspect timestamps, and handle everyday digital tasks with browser utilities.',
    get introParagraph() {
      const count = TOOLS.filter((t) => t.category === 'utility').length;
      return `Tooleora's ${count} online text, data, and utility tools handle everyday digital chores cleanly in your browser: check word, character, and UTF-8 byte counts; convert text across 8 letter cases; remove duplicate lines or unwanted HTML tags; format, validate, and minify JSON; encode and decode UTF-8 Base64 or URL query strings; generate strong Web Crypto passwords, RFC 4122 UUIDs, and static QR codes; and convert Unix timestamps, HEX/RGB/HSL colors, and physical units.`;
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
        title: 'Text Counters, Case Formatting & Cleanup',
        description: 'Count words, characters, lines, and UTF-8 bytes, switch across 8 letter cases, deduplicate lists, and clean pasted text.',
        whenToChoose: 'Choose Word Counter or Character Counter to check length caps, Text Case Converter for Title/camel/snake cases, Remove Duplicate Lines for unique entries, or Text Cleaner.',
        toolSlugs: ['word-counter', 'character-counter', 'text-case-converter', 'remove-duplicate-lines', 'text-cleaner'],
      },
      {
        title: 'JSON Validation, Encoding & CSS Colors',
        description: 'Validate and beautify JSON objects, encode UTF-8 Base64 and URL parameters, and convert HEX/RGB/HSL colors.',
        whenToChoose: 'Choose JSON Formatter to pinpoint syntax errors, Base64 Encoder/Decoder or URL Encoder/Decoder for string encoding, or Color Converter for web palettes.',
        toolSlugs: ['json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder', 'color-converter'],
      },
      {
        title: 'Generators for Passwords, UUIDs & Static QR Codes',
        description: 'Create Web Crypto random passwords, RFC 4122 version 4 UUIDs, random strings, and 400×400 PNG QR codes.',
        whenToChoose: 'Choose Password Generator for account credentials, UUID Generator for unique v4 IDs, Random String Generator for tokens, or QR Code Generator for URL/Wi-Fi QR PNGs.',
        toolSlugs: ['password-generator', 'uuid-generator', 'random-string-generator', 'qr-code-generator'],
      },
      {
        title: 'Unix Timestamps, Units & Chronological Age',
        description: 'Decode 10-digit/13-digit Unix epochs, convert 8 unit categories, and compute exact chronological age.',
        whenToChoose: 'Choose Timestamp Converter for API epoch logs, Unit Converter for metric/imperial measurements, or Age Calculator for exact years, months, and days.',
        toolSlugs: ['timestamp-converter', 'unit-converter', 'age-calculator'],
      },
    ],
    comparisonTable: [
      {
        recommendedTool: 'Word Counter',
        toolSlug: 'word-counter',
        task: 'Count words, sentences, paragraphs, and reading pace',
        whyChoose: 'Shows live word density and platform length limits without saving text.',
        outputFormat: 'Live counters',
      },
      {
        recommendedTool: 'Text Cleaner',
        toolSlug: 'text-cleaner',
        task: 'Strip extra whitespace, blank lines, and pasted HTML',
        whyChoose: 'Applies 6 selectable cleanup rules in one pass before publishing.',
        outputFormat: 'Clean plain text',
      },
      {
        recommendedTool: 'JSON Formatter',
        toolSlug: 'json-formatter',
        task: 'Validate JSON syntax, indent keys, or minify payloads',
        whyChoose: 'Pinpoints syntax errors clearly and formats 2/4 spaces locally.',
        outputFormat: 'JSON text',
      },
      {
        recommendedTool: 'Base64 Encoder / Decoder',
        toolSlug: 'base64-encoder-decoder',
        task: 'Encode or decode UTF-8 text safely to Base64',
        whyChoose: 'Handles multi-byte Unicode text cleanly without server calls.',
        outputFormat: 'UTF-8 / Base64',
      },
      {
        recommendedTool: 'Password Generator',
        toolSlug: 'password-generator',
        task: 'Generate random multi-character credentials',
        whyChoose: 'Uses Web Crypto API entropy with custom character sets.',
        outputFormat: 'Copied string',
      },
      {
        recommendedTool: 'Timestamp Converter',
        toolSlug: 'timestamp-converter',
        task: 'Convert Unix seconds/milliseconds to readable UTC/local time',
        whyChoose: 'Detects 10-digit seconds vs. 13-digit milliseconds automatically.',
        outputFormat: 'ISO / Local date',
      },
    ],
    workflows: [
      {
        title: 'Clean & Standardize Pasted Drafts or Lists',
        scenario: 'Prepare messy copied notes or spreadsheet columns for publication.',
        steps: [
          'Strip stray HTML tags, line breaks, and extra spacing in Text Cleaner.',
          'Deduplicate and sort list entries alphabetically via Remove Duplicate Lines.',
          'Verify final character/word counts in Word Counter or Character Counter.',
        ],
        toolSlugs: ['text-cleaner', 'remove-duplicate-lines', 'word-counter'],
      },
      {
        title: 'Inspect API Payloads & Logs Safely',
        scenario: 'Format responses and decode timestamps or encoded parameters in browser.',
        steps: [
          'Validate and pretty-print JSON structure with JSON Formatter.',
          'Decode percent-encoded strings or Base64 tokens with URL/Base64 utilities.',
          'Translate Unix epoch timestamps into readable dates with Timestamp Converter.',
        ],
        toolSlugs: ['json-formatter', 'url-encoder-decoder', 'timestamp-converter'],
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
    h1: 'Student & Productivity Hub',
    get description() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      return `Focused workflows for calculating semester results, preparing assignments, checking essay length, organizing study sessions, and finalizing submissions (${sCount} academic solvers + ${uCount} utilities).`;
    },
    icon: 'GraduationCapIcon',
    metaTitle: 'Student Productivity & Assignment Tools | Tooleora',
    metaDescription: 'Calculate semester results, check essay length, prepare assignments, organize study sessions, and format files for submission right in your browser.',
    get introParagraph() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      const total = TOOLS.filter((t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility').length;
      return `Coursework rarely fits into one box. Whether you are calculating semester results, preparing assignments, checking an essay’s word and sentence count, organizing focused study sessions, or formatting lab submissions, this hub brings ${sCount} academic calculators and ${uCount} everyday text and formatting utilities (${total} tools total) into one filterable workspace.`;
    },
    get highlights() {
      const sCount = TOOLS.filter((t) => t.category === 'student').length;
      const uCount = TOOLS.filter((t) => t.category === 'utility').length;
      const total = TOOLS.filter((t) => t.category === 'student' || t.category === 'utility' || t.category === 'student-utility').length;
      return [
        `Unified ${total}-tool student workspace combining Academic Solvers (${sCount}) and Daily Utilities (${uCount})`,
        'Calculating Semester Results: GPA, CGPA, Weighted Final Grade Targets, and Marks Percentage',
        'Checking Essay Length & Assignment Drafts: Word Counter, Character Counter, Sentence Counter, Reading Time, and Text Cleaner',
        'Organizing Study Sessions & Submission Prep: Pomodoro & Study Timers, Exam Countdowns, Unit Converter, and JSON Formatting',
      ];
    },
    toolTypes: [
      {
        title: 'Calculating Semester Results & Grade Projections',
        description: 'Track credit-weighted GPA, multi-term CGPA, marks percentages, and the final exam score needed to hit a target grade.',
        whenToChoose: 'Use GPA Calculator, CGPA Calculator, Grade Calculator, and Marks Percentage Calculator before midterm or final exams.',
        toolSlugs: ['gpa-calculator', 'cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
      },
      {
        title: 'Checking Essay Length & Cleaning Drafts',
        description: 'Verify essay word and character limits, inspect sentence lengths, estimate presentation speaking time, and clean copied formatting.',
        whenToChoose: 'Use Word Counter, Character Counter, Sentence Counter, Reading Time Calculator, Text Cleaner, and Text Case Converter together.',
        toolSlugs: ['word-counter', 'character-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'text-case-converter', 'remove-duplicate-lines'],
      },
      {
        title: 'Preparing Assignments & Problem Sets',
        description: 'Work through step-by-step fractions, ratios, percentage changes, averages, physical unit conversions, and scientific equations.',
        whenToChoose: 'Use Fraction Calculator, Ratio Calculator, Percentage calculators, Average Calculator, Unit Converter, and Scientific Calculator.',
        toolSlugs: ['fraction-calculator', 'ratio-calculator', 'percentage-calculator', 'percentage-increase-calculator', 'percentage-decrease-calculator', 'average-calculator', 'unit-converter', 'scientific-calculator'],
      },
      {
        title: 'Organizing Study Sessions & Preparing Submissions',
        description: 'Pace revision blocks, count days to exam deadlines, and format technical or lab files cleanly before submission.',
        whenToChoose: 'Use Pomodoro Timer, Study Timer, Date Difference Calculator, JSON Formatter, Base64/URL Encoders, UUIDs, and QR Code Generator.',
        toolSlugs: ['pomodoro-timer', 'study-timer', 'date-difference-calculator', 'age-calculator', 'json-formatter', 'base64-encoder-decoder', 'url-encoder-decoder', 'uuid-generator', 'timestamp-converter', 'qr-code-generator'],
      },
    ],
    comparisonTable: [
      {
        recommendedTool: 'GPA Calculator',
        toolSlug: 'gpa-calculator',
        task: 'Calculate semester results across credit hours and grading scales',
        whyChoose: 'Supports 4.0, 4.33, and 5.0 scales with course credit weighting.',
        outputFormat: 'Credit-weighted GPA',
      },
      {
        recommendedTool: 'Word Counter',
        toolSlug: 'word-counter',
        task: 'Check essay length, reading time, and paragraph totals',
        whyChoose: 'Pairs live word goals and readability with presentation speaking times.',
        outputFormat: 'Live text stats',
      },
      {
        recommendedTool: 'Grade Calculator',
        toolSlug: 'grade-calculator',
        task: 'Find needed final exam score from current coursework weights',
        whyChoose: 'Shows whether a target grade is still mathematically achievable.',
        outputFormat: 'Percentage target',
      },
      {
        recommendedTool: 'Pomodoro Timer',
        toolSlug: 'pomodoro-timer',
        task: 'Organize structured 25-minute focus and 5-minute break blocks',
        whyChoose: 'Keeps study sessions paced directly inside your browser tab.',
        outputFormat: 'Countdown timer',
      },
    ],
    workflows: [
      {
        title: 'Essay Checking & Presentation Prep Workflow',
        scenario: 'Clean research notes, confirm assignment length limits, and time an oral summary.',
        steps: [
          'Remove stray spacing from copied quotes in Text Cleaner.',
          'Verify word, character, and sentence counts in Word Counter and Sentence Counter.',
          'Estimate oral presentation pacing with Reading Time Calculator.',
        ],
        toolSlugs: ['text-cleaner', 'word-counter', 'reading-time-calculator'],
      },
      {
        title: 'Exam Prep, Results & Lab Submission Workflow',
        scenario: 'Schedule study blocks, verify target exam scores, and format lab data for turn-in.',
        steps: [
          'Run timed revision intervals using Pomodoro Timer or Study Timer.',
          'Calculate target final exam scores in Grade Calculator and term standings in GPA Calculator.',
          'Check experimental units in Unit Converter and validate structured lab data in JSON Formatter.',
        ],
        toolSlugs: ['pomodoro-timer', 'grade-calculator', 'gpa-calculator', 'unit-converter', 'json-formatter'],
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
    h1: 'Free Online Image Compressor',
    slug: 'image-compressor',
    category: 'image',
    description: 'Compress JPG, PNG, WebP, and BMP images in your browser while preserving the original pixel width and height.',
    metaTitle: 'Free Online Image Compressor | Tooleora',
    metaDescription: 'Compress JPG, PNG, WebP, and BMP images in your browser. Compare visual quality and file size while preserving the original pixel dimensions.',
    icon: 'Minimize2',
    isPopular: true,
    isFeatured: true,
    badge: 'Popular',
    relatedSlugs: ['photo-size-reducer', 'image-resizer', 'jpg-to-webp', 'png-to-webp', 'crop-image'],
  },
  // 2. IMAGE RESIZER
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    h1: 'Resize Images by Pixels or Percentage',
    slug: 'image-resizer',
    category: 'image',
    description: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixel dimensions (1 to 10,000 px) or percentage scale presets with aspect ratio lock.',
    metaTitle: 'Resize Image in Pixels or Percentage | Tooleora',
    metaDescription: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixels or percentage presets (25% to 200%) with optional aspect ratio locking.',
    icon: 'Scaling',
    isPopular: true,
    isFeatured: true,
    badge: 'Essential',
    relatedSlugs: ['image-compressor', 'aspect-ratio-calculator', 'crop-image', 'social-media-resizer', 'passport-photo-resizer'],
  },
  // 3. JPG TO PNG
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    h1: 'Convert JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image',
    description: 'Convert JPG and JPEG images into lossless PNG files in your browser while preserving the exact pixel width and height.',
    metaTitle: 'Convert JPG to PNG Online | Tooleora',
    metaDescription: 'Convert JPG and JPEG photos into lossless PNG files in your browser while preserving the exact pixel width and height without extra loss.',
    icon: 'FileImage',
    isPopular: true,
    relatedSlugs: ['png-to-jpg', 'png-to-webp', 'image-compressor', 'transparent-background-checker', 'image-resizer'],
  },
  // 4. PNG TO JPG
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    h1: 'Convert PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image',
    description: 'Convert PNG images to JPEG online with selectable White, Black, or custom fill colors for transparent areas and adjustable quality.',
    metaTitle: 'Convert PNG to JPG with Background Color | Tooleora',
    metaDescription: 'Convert PNG images to JPEG online. Choose white, black, or a custom fill color for transparent areas and adjust the JPEG output quality.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    relatedSlugs: ['jpg-to-png', 'png-to-webp', 'image-compressor', 'transparent-background-checker', 'bmp-to-jpg'],
  },
  // 5. JPG TO WEBP
  {
    id: 'jpg-to-webp',
    name: 'JPG to WebP',
    h1: 'Convert JPG to WebP',
    slug: 'jpg-to-webp',
    category: 'image',
    description: 'Convert JPG and JPEG images to modern WebP format in your browser with adjustable 10%–100% output quality and live size comparison.',
    metaTitle: 'Convert JPG to WebP for Web Images | Tooleora',
    metaDescription: 'Convert JPG and JPEG images to modern WebP format in your browser. Adjust output quality from 10% to 100% and compare file sizes first.',
    icon: 'Zap',
    isFeatured: true,
    badge: 'Next-Gen',
    relatedSlugs: ['webp-to-jpg', 'png-to-webp', 'image-compressor', 'jpg-to-png'],
  },
  // 6. PNG TO WEBP
  {
    id: 'png-to-webp',
    name: 'PNG to WebP',
    h1: 'Convert PNG to WebP',
    slug: 'png-to-webp',
    category: 'image',
    description: 'Convert opaque or transparent PNG graphics to WebP online while preserving alpha channels and tuning output quality.',
    metaTitle: 'Convert PNG to WebP with Transparency | Tooleora',
    metaDescription: 'Convert opaque or transparent PNG graphics to WebP online. Preserve alpha channels, adjust quality from 10% to 100%, and check file size.',
    icon: 'Layers',
    relatedSlugs: ['webp-to-png', 'png-to-jpg', 'transparent-background-checker', 'jpg-to-webp', 'image-compressor'],
  },
  // 7. WEBP TO JPG
  {
    id: 'webp-to-jpg',
    name: 'WebP to JPG',
    h1: 'Convert WebP to JPG',
    slug: 'webp-to-jpg',
    category: 'image',
    description: 'Convert downloaded WebP images to widely supported JPG format online with custom solid background fill and quality controls.',
    metaTitle: 'Convert WebP to JPG Online | Tooleora',
    metaDescription: 'Convert downloaded WebP images to widely supported JPG format online. Fill transparent regions with solid color and tune output quality.',
    icon: 'Repeat',
    relatedSlugs: ['webp-to-png', 'jpg-to-webp', 'png-to-webp', 'image-compressor'],
  },
  // 8. WEBP TO PNG
  {
    id: 'webp-to-png',
    name: 'WebP to PNG',
    h1: 'Convert WebP to PNG',
    slug: 'webp-to-png',
    category: 'image',
    description: 'Convert WebP graphics, stickers, and photos into lossless PNG files in your browser while preserving alpha transparency.',
    metaTitle: 'Convert WebP to PNG Online | Tooleora',
    metaDescription: 'Convert WebP graphics, stickers, and photos to lossless PNG files in your browser while preserving full RGBA transparency and pixels.',
    icon: 'RefreshCw',
    relatedSlugs: ['png-to-webp', 'webp-to-jpg', 'transparent-background-checker', 'image-compressor'],
  },
  // 9. IMAGE TO PDF
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    h1: 'Convert Images to PDF',
    slug: 'image-to-pdf',
    category: 'image',
    description: 'Combine single or multiple JPG, PNG, WebP, GIF, and BMP images into one PDF in your browser with page reordering and layout controls.',
    metaTitle: 'Convert Multiple Images into One PDF | Tooleora',
    metaDescription: 'Combine single or multiple JPG, PNG, WebP, GIF, and BMP images into one PDF in your browser. Reorder pages and set A4 or US Letter layouts.',
    icon: 'FileText',
    isPopular: true,
    isFeatured: true,
    badge: 'Popular',
    relatedSlugs: ['jpg-to-pdf', 'png-to-pdf', 'merge-pdf', 'image-compressor'],
  },
  // 10. CROP IMAGE
  {
    id: 'crop-image',
    name: 'Crop Image',
    h1: 'Crop Images Online',
    slug: 'crop-image',
    category: 'image',
    description: 'Crop JPG, PNG, WebP, GIF, and BMP images using preset aspect ratios (1:1, 4:3, 16:9, 3:2) or exact pixel width, height, and X/Y offsets.',
    metaTitle: 'Crop Images Online with Precise Dimensions | Tooleora',
    metaDescription: 'Crop JPG, PNG, WebP, GIF, and BMP images using preset ratios (1:1, 4:3, 16:9, 3:2) or custom pixel width, height, and X/Y offsets.',
    icon: 'Crop',
    badge: 'Popular',
    relatedSlugs: ['image-resizer', 'social-media-resizer', 'passport-photo-resizer', 'aspect-ratio-calculator', 'image-compressor'],
  },
  // 11. ROTATE & FLIP IMAGE
  {
    id: 'rotate-flip-image',
    name: 'Rotate & Flip Image',
    h1: 'Rotate and Flip Images',
    slug: 'rotate-flip-image',
    category: 'image',
    description: 'Rotate images 90° left or right and mirror horizontally or vertically in one browser workspace and download a lossless PNG.',
    metaTitle: 'Rotate and Flip Images in One Tool | Tooleora',
    metaDescription: 'Rotate images 90° left or right and mirror horizontally or vertically in one browser workspace. Export a lossless PNG in a single pass.',
    icon: 'RotateCw',
    relatedSlugs: ['rotate-image', 'flip-image', 'crop-image', 'image-resizer', 'image-compressor'],
  },
  // 12. ADD WATERMARK
  {
    id: 'add-watermark',
    name: 'Add Watermark',
    h1: 'Add Text Watermark to Images',
    slug: 'add-watermark',
    category: 'image',
    description: 'Add custom text watermarks to JPG, PNG, WebP, GIF, and BMP photos online with font size, opacity, color, and 9-point positioning.',
    metaTitle: 'Add a Custom Text Watermark to Images | Tooleora',
    metaDescription: 'Add custom text watermarks to JPG, PNG, WebP, GIF, and BMP photos online. Adjust font size, opacity, color, and nine placement anchors.',
    icon: 'Stamp',
    badge: 'Popular',
    relatedSlugs: ['image-compressor', 'social-media-resizer', 'crop-image', 'image-resizer'],
  },
  // 13. SOCIAL MEDIA IMAGE RESIZER
  {
    id: 'social-media-resizer',
    name: 'Social Media Image Resizer',
    h1: 'Social Media Image Resizer',
    slug: 'social-media-resizer',
    category: 'image',
    description: 'Format images for Instagram, YouTube, Facebook, LinkedIn, and X/Twitter using built-in platform presets or custom Cover/Fit framing.',
    metaTitle: 'Social Media Image Resizer | Tooleora',
    metaDescription: 'Format images for Instagram, YouTube, Facebook, LinkedIn, and X/Twitter using built-in platform presets or custom Cover/Fit framing in browser.',
    icon: 'Share2',
    badge: 'Popular',
    relatedSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator', 'add-watermark', 'image-compressor'],
  },
  // 14. PERCENTAGE CALCULATOR
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    h1: 'Percentage Calculator',
    slug: 'percentage-calculator',
    category: 'student',
    description: 'Find a percentage of a number, determine what percentage one value represents of another, or calculate directional percentage change in your browser.',
    metaTitle: 'Calculate Percentages of Numbers | Tooleora',
    metaDescription: 'Find a percentage of a number, determine what percentage one value represents of another, or calculate directional percentage change.',
    icon: 'Percent',
    isPopular: true,
    isFeatured: true,
    badge: 'Popular',
    relatedSlugs: ['percentage-increase-calculator', 'percentage-decrease-calculator', 'marks-percentage-calculator', 'ratio-calculator'],
  },
  // 15. AGE CALCULATOR
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    h1: 'Chronological Age Calculator',
    slug: 'age-calculator',
    category: 'utility',
    description: 'Calculate chronological age in completed years, months, and days between a birth date and today or any selected comparison date.',
    metaTitle: 'Age Calculator by Date of Birth | Tooleora',
    metaDescription: 'Calculate chronological age in completed years, months, and days using a birth date and a selected comparison date in your browser.',
    icon: 'Calendar',
    isPopular: true,
    relatedSlugs: ['date-difference-calculator', 'timestamp-converter', 'study-timer'],
  },
  // 16. GPA CALCULATOR
  {
    id: 'gpa-calculator',
    name: 'GPA Calculator',
    h1: 'Semester GPA Calculator',
    slug: 'gpa-calculator',
    category: 'student',
    description: 'Calculate semester GPA using course letter grades and credit hours across Standard 4.0, Honors 4.33, and 5.0 grading scales.',
    metaTitle: 'Semester GPA Calculator with Credit Hours | Tooleora',
    metaDescription: 'Calculate semester GPA using course grades and credit hours in your browser. Choose a supported grading scale and understand the weighted result.',
    icon: 'GraduationCap',
    isPopular: true,
    isFeatured: true,
    badge: 'Academic',
    relatedSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator', 'percentage-calculator'],
  },
  // 17. WORD COUNTER
  {
    id: 'word-counter',
    name: 'Word Counter',
    h1: 'Online Word Counter',
    slug: 'word-counter',
    category: 'utility',
    description: 'Check word counts, characters, writing goals, reading time, and readability directly in your browser before submitting written work.',
    metaTitle: 'Word Counter for Essays and Written Text | Tooleora',
    metaDescription: 'Check word counts, characters, writing goals, reading time, and readability. Review text directly in your browser before submitting written work.',
    icon: 'AlignLeft',
    isPopular: true,
    badge: 'Essential',
    relatedSlugs: ['character-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'remove-duplicate-lines'],
  },
  // 18. CHARACTER COUNTER
  {
    id: 'character-counter',
    name: 'Character Counter',
    h1: 'Character Counter',
    slug: 'character-counter',
    category: 'utility',
    description: 'Measure text characters with and without whitespace, word count, lines, and UTF-8 bytes against custom character limits in your browser.',
    metaTitle: 'Character Counter with Spaces & Byte Count | Tooleora',
    metaDescription: 'Measure text characters with and without whitespace, word count, lines, and UTF-8 bytes. Check text against a custom character limit.',
    icon: 'Type',
    badge: 'Popular',
    relatedSlugs: ['word-counter', 'sentence-counter', 'reading-time-calculator', 'text-cleaner', 'text-case-converter', 'remove-duplicate-lines'],
  },
  // 19. UNIT CONVERTER
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    h1: 'Online Unit Converter',
    slug: 'unit-converter',
    category: 'utility',
    description: 'Convert supported length, weight, temperature, area, volume, time, data, and speed units using category-specific conversion controls.',
    metaTitle: 'Online Unit Converter for Everyday Measurements | Tooleora',
    metaDescription: 'Convert supported length, weight, temperature, area, volume, time, data, and speed units using category-specific conversion controls.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    relatedSlugs: ['percentage-calculator', 'aspect-ratio-calculator', 'scientific-calculator', 'ratio-calculator'],
  },
  // 20. STUDY TIMER
  {
    id: 'study-timer',
    name: 'Study Timer',
    h1: 'Online Study Timer',
    slug: 'study-timer',
    category: 'student',
    description: 'Organize study sessions with preset or custom work (1–180 min) and break (1–60 min) durations, countdown controls, and session tracking.',
    metaTitle: 'Study Timer with Custom Focus Sessions | Tooleora',
    metaDescription: 'Organize study sessions with preset or custom work and break durations. Use countdown controls and session tracking to structure your study time.',
    icon: 'Clock',
    isPopular: true,
    badge: 'Popular',
    relatedSlugs: ['pomodoro-timer', 'reading-time-calculator', 'gpa-calculator', 'word-counter'],
  },
  // 21. QR CODE GENERATOR
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    h1: 'QR Code Generator',
    slug: 'qr-code-generator',
    category: 'utility',
    description: 'Create static QR codes for websites, plain text, Wi-Fi details, email, or phone numbers. Customize colors and download the PNG.',
    metaTitle: 'Generate Static QR Codes Online | Tooleora',
    metaDescription: 'Create QR codes for websites, plain text, Wi-Fi details, email, or phone numbers. Customize colors and download the generated PNG.',
    icon: 'QrCode',
    isPopular: true,
    isFeatured: true,
    badge: 'Popular',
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
