import { ToolCategory, ToolItem } from '../types';
import { getToolBySlug, TOOLS } from './tools';
import { getGuideBySlug, GuideItem } from './guides';
import { BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA, SITE_URL } from '../config/site';

export interface ToolFaqEntry {
  question: string;
  answer: string;
}

export interface ToolSuppliedContent {
  slug: string;
  h1: string;
  intro: string;
  steps: string[];
  example: string;
  faq: ToolFaqEntry[];
  relatedSlugs: string[];
  guideSlug?: string;
  lastModified?: string;
}

/**
 * Centralized registry for exact user-supplied English tool copy.
 * Entries are intentionally populated verbatim from supplied prompts only.
 */
export const TOOL_CONTENT_REGISTRY: Record<string, ToolSuppliedContent> = {
  'image-compressor': {
    slug: 'image-compressor',
    h1: 'Image Compressor Online',
    intro: 'Compress JPG, PNG, WebP and BMP images while keeping their original pixel dimensions. Adjust quality and compare the result before downloading.',
    steps: [
      'Select an image from your device.',
      'Adjust compression quality and compare previews.',
      'Download the smaller image.',
    ],
    example: 'Reducing a 2 MB photo to 800 KB saves approximately 60% of its original size.',
    faq: [
      {
        question: 'Does compression change image dimensions?',
        answer: 'The compressor keeps the original pixel width and height.',
      },
      {
        question: 'How can I reduce a photo below 50 KB?',
        answer: 'Use the Photo Size Reducer to set a specific file size limit.',
      },
    ],
    relatedSlugs: ['photo-size-reducer', 'image-resizer', 'jpg-to-webp'],
  },
  'image-resizer': {
    slug: 'image-resizer',
    h1: 'Image Resizer in Pixels',
    intro: 'Resize images to a specific width and height or scale them by percentage while keeping the original proportions.',
    steps: [
      'Choose an image.',
      'Enter the new dimensions or select a percentage.',
      'Resize and download the result.',
    ],
    example: 'Scaling a 1600 × 1200 image to 50% produces an 800 × 600 image.',
    faq: [
      {
        question: 'How do I avoid stretching a photo?',
        answer: 'Keep the aspect ratio locked when changing dimensions.',
      },
      {
        question: 'Can I enlarge a small image?',
        answer: 'Yes, although enlargement cannot restore missing detail.',
      },
    ],
    relatedSlugs: ['crop-image', 'aspect-ratio-calculator', 'image-compressor'],
  },
  'jpg-to-png': {
    slug: 'jpg-to-png',
    h1: 'JPG to PNG Converter',
    intro: 'Convert JPG and JPEG photographs into PNG files for editing, graphic design and applications that require PNG format.',
    steps: [
      'Select a JPG or JPEG image.',
      'Convert the image to PNG.',
      'Download the converted file.',
    ],
    example: 'A 1200 × 800 JPEG becomes a PNG with the same pixel dimensions.',
    faq: [
      {
        question: 'Will converting JPG to PNG improve quality?',
        answer: 'Conversion cannot recover detail already lost during JPEG compression.',
      },
      {
        question: 'Does conversion remove the background?',
        answer: 'The existing background remains visible.',
      },
    ],
    relatedSlugs: ['png-to-jpg', 'jpg-to-webp', 'transparent-background-checker'],
  },
  'png-to-jpg': {
    slug: 'png-to-jpg',
    h1: 'PNG to JPG Converter',
    intro: 'Convert PNG images to JPG, choose a background for transparent areas and adjust JPEG quality before saving.',
    steps: [
      'Upload a PNG image.',
      'Choose a background color and JPEG quality.',
      'Convert and download the JPG.',
    ],
    example: 'A transparent logo can be exported as a JPG with a white background.',
    faq: [
      {
        question: 'Can JPG retain transparency?',
        answer: 'JPEG requires a solid background.',
      },
      {
        question: 'Why does my converted image look different?',
        answer: 'Background replacement and JPEG compression can change its appearance.',
      },
    ],
    relatedSlugs: ['jpg-to-png', 'png-to-webp', 'image-compressor'],
  },
  'jpg-to-webp': {
    slug: 'jpg-to-webp',
    h1: 'JPG to WebP Converter',
    intro: 'Convert JPEG photos to WebP and compare file sizes to find a suitable balance between image quality and download size.',
    steps: [
      'Select your JPEG photograph.',
      'Choose the WebP quality setting.',
      'Compare sizes and download the result.',
    ],
    example: 'Test a product photograph at 80% quality and inspect small details before publishing.',
    faq: [
      {
        question: 'Is WebP always smaller than JPG?',
        answer: 'Results depend on the original image and selected quality.',
      },
      {
        question: 'Can I convert the file back to JPG?',
        answer: 'Yes. Use the WebP to JPG converter.',
      },
    ],
    relatedSlugs: ['webp-to-jpg', 'png-to-webp', 'image-compressor'],
  },
  'png-to-webp': {
    slug: 'png-to-webp',
    h1: 'PNG to WebP Converter',
    intro: 'Convert PNG graphics to WebP while retaining supported transparent areas for website images, logos and illustrations.',
    steps: [
      'Select a PNG graphic.',
      'Choose your conversion settings.',
      'Inspect the result and download the WebP.',
    ],
    example: 'Convert a transparent product cutout to WebP and check the edges against different backgrounds.',
    faq: [
      {
        question: 'Does WebP support transparent backgrounds?',
        answer: 'Yes. WebP supports an alpha channel.',
      },
      {
        question: 'Should I keep my original PNG?',
        answer: 'Keep it when you need the original graphic for future editing.',
      },
    ],
    relatedSlugs: ['webp-to-png', 'png-to-jpg', 'transparent-background-checker'],
  },
  'webp-to-jpg': {
    slug: 'webp-to-jpg',
    h1: 'WebP to JPG Converter',
    intro: 'Convert WebP images into JPEG files for websites, applications and devices that require JPG format.',
    steps: [
      'Choose a WebP image.',
      'Select JPEG quality and background color.',
      'Download the converted JPG.',
    ],
    example: 'Convert a downloaded WebP photograph into a JPG for an application form.',
    faq: [
      {
        question: 'Why are transparent areas filled with color?',
        answer: 'JPEG does not support transparent pixels.',
      },
      {
        question: 'Can the JPG be larger than the WebP?',
        answer: 'Yes. JPEG encoding can produce a larger file.',
      },
    ],
    relatedSlugs: ['jpg-to-webp', 'webp-to-png', 'photo-size-reducer'],
  },
  'webp-to-png': {
    slug: 'webp-to-png',
    h1: 'WebP to PNG Converter',
    intro: 'Convert WebP graphics to PNG for image editing and applications that require a transparency-supporting PNG file.',
    steps: [
      'Choose a WebP file.',
      'Convert it to PNG.',
      'Save the resulting graphic.',
    ],
    example: 'Convert a transparent WebP icon into a PNG for a design project.',
    faq: [
      {
        question: 'Will transparent areas remain transparent?',
        answer: 'Transparent pixels can be preserved in PNG output.',
      },
      {
        question: 'Why is my PNG larger?',
        answer: 'PNG uses a different compression method that may require more storage.',
      },
    ],
    relatedSlugs: ['png-to-webp', 'webp-to-jpg', 'transparent-background-checker'],
  },
  'image-to-pdf': {
    slug: 'image-to-pdf',
    h1: 'Image to PDF Converter',
    intro: 'Combine images in different supported formats into one PDF with adjustable page order, paper size and orientation.',
    steps: [
      'Add your images.',
      'Arrange pages and select the document layout.',
      'Create and download the PDF.',
    ],
    example: 'Combine two JPEG receipts and one PNG screenshot into a three-page PDF.',
    faq: [
      {
        question: 'Can I combine different image formats?',
        answer: 'Yes. Add supported images to the same document.',
      },
      {
        question: 'Can I change the page order?',
        answer: 'Use the ordering controls before generating the PDF.',
      },
    ],
    relatedSlugs: ['jpg-to-pdf', 'png-to-pdf', 'merge-pdf'],
  },
  'crop-image': {
    slug: 'crop-image',
    h1: 'Crop Image Online',
    intro: 'Crop photos to remove unwanted edges, improve framing or prepare an image for a specific aspect ratio.',
    steps: [
      'Select your photograph.',
      'Position the crop area around the subject.',
      'Apply the crop and save the result.',
    ],
    example: 'Crop a landscape photograph into a square profile picture.',
    faq: [
      {
        question: 'Does cropping reduce pixel dimensions?',
        answer: 'Cropping removes pixels outside the selected area.',
      },
      {
        question: 'How can I keep a square shape?',
        answer: 'Select the 1:1 aspect ratio.',
      },
    ],
    relatedSlugs: ['image-resizer', 'social-media-resizer', 'aspect-ratio-calculator'],
  },
  'rotate-flip-image': {
    slug: 'rotate-flip-image',
    h1: 'Rotate and Flip Image',
    intro: 'Correct sideways and mirrored photographs by combining rotation and reflection before exporting the finished image.',
    steps: [
      'Select an image.',
      'Apply rotation and horizontal or vertical flipping.',
      'Review the orientation and download.',
    ],
    example: 'Rotate a sideways photograph and mirror it horizontally to correct its orientation.',
    faq: [
      {
        question: 'Can I apply both transformations?',
        answer: 'Yes. Combine rotation and flipping in the same workspace.',
      },
      {
        question: 'Why did the width and height switch?',
        answer: 'A quarter-turn exchanges the image dimensions.',
      },
    ],
    relatedSlugs: ['rotate-image', 'flip-image', 'crop-image'],
  },
  'add-watermark': {
    slug: 'add-watermark',
    h1: 'Add Watermark to Photo',
    intro: 'Place a custom text watermark on your photo and adjust its position, appearance and opacity.',
    steps: [
      'Select the photo.',
      'Enter your watermark text and adjust its appearance.',
      'Preview and download the watermarked image.',
    ],
    example: 'Add a small photography credit in the lower corner of a portfolio image.',
    faq: [
      {
        question: 'How do I make a watermark less distracting?',
        answer: 'Reduce its opacity and position it away from important details.',
      },
      {
        question: 'Can I remove the watermark after exporting?',
        answer: 'Keep the original file so you can create another version.',
      },
    ],
    relatedSlugs: ['image-resizer', 'crop-image', 'image-compressor'],
  },
  'social-media-resizer': {
    slug: 'social-media-resizer',
    h1: 'Social Media Image Resizer',
    intro: 'Resize photos for social media posts, profile pictures and banners using preset dimensions and adjustable framing.',
    steps: [
      'Choose an image.',
      'Select a platform preset and framing mode.',
      'Review the crop and export the image.',
    ],
    example: 'Prepare a square 1080 × 1080 pixel image for a social media post.',
    faq: [
      {
        question: 'What is the difference between Cover and Fit?',
        answer: 'Cover fills the frame by cropping. Fit preserves the image and adds padding.',
      },
      {
        question: 'Why is part of my photo missing?',
        answer: 'A different target aspect ratio may crop the edges in Cover mode.',
      },
    ],
    relatedSlugs: ['image-resizer', 'crop-image', 'aspect-ratio-calculator'],
  },
  'rotate-image': {
    slug: 'rotate-image',
    h1: 'Rotate Image Online',
    intro: 'Rotate sideways or upside-down images by 90 or 180 degrees to correct their orientation.',
    steps: [
      'Select the image.',
      'Choose the required rotation angle.',
      'Save the corrected photograph.',
    ],
    example: 'Turn a sideways document scan 90 degrees clockwise to make it readable.',
    faq: [
      {
        question: 'Does a 90-degree rotation crop the image?',
        answer: 'The width and height switch to accommodate the rotated image.',
      },
      {
        question: 'How do I correct an upside-down photo?',
        answer: 'Apply a 180-degree rotation.',
      },
    ],
    relatedSlugs: ['flip-image', 'rotate-flip-image', 'crop-image'],
  },
  'flip-image': {
    slug: 'flip-image',
    h1: 'Flip Image Online',
    intro: 'Mirror images horizontally or vertically to correct reversed photos and create reflected versions.',
    steps: [
      'Select one or more supported images.',
      'Choose horizontal or vertical flipping.',
      'Download the mirrored result.',
    ],
    example: 'Flip a mirrored selfie horizontally to restore the direction of visible text.',
    faq: [
      {
        question: 'Which option creates a mirror image?',
        answer: 'Horizontal flipping exchanges the left and right sides.',
      },
      {
        question: 'Does flipping change image dimensions?',
        answer: 'The original pixel dimensions remain unchanged.',
      },
    ],
    relatedSlugs: ['rotate-image', 'rotate-flip-image', 'image-resizer'],
  },
  'image-metadata-viewer': {
    slug: 'image-metadata-viewer',
    h1: 'Image Metadata Viewer',
    intro: "Check an image's pixel dimensions, aspect ratio, megapixels, file size and basic file properties.",
    steps: [
      'Select the image.',
      'Review its dimensions and file information.',
      'Check the properties against your requirements.',
    ],
    example: 'A 4000 × 3000 pixel photograph contains 12 megapixels.',
    faq: [
      {
        question: 'Does inspecting an image modify it?',
        answer: 'The viewer reads file properties without editing the original.',
      },
      {
        question: 'Can I calculate print dimensions?',
        answer: 'Use the Image DPI Checker to estimate print size.',
      },
    ],
    relatedSlugs: ['image-dpi-checker', 'aspect-ratio-calculator', 'image-resizer'],
  },
  'passport-photo-resizer': {
    slug: 'passport-photo-resizer',
    h1: 'Passport Photo Resizer',
    intro: 'Crop and resize portrait photographs to selected passport or ID photo dimensions for digital applications.',
    steps: [
      'Select a front-facing portrait.',
      'Choose the required dimensions and adjust framing.',
      'Export and verify the finished photo.',
    ],
    example: 'A 2 × 2 inch photograph at 300 pixels per inch requires 600 × 600 pixels.',
    faq: [
      {
        question: 'Can I prepare a 2x2 passport photo?',
        answer: 'Select the corresponding square dimensions and check the framing.',
      },
      {
        question: 'Will my photograph be officially accepted?',
        answer: "Check your issuing authority's latest size, background and framing requirements.",
      },
    ],
    relatedSlugs: ['photo-size-reducer', 'crop-image', 'image-dpi-checker'],
  },
  'photo-size-reducer': {
    slug: 'photo-size-reducer',
    h1: 'Photo Size Reducer in KB',
    intro: 'Reduce a photo to a target file size such as 20 KB, 50 KB, 100 KB or 200 KB for online forms.',
    steps: [
      'Select your photo.',
      'Choose a maximum KB limit.',
      'Check the final file size and download.',
    ],
    example: 'For a form accepting up to 50 KB, choose the 50 KB limit and verify the output.',
    faq: [
      {
        question: 'Can I compress an image to exactly 50 KB?',
        answer: 'The tool targets a maximum size. The resulting file may be smaller.',
      },
      {
        question: 'Why did my photo become blurry?',
        answer: 'Very small limits may require lower quality or reduced dimensions.',
      },
    ],
    relatedSlugs: ['image-compressor', 'image-resizer', 'passport-photo-resizer'],
  },
  'bmp-to-jpg': {
    slug: 'bmp-to-jpg',
    h1: 'BMP to JPG Converter',
    intro: 'Convert BMP bitmap images into JPEG photographs for easier sharing, smaller downloads and wider compatibility.',
    steps: [
      'Select a BMP file.',
      'Adjust the JPEG quality setting.',
      'Convert and download the JPG.',
    ],
    example: 'Convert a bitmap screenshot to JPEG before attaching it to an email.',
    faq: [
      {
        question: 'Does BMP to JPG conversion reduce quality?',
        answer: 'JPEG uses lossy compression, which can remove fine details.',
      },
      {
        question: 'Should I keep the original BMP?',
        answer: 'Keep it if you need the original pixel data for editing.',
      },
    ],
    relatedSlugs: ['png-to-jpg', 'image-compressor', 'jpg-to-png'],
  },
  'transparent-background-checker': {
    slug: 'transparent-background-checker',
    h1: 'Transparent Background Checker',
    intro: 'Check whether an image contains transparent pixels and inspect its edges against different backgrounds.',
    steps: [
      'Choose a supported graphic.',
      'Inspect the transparency results.',
      'Compare the image against contrasting backgrounds.',
    ],
    example: 'Check a logo against a dark background to identify an unwanted white border.',
    faq: [
      {
        question: 'Does a PNG always have transparency?',
        answer: 'PNG supports transparency, but individual files may contain only opaque pixels.',
      },
      {
        question: 'Can this tool remove a white background?',
        answer: 'It checks existing transparency and does not remove backgrounds.',
      },
    ],
    relatedSlugs: ['png-to-webp', 'webp-to-png', 'image-metadata-viewer'],
  },
  'aspect-ratio-calculator': {
    slug: 'aspect-ratio-calculator',
    h1: 'Aspect Ratio Calculator',
    intro: 'Calculate missing image dimensions or simplify a width and height into a proportional aspect ratio.',
    steps: [
      'Enter the known dimensions or aspect ratio.',
      'Select the dimension you need.',
      'Review the proportional result.',
    ],
    example: 'A 16:9 image with a width of 1920 pixels needs a height of 1080 pixels.',
    faq: [
      {
        question: 'What ratio is 1080 × 1080?',
        answer: 'Equal width and height produce a 1:1 ratio.',
      },
      {
        question: 'Does calculating an aspect ratio resize my image?',
        answer: 'Use Image Resizer to apply the calculated dimensions.',
      },
    ],
    relatedSlugs: ['image-resizer', 'crop-image', 'social-media-resizer'],
  },
  'image-dpi-checker': {
    slug: 'image-dpi-checker',
    h1: 'Image DPI Checker',
    intro: 'Check image resolution and estimate physical print dimensions at 300, 150 and 72 pixels per inch.',
    steps: [
      'Select a photograph.',
      'Review its pixel dimensions.',
      'Compare estimated print sizes at different resolutions.',
    ],
    example: 'A 3000 × 2400 pixel image prints at 10 × 8 inches at 300 pixels per inch.',
    faq: [
      {
        question: 'How do I calculate print size?',
        answer: 'Divide the pixel dimensions by the desired pixels per inch.',
      },
      {
        question: 'Does this tool change embedded DPI metadata?',
        answer: 'It calculates print dimensions without rewriting the original file.',
      },
    ],
    relatedSlugs: ['image-metadata-viewer', 'image-resizer', 'passport-photo-resizer'],
  },
  'jpg-to-pdf': {
    slug: 'jpg-to-pdf',
    h1: 'JPG to PDF Converter',
    intro: 'Combine multiple JPG or JPEG photographs into one PDF with adjustable page order, margins and paper size.',
    steps: [
      'Select your JPG images.',
      'Arrange the pages and choose the layout.',
      'Create and download the PDF.',
    ],
    example: 'Combine three photographed application documents into a three-page PDF.',
    faq: [
      {
        question: 'Can I combine multiple JPG files?',
        answer: 'Yes. Arrange them in the required reading order before conversion.',
      },
      {
        question: 'How do I reduce white borders?',
        answer: 'Adjust the margins and choose a suitable page orientation.',
      },
    ],
    relatedSlugs: ['png-to-pdf', 'image-to-pdf', 'merge-pdf'],
  },
  'png-to-pdf': {
    slug: 'png-to-pdf',
    h1: 'PNG to PDF Converter',
    intro: 'Convert PNG screenshots and graphics into a single PDF document with customizable page layout.',
    steps: [
      'Add your PNG files.',
      'Arrange the screenshots and select the page size.',
      'Generate and save the PDF.',
    ],
    example: 'Combine four payment screenshots into one document for record keeping.',
    faq: [
      {
        question: 'What happens to transparent backgrounds?',
        answer: 'Check the rendered PDF preview for the applied background.',
      },
      {
        question: 'Can I include JPG photographs too?',
        answer: 'Use Image to PDF when combining different formats.',
      },
    ],
    relatedSlugs: ['jpg-to-pdf', 'image-to-pdf', 'merge-pdf'],
  },
  'pdf-metadata-viewer': {
    slug: 'pdf-metadata-viewer',
    h1: 'PDF Metadata Viewer',
    intro: 'Inspect PDF document properties including author, title, creator, file size, version and available metadata.',
    steps: [
      'Select a PDF document.',
      'Review its available properties.',
      'Check the details you need.',
    ],
    example: "Inspect a document's author and creation date before sharing it.",
    faq: [
      {
        question: 'Why are some metadata fields empty?',
        answer: 'The application that created the PDF may have omitted those fields.',
      },
      {
        question: 'Can I edit PDF metadata here?',
        answer: 'This viewer provides read-only inspection.',
      },
    ],
    relatedSlugs: ['pdf-page-counter', 'split-pdf', 'merge-pdf'],
  },
  'merge-pdf': {
    slug: 'merge-pdf',
    h1: 'Merge PDF Online',
    intro: 'Combine multiple PDF files into one document and arrange them in the order you need.',
    steps: [
      'Select at least two PDF files.',
      'Arrange the documents in reading order.',
      'Merge and download the combined PDF.',
    ],
    example: 'Combining a three-page report with a five-page appendix produces eight pages.',
    faq: [
      {
        question: 'Can I change the document order?',
        answer: 'Use the ordering controls before merging.',
      },
      {
        question: 'Can I merge password-protected PDFs?',
        answer: 'Protected documents may require an authorized unlocked copy before processing.',
      },
    ],
    relatedSlugs: ['split-pdf', 'rotate-pdf', 'pdf-page-counter'],
  },
  'split-pdf': {
    slug: 'split-pdf',
    h1: 'Split PDF and Extract Pages',
    intro: 'Extract selected pages or page ranges from a PDF to create a smaller, separate document.',
    steps: [
      'Select your PDF.',
      'Choose the pages or range to extract.',
      'Download the new document.',
    ],
    example: 'Extracting pages 3–5 from a ten-page document creates a three-page PDF.',
    faq: [
      {
        question: 'Will splitting change my original PDF?',
        answer: 'The extracted document is saved separately.',
      },
      {
        question: 'What happens if I select an invalid page?',
        answer: "Choose a page number within the document's total page count.",
      },
    ],
    relatedSlugs: ['merge-pdf', 'pdf-page-counter', 'rotate-pdf'],
  },
  'rotate-pdf': {
    slug: 'rotate-pdf',
    h1: 'Rotate PDF Pages',
    intro: 'Correct sideways or upside-down PDF pages by rotating selected pages or the entire document.',
    steps: [
      'Open the PDF.',
      'Choose the pages and rotation angle.',
      'Save the corrected document.',
    ],
    example: 'Rotate page two by 90 degrees to correct a sideways scanned receipt.',
    faq: [
      {
        question: 'Can I rotate only one page?',
        answer: 'Select the individual page before applying the rotation.',
      },
      {
        question: 'Which angle corrects an upside-down document?',
        answer: 'Rotate the affected pages by 180 degrees.',
      },
    ],
    relatedSlugs: ['split-pdf', 'merge-pdf', 'pdf-page-counter'],
  },
  'pdf-page-counter': {
    slug: 'pdf-page-counter',
    h1: 'PDF Page Counter',
    intro: 'Count PDF pages and inspect document size, page dimensions and orientation without manually scrolling through the file.',
    steps: [
      'Select a PDF document.',
      'Read the total page count.',
      'Review the available size and dimension details.',
    ],
    example: 'Check whether a report fits a 20-page submission limit before uploading it.',
    faq: [
      {
        question: 'Are blank pages included in the count?',
        answer: 'Yes. Blank pages are still pages in the PDF structure.',
      },
      {
        question: 'Does this add page numbers?',
        answer: 'The tool counts existing pages without editing the document.',
      },
    ],
    relatedSlugs: ['pdf-metadata-viewer', 'split-pdf', 'merge-pdf'],
  },
  'percentage-calculator': {
    slug: 'percentage-calculator',
    h1: 'Percentage Calculator',
    intro: 'Calculate a percentage of a number, find what percentage one value represents or measure percentage change.',
    steps: [
      'Choose the calculation type.',
      'Enter both values.',
      'Review the calculated percentage or amount.',
    ],
    example: '15% of 240 equals 36.',
    faq: [
      {
        question: 'What percentage is 45 out of 180?',
        answer: 'Divide 45 by 180 and multiply by 100 to get 25%.',
      },
      {
        question: 'Can I calculate a price increase?',
        answer: 'Use percentage change or the Percentage Increase Calculator.',
      },
    ],
    relatedSlugs: ['percentage-increase-calculator', 'percentage-decrease-calculator', 'marks-percentage-calculator'],
  },
  'age-calculator': {
    slug: 'age-calculator',
    h1: 'Age Calculator by Date of Birth',
    intro: 'Calculate your age in completed years, months and days using your birth date and a selected comparison date.',
    steps: [
      'Enter your date of birth.',
      'Choose the date to calculate your age on.',
      'Review the calendar age.',
    ],
    example: 'Someone born on May 10, 2000 was 25 years old on May 10, 2025.',
    faq: [
      {
        question: 'Can I calculate my age on a past date?',
        answer: 'Select a comparison date after your birth date.',
      },
      {
        question: 'Why is age measured in calendar months?',
        answer: 'Calendar months have different lengths, so thirty days does not always equal one month.',
      },
    ],
    relatedSlugs: ['date-difference-calculator', 'timestamp-converter', 'average-calculator'],
  },
  'gpa-calculator': {
    slug: 'gpa-calculator',
    h1: 'GPA Calculator',
    intro: 'Calculate your semester GPA using course grades, credit hours and the selected grading scale.',
    steps: [
      'Select your grading scale.',
      'Enter each course grade and credit hours.',
      'Review your credit-weighted GPA.',
    ],
    example: 'A 4.0 grade worth three credits and a 3.0 grade worth two credits produce a 3.60 GPA.',
    faq: [
      {
        question: 'Why do course credits affect GPA?',
        answer: 'Courses with more credits contribute more quality points.',
      },
      {
        question: 'How do I calculate multiple semesters?',
        answer: "Use the CGPA Calculator with each semester's GPA and credits.",
      },
    ],
    relatedSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
  },
  'study-timer': {
    slug: 'study-timer',
    h1: 'Online Study Timer',
    intro: 'Set custom study and break intervals to organize revision sessions, assignments and focused reading.',
    steps: [
      'Select a preset or custom duration.',
      'Start the study timer.',
      'Pause or begin a break when needed.',
    ],
    example: 'Plan a 40-minute revision session followed by a ten-minute break.',
    faq: [
      {
        question: 'Can I choose my own study duration?',
        answer: 'Use Custom mode to set supported work and break intervals.',
      },
      {
        question: 'Can device sleep affect the timer?',
        answer: 'Browser background restrictions can delay alerts.',
      },
    ],
    relatedSlugs: ['pomodoro-timer', 'reading-time-calculator', 'word-counter'],
  },
  'percentage-increase-calculator': {
    slug: 'percentage-increase-calculator',
    h1: 'Percentage Increase Calculator',
    intro: 'Calculate the percentage growth between an original value and a higher final value.',
    steps: [
      'Enter the original amount.',
      'Enter the increased amount.',
      'Review the increase and growth percentage.',
    ],
    example: 'An increase from 80 to 100 represents 25% growth.',
    faq: [
      {
        question: 'What is the percentage increase formula?',
        answer: 'Divide the increase by the original value and multiply by 100.',
      },
      {
        question: 'Can the original value be zero?',
        answer: 'Percentage growth from zero is undefined.',
      },
    ],
    relatedSlugs: ['percentage-decrease-calculator', 'percentage-calculator', 'average-calculator'],
  },
  'percentage-decrease-calculator': {
    slug: 'percentage-decrease-calculator',
    h1: 'Percentage Decrease Calculator',
    intro: 'Find the percentage reduction between an original amount and a lower final amount.',
    steps: [
      'Enter the starting amount.',
      'Enter the reduced amount.',
      'Review the percentage decrease.',
    ],
    example: 'A price falling from 120 to 90 represents a 25% decrease.',
    faq: [
      {
        question: 'How do I calculate a discount percentage?',
        answer: 'Divide the discount amount by the original price and multiply by 100.',
      },
      {
        question: 'Can a decrease equal 100%?',
        answer: 'Yes, when a positive starting value falls to zero.',
      },
    ],
    relatedSlugs: ['percentage-increase-calculator', 'percentage-calculator', 'ratio-calculator'],
  },
  'marks-percentage-calculator': {
    slug: 'marks-percentage-calculator',
    h1: 'Marks Percentage Calculator',
    intro: 'Calculate your exam percentage from total marks or individual subject scores, including subjects with different maximum marks.',
    steps: [
      'Select total marks or individual subjects.',
      'Enter obtained and maximum marks.',
      'Calculate your overall percentage.',
    ],
    example: '450 marks out of 600 equals 75%.',
    faq: [
      {
        question: 'How do I combine subjects with different maximum marks?',
        answer: 'Divide total obtained marks by total maximum marks and multiply by 100.',
      },
      {
        question: 'Is the displayed grade official?',
        answer: 'Grading thresholds vary by school and examination board.',
      },
    ],
    relatedSlugs: ['grade-calculator', 'percentage-calculator', 'gpa-calculator'],
  },
  'date-difference-calculator': {
    slug: 'date-difference-calculator',
    h1: 'Date Difference Calculator',
    intro: 'Calculate calendar days, weeks and working days between two dates with optional end-date inclusion.',
    steps: [
      'Select the start and end dates.',
      'Choose the counting options.',
      'Review elapsed or working days.',
    ],
    example: 'June 1 to June 5 is four elapsed days or five days including both dates.',
    faq: [
      {
        question: 'Are weekends counted?',
        answer: 'Calendar days include weekends. Working days depend on your selected schedule.',
      },
      {
        question: 'Can I exclude holidays?',
        answer: 'Add relevant holidays using the available holiday controls.',
      },
    ],
    relatedSlugs: ['age-calculator', 'timestamp-converter', 'unit-converter'],
  },
  'reading-time-calculator': {
    slug: 'reading-time-calculator',
    h1: 'Reading Time Calculator',
    intro: 'Estimate how long a text takes to read or speak using its word count and an adjustable reading speed.',
    steps: [
      'Paste your text.',
      'Select or adjust words per minute.',
      'Compare reading and speaking times.',
    ],
    example: 'A 900-word article takes four minutes at 225 words per minute.',
    faq: [
      {
        question: 'Can I estimate presentation length?',
        answer: 'Use the speaking speed that matches your delivery.',
      },
      {
        question: 'Why might actual reading take longer?',
        answer: 'Complex vocabulary, pauses and unfamiliar material can slow reading.',
      },
    ],
    relatedSlugs: ['word-counter', 'sentence-counter', 'study-timer'],
  },
  'average-calculator': {
    slug: 'average-calculator',
    h1: 'Average Calculator',
    intro: 'Find the arithmetic mean, median, mode and range of a list of numbers.',
    steps: [
      'Enter or paste your numbers.',
      'Separate individual values.',
      'Review the calculated statistics.',
    ],
    example: 'The average of 10, 20 and 30 is 20.',
    faq: [
      {
        question: 'Are repeated numbers included?',
        answer: 'Each entered value contributes to the arithmetic mean.',
      },
      {
        question: 'When is the median useful?',
        answer: 'The median can represent the center of data containing extreme values.',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'ratio-calculator', 'scientific-calculator'],
  },
  'random-number-generator': {
    slug: 'random-number-generator',
    h1: 'Random Number Generator',
    intro: 'Generate random numbers within a custom minimum and maximum range for selections, games and practice exercises.',
    steps: [
      'Enter the minimum and maximum.',
      'Choose how many numbers you need.',
      'Generate the results.',
    ],
    example: 'Choose a range from 1 to 100 to select a random integer.',
    faq: [
      {
        question: 'Can both endpoints appear?',
        answer: 'The selected minimum and maximum are included.',
      },
      {
        question: 'Will every run produce different numbers?',
        answer: 'Random selections can repeat across separate runs.',
      },
    ],
    relatedSlugs: ['random-string-generator', 'average-calculator', 'ratio-calculator'],
  },
  'pomodoro-timer': {
    slug: 'pomodoro-timer',
    h1: 'Pomodoro Timer',
    intro: 'Organize focused work into 25-minute sessions with short breaks and longer recovery intervals.',
    steps: [
      'Start a focus session.',
      'Take a short break after completing it.',
      'Continue the cycle with longer scheduled breaks.',
    ],
    example: 'Four completed 25-minute sessions provide 100 minutes of focused work.',
    faq: [
      {
        question: 'How long is a short Pomodoro break?',
        answer: 'The standard short break lasts five minutes.',
      },
      {
        question: 'When should I take a longer break?',
        answer: 'A longer break normally follows four completed focus sessions.',
      },
    ],
    relatedSlugs: ['study-timer', 'reading-time-calculator', 'word-counter'],
  },
  'cgpa-calculator': {
    slug: 'cgpa-calculator',
    h1: 'CGPA Calculator',
    intro: 'Calculate cumulative GPA across multiple semesters using semester GPA or SGPA values and corresponding credit hours.',
    steps: [
      'Select your grading scale.',
      "Enter each semester's GPA and credits.",
      'Review your cumulative result.',
    ],
    example: 'A 3.2 GPA over 15 credits and a 3.8 GPA over 18 credits produce approximately 3.53 CGPA.',
    faq: [
      {
        question: 'Can I calculate CGPA using SGPA?',
        answer: "Enter each semester's SGPA and its corresponding credit hours on a consistent scale.",
      },
      {
        question: 'Can I average all semester GPAs directly?',
        answer: 'A simple average works when all semesters carry equal credit weight.',
      },
    ],
    relatedSlugs: ['gpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
  },
  'grade-calculator': {
    slug: 'grade-calculator',
    h1: 'Grade Calculator',
    intro: 'Calculate weighted course grades or find the final exam score required to reach your target grade.',
    steps: [
      'Select the relevant calculation mode.',
      'Enter your scores and percentage weights.',
      'Review your current or required grade.',
    ],
    example: 'An 80% assignment score and 90% exam score, each worth half, give an overall grade of 85%.',
    faq: [
      {
        question: 'Should assessment weights total 100%?',
        answer: 'A complete course calculation normally uses weights totaling 100%.',
      },
      {
        question: 'What does a required score above 100% mean?',
        answer: 'The selected target cannot be reached through the remaining assessment alone under standard grading.',
      },
    ],
    relatedSlugs: ['gpa-calculator', 'marks-percentage-calculator', 'percentage-calculator'],
  },
  'fraction-calculator': {
    slug: 'fraction-calculator',
    h1: 'Fraction Calculator with Steps',
    intro: 'Add, subtract, multiply, divide and simplify fractions with step-by-step arithmetic explanations.',
    steps: [
      'Enter the fractions.',
      'Select the mathematical operation.',
      'Review the simplified answer and steps.',
    ],
    example: '3/4 + 2/5 = 23/20, which equals 1 3/20.',
    faq: [
      {
        question: 'How are fractions simplified?',
        answer: 'Divide the numerator and denominator by their greatest common factor.',
      },
      {
        question: 'Can a fraction have a zero denominator?',
        answer: 'Division by zero is undefined.',
      },
    ],
    relatedSlugs: ['ratio-calculator', 'percentage-calculator', 'scientific-calculator'],
  },
  'ratio-calculator': {
    slug: 'ratio-calculator',
    h1: 'Ratio Calculator',
    intro: 'Simplify ratios and solve proportions by finding a missing value from three known numbers.',
    steps: [
      'Select simplify ratio or solve proportion.',
      'Enter the available values.',
      'Review the reduced ratio or missing number.',
    ],
    example: 'The ratio 18:24 simplifies to 3:4.',
    faq: [
      {
        question: 'How do I solve 2:5 = 8:x?',
        answer: 'Cross multiplication gives 2x = 40, so x equals 20.',
      },
      {
        question: 'Can I calculate image proportions?',
        answer: 'Use the Aspect Ratio Calculator for pixel dimensions.',
      },
    ],
    relatedSlugs: ['fraction-calculator', 'aspect-ratio-calculator', 'percentage-calculator'],
  },
  'scientific-calculator': {
    slug: 'scientific-calculator',
    h1: 'Scientific Calculator Online',
    intro: 'Evaluate mathematical expressions using trigonometric functions, powers, logarithms, roots and scientific notation where supported.',
    steps: [
      'Select degrees or radians.',
      'Enter the expression using the keypad.',
      'Evaluate and review the result.',
    ],
    example: 'In degree mode, sin(30) equals 0.5.',
    faq: [
      {
        question: 'Why is my sine result unexpected?',
        answer: 'Check whether the calculator is using degrees or radians.',
      },
      {
        question: 'What is the difference between log and ln?',
        answer: 'Log normally uses base 10, while ln uses base e.',
      },
    ],
    relatedSlugs: ['fraction-calculator', 'ratio-calculator', 'average-calculator'],
  },
  'unit-converter': {
    slug: 'unit-converter',
    h1: 'Unit Converter Online',
    intro: 'Convert measurements between common units of length, weight, temperature, area, volume, time and other supported categories.',
    steps: [
      'Select a measurement category.',
      'Choose the source and destination units.',
      'Enter a value to view the conversion.',
    ],
    example: '250 centimeters equals 2.5 meters.',
    faq: [
      {
        question: 'How many centimeters are in one inch?',
        answer: 'One inch equals exactly 2.54 centimeters.',
      },
      {
        question: 'Why does temperature conversion use a different formula?',
        answer: 'Celsius and Fahrenheit use different zero points and degree sizes.',
      },
    ],
    relatedSlugs: ['scientific-calculator', 'ratio-calculator', 'average-calculator'],
  },
  'word-counter': {
    slug: 'word-counter',
    h1: 'Word Counter Online',
    intro: 'Count words, characters, sentences and paragraphs in essays, articles and other text as you type or paste.',
    steps: [
      'Type, paste or import your text.',
      'Review the live word and character counts.',
      'Compare the result with your writing limit.',
    ],
    example: 'The sentence "Learning takes consistent practice." contains four words.',
    faq: [
      {
        question: 'Are hyphenated words counted separately?',
        answer: 'A hyphenated term without spaces is counted as one word by this counter.',
      },
      {
        question: 'Why does my word count differ from another editor?',
        answer: 'Editors may handle punctuation, special characters and word boundaries differently.',
      },
    ],
    relatedSlugs: ['character-counter', 'sentence-counter', 'reading-time-calculator'],
  },
  'character-counter': {
    slug: 'character-counter',
    h1: 'Character Counter',
    intro: 'Count characters with and without spaces to check text against application forms, post limits and writing requirements.',
    steps: [
      'Paste or type your text.',
      'Compare both character totals.',
      'Edit the text to fit your limit.',
    ],
    example: '"Hello world!" contains 12 characters with spaces and 11 without.',
    faq: [
      {
        question: 'Are punctuation marks counted?',
        answer: 'Yes. Punctuation contributes to the character total.',
      },
      {
        question: 'Why might an emoji count differently?',
        answer: 'Some emoji contain multiple underlying Unicode units.',
      },
    ],
    relatedSlugs: ['word-counter', 'sentence-counter', 'text-cleaner'],
  },
  'qr-code-generator': {
    slug: 'qr-code-generator',
    h1: 'QR Code Generator',
    intro: 'Create static QR codes for website links, plain text, Wi-Fi details, email addresses and phone numbers.',
    steps: [
      'Select the type of QR code.',
      'Enter the required information.',
      'Generate, test and download the code.',
    ],
    example: 'Create a QR code for a restaurant menu URL and scan it before printing.',
    faq: [
      {
        question: 'Can I change a static QR code after printing?',
        answer: 'Its encoded content stays fixed. You can update a webpage at the same URL.',
      },
      {
        question: 'Why will my QR code not scan?',
        answer: 'Check contrast, print size, surrounding whitespace and encoded information.',
      },
    ],
    relatedSlugs: ['url-encoder-decoder', 'text-cleaner', 'image-resizer'],
  },
  'password-generator': {
    slug: 'password-generator',
    h1: 'Random Password Generator',
    intro: 'Generate random passwords locally with adjustable length and selectable uppercase, lowercase, number and symbol options.',
    steps: [
      'Select the password length.',
      'Choose the character groups.',
      'Generate and copy a new password.',
    ],
    example: 'Select 20 characters and enable all supported character groups.',
    faq: [
      {
        question: 'Can I exclude special characters?',
        answer: 'Disable symbols when a website restricts their use.',
      },
      {
        question: 'Should I reuse a generated password?',
        answer: 'Use a different password for each account.',
      },
    ],
    relatedSlugs: ['random-string-generator', 'uuid-generator', 'random-number-generator'],
  },
  'base64-encoder-decoder': {
    slug: 'base64-encoder-decoder',
    h1: 'Base64 Encoder and Decoder',
    intro: 'Encode text into Base64 or decode a Base64 string back into readable text.',
    steps: [
      'Enter the source text or Base64 string.',
      'Select Encode or Decode.',
      'Review and copy the output.',
    ],
    example: 'Encoding Hello produces SGVsbG8=.',
    faq: [
      {
        question: 'Is Base64 encryption?',
        answer: 'Base64 is a reversible encoding format and does not protect confidential information.',
      },
      {
        question: 'Why does decoding return an error?',
        answer: 'Check for invalid characters, incorrect padding or unsupported input.',
      },
    ],
    relatedSlugs: ['url-encoder-decoder', 'json-formatter', 'text-cleaner'],
  },
  'url-encoder-decoder': {
    slug: 'url-encoder-decoder',
    h1: 'URL Encoder and Decoder',
    intro: 'Encode special characters for URL components or decode percent-encoded text into a readable form.',
    steps: [
      'Paste the URL component or encoded text.',
      'Choose Encode or Decode.',
      'Copy the transformed result.',
    ],
    example: 'Encoding "hello world" produces hello%20world.',
    faq: [
      {
        question: 'What does %20 mean in a URL?',
        answer: 'It represents a space character.',
      },
      {
        question: 'Why does my URL contain %25?',
        answer: 'A percent sign may have been encoded again.',
      },
    ],
    relatedSlugs: ['base64-encoder-decoder', 'qr-code-generator', 'json-formatter'],
  },
  'json-formatter': {
    slug: 'json-formatter',
    h1: 'JSON Formatter Online',
    intro: 'Format, validate and minify JSON to inspect structured data and identify syntax problems.',
    steps: [
      'Paste your JSON.',
      'Choose indentation or minification.',
      'Review the formatted output or validation error.',
    ],
    example: 'Format a one-line JSON object into an indented, readable structure.',
    faq: [
      {
        question: 'Why is my JSON invalid?',
        answer: 'Common causes include trailing commas, missing quotes and unmatched brackets.',
      },
      {
        question: 'Does minifying JSON change its values?',
        answer: 'Minification removes unnecessary formatting whitespace while retaining parsed values.',
      },
    ],
    relatedSlugs: ['base64-encoder-decoder', 'url-encoder-decoder', 'text-cleaner'],
  },
  'color-converter': {
    slug: 'color-converter',
    h1: 'HEX to RGB and HSL Converter',
    intro: 'Convert HEX color codes into RGB and HSL values for websites, CSS styles and digital design.',
    steps: [
      'Enter a HEX code or select a color.',
      'Review the corresponding color values.',
      'Copy the required format.',
    ],
    example: '#FF0000 represents RGB(255, 0, 0) and HSL(0°, 100%, 50%).',
    faq: [
      {
        question: 'What does #FFF mean?',
        answer: 'It expands to #FFFFFF, which represents white.',
      },
      {
        question: 'Why does HSL use percentages?',
        answer: 'Saturation and lightness are expressed as percentage values.',
      },
    ],
    relatedSlugs: ['image-metadata-viewer', 'transparent-background-checker', 'text-case-converter'],
  },
  'text-case-converter': {
    slug: 'text-case-converter',
    h1: 'Text Case Converter',
    intro: 'Convert text between uppercase, lowercase, title case and common programming identifier styles.',
    steps: [
      'Paste your text.',
      'Select the required capitalization style.',
      'Copy the converted result.',
    ],
    example: '"hello world" becomes "HELLO WORLD" in uppercase.',
    faq: [
      {
        question: 'What is camelCase?',
        answer: 'It joins words without spaces and capitalizes each word after the first.',
      },
      {
        question: 'How do I convert capital letters to lowercase?',
        answer: 'Paste the text and select lowercase.',
      },
    ],
    relatedSlugs: ['text-cleaner', 'word-counter', 'remove-duplicate-lines'],
  },
  'remove-duplicate-lines': {
    slug: 'remove-duplicate-lines',
    h1: 'Remove Duplicate Lines',
    intro: 'Remove repeated lines from text lists with optional case matching, whitespace trimming and sorting.',
    steps: [
      'Paste one entry per line.',
      'Select your matching options.',
      'Remove duplicates and copy the cleaned list.',
    ],
    example: 'A list containing apple, pear and apple on separate lines produces two unique entries.',
    faq: [
      {
        question: 'Are Apple and apple considered duplicates?',
        answer: 'This depends on the case-sensitive matching option.',
      },
      {
        question: 'Can I ignore spaces around each line?',
        answer: 'Enable trimming before comparing entries.',
      },
    ],
    relatedSlugs: ['text-cleaner', 'text-case-converter', 'word-counter'],
  },
  'sentence-counter': {
    slug: 'sentence-counter',
    h1: 'Sentence Counter',
    intro: 'Count sentences in paragraphs, essays and articles and check the average number of words per sentence.',
    steps: [
      'Paste your writing.',
      'Review the sentence count.',
      'Check average sentence length.',
    ],
    example: '"The sun rose. We began walking." contains two sentences.',
    faq: [
      {
        question: 'Can abbreviations affect sentence counts?',
        answer: 'Periods inside abbreviations can affect automated sentence detection.',
      },
      {
        question: 'How is average sentence length calculated?',
        answer: 'Divide the word count by the number of detected sentences.',
      },
    ],
    relatedSlugs: ['word-counter', 'character-counter', 'reading-time-calculator'],
  },
  'number-to-words': {
    slug: 'number-to-words',
    h1: 'Number to Words Converter',
    intro: 'Convert numbers into written English using Western or Indian numbering formats for documents, invoices and amounts.',
    steps: [
      'Enter the number.',
      'Select the numbering system.',
      'Copy the written result.',
    ],
    example: '1,500,000 is one million five hundred thousand or fifteen lakh.',
    faq: [
      {
        question: 'What is one crore in the Western system?',
        answer: 'One crore equals ten million.',
      },
      {
        question: 'Can I write decimal amounts?',
        answer: 'Enter a supported decimal value and review the written output.',
      },
    ],
    relatedSlugs: ['unit-converter', 'percentage-calculator', 'text-case-converter'],
  },
  'uuid-generator': {
    slug: 'uuid-generator',
    h1: 'UUID Generator Online',
    intro: 'Generate random version 4 UUIDs or GUIDs for application records, software testing and unique identifiers.',
    steps: [
      'Select the number of identifiers.',
      'Choose capitalization and hyphen options.',
      'Generate and copy the UUIDs.',
    ],
    example: 'Generate five identifiers for five separate test records.',
    faq: [
      {
        question: 'What is a UUID?',
        answer: 'A universally unique identifier is a 128-bit value used to distinguish records or objects.',
      },
      {
        question: 'Can I remove the hyphens?',
        answer: 'Use the formatting option to display the identifier without hyphens.',
      },
    ],
    relatedSlugs: ['random-string-generator', 'json-formatter', 'timestamp-converter'],
  },
  'timestamp-converter': {
    slug: 'timestamp-converter',
    h1: 'Unix Timestamp Converter',
    intro: 'Convert Unix timestamps in seconds or milliseconds into readable dates and compare UTC with local time.',
    steps: [
      'Enter the timestamp.',
      'Choose the appropriate time unit.',
      'Review the converted date and time.',
    ],
    example: '1700000000 seconds represents November 14, 2023 at 22:13:20 UTC.',
    faq: [
      {
        question: 'Why is my converted date incorrect?',
        answer: 'Check whether your timestamp uses seconds or milliseconds.',
      },
      {
        question: 'Why does local time differ from UTC?',
        answer: "Local time includes the selected device's timezone offset.",
      },
    ],
    relatedSlugs: ['date-difference-calculator', 'age-calculator', 'json-formatter'],
  },
  'text-cleaner': {
    slug: 'text-cleaner',
    h1: 'Text Cleaner Online',
    intro: 'Clean copied text by removing extra spaces, unwanted line breaks and unnecessary formatting.',
    steps: [
      'Paste the original text.',
      'Choose the required cleanup options.',
      'Review and copy the cleaned output.',
    ],
    example: 'Replace repeated spaces between words with a single space.',
    faq: [
      {
        question: 'Can I remove empty lines?',
        answer: 'Enable the relevant blank-line cleanup option.',
      },
      {
        question: 'Will cleanup change my original document?',
        answer: 'Only the text entered into the tool is processed.',
      },
    ],
    relatedSlugs: ['remove-duplicate-lines', 'text-case-converter', 'character-counter'],
  },
  'random-string-generator': {
    slug: 'random-string-generator',
    h1: 'Random String Generator',
    intro: 'Generate random strings with custom lengths, quantities and character groups for sample data and testing.',
    steps: [
      'Choose a string length.',
      'Select the character groups and quantity.',
      'Generate and copy the strings.',
    ],
    example: 'Generate five 16-character alphanumeric strings for sample records.',
    faq: [
      {
        question: 'Can I generate letters and numbers only?',
        answer: 'Enable letters and digits and disable symbols.',
      },
      {
        question: 'Can I generate multiple strings together?',
        answer: 'Set the required quantity before generating the output.',
      },
    ],
    relatedSlugs: ['uuid-generator', 'password-generator', 'random-number-generator'],
  },
};

export interface ToolCategoryMeta {
  name: string;
  href: string;
}

export function getToolCategoryDetails(category: ToolCategory): ToolCategoryMeta {
  switch (category) {
    case 'image':
      return { name: 'Image Tools', href: '/category/image-tools' };
    case 'pdf':
      return { name: 'PDF Tools', href: '/category/pdf-tools' };
    case 'student':
      return { name: 'Student & Academic Tools', href: '/category/student-tools' };
    case 'utility':
      return { name: 'Daily & Text Utilities', href: '/category/utility-tools' };
    default:
      return { name: 'Productivity Hub', href: '/category/student-utility' };
  }
}

export interface ResolvedToolPageMeta {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  steps: string[];
  example?: string;
  faq: ToolFaqEntry[];
  relatedTools: ToolItem[];
  guide?: GuideItem;
  category: ToolCategoryMeta;
  lastModified?: string;
  hasSuppliedContent: boolean;
}

export function getToolPageMeta(tool: ToolItem): ResolvedToolPageMeta {
  const supplied = TOOL_CONTENT_REGISTRY[tool.slug];
  const category = getToolCategoryDetails(tool.category);

  const seoTitle = supplied
    ? `${supplied.h1} | Tooleora`
    : tool.metaTitle || `${tool.name} | Tooleora`;
  const metaDescription = supplied
    ? supplied.intro
    : tool.metaDescription || tool.description;
  const h1 = supplied ? supplied.h1 : tool.h1 || tool.name;
  const intro = supplied ? supplied.intro : tool.description;

  const requestedRelatedSlugs =
    supplied && supplied.relatedSlugs.length > 0
      ? supplied.relatedSlugs
      : tool.relatedSlugs || [];

  const explicitRelated = requestedRelatedSlugs
    .filter((slug) => slug !== tool.slug)
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolItem => Boolean(t));

  const fallbackRelated = TOOLS.filter(
    (t) =>
      t.category === tool.category &&
      t.slug !== tool.slug &&
      !explicitRelated.some((er) => er.slug === t.slug)
  );

  const relatedTools = [...explicitRelated, ...fallbackRelated].slice(0, 3);

  const guide = supplied?.guideSlug ? getGuideBySlug(supplied.guideSlug) : undefined;

  return {
    seoTitle,
    metaDescription,
    h1,
    intro,
    steps: supplied ? supplied.steps : [],
    example: supplied?.example || undefined,
    faq: supplied ? supplied.faq : [],
    relatedTools,
    guide,
    category,
    lastModified: supplied?.lastModified || tool.lastModified || undefined,
    hasSuppliedContent: Boolean(supplied),
  };
}

export function buildToolSchemas(tool: ToolItem, meta?: ResolvedToolPageMeta) {
  const resolved = meta || getToolPageMeta(tool);

  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    description: resolved.metaDescription,
    applicationCategory:
      tool.category === 'image'
        ? 'MultimediaApplication'
        : tool.category === 'student'
        ? 'EducationalApplication'
        : 'UtilitiesApplication',
    operatingSystem: 'Web Browser',
    isAccessibleForFree: true,
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    author: FOUNDER_PERSON_SCHEMA,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Tooleora',
      url: `${SITE_URL}/`,
      sameAs: [...BRAND_SAME_AS],
    },
    sameAs: [...BRAND_SAME_AS],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: resolved.category.name,
        item: `${SITE_URL}${resolved.category.href}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: `${SITE_URL}/tools/${tool.slug}`,
      },
    ],
  };

  return [softwareAppSchema, breadcrumbSchema];
}
