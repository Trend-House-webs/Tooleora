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
    detailedDescription: 'Large image files can slow down websites and make attachments difficult to share. Compress JPG, PNG, WebP, and BMP files in your browser to reduce byte weight while keeping the original width and height. Compare the compressed preview against the original image before downloading.',
    metaTitle: 'Free Online Image Compressor | Tooleora',
    metaDescription: 'Compress JPG, PNG, WebP, and BMP images in your browser. Compare visual quality and file size while preserving the original pixel dimensions.',
    icon: 'Minimize2',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Select your image (JPG, PNG, WebP, or BMP) and start with the Balanced 75% quality setting, or adjust the slider between 10% and 100%. Compare the compressed preview with the original and download the result when the file size and appearance meet your needs. JPEG and WebP compression discard visual detail to reduce file size, while PNG compression at lower settings reduces the available color palette; if an image is already tightly compressed, the original file is kept if re-encoding would make it larger. For strict kilobyte portal caps, use [Photo Size Reducer](/tools/photo-size-reducer), or check [How to Compress Images Online](/guides/how-to-compress-images-online).',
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
    h1: 'Resize Images by Pixels or Percentage',
    slug: 'image-resizer',
    category: 'image',
    description: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixel dimensions (1 to 10,000 px) or percentage scale presets with aspect ratio lock.',
    detailedDescription: 'Change the pixel width and height of JPG, PNG, WebP, GIF, and BMP images directly in your browser. Enter custom dimensions between 1 and 10,000 pixels or use 25%, 50%, 75%, and 200% scale presets, lock aspect ratio to avoid distortion, and export as JPEG, PNG, or WebP.',
    metaTitle: 'Resize Image in Pixels or Percentage | Tooleora',
    metaDescription: 'Resize JPG, PNG, WebP, GIF, and BMP images by exact pixels or percentage presets (25% to 200%) with optional aspect ratio locking.',
    icon: 'Scaling',
    isFeatured: true,
    isPopular: true,
    badge: 'Essential',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP file and enter a target Width or Height between 1 and 10,000 pixels, or pick a 25%, 50%, 75%, or 200% percentage scale preset. Keep Ratio Locked enabled so the paired dimension updates automatically without stretching, or unlock it for custom target dimensions. Choose JPEG, PNG, or WebP output, check the New Target resolution readout, and download the resized file. Read our [How to Resize an Image Without Losing Quality](/guides/how-to-resize-an-image-without-losing-quality) guide for best results.',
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
      outputDetail: 'Exported as {name}-2000x1500.jpg · Zero stretching or distortion.',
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
    h1: 'Convert JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image',
    description: 'Convert JPG and JPEG images into lossless PNG files in your browser while preserving the exact pixel width and height.',
    detailedDescription: 'Transcode JPG and JPEG photos into lossless PNG files directly in your browser. Converting to PNG preserves decoded pixels without adding new JPEG compression artifacts during further edits, though it cannot restore detail already lost in the source JPEG or make a solid background transparent.',
    metaTitle: 'Convert JPG to PNG Online | Tooleora',
    metaDescription: 'Convert JPG and JPEG photos into lossless PNG files in your browser while preserving the exact pixel width and height without extra loss.',
    icon: 'FileImage',
    isPopular: true,
    usageGuide: 'Select a .jpg or .jpeg image to decode it onto an HTML5 Canvas and save a lossless .png copy at the same pixel width and height. Converting a JPEG to PNG prevents fresh JPEG generation loss during graphic edits, though it does not sharpen prior compression artifacts or automatically erase a solid background. Compare Original File Size and Converted PNG Size, then click Download PNG Image. Learn more in [JPG vs PNG vs WebP Format Guide](/guides/jpg-vs-png-vs-webp).',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG or JPEG File',
        description: 'Drop any .jpg or .jpeg image from your device into the browser dropzone.',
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
        description: 'Click Download PNG Image to save {filename}-converted.png to your device.',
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
    h1: 'Convert PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image',
    description: 'Convert PNG images to JPEG online with selectable White, Black, or custom fill colors for transparent areas and adjustable quality.',
    detailedDescription: 'Convert PNG files into compact JPG images in your browser. Because JPEG does not store alpha transparency, choose White (#ffffff), Black (#000000), or any custom hex background fill color for transparent areas and tune JPEG Output Quality from 10% to 100% (default 90%).',
    metaTitle: 'Convert PNG to JPG with Background Color | Tooleora',
    metaDescription: 'Convert PNG images to JPEG online. Choose white, black, or a custom fill color for transparent areas and adjust the JPEG output quality.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    usageGuide: 'Upload a .png file, choose a Background Color for Transparent Areas (White `#ffffff`, Black `#000000`, or a custom color picker/hex value), and adjust the Output Quality slider from 10% to 100% (default 90%). Transparent regions composite cleanly onto your chosen background color before encoding, and you can compare Original File Size and Converted JPG Size before downloading.',
    howToUse: [
      {
        step: 1,
        title: 'Select Your PNG Image',
        description: 'Drop an opaque or transparent .png photo, screenshot, or cutout into the converter.',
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
    h1: 'Convert JPG to WebP',
    slug: 'jpg-to-webp',
    category: 'image',
    description: 'Convert JPG and JPEG images to modern WebP format in your browser with adjustable 10%–100% output quality and live size comparison.',
    detailedDescription: 'Convert JPG and JPEG photos to WebP in your browser. Adjust Output Quality from 10% to 100% (default 90%) and compare Original File Size against Converted WEBP Size—actual savings vary with how tightly the source JPEG was compressed and your selected quality level.',
    metaTitle: 'Convert JPG to WebP for Web Images | Tooleora',
    metaDescription: 'Convert JPG and JPEG images to modern WebP format in your browser. Adjust output quality from 10% to 100% and compare file sizes first.',
    icon: 'Zap',
    isFeatured: true,
    badge: 'Next-Gen',
    usageGuide: 'Select a .jpg or .jpeg photo and adjust the Output Quality slider (10% to 100% in 5% steps, defaulting to 90%) to balance visual clarity and byte weight. Actual file size changes depend on how heavily the original JPEG was compressed and your chosen quality setting, so review the live Original File Size vs. Converted WEBP Size comparison before downloading.',
    howToUse: [
      {
        step: 1,
        title: 'Select a JPG or JPEG Image',
        description: 'Upload a .jpg or .jpeg photo from your device into the browser workspace.',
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
        description: 'Click Download WEBP Image to save {filename}-converted.webp at its original pixel dimensions.',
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
    h1: 'Convert PNG to WebP',
    slug: 'png-to-webp',
    category: 'image',
    description: 'Convert opaque or transparent PNG graphics to WebP online while preserving alpha channels and tuning output quality.',
    detailedDescription: 'Convert PNG icons, cutouts, screenshots, and graphics into compact WebP images in your browser. Keeps full RGBA alpha transparency intact while letting you adjust Output Quality from 10% to 100% (default 90%) and inspect live size savings.',
    metaTitle: 'Convert PNG to WebP with Transparency | Tooleora',
    metaDescription: 'Convert opaque or transparent PNG graphics to WebP online. Preserve alpha channels, adjust quality from 10% to 100%, and check file size.',
    icon: 'Layers',
    usageGuide: 'Select a .png file and set the Output Quality slider between 10% and 100% (default 90%) to export .webp while keeping transparent regions intact. Inspect the preview on a dotted canvas alongside Original File Size and Converted WEBP Size, then click Download WEBP Image. For merchants preparing transparent product cutouts and managing online catalog workflows, you can also explore e-commerce seller utilities on [SellersKit](https://sellerskit.online).',
    howToUse: [
      {
        step: 1,
        title: 'Select a PNG Graphic or Photo',
        description: 'Upload any opaque or transparent .png file into the conversion workspace.',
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
        description: 'Click Download WEBP Image to save {filename}-converted.webp with transparency intact.',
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
    h1: 'Convert WebP to JPG',
    slug: 'webp-to-jpg',
    category: 'image',
    description: 'Convert downloaded WebP images to widely supported JPG format online with custom solid background fill and quality controls.',
    detailedDescription: 'Convert WebP photos and graphics into standard JPG files directly in your browser for compatibility with older apps, upload forms, and print labs. Fill transparent areas with White (#ffffff), Black (#000000), or a custom hex color and adjust Output Quality from 10% to 100%.',
    metaTitle: 'Convert WebP to JPG Online | Tooleora',
    metaDescription: 'Convert downloaded WebP images to widely supported JPG format online. Fill transparent regions with solid color and tune output quality.',
    icon: 'Repeat',
    usageGuide: 'Select a .webp image, pick a Background Color for Transparent Areas (`#ffffff`, `#000000`, or any custom hex color) in case your WebP file contains transparent margins, and set Output Quality from 10% to 100% (default 90%). Check Original File Size against Converted JPG Size, then click Download JPG Image.',
    howToUse: [
      {
        step: 1,
        title: 'Select a WebP File',
        description: 'Upload any .webp photo or graphic saved from a website or app.',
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
        description: 'Click Download JPG Image to save {filename}-converted.jpg at full native pixel dimensions.',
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
    h1: 'Convert WebP to PNG',
    slug: 'webp-to-png',
    category: 'image',
    description: 'Convert WebP graphics, stickers, and photos into lossless PNG files in your browser while preserving alpha transparency.',
    detailedDescription: 'Convert WebP images to lossless PNG format in your browser. Preserves full RGBA alpha-channel transparency and exact pixel width and height without quality sliders or server uploads, ready for graphic editors, presentations, and desktop software.',
    metaTitle: 'Convert WebP to PNG Online | Tooleora',
    metaDescription: 'Convert WebP graphics, stickers, and photos to lossless PNG files in your browser while preserving full RGBA transparency and pixels.',
    icon: 'RefreshCw',
    usageGuide: 'Upload a .webp image to decode its RGBA pixel grid at original resolution and save a lossless .png copy with transparent areas intact. Compare Original File Size against Converted PNG Size in the summary bar and click Download PNG Image.',
    howToUse: [
      {
        step: 1,
        title: 'Select a WebP Image',
        description: 'Drop any opaque or transparent .webp graphic, sticker, or photo into the converter.',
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
        description: 'Click Download PNG Image to save {filename}-converted.png at 100% original resolution.',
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
    h1: 'Convert Images to PDF',
    slug: 'image-to-pdf',
    category: 'image',
    description: 'Combine single or multiple JPG, PNG, WebP, GIF, and BMP images into one PDF in your browser with page reordering and layout controls.',
    detailedDescription: 'Turn individual photos or mixed-format image batches (JPG, PNG, WebP, GIF, and BMP) into a single organized PDF file directly in your browser. Reorder pages with Move Up and Move Down controls, pick Portrait or Landscape orientation, choose A4 or US Letter size, and set None (0mm), 10mm, or 20mm margins.',
    metaTitle: 'Convert Multiple Images into One PDF | Tooleora',
    metaDescription: 'Combine single or multiple JPG, PNG, WebP, GIF, and BMP images into one PDF in your browser. Reorder pages and set A4 or US Letter layouts.',
    icon: 'FileText',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Select one or multiple JPG, PNG, WebP, GIF, or BMP images (or add extra files anytime) and arrange the exact page sequence using Move Up, Move Down, and Remove controls. Choose Portrait or Landscape orientation, A4 or US Letter paper format, and None (0mm), 10mm, or 20mm page margins—each image scales proportionally inside the printable sheet—then click Download PDF Document. See [How to Convert Images to PDF](/guides/how-to-convert-images-to-pdf) for workflow tips.',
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
    h1: 'Crop Images Online',
    slug: 'crop-image',
    category: 'image',
    description: 'Crop JPG, PNG, WebP, GIF, and BMP images using preset aspect ratios (1:1, 4:3, 16:9, 3:2) or exact pixel width, height, and X/Y offsets.',
    detailedDescription: 'Remove unwanted edges or isolate a specific area of JPG, PNG, WebP, GIF, and BMP images in your browser. Choose Freeform or standard aspect ratio presets (1:1, 4:3, 16:9, 3:2), fine-tune exact pixel Width, Height, Offset X, and Offset Y coordinates, and export a lossless PNG.',
    metaTitle: 'Crop Images Online with Precise Dimensions | Tooleora',
    metaDescription: 'Crop JPG, PNG, WebP, GIF, and BMP images using preset ratios (1:1, 4:3, 16:9, 3:2) or custom pixel width, height, and X/Y offsets.',
    icon: 'Crop',
    badge: 'Popular',
    usageGuide: 'Select a JPG, PNG, WebP, GIF, or BMP image and choose an Aspect Ratio Preset—Freeform, 1:1 Square, 4:3 Standard, 16:9 Wide, or 3:2 Photo—to position a crop frame on your canvas. Fine-tune Crop Width (px), Crop Height (px), Offset X (Left), and Offset Y (Top) to frame the exact subject area without stretching, then click Crop & Download PNG to save your selection at native pixel sharpness.',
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
        description: 'Click Crop & Download PNG to extract the selected region as a lossless .png file.',
      },
    ],
    visualExample: {
      title: 'Extracting a Centered 1:1 Square Avatar from a 1920×1080 Photo',
      caption: 'Cropping extracts the exact rectangular pixel sub-grid (Offset X, Offset Y, Crop Width, Crop Height) without resampling.',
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
    h1: 'Rotate and Flip Images',
    slug: 'rotate-flip-image',
    category: 'image',
    description: 'Rotate images 90° left or right and mirror horizontally or vertically in one browser workspace and download a lossless PNG.',
    detailedDescription: 'Combine 90° left/right rotation with horizontal and vertical mirroring in a single pass. Useful when a sideways mobile scan or camera photo also needs un-mirroring, automatically swapping canvas width and height on 90° and 270° turns before exporting a lossless PNG.',
    metaTitle: 'Rotate and Flip Images in One Tool | Tooleora',
    metaDescription: 'Rotate images 90° left or right and mirror horizontally or vertically in one browser workspace. Export a lossless PNG in a single pass.',
    icon: 'RotateCw',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP file and combine 90° Left, 90° Right, Flip Horizontal, and Flip Vertical controls in any sequence. The workspace tracks cumulative rotation (`0°`, 90°, 180°, 270°) and active mirror states, transposes dimensions on 90°/270° rotations so no corners are clipped, and exports a single-pass lossless PNG.',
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
    h1: 'Add Text Watermark to Images',
    slug: 'add-watermark',
    category: 'image',
    description: 'Add custom text watermarks to JPG, PNG, WebP, GIF, and BMP photos online with font size, opacity, color, and 9-point positioning.',
    detailedDescription: 'Stamp copyright, attribution, or proof text onto JPG, PNG, WebP, GIF, and BMP images in your browser. Customize font size (14px–120px), opacity (10%–100%), text color, and 9-point placement anchors with live preview and lossless PNG export.',
    metaTitle: 'Add a Custom Text Watermark to Images | Tooleora',
    metaDescription: 'Add custom text watermarks to JPG, PNG, WebP, GIF, and BMP photos online. Adjust font size, opacity, color, and nine placement anchors.',
    icon: 'Stamp',
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image, type your watermark text, and adjust Font Size (14px–120px), Opacity (10%–100%), and Text Color (White, Black, Blue, or custom color). Pick one of 9 placement anchors (corners, mid-edges, or center) on the live preview and click Download Watermarked Image to save a lossless PNG.',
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
    h1: 'Social Media Image Resizer',
    slug: 'social-media-resizer',
    category: 'image',
    description: 'Format images for Instagram, YouTube, Facebook, LinkedIn, and X/Twitter using built-in platform presets or custom Cover/Fit framing.',
    detailedDescription: 'Prepare photos for social media feeds, covers, thumbnails, and stories directly in your browser. Choose from 8 built-in presets for Instagram, Facebook, YouTube, LinkedIn, and X/Twitter—or enter custom 50 to 5,000 px dimensions—with Cover (Fill) edge-to-edge cropping or Fit (Pad) framing with customizable padding color.',
    metaTitle: 'Social Media Image Resizer | Tooleora',
    metaDescription: 'Format images for Instagram, YouTube, Facebook, LinkedIn, and X/Twitter using built-in platform presets or custom Cover/Fit framing in browser.',
    icon: 'Share2',
    badge: 'Popular',
    usageGuide: 'Upload a JPG, PNG, WebP, GIF, or BMP image and select one of the 8 platform presets—Instagram Square (1080×1080), Instagram Portrait (1080×1350), Instagram Landscape (1080×566), Instagram Story/Reel (1080×1920), Facebook Feed (1200×630), YouTube Thumbnail (1280×720), LinkedIn Post (1200×627), or X/Twitter Post (1200×675)—or set custom dimensions between 50 and 5,000 px. Choose Cover (Fill) for full-bleed framing or Fit (Pad) with White, Black, or a custom background color to avoid cropping edges, then download your JPG.',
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
        description: 'Click Download Resized Image to export {filename}-{W}x{H}.jpg at 92% JPEG quality.',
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
    h1: 'Percentage Calculator',
    slug: 'percentage-calculator',
    category: 'student',
    description: 'Find a percentage of a number, determine what percentage one value represents of another, or calculate directional percentage change in your browser.',
    detailedDescription: 'Percentage questions generally involve finding a part of a whole, expressing a part as a percentage, or comparing two values over time. Choose the calculation mode that matches your question: X% of Y, X is what % of Y, or % Increase / Decrease.',
    metaTitle: 'Calculate Percentages of Numbers | Tooleora',
    metaDescription: 'Find a percentage of a number, determine what percentage one value represents of another, or calculate directional percentage change.',
    icon: 'Percent',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Percentage questions generally involve finding a part of a whole, expressing a part as a percentage, or comparing two values over time. Choose one of the three calculation modes to match your question: (1) **What is X% of Y?** (`(X ÷ 100) × Y`, such as 15% of 240 = 36); (2) **X is what % of Y?** (`(X ÷ Y) × 100`, such as 45 out of 180 = 25%); and (3) **% Increase / Decrease** for directional changes between starting and ending values (`((Final − Initial) ÷ Initial) × 100`). Note that percentage change compares relative differences, whereas percentage points measure the arithmetic difference between two percentages. For dedicated growth or reduction breakdowns, use our [Percentage Increase Calculator](/tools/percentage-increase-calculator) or [Percentage Decrease Calculator](/tools/percentage-decrease-calculator).',
    howToUse: [
      {
        step: 1,
        title: 'Mode 1: Find X% of Y',
        description: 'Enter Percentage (X) and Of Value (Y) to compute (X ÷ 100) × Y (e.g., 15% of 240 = 36).',
      },
      {
        step: 2,
        title: 'Mode 2: Find What % X Is of Y',
        description: 'Enter Part Value (X) and Total / Whole (Y) to compute (X ÷ Y) × 100 (e.g., 45 of 180 = 25%).',
      },
      {
        step: 3,
        title: 'Mode 3: Calculate Directional % Change',
        description: 'Enter Initial Value (From) and Final Value (To) to measure ((To − From) ÷ From) × 100.',
      },
      {
        step: 4,
        title: 'Copy Result or Clear Tab',
        description: 'Click Copy Result to copy the output, or click Clear to reset the active mode.',
      },
    ],
    visualExample: {
      title: 'Two Common Calculations: 15% of 240 & 45 as a Percentage of 180',
      caption: 'Mode 1 finds a fraction of a base value, Mode 2 expresses a part out of 100, and Mode 3 measures directional change.',
      inputLabel: 'Inputs Across Modes',
      inputValue: 'Mode 1: 15% of 240 · Mode 2: 45 of 180 · Mode 3: 120 → 150',
      inputDetail: 'Part-of-whole, share percentage, and directional change examples.',
      processLabel: 'Calculation Formulas',
      processDetail: 'M1: 240 × 15 ÷ 100 · M2: 45 ÷ 180 × 100 · M3: ((150 − 120) ÷ 120) × 100.',
      outputLabel: 'Calculated Outputs',
      outputValue: '36  |  25%  |  +25.00% Increase (+30)',
      outputDetail: 'Zero denominators (Y = 0 in Mode 2 or Initial = 0 in Mode 3) safely return 0%.',
      metrics: [
        { label: 'Mode 1 (15% of 240)', value: '36', subtext: '240 × 15 ÷ 100' },
        { label: 'Mode 2 (45 of 180)', value: '25%', subtext: '45 ÷ 180 × 100' },
        { label: 'Mode 3 (% Change)', value: '+25.00%', subtext: 'Relative to starting value' },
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
    h1: 'Chronological Age Calculator',
    slug: 'age-calculator',
    category: 'utility',
    description: 'Calculate chronological age in completed years, months, and days between a birth date and today or any selected comparison date.',
    detailedDescription: 'Age depends on the calendar relationship between a birth date and the date on which it is measured—especially when applications require age on a specific cutoff date. Enter a date of birth and comparison date to inspect years, months, days, next birthday, total days, weeks, and hours.',
    metaTitle: 'Age Calculator by Date of Birth | Tooleora',
    metaDescription: 'Calculate chronological age in completed years, months, and days using a birth date and a selected comparison date in your browser.',
    icon: 'Calendar',
    isPopular: true,
    usageGuide: 'Age depends on the exact calendar relationship between a birth date and the comparison date, which matters when applications specify a cutoff date rather than today. Enter your **Date of Birth** and choose **Age as of Date** (today or any past/future comparison date) to calculate completed **years**, calendar **months**, and **days**, along with your birth weekday, zodiac sign, **Next Birthday** countdown, **Total Days**, **Total Weeks**, and **Total Hours**. The calculator uses exact month lengths and leap-year rules rather than dividing by an approximate days-per-year constant, and does not itself determine application eligibility—check official cutoff policies separately. Try [Date Difference Calculator](/tools/date-difference-calculator) for business-day spans or [Timestamp Converter](/tools/timestamp-converter) for Unix epochs.',
    howToUse: [
      {
        step: 1,
        title: 'Enter Date of Birth',
        description: 'Select your birth year, month, and day in the Date of Birth field.',
      },
      {
        step: 2,
        title: 'Choose Comparison Date',
        description: 'Keep today selected or pick any past or future comparison cutoff date.',
      },
      {
        step: 3,
        title: 'Review Completed Years, Months & Days',
        description: 'Inspect your exact calendar age alongside your birth weekday and zodiac sign.',
      },
      {
        step: 4,
        title: 'Check Next Birthday & Cumulative Totals',
        description: 'Review days until next birthday plus Total Days, Total Weeks, and Total Hours.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Born May 10, 2000 Measured on July 15, 2025',
      caption: 'Calendar subtraction gives 25 years, 2 months, and 5 days—an approximate days-per-year division would not produce the same precise breakdown.',
      inputLabel: 'Birth Date & Comparison Date',
      inputValue: 'May 10, 2000  →  July 15, 2025',
      inputDetail: 'Uses completed calendar years, month lengths (28–31 days), and leap years.',
      processLabel: 'Calendar Breakdown',
      processDetail: '2025 − 2000 = 25 years · July (7) − May (5) = 2 months · 15 − 10 = 5 days.',
      outputLabel: 'Chronological Age',
      outputValue: '25 Years, 2 Months, 5 Days',
      outputDetail: 'Shows exact calendar age rather than an approximate 365-day estimate.',
      metrics: [
        { label: 'Birth Date', value: 'May 10, 2000', subtext: 'Starting calendar date' },
        { label: 'Comparison Date', value: 'July 15, 2025', subtext: 'Target cutoff date' },
        { label: 'Calendar Age', value: '25y 2m 5d', subtext: 'Exact completed span' },
        { label: 'Eligibility Check', value: 'Verify Rules', subtext: 'Confirm official cutoff policy' },
      ],
    },
    methodologySection: {
      heading: 'How Chronological Age & Month Borrowing Are Calculated',
      intro: 'Unlike simple 365-day division, chronological age counts completed calendar years, months, and days across variable month lengths:',
      items: [
        {
          title: 'Exact Month-Length Borrowing',
          body: 'When the comparison day of the month is less than the birth day, the calculator borrows the exact day count of the preceding month (28, 29, 30, or 31 days via new Date(year, month, 0).getDate()).',
        },
        {
          title: 'Total Days, Weeks & Hours',
          body: 'Total Days counts exact elapsed calendar days between the two dates (including leap-year Feb 29 days). Total Weeks equals Math.floor(totalDays / 7), and Total Hours equals totalDays × 24.',
        },
      ],
      privacyNote: 'Date of birth entries are evaluated locally in browser memory without external storage.',
    },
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
    detailedDescription: 'Grade Point Average measures academic performance using grade points and course credit hours. A course carrying more credits contributes more strongly to a credit-weighted GPA. Enter courses, credit hours, and grades across Standard 4.0, Honors 4.33, or 5.0 scales, plus optional prior credits for cumulative GPA.',
    metaTitle: 'Semester GPA Calculator with Credit Hours | Tooleora',
    metaDescription: 'Calculate semester GPA using course grades and credit hours in your browser. Choose a supported grading scale and understand the weighted result.',
    icon: 'GraduationCap',
    isFeatured: true,
    isPopular: true,
    badge: 'Academic',
    usageGuide: 'Grade Point Average measures academic performance using grade points and course credit hours, where higher-credit courses carry more weight. Select your grading scale—Standard 4.0 Scale (`A+/A = 4.0`), Honors 4.33 Scale (`A+ = 4.33`), or 5.0 Scale (`A+/A = 5.0`)—enter each course with its credit hours (`0.5` to 12) and letter grade (`A+` through F), and review total credits, quality points, and your credit-weighted GPA (`∑(Credits × Grade Points) ÷ Total Credits`). You can also enter Prior Total Credits Completed and Prior Cumulative GPA to view an updated cumulative result, or compare multi-term averages in our [CGPA Calculator](/tools/cgpa-calculator) and single-course weights in [Grade Calculator](/tools/grade-calculator). Use the grade-point equivalents published by your actual institution.',
    howToUse: [
      {
        step: 1,
        title: 'Choose Grading Scale',
        description: 'Select Standard 4.0 Scale, Honors 4.33 Scale, or 5.0 Scale (Weighted/High School).',
      },
      {
        step: 2,
        title: 'Enter Courses, Credits & Grades',
        description: 'Add each course with its credit hours (0.5–12) and select the corresponding letter grade (A+ to F).',
      },
      {
        step: 3,
        title: 'Include Prior History (Optional)',
        description: 'Enter Prior Total Credits Completed and Prior Cumulative GPA to project your cumulative GPA.',
      },
      {
        step: 4,
        title: 'Review Credits, Quality Points & GPA',
        description: 'Check total credits, earned quality points, and the resulting credit-weighted semester GPA.',
      },
    ],
    visualExample: {
      title: 'Worked Example: Credit-Weighted GPA Across Three Courses',
      caption: 'Using Standard 4.0 grade-point values (4.0, 3.0, and 3.7 for A-), dividing total quality points by total credits yields 3.58 GPA.',
      inputLabel: '3 Illustrative Courses (10 Credits)',
      inputValue: 'Mathematics (3cr, 4.0 pts) · English (3cr, 3.0 pts) · Computing (4cr, 3.7 pts)',
      inputDetail: 'Total credits = 3 + 3 + 4 = 10 credit hours (confirm grade-point equivalents with your institution).',
      processLabel: 'Quality Points & Division',
      processDetail: 'Quality points = (3×4.0) + (3×3.0) + (4×3.7) = 12 + 9 + 14.8 = 35.8 ÷ 10 credits.',
      outputLabel: 'Calculated Semester GPA',
      outputValue: '3.58 Semester GPA (35.8 Quality Points / 10 Credits)',
      outputDetail: 'A 4-credit course carries greater weight than a 3-credit course in credit-weighted GPA.',
      metrics: [
        { label: 'Mathematics (3 cr)', value: '12.0 Quality Pts', subtext: '3 credits × 4.0 points' },
        { label: 'English (3 cr)', value: '9.0 Quality Pts', subtext: '3 credits × 3.0 points' },
        { label: 'Computing (4 cr)', value: '14.8 Quality Pts', subtext: '4 credits × 3.7 points' },
        { label: 'Weighted GPA', value: '3.58 GPA', subtext: '35.8 ÷ 10 total credits' },
      ],
    },
    methodologySection: {
      heading: 'How Credit-Weighted Semester GPA & Grading Scales Work',
      intro: 'Credit hours determine each course’s relative weight in your Grade Point Average:',
      items: [
        {
          title: 'Course-Level Semester GPA Formula',
          body: 'Semester GPA = ∑(Course Credit Hours × Grade Points) ÷ ∑(Course Credit Hours). A 4-credit course carries twice the GPA weight of a 2-credit seminar.',
        },
        {
          title: 'Supported Scales & Institutional Rules',
          body: 'This calculator supports Standard 4.0 (A+/A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0), Honors 4.33 (A+ = 4.33, A = 4.0), and 5.0 (A+/A = 5.0). Because universities vary on plus/minus values and repeat policies, always confirm point equivalents against your registrar.',
        },
        {
          title: 'GPA Calculator vs. CGPA & Grade Calculators',
          body: 'Use GPA Calculator for individual courses and letter grades in a term, CGPA Calculator to combine semester GPAs across multiple terms (including 10.0 scales), and Grade Calculator to track weighted assessments within one syllabus.',
        },
      ],
      privacyNote: 'Your course list stays locally in browser storage (toolora_gpa_courses) without transmitting academic data to external servers.',
    },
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
    detailedDescription: 'An essay with a 1,000-word limit requires different checks than a character-restricted caption. Paste text or import a .txt file to track whitespace-delimited words, characters with and without spaces, writing goals, reading and speaking times, word frequency, and readability estimates.',
    metaTitle: 'Word Counter for Essays and Written Text | Tooleora',
    metaDescription: 'Check word counts, characters, writing goals, reading time, and readability. Review text directly in your browser before submitting written work.',
    icon: 'AlignLeft',
    isPopular: true,
    badge: 'Essential',
    usageGuide: 'Paste your text or click **Import .txt** (supported .txt files up to 5 MB) to track **Words**, **Characters** (with and without spaces), **Sentences**, **Paragraphs**, **Read Time**, **Target Word Goal**, **Word Frequency**, and estimated **Flesch Reading Ease**. Word counting uses whitespace-delimited splitting, so hyphenated expressions and unusual formatting may be counted differently by other word processors. If enabled, optional browser autosave preserves drafts locally across refreshes, and readability scores serve as general estimates rather than grammar checks. For strict character limits or sentence averages, try [Character Counter](/tools/character-counter), [Sentence Counter](/tools/sentence-counter), or [Reading Time Calculator](/tools/reading-time-calculator).',
    howToUse: [
      {
        step: 1,
        title: 'Paste Text or Import a .TXT File',
        description: 'Type or paste written text, or import a plain .txt file (up to 5 MB) into the editor.',
      },
      {
        step: 2,
        title: 'Check Word & Character Totals',
        description: 'Review whitespace-delimited Words, Characters, No Spaces, Sentences, and Paragraphs.',
      },
      {
        step: 3,
        title: 'Track Writing Goals & Reading Time',
        description: 'Set an optional word target or character cap and inspect reading/speaking pace context.',
      },
      {
        step: 4,
        title: 'Review Frequency & Readability Estimate',
        description: 'Check top repeated words and the estimated Flesch readability indicator before submitting.',
      },
    ],
    visualExample: {
      title: 'Understanding What Gets Counted: Whitespace-Delimited Counting',
      caption: '“Clear writing helps readers understand ideas.” contains 6 words using whitespace-delimited splitting (other tools may treat hyphens or symbols differently).',
      inputLabel: 'Sample Sentence',
      inputValue: '"Clear writing helps readers understand ideas."',
      inputDetail: 'Standard space-separated English text evaluated via whitespace splitting.',
      processLabel: 'Tokenization & Metrics',
      processDetail: 'trimmed.split(/\\s+/).filter(Boolean) → 6 words · 45 characters · 40 without spaces · 1 sentence.',
      outputLabel: 'Counted Results',
      outputValue: '6 Words · 45 Characters · 1 Sentence',
      outputDetail: 'Optional Autosave stores drafts in your browser when enabled; readability does not check grammar.',
      metrics: [
        { label: 'Sample Words', value: '6 Words', subtext: 'Whitespace-delimited' },
        { label: 'Characters', value: '45 / 40', subtext: 'With / without spaces' },
        { label: 'Draft Recovery', value: 'Optional Autosave', subtext: 'Local browser storage' },
        { label: 'Readability', value: 'Estimate Only', subtext: 'Not a grammar check' },
      ],
      svgPath: '/images/word-counter/how-word-counting-works.svg',
      svgAlt: 'Diagram illustrating how Tooleora Word Counter tokenizes words, contractions, hyphenated compounds, characters, and sentences',
    },
    methodologySection: {
      heading: 'How Word, Character, Sentence & Readability Counting Works',
      intro: 'Different word processors can report slightly different totals on hyphenated compounds or special formatting. Here is the exact logic used here:',
      items: [
        {
          title: 'Word Tokenization (Whitespace Splitting)',
          body: 'Trimmed text splits on one or more whitespace characters (trimmed.split(/\\s+/).filter(Boolean)). Hyphenated expressions and contractions count as one word token unless separated by spaces, while unspaced scripts (such as CJK) count by whitespace blocks.',
        },
        {
          title: 'Characters (With Spaces) vs. No Spaces & UTF-16 Units',
          body: 'Characters measures JavaScript UTF-16 code units (text.length), while No Spaces strips whitespace first. For exact UTF-8 transmission byte counts, check Character Counter.',
        },
        {
          title: 'Sentences, Paragraphs & Readability Estimate',
          body: 'For drafts with 10+ words and at least 1 sentence, Flesch Reading Ease estimates reading difficulty mathematically—it is a statistical readability estimate, not a grammar assessment.',
        },
        {
          title: 'Supported Import (.TXT) & Optional Local Autosave',
          body: 'Import .txt supports plain UTF-8 .txt files up to 5 MB. Turning Autosave on stores your draft locally in browser storage until cleared.',
        },
      ],
      privacyNote: 'Your text runs locally in your browser; toggling "Autosave in Browser" stores drafts only in your local browser storage until you clear them.',
    },
    faq: [
      {
        question: 'Can I recover a draft after refreshing the page?',
        answer: 'Yes, when the optional Autosave feature is enabled, it stores drafts locally in your browser so you can recover text across page reloads.',
      },
      {
        question: 'Does the readability score check grammatical correctness?',
        answer: 'No. Readability measurements are formula-based estimates of sentence and syllable density, not comprehensive grammar assessments.',
      },
    ],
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
    detailedDescription: 'Character restrictions apply to web forms, bios, SMS messages, and metadata fields where every letter, symbol, and space counts. Measure characters with and without whitespace, words, lines, and UTF-8 bytes alongside configurable character limits.',
    metaTitle: 'Character Counter with Spaces & Byte Count | Tooleora',
    metaDescription: 'Measure text characters with and without whitespace, word count, lines, and UTF-8 bytes. Check text against a custom character limit.',
    icon: 'Type',
    badge: 'Popular',
    usageGuide: 'Paste your text into the editor to inspect live totals for **Characters** (including whitespace), **No Spaces** (excluding whitespace), **Words**, **Lines**, and **Size (Bytes)** in UTF-8. Pick a built-in limit preset (**X / Twitter 280**, **SMS 160**, **SEO Title 60**, **Meta Description 160**, **Instagram Bio 150**, **LinkedIn Post 3000**) or type your own **Maximum Character Limit**—treating presets as helpful references and checking the destination platform’s own counting rules for links or emojis. Pair with [Word Counter](/tools/word-counter) or [Text Case Converter](/tools/text-case-converter).',
    howToUse: [
      {
        step: 1,
        title: 'Paste Text Into the Editor',
        description: 'Type or paste profile copy, messages, headlines, or form answers to check character totals.',
      },
      {
        step: 2,
        title: 'Review Chars, No Spaces & UTF-8 Bytes',
        description: 'Inspect Characters (with whitespace), No Spaces, Words, Lines, and UTF-8 byte length.',
      },
      {
        step: 3,
        title: 'Choose Preset or Custom Limit',
        description: 'Select a platform reference preset or type any custom character ceiling to monitor remaining room.',
      },
      {
        step: 4,
        title: 'Format Case, Clean Spaces & Copy',
        description: 'Use quick case/space tools below the editor, verify destination counting rules, and copy text.',
      },
    ],
    visualExample: {
      title: 'Example: Measuring "Hello world!" With and Without Whitespace',
      caption: 'The text “Hello world!” contains 12 characters including its space and exclamation mark, and 11 characters without whitespace.',
      inputLabel: 'Sample String',
      inputValue: '"Hello world!"',
      inputDetail: '10 letters + 1 space + 1 punctuation mark across 1 line.',
      processLabel: 'Character & UTF-8 Byte Rules',
      processDetail: 'text.length = 12 chars · replace(/\\s+/g, "") = 11 chars · ASCII = 12 UTF-8 bytes (Unicode emojis take more).',
      outputLabel: 'Measured Counts',
      outputValue: '12 Characters · 11 No Spaces · 2 Words · 12 Bytes',
      outputDetail: 'Multi-byte Unicode symbols may use 2–4 UTF-8 bytes or multiple JS code units.',
      metrics: [
        { label: 'With Space', value: '12 Characters', subtext: 'Letters, space & punctuation' },
        { label: 'Without Space', value: '11 Characters', subtext: 'Excludes whitespace' },
        { label: 'UTF-8 Bytes', value: 'Multi-byte Aware', subtext: 'Unicode symbols > 1 byte' },
        { label: 'Limit Presets', value: 'Reference Only', subtext: 'Verify destination app rules' },
      ],
    },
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
    detailedDescription: 'Measurement values only make sense when their units are known. Switch across Length, Weight, Temperature, Area, Volume, Time, Data, and Speed categories, enter a source quantity, pick compatible units, and swap directions anytime.',
    metaTitle: 'Online Unit Converter for Everyday Measurements | Tooleora',
    metaDescription: 'Convert supported length, weight, temperature, area, volume, time, data, and speed units using category-specific conversion controls.',
    icon: 'ArrowRightLeft',
    isPopular: true,
    usageGuide: 'Choose one of the 8 compatible measurement categories—**Length**, **Weight**, **Temperature**, **Area**, **Volume**, **Time**, **Data**, or **Speed**—enter the source value, and select your starting and target units (or click **Swap Units** to reverse). Length, weight, and time scale via fixed multipliers (e.g., 100 cm = 1 m, 60 min = 1 hr), whereas **Temperature** applies offset equations because Fahrenheit, Celsius, and Kelvin have different zero points (e.g., 32 °F = 0 °C). Note that you cannot convert weight directly to volume without material density, and fixed time units like months or years use fixed approximations rather than variable calendar lengths. Try [Ratio Calculator](/tools/ratio-calculator) or [Scientific Calculator](/tools/scientific-calculator) for general math.',
    howToUse: [
      {
        step: 1,
        title: 'Choose Measurement Category',
        description: 'Select Length, Weight, Temperature, Area, Volume, Time, Data, or Speed.',
      },
      {
        step: 2,
        title: 'Enter Source Quantity',
        description: 'Type a positive, decimal, or negative number in the From field.',
      },
      {
        step: 3,
        title: 'Pick Original & Target Units',
        description: 'Select compatible units in From and To dropdowns, or click Swap Units to reverse.',
      },
      {
        step: 4,
        title: 'Verify Result & Formula Context',
        description: 'Read the converted value and remember offset rules on temperature or fixed calendar durations.',
      },
    ],
    visualExample: {
      title: 'Everyday Unit Benchmarks: Length, Temperature & Time',
      caption: '100 centimeters = 1 meter, 32 °F = 0 °C, and 60 minutes = 1 hour (temperature scales differ by zero-point offsets).',
      inputLabel: 'Sample Compatible Conversions',
      inputValue: '100 cm → m  |  32 °F → °C  |  60 min → hr',
      inputDetail: 'Demonstrates proportional scaling (length/time) vs. offset conversion (temperature).',
      processLabel: 'Category Formulas',
      processDetail: 'Length: 100 ÷ 100 = 1 m · Temp: (32 − 32) × 5/9 = 0 °C · Time: 60 ÷ 60 = 1 hr.',
      outputLabel: 'Converted Values',
      outputValue: '1 Meter  |  0 Celsius  |  1 Hour',
      outputDetail: 'Weight-to-volume requires density; calendar months/years vary beyond fixed averages.',
      metrics: [
        { label: 'Length Benchmark', value: '100 cm = 1 m', subtext: 'Proportional metric factor' },
        { label: 'Temp Benchmark', value: '32 °F = 0 °C', subtext: 'Zero-point offset math' },
        { label: 'Time Benchmark', value: '60 min = 1 hr', subtext: 'Fixed-unit assumptions' },
        { label: '8 Categories', value: 'Metric & Imperial', subtext: 'Swap direction in 1 click' },
      ],
    },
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
    detailedDescription: 'Different study tasks require different amounts of uninterrupted attention. Choose preset Pomodoro (25m), Short Break (5m), or Long Break (15m) intervals, or set Custom work (1–180 min) and break (1–60 min) durations with Start, Pause, Reset, session tracking, and a muteable Web Audio chime.',
    metaTitle: 'Study Timer with Custom Focus Sessions | Tooleora',
    metaDescription: 'Organize study sessions with preset or custom work and break durations. Use countdown controls and session tracking to structure your study time.',
    icon: 'Clock',
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Reviewing flashcards may suit a short interval, while problem-solving or essay drafting often benefits from a longer focus block. Pick a preset—Pomodoro (`25m`), Short Break (`5m`), or Long Break (`15m`)—or choose Custom to set Work Duration (`1–180` minutes) and Break Duration (`1–60` minutes). Start the countdown for a defined task, use Pause, Resume, or Reset when needed, and mute or enable the Web Audio bell chime. Keep in mind that device sleep, inactive tabs, or browser background restrictions can affect timer behavior; for fixed 25/5/15 Pomodoro cycles, open [Pomodoro Timer](/tools/pomodoro-timer).',
    howToUse: [
      {
        step: 1,
        title: 'Pick Preset or Custom Durations',
        description: 'Select Pomodoro (25m), Short Break (5m), Long Break (15m), or Custom (1–180m work / 1–60m break).',
      },
      {
        step: 2,
        title: 'Start Countdown for a Defined Task',
        description: 'Click Start to focus on a specific chapter or exercise group; use Pause, Resume, or Reset anytime.',
      },
      {
        step: 3,
        title: 'Control Web Audio Chime',
        description: 'Keep sound active for a Web Audio bell chime at 00:00, or toggle the speaker button to mute.',
      },
      {
        step: 4,
        title: 'Review Completed Sessions',
        description: 'Each completed 25m Pomodoro or Custom Work Session increments the Completed Pomodoros counter.',
      },
    ],
    visualExample: {
      title: 'Example Study Plan: 40-Minute Focus Session + 10-Minute Break',
      caption: 'Set Custom mode to dedicate a 40-minute block to one specific chapter or problem set followed by a 10-minute recovery break.',
      inputLabel: 'Selected Mode & Durations',
      inputValue: 'Mode: Custom · Work: 40 min · Break: 10 min',
      inputDetail: 'Focused on a concrete exercise set rather than an undefined amount of work.',
      processLabel: 'Countdown & Alert',
      processDetail: 'Live MM:SS countdown with progress bar · Muteable Web Audio bell chime on finish.',
      outputLabel: 'Session Logged',
      outputValue: 'Completed Pomodoros: +1 · Next: 10-Minute Break',
      outputDetail: 'Switch Current Phase to Break Session (10:00) before starting the next study block.',
      metrics: [
        { label: 'Preset Intervals', value: '25m / 5m / 15m', subtext: 'Pomodoro, Short & Long' },
        { label: 'Custom Work Range', value: '1 to 180 Minutes', subtext: 'e.g. 40-min deep block' },
        { label: 'Custom Break Range', value: '1 to 60 Minutes', subtext: 'e.g. 10-min rest break' },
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
    description: 'Create static QR codes for websites, plain text, Wi-Fi details, email, or phone numbers. Customize colors and download the PNG.',
    detailedDescription: 'A QR code shares information that would otherwise need manual typing. Pick Website URL, Plain Text, Wi-Fi Network, Email, or Phone Number, customize foreground and background colors, download a static 400×400 px PNG, and test scanning before printing.',
    metaTitle: 'Generate Static QR Codes Online | Tooleora',
    metaDescription: 'Create QR codes for websites, plain text, Wi-Fi details, email, or phone numbers. Customize colors and download the generated PNG.',
    icon: 'QrCode',
    isFeatured: true,
    isPopular: true,
    badge: 'Popular',
    usageGuide: 'Select one of the five supported content tabs—**Website URL**, **Plain Text**, **Wi-Fi Network**, **Email**, or **Phone Number**—enter your details, and pick contrasting **Foreground Color** and **Background Color** swatches. Download or copy the 400 × 400 px **static PNG** and test it with a compatible scanner app before publishing or printing, keeping high contrast and clean whitespace around the edges. Static codes embed their payload directly into the printed pattern (so a printed code’s destination cannot be changed later), and Wi-Fi QR codes allow anyone who scans them to read the encoded network password. Use [URL Encoder & Decoder](/tools/url-encoder-decoder) or [Password Generator](/tools/password-generator) beforehand if needed.',
    howToUse: [
      {
        step: 1,
        title: 'Choose Content Type Tab',
        description: 'Pick Website URL, Plain Text, Wi-Fi Network, Email, or Phone Number according to the scanner action.',
      },
      {
        step: 2,
        title: 'Enter Payload Details',
        description: 'Type the website link (e.g., https://example.com), message, Wi-Fi credentials, email, or phone number.',
      },
      {
        step: 3,
        title: 'Set High-Contrast Colors',
        description: 'Pick Foreground and Background colors—maintain strong contrast and avoid visually busy backgrounds.',
      },
      {
        step: 4,
        title: 'Download 400×400 PNG & Test Scan',
        description: 'Click Download PNG or Copy Image and verify readability with a scanning app before printing.',
      },
    ],
    visualExample: {
      title: 'Practical Example: Static QR Code for https://example.com',
      caption: 'A QR code containing https://example.com lets a compatible scanner recognize that URL directly, provided contrast and margins stay clear.',
      inputLabel: 'URL Tab Input',
      inputValue: 'https://example.com',
      inputDetail: 'Strong contrast (#000000 on #ffffff) avoids scan issues on screens and printouts.',
      processLabel: 'Static PNG Encoding',
      processDetail: 'Generates 400 × 400 px PNG with margin 2 and Level H error correction.',
      outputLabel: 'Downloadable Static PNG',
      outputValue: 'qrcode-url.png (400 × 400 px)',
      outputDetail: 'Embedded content stays fixed in the printed pattern—test before publishing.',
      metrics: [
        { label: 'Code Type', value: 'Static PNG', subtext: 'Content stays fixed' },
        { label: 'Content Tabs', value: '5 Formats', subtext: 'URL, Text, Wi-Fi, Email, Phone' },
        { label: 'PNG Output', value: '400 × 400 px', subtext: 'Level H · margin 2' },
        { label: 'Wi-Fi Notice', value: 'Readable by Scan', subtext: 'Do not print sensitive passes openly' },
      ],
    },
    methodologySection: {
      heading: 'Static QR Code Encoding & Error Correction Specifications',
      intro: 'Every QR code created by this tool is a self-contained static barcode rendered locally in your browser:',
      items: [
        {
          title: 'Fixed Direct-Payload Encoding',
          body: 'Your URL, text, WIFI:T:WPA;S:...;; string, mailto: link, or tel: URI is embedded directly into the QR modules. Because content lives inside the pattern itself, printed static codes cannot be edited afterward—and anyone scanning a Wi-Fi QR code can read the encoded network password.',
        },
        {
          title: 'Contrast, Error Correction & Pre-Print Testing',
          body: 'Each 400 × 400 px PNG uses Level H error correction and a 2-module quiet margin. Maintain strong foreground-to-background contrast, keep busy graphics out of the surrounding area, and test the PNG with a scanner before distribution.',
        },
      ],
      privacyNote: 'Wi-Fi passwords, phone numbers, and URLs are encoded locally in browser memory.',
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
