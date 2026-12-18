import { DirectAnswerBlock, ToolComparisonTable } from './toolExtendedContentTypes';

export const TOOL_DIRECT_ANSWERS: Record<string, DirectAnswerBlock> = {
  // ---------------- IMAGE TOOLS (20 + image-compressor in ImageCompressorPage.tsx) ----------------
  'image-resizer': {
    question: 'How do you resize an image by exact pixels or percentage without stretching?',
    answer:
      'Resizing changes an image’s physical width and height on an HTML5 Canvas rather than just lowering quality. Enable Ratio Locked and enter either target pixels (1 to 10,000 px) or a scale preset like 50% (halving 4000×3000 px to 2000×1500 px) so the paired dimension scales proportionally without distortion.',
  },
  'jpg-to-png': {
    question: 'What happens when you convert a JPG image to PNG?',
    answer:
      'Converting JPG to PNG decodes the source JPEG pixel grid onto an HTML5 Canvas and writes a lossless PNG file at the same width and height. PNG stops further JPEG generation loss during edits, though it cannot restore discarded JPEG detail or turn a solid background transparent.',
  },
  'png-to-jpg': {
    question: 'How do you convert a PNG with a transparent background into a JPG?',
    answer:
      'Because JPEG files do not support alpha transparency, converting PNG to JPG paints transparent areas onto a chosen matte color—White (#FFFFFF), Black (#000000), or a custom hex fill—before compressing at 10% to 100% JPEG quality (90% default) in your browser.',
  },
  'jpg-to-webp': {
    question: 'When does converting JPG to WebP reduce image file size?',
    answer:
      'Converting high-bitrate JPG photos to WebP uses VP8 predictive block compression to cut payload bytes at comparable visual sharpness while keeping exact pixel dimensions. Savings depend on source JPEG compression and your chosen 10%–100% slider quality, so verify the live byte difference before saving.',
  },
  'png-to-webp': {
    question: 'Can you convert transparent PNG graphics to WebP without losing transparency?',
    answer:
      'Yes. Unlike baseline JPEG, WebP preserves the full RGBA alpha channel from PNG logos, stickers, and cutouts while compressing file weight dramatically. Adjusting the 10%–100% quality slider (90% default) keeps soft shadows and transparent edges intact for modern websites.',
  },
  'webp-to-jpg': {
    question: 'How do you convert a WebP download into a universally accepted JPG?',
    answer:
      'WebP images saved from websites often fail in older desktop editors or upload forms. Loading a .webp file here decodes its pixels in your browser, fills any transparent margins with White, Black, or a custom hex background color, and exports a compatible JPG at 10%–100% quality.',
  },
  'webp-to-png': {
    question: 'Why convert WebP to PNG instead of JPG?',
    answer:
      'Choose WebP to PNG when your image has a transparent background, sharp logo edges, or crisp UI text that should remain unflattened. Your browser decodes RGBA alpha and RGB channels directly into a lossless PNG at identical pixel dimensions with no matte background fill.',
  },
  'image-to-pdf': {
    question: 'How do you combine multiple JPG, PNG, and WebP images into a single PDF?',
    answer:
      'Add any mix of JPG, PNG, WebP, GIF, or BMP files to the queue, reorder pages with Move Up and Move Down controls, and pick A4 or US Letter paper in Portrait or Landscape with None, 10mm, or 20mm margins. Each photo scales proportionally onto clean white pages inside your browser.',
  },
  'crop-image': {
    question: 'How does cropping an image keep native pixel sharpness intact?',
    answer:
      'Cropping extracts only the pixel sub-grid inside your chosen width, height, and X/Y offsets without stretching or re-scaling the kept subject. Select Freeform or 1:1, 4:3, 16:9, and 3:2 presets, tune exact pixel coordinates, and export a lossless PNG.',
  },
  'rotate-flip-image': {
    question: 'How can you rotate and mirror an image in a single export?',
    answer:
      'Applying 90° left or right turns alongside horizontal or vertical flips inside one HTML5 Canvas pass avoids multiple lossy saves. Canvas dimensions automatically transpose at 90° and 270° angles so no edges clip, then download as a single lossless PNG.',
  },
  'add-watermark': {
    question: 'How do you add a readable text watermark over a photograph?',
    answer:
      'Enter custom text, choose Font Size (14px–120px), tune Opacity (10%–100%), pick high-contrast ink color, and anchor the stamp onto any of 9 grid points. The canvas composites the text with subtle drop-shadow separation directly at original image resolution and exports a lossless PNG.',
  },
  'social-media-resizer': {
    question: 'What is the difference between Cover (Fill) and Fit (Pad) for social images?',
    answer:
      'Cover (Fill) scales an image proportionally to fill a target social preset (like 1080×1080 Instagram or 1280×720 YouTube) and trims overflowing edges cleanly. Fit (Pad) preserves the entire uncropped frame inside the preset using White, Black, or custom padding bars.',
  },
  'rotate-image': {
    question: 'Why do rotated phone photos sometimes appear sideways in upload portals?',
    answer:
      'Cameras often save sideways pixel grids alongside an EXIF orientation flag that many form portals ignore. Turning an image 90° left, 90° right, or 180° here physically rewrites pixel coordinates—and swaps width/height on 90° and 270° turns—so every viewer displays it upright.',
  },
  'flip-image': {
    question: 'How do you un-mirror front-camera selfies or flip multiple images at once?',
    answer:
      'Front-facing webcams and selfie cameras mirror horizontal text backwards. Toggling Horizontal (H) or Vertical (V) reflection reverses coordinates cleanly without altering pixel resolution, and multi-file queues export either individual files or one combined ZIP archive.',
  },
  'image-metadata-viewer': {
    question: 'What image and file details can a browser-local metadata viewer read?',
    answer:
      'This read-only inspector reads browser-accessible File and HTMLImageElement properties: exact Width × Height pixels, megapixels (MP), simplified GCD aspect ratio, orientation, exact bytes, MIME media type, estimated color depth (24-bit sRGB vs. 32-bit RGBA), and last-modified date without modifying files or reading camera GPS/EXIF.',
  },
  'passport-photo-resizer': {
    question: 'Does resizing a portrait to passport pixel presets guarantee official approval?',
    answer:
      'No. Resizing centers and crops portraits to common 300 PPI print-ratio pixel sizes—such as 600×600 px (US 2×2 in), 413×531 px (35×45 mm), or 590×826 px (50×70 mm)—without embedding custom JFIF DPI headers. Always verify background color, head height, lighting, and KB rules with your agency.',
  },
  'photo-size-reducer': {
    question: 'How does Photo Size Reducer hit strict 20 KB, 50 KB, or 100 KB upload limits?',
    answer:
      'A binary search over JPEG quality at full resolution runs first; if quality reduction alone cannot fit your chosen KB ceiling (20, 50, 100, 200, 500 KB, or custom 5–10,000 KB), pixel dimensions step down progressively until the measured Blob fits strictly below the limit.',
  },
  'bmp-to-jpg': {
    question: 'Why do converted JPG files shrink dramatically compared to Windows BMP bitmaps?',
    answer:
      'Uncompressed 24-bit BMP files store raw RGB bytes for every single pixel (roughly 6.2 MB for 1920×1080), whereas 90% quality JPEG compresses redundant image frequencies at the exact same pixel dimensions, often reducing storage size by 90% or more.',
  },
  'transparent-background-checker': {
    question: 'How do you spot a fake checkerboard PNG versus genuine alpha transparency?',
    answer:
      'Scanning RGBA pixel data checks the 4th alpha byte (alpha < 250) and reports exact transparent coverage. Testing your graphic over Checkerboard, Solid Black, Solid White, and Custom Color backgrounds exposes baked fake grid squares and faint edge halos immediately.',
  },
  'aspect-ratio-calculator': {
    question: 'How do you find a missing pixel dimension or simplify a screen resolution ratio?',
    answer:
      'To find a missing dimension, multiply the known width or height by the target ratio (for 16:9 at 2560 px wide, 2560 × 9 ÷ 16 = 1440 px). To simplify pixel dimensions like 1920×1080, divide both sides by their Greatest Common Divisor (120) to get 16:9.',
  },
  'image-dpi-checker': {
    question: 'How do image pixel dimensions determine physical print size in inches and cm?',
    answer:
      'Physical print size equals pixel width and height divided by print density (DPI). For example, a 3000×2400 px photo prints at 10 × 8 inches (25.4 × 20.32 cm) at 300 DPI. This tool computes print sizes at 300, 150, and 72 DPI locally without altering EXIF headers.',
  },

  // ---------------- PDF TOOLS (7) ----------------
  'jpg-to-pdf': {
    question: 'How do you turn scanned JPG photos into a properly sized A4 or Letter PDF?',
    answer:
      'Load one or more .jpg or .jpeg scans (up to 50 MB each), order pages with Move Up and Move Down buttons, and pick A4 or US Letter paper in Portrait or Landscape with 0, 5, 10, or 20 mm margins. Each photo scales proportionally onto clean white PDF sheets.',
  },
  'png-to-pdf': {
    question: 'How does PNG to PDF prevent dark artifacts on transparent screenshots and diagrams?',
    answer:
      'Transparent PNG regions are composited onto a solid white (#FFFFFF) page backing before proportional placement onto A4 or US Letter sheets. Queued screenshots can be reordered, framed with 0–20 mm margins in Portrait or Landscape, and exported into one clean PDF 1.4 file.',
  },
  'pdf-metadata-viewer': {
    question: 'Which document properties can you inspect inside a PDF file?',
    answer:
      'Reading the PDF header signature and Info dictionary reveals PDF version (e.g., PDF 1.7), encryption lock status, Title, Author, Subject, Creator Application, Producer software, Created/Modified timestamps, byte size, and page count in read-only browser memory without modifying the source file.',
  },
  'merge-pdf': {
    question: 'Does merging multiple PDFs keep original text selectable and page sizes intact?',
    answer:
      'Yes. Browser PDF assembly copies native page objects sequentially across queued files (up to 100 MB each) without rasterizing pages to blurry images. Vector fonts stay sharp, mixed Portrait A4 and Landscape sheets keep original sizes, and Move Up/Down controls set exact reading sequence.',
  },
  'split-pdf': {
    question: 'How do you extract specific page ranges or odd/even sheets from a PDF?',
    answer:
      'Select Custom Range or Pages to enter individual numbers or hyphenated spans (like 4-7 or 1-3, 5), or pick Even / Odd Pages to pull alternating scanned sheets. Extraction copies native pages using PDF positions 1 through N into a standalone download without altering your source file.',
  },
  'rotate-pdf': {
    question: 'Why does rotating pages in a PDF viewer disappear when you reopen the file?',
    answer:
      'Browser PDF viewers only rotate the temporary screen preview while viewing. Rotating pages 90° Clockwise, 180° Flip, or 270° (90° Left) across all pages or specific page ranges here writes permanent rotation angles directly into the downloaded PDF without re-compressing scans.',
  },
  'pdf-page-counter': {
    question: 'How do you check total PDF page count, average KB per page, and paper sizes fast?',
    answer:
      'Inspecting the PDF’s internal page catalog tree in browser memory reports the exact Total Pages across the entire document, calculates average KB per page from total file weight, and displays physical sheet dimensions (mm, inches, points, and orientation) for pages 1 through 10.',
  },

  // ---------------- STUDENT & ACADEMIC TOOLS (14) ----------------
  'percentage-calculator': {
    question: 'What are the three core formulas used to solve everyday percentage problems?',
    answer:
      'To find X% of Y, compute (X ÷ 100) × Y (15% of 240 = 36). To express X as a percentage of Y, compute (X ÷ Y) × 100 (45 of 180 = 25%). To measure directional change between starting and ending numbers, compute ((Final − Initial) ÷ Initial) × 100.',
  },
  'gpa-calculator': {
    question: 'How is a credit-weighted semester GPA calculated from course grades?',
    answer:
      'Multiply each course’s credit hours by its grade-point equivalent on your chosen scale (Standard 4.0, Honors 4.33, or 5.0) to get quality points, sum all quality points, and divide by total credit hours. Higher-credit courses carry more weight than lower-credit seminars.',
  },
  'study-timer': {
    question: 'How should you structure custom work and break durations for different study tasks?',
    answer:
      'Pick 25-minute Pomodoro presets for lighter review tasks like flashcards, or switch to Custom mode (1–180 min work and 1–60 min break—such as 40m focus / 10m break) for deep problem sets and essays, keeping device sleep disabled so browser timers and bells stay active.',
  },
  'percentage-increase-calculator': {
    question: 'How do you calculate percentage increase and multiplier between two values?',
    answer:
      'Subtract the starting baseline V₁ from the ending value V₂ to find net difference (V₂ − V₁), divide by |V₁|, and multiply by 100. For growth from 80 to 100, difference is 20, percentage increase is (20 ÷ 80) × 100 = 25%, and the growth multiplier is 100 ÷ 80 = 1.25×.',
  },
  'percentage-decrease-calculator': {
    question: 'Why is a 25% percentage decrease not undone by a 25% increase?',
    answer:
      'Percentage decrease measures reduction relative to the starting value V₁: dropping $120 to $90 removes $30 (25% off, leaving 75.0%). A subsequent 25% increase applies to the smaller $90 base ($22.50 gain = $112.50) rather than the original $120 baseline.',
  },
  'marks-percentage-calculator': {
    question: 'How do you combine exam marks accurately when subjects have different maximum totals?',
    answer:
      'Sum all obtained marks first and divide by total maximum marks across subjects before multiplying by 100: (Total Obtained ÷ Total Max) × 100. For example, 70/100 in English plus 120/150 in Math yields 190 ÷ 250 × 100 = 76%, avoiding the 75% unweighted-average error.',
  },
  'date-difference-calculator': {
    question: 'What is the difference between elapsed days and inclusive end-date counting?',
    answer:
      'Elapsed difference subtracts Start from End (June 1 to June 5 = 4 days), whereas checking Include end date (+1 day) counts both boundary dates inclusively (5 days). UTC Gregorian math handles leap years while letting you configure active working weekdays and custom public holidays.',
  },
  'reading-time-calculator': {
    question: 'How many minutes does a 900-word draft take to read silently versus speak aloud?',
    answer:
      'Using standard pacing benchmarks—totalSeconds = Math.round((words ÷ WPM) × 60)—a 900-word text takes 4 minutes 0 seconds to read silently at 225 WPM, 3 minutes 0 seconds to skim at 300 WPM, or roughly 6 minutes 55 seconds spoken aloud at 130 WPM. Adjust Custom WPM (50–1,000) for technical scripts.',
  },
  'average-calculator': {
    question: 'When should you check the median alongside the arithmetic mean of a dataset?',
    answer:
      'Compare mean and median whenever extreme outliers exist. In 2, 4, 4, 6, 14, the outlier 14 pulls the arithmetic mean up to 6 (30 ÷ 5), whereas the sorted middle value (median) and most frequent repeating value (mode) both stay at 4, with a range of 12.',
  },
  'random-number-generator': {
    question: 'How do inclusive bounds and unique-only draws work in a random integer generator?',
    answer:
      'Both Minimum (From) and Maximum (To) endpoints are eligible for selection via browser Web Crypto (crypto.getRandomValues()). With Allow Duplicate Numbers unchecked over 1–40, you can pick up to 40 distinct integers—sorted Random, Ascending, or Descending—without repeating any value.',
  },
  'pomodoro-timer': {
    question: 'How does the classic 25 / 5 / 15 Pomodoro cycle structure focus sessions?',
    answer:
      'Assign one concrete task to each 25-minute Pomodoro block, take a 5-minute Short Break after rounds 1–3, and automatically schedule a 15-minute Long Break after every 4th completed session (100 total focus minutes per full cycle). For adjustable durations, switch to Study Timer.',
  },
  'cgpa-calculator': {
    question: 'How do you calculate cumulative CGPA when semesters carry different credit hours?',
    answer:
      'Weight each completed semester’s GPA by its credit load—CGPA = ∑(Semester GPA × Credits) ÷ Total Credits—rather than averaging terms equally. For Semester 1 (3.2 × 15 cr = 48.0) and Semester 2 (3.8 × 18 cr = 68.4), dividing 116.4 by 33 credits gives 3.53 CGPA.',
  },
  'grade-calculator': {
    question: 'How do you calculate the final exam score needed to hit a target course grade?',
    answer:
      'Use Required Exam Score = [Target − Current Grade × (1 − FinalWeight)] ÷ FinalWeight. With an 80% average on 60% of completed coursework, a 40% final exam, and an 85% target, you need (85 − 48) ÷ 0.40 = 92.5%; outputs above 100% flag unreachable targets without extra credit.',
  },
  'fraction-calculator': {
    question: 'How do you add unlike fractions and simplify answers step by step?',
    answer:
      'Multiply each fraction to share a common denominator, add numerators, and divide both parts by their Euclidean Greatest Common Divisor (GCD). For 3/4 + 2/5, scaling to 20 yields 15/20 + 8/20 = 23/20, displayed as reduced improper fraction 23/20, mixed number 1 3/20, and decimal 1.15.',
  },
  'ratio-calculator': {
    question: 'How do you simplify a whole-number ratio or solve a missing proportion term?',
    answer:
      'To simplify 18:24, divide both numbers by their Greatest Common Factor (6) to get 3:4. To solve a missing value in A:B = C:D (such as 2:5 = 8:x), apply cross multiplication (2x = 5 × 8 = 40) to find x = 20.',
  },
  'scientific-calculator': {
    question: 'Why does angle mode (DEG vs. RAD) matter when evaluating sin, cos, and tan?',
    answer:
      'DEG converts inputs by π ÷ 180 before evaluating trigonometric functions (so sin(30°) = 0.5), whereas RAD passes radian values directly (so sin(π/6) = 0.5 while sin(30) evaluates 30 radians). The calculator also includes log (base 10), ln (base e), √, xʸ, and factorials up to 170!.',
  },
  'sentence-counter': {
    question: 'How are sentence counts and average words per sentence measured in text?',
    answer:
      'Sentences split on terminal punctuation marks (. ! ?) followed by spacing, then total words divide by sentence count (e.g., 11 words across 3 sentences ≈ 3.7 words/sentence) alongside Flesch Reading Ease. Abbreviations like Mr. or Dr. can introduce extra splits, so verify short-line lists manually.',
  },
  'number-to-words': {
    question: 'How do Western and Indian numbering systems write 1,500,000 in words?',
    answer:
      'Western numbering groups digits by three zeroes ("one million five hundred thousand" for 1,500,000), whereas the Indian system groups by 3-2-2 after hundreds ("fifteen lakh" for 15,00,000). Card 3 also formats USD, INR, EUR, GBP, and Generic currency wording; always confirm bank check standards separately.',
  },

  // ---------------- UTILITY & DEVELOPER TOOLS (14) ----------------
  'word-counter': {
    question: 'How does an online word counter tokenize words, characters, and reading time?',
    answer:
      'Words are counted by splitting trimmed text on whitespace (e.g., "Clear writing helps readers understand ideas." = 6 words), while tracking Characters with and without spaces, Sentences, Paragraphs, Reading Time, Word Frequency, and Flesch Readability. Optional browser autosave keeps drafts on reload, and .txt files up to 5 MB import cleanly.',
  },
  'character-counter': {
    question: 'How do character counts with spaces, without spaces, and UTF-8 bytes differ?',
    answer:
      'Characters counts every letter, space, line break, and punctuation mark ("Hello world!" = 12 chars), No Spaces removes whitespace (11 chars), and Size (Bytes) measures exact UTF-8 payload size—1 byte per ASCII character, or 2–4 bytes for emojis and accented Unicode text.',
  },
  'unit-converter': {
    question: 'Why do temperature conversions differ from length, weight, and time scaling?',
    answer:
      'Length (100 cm = 1 m), weight, and time convert via direct multiplication through SI base units, whereas temperature scales have different zero points (32 °F = 0 °C = 273.15 K) and require offset formulas. Conversions stay strictly within compatible physical categories.',
  },
  'qr-code-generator': {
    question: 'What is a static PNG QR code and why should you test scan it before printing?',
    answer:
      'A static QR code embeds your URL, plain text, Wi-Fi login, email, or phone URI directly inside the 400×400 px Level H PNG modules—meaning printed codes stay fixed forever and Wi-Fi codes reveal passwords to anyone scanning. Maintain high dark-on-light contrast and test scan the PNG before bulk printing.',
  },
  'age-calculator': {
    question: 'How does exact chronological age calculation differ from dividing days by 365?',
    answer:
      'Calendar age subtracts completed years, exact month lengths (28–31 days), and leap years between Date of Birth and any chosen comparison cutoff date. Someone born May 10, 2000 on July 15, 2025 is 25 years, 2 months, and 5 days old—avoiding rounding drift from 365-day division.',
  },
  'password-generator': {
    question: 'How can you generate random passwords that are easy to transcribe accurately?',
    answer:
      'Set Length between 6 and 64 characters (16–32 recommended), include uppercase, lowercase, digits, and symbols using Web Crypto randomness (window.crypto.getRandomValues), and check Avoid Ambiguous Characters to exclude look-alike glyphs (1, l, I, 0, O). Generated strings remain in tab memory only—save them immediately.',
  },
  'base64-encoder-decoder': {
    question: 'How does UTF-8 Base64 encoding convert plain text, and is Base64 encryption?',
    answer:
      'Base64 converts UTF-8 bytes into printable ASCII text via 6-bit groups and "=" padding ("Hello" becomes "SGVsbG8="), expanding length by roughly 33% while handling emojis and non-Latin characters cleanly. Base64 is reversible transport encoding—never encryption—so anyone can decode it back to plain text.',
  },
  'url-encoder-decoder': {
    question: 'When should you choose encodeURIComponent vs. Full URI (encodeURI) for links?',
    answer:
      'Use encodeURIComponent for individual query parameter values so spaces and delimiters like & or = escape safely ("tea & coffee" → "tea%20%26%20coffee") without splitting parameters. Choose Full URI (encodeURI) for complete web addresses where https://, slashes, and ? separators must stay intact.',
  },
  'json-formatter': {
    question: 'Why does strict JSON validation reject single quotes, comments, and trailing commas?',
    answer:
      'Unlike JavaScript objects or JSON5, RFC 8259 JSON strictly requires double-quoted keys, forbids // comments, and rejects trailing commas after final items. Pasting raw data checks JSON.parse() validity immediately and formats valid payloads cleanly with 2 spaces, 4 spaces, or single-line Minify.',
  },
  'color-converter': {
    question: 'How do 3-digit and 6-digit HEX color codes translate to RGB, HSL, and CSS variables?',
    answer:
      'Shorthand 3-digit HEX (#F00) expands to 6-digit sRGB (#FF0000), mapping pairs into 0–255 RGB channels (rgb(255, 0, 0)) and cylindrical HSL coordinates (hsl(0, 100%, 50%)) alongside ready-to-copy CSS variable syntax (--brand-color). Designed for digital sRGB web formats rather than physical CMYK print matching.',
  },
  'text-case-converter': {
    question: 'What is the difference between editorial title case and developer identifier cases?',
    answer:
      'Editorial formats (Sentence case, Title Case, UPPERCASE, lowercase) preserve spaces while shifting letter capitalization across words (e.g., "Customer Order Number"). Developer modes strip spaces and punctuation to output camelCase (customerOrderNumber), snake_case, kebab-case slugs, or PascalCase.',
  },
  'remove-duplicate-lines': {
    question: 'How can you remove duplicate rows while keeping original order or sorting alphabetically?',
    answer:
      'Paste line-separated entries, choose Case Sensitive Comparison, Trim Whitespace, and Remove Empty Lines, then click Remove Duplicates to keep first-seen items in original order—turning "apple / pear / apple / plum" into 3 unique lines—or click Dedupe & Sort (A-Z / Z-A) to alphabetize the unique list.',
  },
  'uuid-generator': {
    question: 'What is an RFC 4122 Version 4 UUID and does hiding hyphens change its value?',
    answer:
      'A Version 4 UUID packs 122 Web Crypto random bits plus 6 version/variant marker bits into 128 bits displayed in 8-4-4-4-12 hex notation. Toggling UPPERCASE or hiding hyphens (36 chars vs. 32 hex chars) only changes string formatting while representing the exact same identifier.',
  },
  'timestamp-converter': {
    question: 'How do you tell 10-digit Unix seconds from 13-digit JavaScript milliseconds?',
    answer:
      '10-digit epochs (e.g., 1700000000 = Nov 14, 2023 22:13:20 UTC) count whole seconds since January 1, 1970 UTC, while 13-digit numbers (1700000000000) measure milliseconds. Unix timestamps carry no timezone—UTC stays fixed while Local Browser Time shifts per your device clock.',
  },
  'text-cleaner': {
    question: 'How does Text Cleaner fix copied PDF spacing without stripping paragraph breaks?',
    answer:
      'Check Remove Multiple Spaces (collapsing "Order     confirmation" to single spaces), Trim Line Edges, and Remove Empty Lines while keeping Convert into Single Line unchecked so intentional paragraph breaks survive. Optional Strip HTML Tags visually removes <tag> markup from snippets.',
  },
  'random-string-generator': {
    question: 'When should you generate alphanumeric random strings instead of passwords with symbols?',
    answer:
      'Build batches of 1 to 25 random strings (4 to 128 characters) via crypto.getRandomValues() for API fixtures, test keys, or URL tokens. Keeping Symbols (!@#$%) unchecked outputs clean A–Z, a–z, and 0–9 strings safe for filenames, database keys, and query parameters.',
  },
};

export const TOOL_COMPARISON_TABLES: Record<string, ToolComparisonTable> = {
  // Group 1: Compression & Resizing
  'photo-size-reducer': {
    heading: 'Image Compressor vs. Photo Size Reducer vs. Image Resizer',
    intro: 'Pick the workflow that matches whether you need a hard kilobyte cap, manual quality tuning, or exact pixel dimensions:',
    columns: ['Tool', 'Primary Control', 'Pixel Dimensions', 'Best When'],
    rows: [
      {
        toolSlug: 'photo-size-reducer',
        label: 'Photo Size Reducer',
        values: ['20–500 KB or custom ceiling', 'Auto-scales only if quality alone misses KB cap', 'Exam, visa, or job portal rejects files over X KB'],
      },
      {
        toolSlug: 'image-compressor',
        label: 'Image Compressor',
        values: ['10%–100% manual quality slider', '100% original pixels preserved', 'Shrinking JPG, PNG, or WebP weight with visual preview'],
      },
      {
        toolSlug: 'image-resizer',
        label: 'Image Resizer',
        values: ['Exact width/height px or % presets', 'Resized cleanly with Ratio Lock', 'Site layout or banner requires fixed pixel width'],
      },
    ],
  },
  'image-resizer': {
    heading: 'Image Resizer vs. Image Compressor vs. Crop Image',
    intro: 'Choose pixel scaling, byte compression, or framing cuts based on what your output asset requires:',
    columns: ['Tool', 'Changes Pixels?', 'Output Format', 'Best When'],
    rows: [
      {
        toolSlug: 'image-resizer',
        label: 'Image Resizer',
        values: ['Scales full image (1–10,000 px or %)', 'JPEG, PNG, or WebP', 'Entire photo must fit target width/height'],
      },
      {
        toolSlug: 'image-compressor',
        label: 'Image Compressor',
        values: ['Keeps original width × height', 'Original / PNG quant / WebP', 'Dimensions are fine, byte weight is too heavy'],
      },
      {
        toolSlug: 'crop-image',
        label: 'Crop Image',
        values: ['Extracts selected rectangular region', 'Lossless PNG', 'Removing outer clutter or matching 1:1 / 16:9 framing'],
      },
    ],
  },

  // Group 2: WebP Conversions
  'jpg-to-webp': {
    heading: 'Which WebP Converter Should You Use?',
    columns: ['Converter', 'Source Input', 'Transparency', 'Best When'],
    rows: [
      {
        toolSlug: 'jpg-to-webp',
        label: 'JPG to WebP',
        values: ['.jpg / .jpeg', 'Opaque (no alpha)', 'Shrinking website hero photos and product galleries'],
      },
      {
        toolSlug: 'png-to-webp',
        label: 'PNG to WebP',
        values: ['.png', 'Full RGBA alpha kept', 'Converting transparent logos, UI icons, and cutouts'],
      },
      {
        toolSlug: 'webp-to-jpg',
        label: 'WebP to JPG',
        values: ['.webp', 'Fills with white/black/custom color', 'Opening WebP downloads in legacy forms or apps'],
      },
      {
        toolSlug: 'webp-to-png',
        label: 'WebP to PNG',
        values: ['.webp', 'Full RGBA alpha kept', 'Editing transparent WebP stickers in slides or editors'],
      },
    ],
  },
  'png-to-webp': {
    heading: 'Comparing WebP Format Converters',
    columns: ['Converter', 'Source → Target', 'Alpha Channel', 'Best Use Case'],
    rows: [
      {
        toolSlug: 'png-to-webp',
        label: 'PNG to WebP',
        values: ['PNG → WebP (10–100%)', 'Preserved intact', 'Lightweight transparent logos & product cutouts for web'],
      },
      {
        toolSlug: 'jpg-to-webp',
        label: 'JPG to WebP',
        values: ['JPG → WebP (10–100%)', 'Opaque RGB', 'Optimizing camera photography & banners for pagespeed'],
      },
      {
        toolSlug: 'png-to-jpg',
        label: 'PNG to JPG',
        values: ['PNG → JPG (10–100%)', 'Flattened to matte fill', 'Portals that strictly require .jpg files'],
      },
      {
        toolSlug: 'webp-to-png',
        label: 'WebP to PNG',
        values: ['WebP → Lossless PNG', 'Preserved intact', 'Restoring desktop-editable PNG from web downloads'],
      },
    ],
  },
  'webp-to-jpg': {
    heading: 'WebP to JPG vs. WebP to PNG',
    columns: ['Converter', 'Transparency Handling', 'File Size', 'Best When'],
    rows: [
      {
        toolSlug: 'webp-to-jpg',
        label: 'WebP to JPG',
        values: ['Fills with White, Black, or Custom Hex', 'Compact JPEG (10%–100%)', 'Uploading photos to portals or legacy software requiring .jpg'],
      },
      {
        toolSlug: 'webp-to-png',
        label: 'WebP to PNG',
        values: ['Preserves full RGBA alpha', 'Larger lossless PNG', 'Keeping clear backgrounds on logos, badges, or stickers'],
      },
      {
        toolSlug: 'jpg-to-webp',
        label: 'JPG to WebP',
        values: ['Opaque RGB', 'Modern WebP', 'Converting standard JPGs back into web-optimized WebP'],
      },
    ],
  },
  'webp-to-png': {
    heading: 'WebP to PNG vs. WebP to JPG',
    columns: ['Converter', 'Transparency', 'Compression', 'Best When'],
    rows: [
      {
        toolSlug: 'webp-to-png',
        label: 'WebP to PNG',
        values: ['Preserves RGBA alpha channel', 'Lossless DEFLATE', 'Logos, stickers, UI graphics, and Figma/slide imports'],
      },
      {
        toolSlug: 'webp-to-jpg',
        label: 'WebP to JPG',
        values: ['Flattens onto solid matte color', 'Lossy JPEG (10%–100%)', 'Standard photographs & portals rejecting PNG or WebP'],
      },
      {
        toolSlug: 'png-to-webp',
        label: 'PNG to WebP',
        values: ['Preserves RGBA alpha channel', 'Compact WebP', 'Shrinking heavy transparent PNGs for fast websites'],
      },
    ],
  },

  // Group 3: Image-to-PDF Builders
  'image-to-pdf': {
    heading: 'Image to PDF vs. JPG to PDF vs. PNG to PDF',
    columns: ['Tool', 'Accepted Image Formats', 'Transparency Handling', 'Best When'],
    rows: [
      {
        toolSlug: 'image-to-pdf',
        label: 'Image to PDF',
        values: ['JPG, PNG, WebP, GIF, BMP', 'Clean white page compositing', 'Combining mixed image formats into one packet'],
      },
      {
        toolSlug: 'jpg-to-pdf',
        label: 'JPG to PDF',
        values: ['.jpg / .jpeg only', 'Opaque JPEG frames', 'Compiling phone camera scans, receipts, and IDs'],
      },
      {
        toolSlug: 'png-to-pdf',
        label: 'PNG to PDF',
        values: ['.png only', 'Solid #FFFFFF backing matte', 'Packaging UI screenshots and transparent diagrams'],
      },
    ],
  },
  'jpg-to-pdf': {
    heading: 'JPG to PDF vs. PNG to PDF vs. Image to PDF',
    columns: ['Tool', 'Input Filter', 'Margins & Paper', 'Best When'],
    rows: [
      {
        toolSlug: 'jpg-to-pdf',
        label: 'JPG to PDF',
        values: ['.jpg & .jpeg up to 50 MB', 'A4 / Letter · 0, 5, 10, 20 mm', 'Multi-page camera scans, forms, and receipts'],
      },
      {
        toolSlug: 'png-to-pdf',
        label: 'PNG to PDF',
        values: ['.png up to 50 MB', 'A4 / Letter · 0–20 mm · #FFF fill', 'Crisp desktop screenshots and transparent charts'],
      },
      {
        toolSlug: 'image-to-pdf',
        label: 'Image to PDF',
        values: ['Mixed JPG, PNG, WebP, GIF, BMP', 'A4 / Letter · None, 10mm, 20mm', 'Blending photos and screenshots in one ordered PDF'],
      },
    ],
  },
  'png-to-pdf': {
    heading: 'PNG to PDF vs. JPG to PDF vs. Image to PDF',
    columns: ['Tool', 'Input Formats', 'Key Strength', 'Best When'],
    rows: [
      {
        toolSlug: 'png-to-pdf',
        label: 'PNG to PDF',
        values: ['.png exclusively', 'Solid #FFFFFF backing prevents black alpha', 'Compiling app wireframes, diagrams, and slides'],
      },
      {
        toolSlug: 'jpg-to-pdf',
        label: 'JPG to PDF',
        values: ['.jpg / .jpeg exclusively', 'Fast multi-scan ordering', 'Assembling photographed paperwork and receipts'],
      },
      {
        toolSlug: 'image-to-pdf',
        label: 'Image to PDF',
        values: ['Mixed JPG, PNG, WebP, GIF, BMP', 'All-format batch reordering', 'Combining downloaded graphics and camera scans'],
      },
    ],
  },

  // Group 4: Orientation Tools
  'rotate-image': {
    heading: 'Rotate Image vs. Flip Image vs. Rotate & Flip Image',
    columns: ['Tool', 'Rotation', 'Mirroring / Batch', 'Output Format'],
    rows: [
      {
        toolSlug: 'rotate-image',
        label: 'Rotate Image',
        values: ['90° Left, 90° Right, 180°', 'No mirroring · single image', 'PNG or 92% JPG'],
      },
      {
        toolSlug: 'flip-image',
        label: 'Flip Image',
        values: ['No 90° rotation', 'H/V mirror · multi-image + ZIP export', 'Single image or .ZIP'],
      },
      {
        toolSlug: 'rotate-flip-image',
        label: 'Rotate & Flip Image',
        values: ['90° Left / Right / 180°', 'Combined H/V mirror in 1 pass', 'Lossless PNG'],
      },
    ],
  },
  'flip-image': {
    heading: 'Flip Image vs. Rotate Image vs. Rotate & Flip Image',
    columns: ['Tool', 'Batch Support', 'Transforms Supported', 'Best When'],
    rows: [
      {
        toolSlug: 'flip-image',
        label: 'Flip Image',
        values: ['Multi-image + Batch ZIP', 'Horizontal (H) & Vertical (V) flips', 'Un-mirroring one or many selfie/product photos'],
      },
      {
        toolSlug: 'rotate-image',
        label: 'Rotate Image',
        values: ['Single image', '90° Left, 90° Right, 180°', 'Fixing sideways or upside-down camera/scanner shots'],
      },
      {
        toolSlug: 'rotate-flip-image',
        label: 'Rotate & Flip Image',
        values: ['Single image', 'Both 90° turns + H/V mirroring', 'Photo needs turning AND un-mirroring in one save'],
      },
    ],
  },
  'rotate-flip-image': {
    heading: 'Rotate & Flip Image vs. Standalone Orientation Tools',
    columns: ['Tool', 'Scope', 'Batch ZIP?', 'Best When'],
    rows: [
      {
        toolSlug: 'rotate-flip-image',
        label: 'Rotate & Flip Image',
        values: ['90° turns + H/V flips together', 'No (single pass PNG)', 'Fixing a photo that is both sideways and mirrored'],
      },
      {
        toolSlug: 'rotate-image',
        label: 'Rotate Image',
        values: ['90° Left, 90° Right, 180° only', 'No', 'Quick upright fix exporting PNG or 92% JPG'],
      },
      {
        toolSlug: 'flip-image',
        label: 'Flip Image',
        values: ['Horizontal & Vertical mirror only', 'Yes (ZIP archive)', 'Mirroring batches of webcam selfies or assets'],
      },
    ],
  },

  // Group 5: Academic Calculators
  'gpa-calculator': {
    heading: 'GPA vs. CGPA vs. Weighted Grade Calculator',
    columns: ['Calculator', 'Input Level', 'Grading Scales', 'Best When'],
    rows: [
      {
        toolSlug: 'gpa-calculator',
        label: 'GPA Calculator',
        values: ['Individual courses, credits & letter grades', '4.0, 4.33 Honors, 5.0', 'Computing a single semester’s credit-weighted GPA'],
      },
      {
        toolSlug: 'cgpa-calculator',
        label: 'CGPA Calculator',
        values: ['Completed semester GPAs & term credits', '4.0, 5.0, 10.0', 'Combining multiple past semesters into cumulative standing'],
      },
      {
        toolSlug: 'grade-calculator',
        label: 'Grade Calculator',
        values: ['Syllabus assignment % scores & weights', 'Percentage & Final Target', 'Finding the final exam score needed in one class'],
      },
    ],
  },
  'cgpa-calculator': {
    heading: 'CGPA Calculator vs. GPA Calculator vs. Marks Percentage',
    columns: ['Calculator', 'What You Enter', 'Weighting Logic', 'Best When'],
    rows: [
      {
        toolSlug: 'cgpa-calculator',
        label: 'CGPA Calculator',
        values: ['Semester GPAs + credits per term', '∑(Term GPA × Credits) ÷ ∑Credits', 'Tracking cumulative GPA across 2+ semesters (4.0/5.0/10.0)'],
      },
      {
        toolSlug: 'gpa-calculator',
        label: 'GPA Calculator',
        values: ['Course letter grades + course credits', '∑(Course Pts × Credits) ÷ ∑Credits', 'Calculating one semester directly from individual classes'],
      },
      {
        toolSlug: 'marks-percentage-calculator',
        label: 'Marks Percentage Calculator',
        values: ['Obtained marks ÷ max marks', '(Sum Obtained ÷ Sum Max) × 100', 'Converting raw exam point scores into percentages'],
      },
    ],
  },
  'grade-calculator': {
    heading: 'Grade Calculator vs. GPA & Marks Calculators',
    columns: ['Calculator', 'Scope', 'Key Output', 'Best When'],
    rows: [
      {
        toolSlug: 'grade-calculator',
        label: 'Grade Calculator',
        values: ['Assessments inside ONE course syllabus', 'Weighted % & Required Final Score', 'Planning what score you need on the final exam'],
      },
      {
        toolSlug: 'gpa-calculator',
        label: 'GPA Calculator',
        values: ['All courses inside ONE semester', 'Semester & Cumulative GPA', 'Combining final letter grades across 3–6 courses'],
      },
      {
        toolSlug: 'marks-percentage-calculator',
        label: 'Marks Percentage Calculator',
        values: ['Raw marks out of max points', 'Exact exam percentage', 'Adding test scores like 70/100 + 120/150'],
      },
    ],
  },

  // Group 6: Study & Pomodoro Timers
  'study-timer': {
    heading: 'Study Timer vs. Pomodoro Timer',
    columns: ['Timer', 'Session Lengths', 'Long Break Cycle', 'Best When'],
    rows: [
      {
        toolSlug: 'study-timer',
        label: 'Study Timer',
        values: ['Presets (25/5/15) + Custom 1–180m work & 1–60m break', 'Manual phase toggle', 'Deep essays, problem sets, or flexible revision blocks'],
      },
      {
        toolSlug: 'pomodoro-timer',
        label: 'Pomodoro Timer',
        values: ['Fixed 25m focus & 5m short break', '15m Long Break after every 4th round', 'Strict classic 25/5/15 Pomodoro interval pacing'],
      },
    ],
  },
  'pomodoro-timer': {
    heading: 'Pomodoro Timer vs. Study Timer',
    columns: ['Timer', 'Timing Schedule', 'Tracking', 'Best When'],
    rows: [
      {
        toolSlug: 'pomodoro-timer',
        label: 'Pomodoro Timer',
        values: ['Fixed 25m / 5m / 15m (auto 4th round)', 'Completed sessions + total minutes', 'Structured 25-minute bursts with zero setup'],
      },
      {
        toolSlug: 'study-timer',
        label: 'Study Timer',
        values: ['Custom 1–180 min work & 1–60 min break', 'Completed work sessions', 'Need 45m, 60m, or custom session durations'],
      },
    ],
  },

  // Group 7: Text Counters
  'word-counter': {
    heading: 'Word Counter vs. Character Counter vs. Sentence Counter',
    columns: ['Tool', 'Primary Focus', 'Special Features', 'Best When'],
    rows: [
      {
        toolSlug: 'word-counter',
        label: 'Word Counter',
        values: ['Essays & long-form documents', 'Word goals, .txt import, autosave, word frequency', 'Meeting 500–2,000 word essay targets'],
      },
      {
        toolSlug: 'character-counter',
        label: 'Character Counter',
        values: ['Strict character & UTF-8 byte caps', 'No-spaces tally + SEO/Social/SMS presets', 'Checking meta tags, bios, SMS, and database field caps'],
      },
      {
        toolSlug: 'sentence-counter',
        label: 'Sentence Counter',
        values: ['Sentence pacing & readability', 'Avg words/sentence + Flesch Reading Ease', 'Trimming overly long sentences in drafts'],
      },
    ],
  },
  'character-counter': {
    heading: 'Character Counter vs. Word Counter vs. Sentence Counter',
    columns: ['Tool', 'Tracks UTF-8 Bytes?', 'Platform Presets', 'Best When'],
    rows: [
      {
        toolSlug: 'character-counter',
        label: 'Character Counter',
        values: ['Yes (UTF-8 multi-byte aware)', 'X (280), SMS (160), Meta (160), Title (60)', 'Enforcing tight character or byte limits'],
      },
      {
        toolSlug: 'word-counter',
        label: 'Word Counter',
        values: ['Focuses on word & readability stats', 'Custom word goal progress bar', 'Tracking essay word counts and .txt imports'],
      },
      {
        toolSlug: 'sentence-counter',
        label: 'Sentence Counter',
        values: ['No (focuses on sentence splits)', 'Avg words/sentence & Flesch ease', 'Checking sentence length balance across paragraphs'],
      },
    ],
  },
  'sentence-counter': {
    heading: 'Sentence Counter vs. Word Counter vs. Character Counter',
    columns: ['Tool', 'Core Metrics', 'Readability', 'Best When'],
    rows: [
      {
        toolSlug: 'sentence-counter',
        label: 'Sentence Counter',
        values: ['Sentences, words, chars, avg words/sentence', 'Flesch Reading Ease estimate', 'Simplifying dense, run-on paragraphs'],
      },
      {
        toolSlug: 'word-counter',
        label: 'Word Counter',
        values: ['Words, goals, .txt import, word frequency', 'Flesch Reading Ease + autosave', 'Writing essays or articles against word targets'],
      },
      {
        toolSlug: 'character-counter',
        label: 'Character Counter',
        values: ['With/without spaces, lines, UTF-8 bytes', 'Platform char limit meters', 'Fitting tight SMS, meta description, or bio caps'],
      },
    ],
  },

  // Group 8: Percentage Calculators
  'percentage-calculator': {
    heading: 'Which Percentage Calculator Fits Your Question?',
    columns: ['Calculator', 'Formula Solved', 'Best When'],
    rows: [
      {
        toolSlug: 'percentage-calculator',
        label: 'Percentage Calculator',
        values: ['X% of Y · X as % of Y · % Change', 'Solving everyday part, share, and change math in one view'],
      },
      {
        toolSlug: 'percentage-increase-calculator',
        label: 'Percentage Increase Calculator',
        values: ['((V₂ − V₁) ÷ |V₁|) × 100 & Multiplier', 'Inspecting price/salary growth with step-by-step math'],
      },
      {
        toolSlug: 'percentage-decrease-calculator',
        label: 'Percentage Decrease Calculator',
        values: ['((V₁ − V₂) ÷ |V₁|) × 100 & Remaining %', 'Checking discount rate, amount removed, and remaining value'],
      },
      {
        toolSlug: 'marks-percentage-calculator',
        label: 'Marks Percentage Calculator',
        values: ['(Sum Obtained ÷ Sum Max) × 100', 'Combining exam marks across unequal maximum scores'],
      },
    ],
  },
  'percentage-increase-calculator': {
    heading: 'Percentage Increase vs. Percentage Decrease vs. General %',
    columns: ['Calculator', 'Direction', 'Extra Metrics Shown'],
    rows: [
      {
        toolSlug: 'percentage-increase-calculator',
        label: 'Percentage Increase Calculator',
        values: ['Upward growth (V₁ → V₂)', 'Net difference, % growth, V₂÷V₁ multiplier, 4-line steps'],
      },
      {
        toolSlug: 'percentage-decrease-calculator',
        label: 'Percentage Decrease Calculator',
        values: ['Downward reduction (V₁ → V₂)', 'Amount reduced, % decrease, remaining share %'],
      },
      {
        toolSlug: 'percentage-calculator',
        label: 'Percentage Calculator',
        values: ['Part-of-whole, share %, and change', '3 compact tabs for mixed daily percentage queries'],
      },
    ],
  },
  'percentage-decrease-calculator': {
    heading: 'Percentage Decrease vs. Percentage Increase vs. General %',
    columns: ['Calculator', 'Focus', 'Extra Metrics Shown'],
    rows: [
      {
        toolSlug: 'percentage-decrease-calculator',
        label: 'Percentage Decrease Calculator',
        values: ['Discounts & drops (V₁ → V₂)', 'Amount removed, discount rate, remaining share (% kept)'],
      },
      {
        toolSlug: 'percentage-increase-calculator',
        label: 'Percentage Increase Calculator',
        values: ['Growth & markups (V₁ → V₂)', 'Net gain, % increase, and growth multiplier'],
      },
      {
        toolSlug: 'percentage-calculator',
        label: 'Percentage Calculator',
        values: ['Multi-mode percentage math', 'Quick X% of Y, share %, and change lookups'],
      },
    ],
  },
  'marks-percentage-calculator': {
    heading: 'Marks Percentage vs. Grade Calculator vs. Percentage Calculator',
    columns: ['Calculator', 'How Scores Weight', 'Best When'],
    rows: [
      {
        toolSlug: 'marks-percentage-calculator',
        label: 'Marks Percentage Calculator',
        values: ['Weights by total maximum marks per paper', 'Calculating total % across board/semester test papers'],
      },
      {
        toolSlug: 'grade-calculator',
        label: 'Grade Calculator',
        values: ['Weights by fixed syllabus % (e.g. 40% final)', 'Finding needed final exam score in one class'],
      },
      {
        toolSlug: 'percentage-calculator',
        label: 'Percentage Calculator',
        values: ['Single X out of Y ratio', 'Quick standalone percentage math outside exam sheets'],
      },
    ],
  },

  // Group 9: Token, UUID & Password Generators
  'uuid-generator': {
    heading: 'UUID Generator vs. Random String vs. Password Generator',
    columns: ['Tool', 'Output Format', 'Batch Size', 'Best When'],
    rows: [
      {
        toolSlug: 'uuid-generator',
        label: 'UUID Generator',
        values: ['Standard 128-bit RFC 4122 v4 (8-4-4-4-12)', '1, 5, 10, or 25 IDs', 'Database primary keys, request IDs, and JSON seeds'],
      },
      {
        toolSlug: 'random-string-generator',
        label: 'Random String Generator',
        values: ['Custom 4–128 char A–Z, a–z, 0–9, symbols', '1 to 25 strings', 'API mock tokens, invite codes, and URL-safe strings'],
      },
      {
        toolSlug: 'password-generator',
        label: 'Password Generator',
        values: ['6–64 char credentials + look-alike filter', '1 credential at a time', 'Account logins with ambiguous character exclusion'],
      },
    ],
  },
  'random-string-generator': {
    heading: 'Random String Generator vs. Password & UUID Generators',
    columns: ['Tool', 'Length & Format', 'Look-Alike Filter?', 'Best When'],
    rows: [
      {
        toolSlug: 'random-string-generator',
        label: 'Random String Generator',
        values: ['4–128 chars · batch of 1–25', 'No (pool checkboxes only)', 'Generating multiple API tokens, slugs, or test keys'],
      },
      {
        toolSlug: 'password-generator',
        label: 'Password Generator',
        values: ['6–64 chars · single password', 'Yes (excludes 1, l, I, 0, O)', 'Creating login passwords safe to type manually'],
      },
      {
        toolSlug: 'uuid-generator',
        label: 'UUID Generator',
        values: ['Fixed 36/32 hex char v4 ID', 'Hex digits only', 'Generating standard RFC 4122 database identifiers'],
      },
    ],
  },
  'password-generator': {
    heading: 'Password Generator vs. Random String vs. UUID Generator',
    columns: ['Tool', 'Primary Purpose', 'Key Control', 'Storage Note'],
    rows: [
      {
        toolSlug: 'password-generator',
        label: 'Password Generator',
        values: ['Account & login credentials', '6–64 chars + Exclude ambiguous glyphs (1, l, I, 0, O)', 'Session only—save in password manager'],
      },
      {
        toolSlug: 'random-string-generator',
        label: 'Random String Generator',
        values: ['Batch API tokens & test keys', 'Batch 1–25 strings · optional symbol pool', 'Session only—copy batch before closing'],
      },
      {
        toolSlug: 'uuid-generator',
        label: 'UUID Generator',
        values: ['Standardized unique record IDs', 'RFC 4122 v4 · UPPERCASE & Hyphen toggles', 'Session only'],
      },
    ],
  },

  // Group 10: Encoders
  'base64-encoder-decoder': {
    heading: 'Base64 Encoder/Decoder vs. URL Encoder/Decoder vs. JSON Formatter',
    columns: ['Tool', 'Encoding Standard', 'Primary Use Case'],
    rows: [
      {
        toolSlug: 'base64-encoder-decoder',
        label: 'Base64 Encoder & Decoder',
        values: ['RFC 4648 Base64 over UTF-8 bytes', 'Encoding text payloads, auth headers, or reading Base64 tokens'],
      },
      {
        toolSlug: 'url-encoder-decoder',
        label: 'URL Encoder & Decoder',
        values: ['RFC 3986 Percent-Encoding (%20, %26)', 'Escaping query parameter values & inspecting encoded web links'],
      },
      {
        toolSlug: 'json-formatter',
        label: 'JSON Formatter & Validator',
        values: ['RFC 8259 Strict JSON', 'Formatting, minifying, and syntax-checking decoded JSON payloads'],
      },
    ],
  },
  'url-encoder-decoder': {
    heading: 'URL Encoder/Decoder vs. Base64 Encoder/Decoder',
    columns: ['Tool', 'Escaping Method', 'Ideal Scenario'],
    rows: [
      {
        toolSlug: 'url-encoder-decoder',
        label: 'URL Encoder & Decoder',
        values: ['encodeURIComponent & Full URI (encodeURI)', 'Query parameters (?q=tea%20%26%20coffee), UTM links, redirects'],
      },
      {
        toolSlug: 'base64-encoder-decoder',
        label: 'Base64 Encoder & Decoder',
        values: ['UTF-8 Bytes → Base64 ASCII (= padding)', 'Representing multi-line text or UTF-8 payloads in ASCII'],
      },
    ],
  },

  // Group 11: PDF Structural Operations
  'merge-pdf': {
    heading: 'Merge PDF vs. Split PDF vs. Rotate PDF',
    columns: ['Tool', 'Operation', 'File Limit', 'Best When'],
    rows: [
      {
        toolSlug: 'merge-pdf',
        label: 'Merge PDF',
        values: ['Combines 2+ PDFs in custom sequence', 'Up to 100 MB per PDF', 'Assembling separate PDFs into one ordered packet'],
      },
      {
        toolSlug: 'split-pdf',
        label: 'Split PDF',
        values: ['Extracts page ranges (4-7) or Odd/Even', 'Up to 100 MB per PDF', 'Pulling out signed chapters or required pages only'],
      },
      {
        toolSlug: 'rotate-pdf',
        label: 'Rotate PDF',
        values: ['Saves 90°/180°/270° across all or chosen pages', 'Up to 100 MB per PDF', 'Fixing sideways or upside-down scans permanently'],
      },
    ],
  },
  'split-pdf': {
    heading: 'Split PDF vs. Merge PDF vs. PDF Page Counter',
    columns: ['Tool', 'What It Does', 'Original File Changed?', 'Best When'],
    rows: [
      {
        toolSlug: 'split-pdf',
        label: 'Split PDF',
        values: ['Extracts custom ranges or odd/even sheets', 'No (downloads separate PDF)', 'Trimming long reports down to only needed pages'],
      },
      {
        toolSlug: 'merge-pdf',
        label: 'Merge PDF',
        values: ['Joins multiple PDFs with Move Up/Down order', 'No (downloads combined PDF)', 'Combining extracted sections with other PDFs'],
      },
      {
        toolSlug: 'pdf-page-counter',
        label: 'PDF Page Counter',
        values: ['Counts total pages & reads sheet dimensions', 'Read-only inspection', 'Verifying page counts and paper sizes before submitting'],
      },
    ],
  },
};
