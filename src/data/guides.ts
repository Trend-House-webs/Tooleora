export interface GuideStep {
  step: number;
  title: string;
  description: string;
}

export interface GuideSubsection {
  subheading: string;
  body: string;
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: GuideSubsection[];
  keyPoints?: string[];
  callout?: {
    type: 'tip' | 'info';
    title: string;
    message: string;
  };
  steps?: GuideStep[];
  practicalScenario?: {
    title: string;
    scenario: string;
    solution: string;
    result: string;
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
}

export interface RelatedToolLink {
  slug: string;
  name: string;
  path: string;
  context: string;
}

export interface FeaturedToolItem {
  slug: string;
  name: string;
  path: string;
  actionLabel: string;
  context: string;
}

export interface GuideItem {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  categorySlug: 'image-tools' | 'pdf-tools' | 'student-tools' | 'utility-tools' | 'student-utility';
  categoryName: string;
  categoryPath: string;
  readTime: string;
  lastUpdated?: string;
  datePublished?: string;
  dateModified?: string;
  summary: string;
  primaryTool: {
    slug: string;
    name: string;
    path: string;
    actionLabel: string;
  };
  featuredTools: FeaturedToolItem[];
  relatedTools: RelatedToolLink[];
  sections: GuideSection[];
  keyTakeaways: string[];
}

export const GUIDES: GuideItem[] = [
  {
    slug: 'how-to-compress-images-online',
    title: 'How to Compress Images Without Losing Noticeable Quality',
    metaTitle: 'How to Compress Images Without Noticeable Quality Loss | Tooleora',
    metaDescription: 'Learn how compression settings affect image quality, when to resize photographs, and how to meet upload limits without unnecessary visual degradation.',
    categorySlug: 'image-tools',
    categoryName: 'Image Tools',
    categoryPath: '/category/image-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'Reducing an image file size does not always require reducing its dimensions. Learn how compression settings, resizing, and color quantization affect output clarity.',
    primaryTool: {
      slug: 'image-compressor',
      name: 'Image Compressor',
      path: '/tools/image-compressor',
      actionLabel: 'Open Image Compressor',
    },
    featuredTools: [
      {
        slug: 'image-compressor',
        name: 'Image Compressor',
        path: '/tools/image-compressor',
        actionLabel: 'Open Image Compressor',
        context: 'Compare JPEG, PNG, WebP, and BMP compression settings while keeping original pixel dimensions.',
      },
      {
        slug: 'photo-size-reducer',
        name: 'Photo Size Reducer',
        path: '/tools/photo-size-reducer',
        actionLabel: 'Open Photo Size Reducer',
        context: 'Reduce photo file weight toward strict upload ceilings such as 50 KB, 100 KB, or 200 KB.',
      },
      {
        slug: 'image-resizer',
        name: 'Image Resizer',
        path: '/tools/image-resizer',
        actionLabel: 'Open Image Resizer',
        context: 'Scale down oversized pixel dimensions before compressing when images exceed display needs.',
      },
    ],
    relatedTools: [
      {
        slug: 'image-compressor',
        name: 'Image Compressor',
        path: '/tools/image-compressor',
        context: 'Adjust quality settings and compare original vs. compressed image previews side by side.',
      },
      {
        slug: 'photo-size-reducer',
        name: 'Photo Size Reducer',
        path: '/tools/photo-size-reducer',
        context: 'Target strict kilobyte upload limits for online application forms and document portals.',
      },
      {
        slug: 'image-resizer',
        name: 'Image Resizer',
        path: '/tools/image-resizer',
        context: 'Reduce unnecessary pixel width and height proportionally before exporting.',
      },
      {
        slug: 'png-to-webp',
        name: 'PNG to WebP Converter',
        path: '/tools/png-to-webp',
        context: 'Keep transparent graphic regions intact while creating compact WebP web assets.',
      },
    ],
    keyTakeaways: [
      'Lossy compression (used by JPEG and WebP) discards subtle visual detail to cut storage size, whereas lossless encoding cannot restore detail already lost in a compressed source.',
      'Reducing a PNG color palette can introduce visible banding or color shifts on gradients even while retaining transparency.',
      'Compare source and compressed previews at their intended viewing size—inspecting text, faces, edges, and smooth color transitions.',
      'A percentage drop in file size (such as 1,000 KB down to 400 KB = 60% storage reduction) measures saved bytes, not a 60% drop in visual quality.',
      'When an image is 5000 pixels wide for an 800-pixel container, resizing dimensions often saves more storage than extreme compression.',
    ],
    sections: [
      {
        id: 'understand-what-compression-changes',
        heading: 'Understand What Compression Changes',
        paragraphs: [
          'Reducing an image file size does not always require reducing its pixel dimensions. The appropriate method depends on how the image will be used and which details need to remain clearly visible.',
          'Lossy compression reduces storage requirements by discarding some visual image information. JPEG and WebP can use this approach to shrink complex photographs substantially.',
          'Lossless compression preserves the encoded pixel information, although converting an already lossy image to a lossless format cannot reconstruct missing detail from earlier compression. Reducing a PNG color palette can also introduce noticeable visual changes on smooth shading or photography.',
        ],
        keyPoints: [
          'Use [Image Compressor](/tools/image-compressor) to compare quality levels while preserving original pixel width and height.',
          'Use [Photo Size Reducer](/tools/photo-size-reducer) when an upload form enforces a maximum kilobyte threshold.',
          'Keep an unmodified original copy whenever you expect to export additional sizes or formats later.',
        ],
      },
      {
        id: 'choose-a-method-based-on-goal',
        heading: 'Choose a Method Based on Your Goal',
        paragraphs: [
          'Match the workflow to what the destination actually requires rather than applying maximum compression indiscriminately:',
        ],
        table: {
          caption: 'Selecting the Right Image Size-Reduction Method',
          headers: ['Goal', 'Suitable Approach', 'Recommended Tool'],
          rows: [
            ['Reduce website image weight', 'Compare JPEG or WebP quality settings', '[Image Compressor](/tools/image-compressor)'],
            ['Meet a strict upload ceiling', 'Use target-KB reduction', '[Photo Size Reducer](/tools/photo-size-reducer)'],
            ['Reduce unnecessary pixel dimensions', 'Resize before compressing', '[Image Resizer](/tools/image-resizer)'],
            ['Preserve a transparent graphic', 'Use an appropriate transparency-supporting format', '[PNG to WebP](/tools/png-to-webp)'],
            ['Retain the original for further editing', 'Keep an unmodified source copy', 'Local original backup'],
          ],
        },
      },
      {
        id: 'compress-an-image-carefully',
        heading: 'Compress an Image Carefully',
        paragraphs: [
          'A quality slider is not a universal measure of perceptual image quality. Different encoders and different source images can produce noticeably different results at the exact same numerical setting, so visual inspection matters more than guessing a percentage.',
        ],
        steps: [
          {
            step: 1,
            title: 'Open the Image Compressor',
            description: 'Launch [Image Compressor](/tools/image-compressor) in your browser.',
          },
          {
            step: 2,
            title: 'Select the Original Image',
            description: 'Load your unmodified JPG, PNG, WebP, or BMP source image rather than a previously re-saved copy.',
          },
          {
            step: 3,
            title: 'Begin with a Moderate Quality Setting',
            description: 'Start near the Balanced 75% setting and adjust up or down according to visual complexity.',
          },
          {
            step: 4,
            title: 'Compare Source and Output at Viewing Size',
            description: 'Switch between Original and Compressed previews at the image’s intended display size.',
          },
          {
            step: 5,
            title: 'Inspect Text, Faces, Edges, and Transitions',
            description: 'Check fine edges, text overlays, skin tones, and skies for blockiness or color banding.',
          },
          {
            step: 6,
            title: 'Save the Compressed File When Suitable',
            description: 'Download the optimized result once both file size and clarity fit your requirements.',
          },
        ],
        callout: {
          type: 'info',
          title: 'Quality Numbers Vary by Encoder and Image',
          message: 'A 75% setting on a textured forest photo behaves differently from 75% on a screenshot containing crisp text. Always review the actual output preview before downloading.',
        },
      },
      {
        id: 'calculate-the-size-reduction',
        heading: 'Calculate the Size Reduction',
        paragraphs: [
          'Understanding what a compression percentage represents helps prevent confusion between storage savings and visual appearance.',
        ],
        practicalScenario: {
          title: 'Storage Reduction vs. Visual Quality',
          scenario: 'Consider an illustrative original image weighing 1,000 KB and a compressed output weighing 400 KB.',
          solution: 'Size reduction = (1,000 − 400) ÷ 1,000 × 100 = 60%.',
          result: 'This calculation measures a 60% storage reduction—it does not mean visual quality dropped by 60%.',
        },
      },
      {
        id: 'when-resizing-is-more-effective',
        heading: 'When Resizing Is More Effective and Mistakes to Avoid',
        paragraphs: [
          'If an image is 5000 pixels wide but will appear at only 800 pixels on a website, reducing its dimensions in [Image Resizer](/tools/image-resizer) often saves more storage than aggressively lowering its compression quality. For photographs intended for large physical prints, retain sufficient pixel resolution before compressing.',
          'Repeatedly compressing already compressed JPEGs introduces cumulative compression artifacts. Always return to the best available source when producing alternative versions, and avoid judging an image solely by file size—a smaller file is unhelpful if important text or details become illegible.',
        ],
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    title: 'JPG vs PNG vs WebP',
    metaTitle: 'JPG vs PNG vs WebP: Which Image Format to Use? | Tooleora',
    metaDescription: 'Compare JPG, PNG, and WebP for photography, transparent graphics, screenshots, and web publishing. Understand the trade-offs before converting images.',
    categorySlug: 'image-tools',
    categoryName: 'Image Tools',
    categoryPath: '/category/image-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'Choosing an image format is not simply picking the smallest file. Intended use, transparency requirements, editing workflows, and compatibility shape the right choice.',
    primaryTool: {
      slug: 'jpg-to-webp',
      name: 'JPG to WebP',
      path: '/tools/jpg-to-webp',
      actionLabel: 'Convert JPG to WebP',
    },
    featuredTools: [
      {
        slug: 'jpg-to-png',
        name: 'JPG to PNG',
        path: '/tools/jpg-to-png',
        actionLabel: 'Open JPG to PNG',
        context: 'Convert JPEG images to PNG when software or an editing workflow expects a lossless PNG file.',
      },
      {
        slug: 'png-to-jpg',
        name: 'PNG to JPG',
        path: '/tools/png-to-jpg',
        actionLabel: 'Open PNG to JPG',
        context: 'Convert PNGs to JPEG with a chosen solid backdrop color when transparency is not needed.',
      },
      {
        slug: 'jpg-to-webp',
        name: 'JPG to WebP',
        path: '/tools/jpg-to-webp',
        actionLabel: 'Open JPG to WebP',
        context: 'Convert photographs to WebP and compare size and appearance for modern websites.',
      },
      {
        slug: 'png-to-webp',
        name: 'PNG to WebP',
        path: '/tools/png-to-webp',
        actionLabel: 'Open PNG to WebP',
        context: 'Convert transparent PNG graphics to WebP while keeping alpha transparency intact.',
      },
      {
        slug: 'webp-to-png',
        name: 'WebP to PNG',
        path: '/tools/webp-to-png',
        actionLabel: 'Open WebP to PNG',
        context: 'Export WebP assets back to PNG when an older editor or portal requires PNG compatibility.',
      },
    ],
    relatedTools: [
      {
        slug: 'jpg-to-png',
        name: 'JPG to PNG',
        path: '/tools/jpg-to-png',
        context: 'Save JPEG images as PNG without adding further JPEG lossy passes.',
      },
      {
        slug: 'png-to-jpg',
        name: 'PNG to JPG',
        path: '/tools/png-to-jpg',
        context: 'Flatten graphics onto a solid background color for smaller JPEG file sizes.',
      },
      {
        slug: 'jpg-to-webp',
        name: 'JPG to WebP',
        path: '/tools/jpg-to-webp',
        context: 'Generate WebP photographs for modern web pages.',
      },
      {
        slug: 'png-to-webp',
        name: 'PNG to WebP',
        path: '/tools/png-to-webp',
        context: 'Keep transparent backgrounds while testing WebP size savings.',
      },
      {
        slug: 'webp-to-png',
        name: 'WebP to PNG',
        path: '/tools/webp-to-png',
        context: 'Convert WebP graphics for tools that do not accept WebP yet.',
      },
    ],
    keyTakeaways: [
      'JPG suits continuous-tone photographs and broad document/portal compatibility, but uses lossy compression and lacks transparency.',
      'PNG uses lossless encoding and supports alpha transparency, making it practical for screenshots, diagrams, and logos—though photo PNG files are large.',
      'WebP supports lossy and lossless compression plus alpha transparency, though you should confirm your destination accepts WebP before discarding other copies.',
      'Converting a low-quality JPEG into PNG will not restore discarded detail and often produces a larger file without visible improvement.',
    ],
    sections: [
      {
        id: 'compare-the-formats',
        heading: 'Compare the Formats',
        paragraphs: [
          'Choosing an image format is not simply a matter of selecting the smallest available file. The intended use, transparency requirements, editing workflow, and software compatibility all influence the decision.',
        ],
        table: {
          caption: 'Key Technical Differences Across JPG, PNG, and WebP',
          headers: ['Property', 'JPG', 'PNG', 'WebP'],
          rows: [
            ['Compression', 'Generally lossy', 'Lossless', 'Lossy or lossless'],
            ['Alpha transparency', 'No', 'Yes', 'Yes'],
            ['Typical use', 'Photographs', 'Graphics and screenshots', 'Web images'],
            ['File size', 'Content-dependent', 'Content-dependent', 'Content-dependent'],
          ],
        },
      },
      {
        id: 'when-each-format-fits',
        heading: 'When JPG, PNG, or WebP Is Practical',
        paragraphs: [
          'Understanding what each format handles cleanly helps avoid oversized screenshots or flattened logos:',
        ],
        subsections: [
          {
            subheading: 'When JPG Is Practical',
            body: 'JPEG suits photographs containing continuous color variations and is widely accepted across document systems, editing programs, and online forms. Its main limitations are lossy compression and the absence of transparency.',
          },
          {
            subheading: 'When PNG Is Preferable',
            body: 'PNG works well for interface screenshots, diagrams, and graphics needing transparent regions. It preserves decoded pixel data losslessly, though photographic PNG files are often relatively large.',
          },
          {
            subheading: 'When to Consider WebP',
            body: 'WebP offers multiple compression modes and supports alpha transparency for modern web publishing workflows. Verify that your intended destination accepts WebP before keeping it as your only copy.',
          },
        ],
      },
      {
        id: 'three-practical-scenarios',
        heading: 'Three Practical Scenarios',
        paragraphs: [
          'Each format shines in a distinct real-world situation:',
        ],
        keyPoints: [
          'A photographed landscape intended for a basic document attachment works well as JPEG ([PNG to JPG](/tools/png-to-jpg) if converting from PNG).',
          'A transparent logo placed over several different backgrounds requires a format supporting its alpha channel, such as PNG or WebP ([PNG to WebP](/tools/png-to-webp)).',
          'A website product photograph can be converted with [JPG to WebP](/tools/jpg-to-webp) and compared against its JPEG version to see whether size and appearance meet your goals.',
        ],
      },
      {
        id: 'does-converting-formats-improve-quality',
        heading: 'Does Converting Formats Improve Existing Quality?',
        paragraphs: [
          'No format conversion can reconstruct image details that were discarded during previous lossy compression.',
          'Converting a low-quality JPEG into PNG with [JPG to PNG](/tools/jpg-to-png) preserves decoded pixels cleanly for future edits, yet it can increase file storage size without improving visible appearance. If an editor cannot open WebP, export a compatible copy via [WebP to PNG](/tools/webp-to-png).',
        ],
        callout: {
          type: 'info',
          title: 'Inspect Transparency Before Converting',
          message: 'Not sure whether a PNG or WebP graphic actually contains transparent pixels or a fake checkered background? Test it first in [Transparent Background Checker](/tools/transparent-background-checker).',
        },
      },
    ],
  },
  {
    slug: 'how-to-resize-an-image-without-losing-quality',
    title: 'How to Resize an Image Without Losing Unnecessary Detail',
    metaTitle: 'How to Resize an Image Without Distortion | Tooleora',
    metaDescription: 'Learn how pixel dimensions, aspect ratios, scaling, and cropping affect resized images. Prepare photos without unnecessary stretching or quality loss.',
    categorySlug: 'image-tools',
    categoryName: 'Image Tools',
    categoryPath: '/category/image-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'Resizing changes pixel dimensions. Learn how to keep aspect ratios locked, distinguish resizing from cropping, avoid unnecessary enlargement, and check KB limits.',
    primaryTool: {
      slug: 'image-resizer',
      name: 'Image Resizer',
      path: '/tools/image-resizer',
      actionLabel: 'Open Image Resizer',
    },
    featuredTools: [
      {
        slug: 'image-resizer',
        name: 'Image Resizer',
        path: '/tools/image-resizer',
        actionLabel: 'Open Image Resizer',
        context: 'Resize images by exact pixel dimensions or percentage presets with proportional locking.',
      },
      {
        slug: 'crop-image',
        name: 'Crop Image',
        path: '/tools/crop-image',
        actionLabel: 'Open Crop Image',
        context: 'Trim surrounding regions when changing aspect ratio before scaling pixel dimensions.',
      },
      {
        slug: 'aspect-ratio-calculator',
        name: 'Aspect Ratio Calculator',
        path: '/tools/aspect-ratio-calculator',
        actionLabel: 'Open Aspect Ratio Calculator',
        context: 'Solve missing proportional width or height values cleanly without distorting shapes.',
      },
      {
        slug: 'photo-size-reducer',
        name: 'Photo Size Reducer',
        path: '/tools/photo-size-reducer',
        actionLabel: 'Open Photo Size Reducer',
        context: 'Lower file weight separately when a portal enforces a strict kilobyte upload cap.',
      },
    ],
    relatedTools: [
      {
        slug: 'image-resizer',
        name: 'Image Resizer',
        path: '/tools/image-resizer',
        context: 'Scale photos proportionally in pixels or percentage steps.',
      },
      {
        slug: 'crop-image',
        name: 'Crop Image',
        path: '/tools/crop-image',
        context: 'Frame subjects cleanly into square or widescreen ratios before resizing.',
      },
      {
        slug: 'aspect-ratio-calculator',
        name: 'Aspect Ratio Calculator',
        path: '/tools/aspect-ratio-calculator',
        context: 'Check exact proportional pixel dimensions before editing.',
      },
      {
        slug: 'photo-size-reducer',
        name: 'Photo Size Reducer',
        path: '/tools/photo-size-reducer',
        context: 'Verify or reduce final kilobyte weight if dimensions alone do not meet upload limits.',
      },
    ],
    keyTakeaways: [
      'Always keep aspect ratio locked during resizing so a 4:3 image (like 4000 × 3000 px) scales cleanly to proportional targets (such as 1000 × 750 px).',
      'Resizing scales the entire visible image, while cropping removes edge areas—crop first when turning rectangles into square thumbnails.',
      'Enlarging a 500-pixel photo to 2000 pixels interpolates estimated pixels and does not recover true camera detail.',
      'Pixel dimensions and kilobyte file size are separate properties; check file weight separately if a portal enforces a KB limit.',
    ],
    sections: [
      {
        id: 'keep-aspect-ratio-locked',
        heading: 'Keep the Aspect Ratio Locked',
        paragraphs: [
          'Resizing alters an image’s pixel dimensions. Reducing a photograph discards unneeded resolution, whereas enlarging it estimates new pixels from existing pixels—so an enlarged image can look soft even when sized to larger dimensions.',
          'Keeping proportional scaling enabled in [Image Resizer](/tools/image-resizer) ensures circles, faces, and layouts do not stretch horizontally or vertically.',
        ],
        practicalScenario: {
          title: 'Proportional 4:3 Resizing Calculation',
          scenario: 'Suppose an original photograph measures 4000 × 3000 pixels (a 4:3 aspect ratio) and needs a width of 1000 pixels.',
          solution: 'Multiply the target width by the height ratio: 1000 × 3 ÷ 4 = 750 pixels (or solve automatically in [Aspect Ratio Calculator](/tools/aspect-ratio-calculator)).',
          result: 'Exporting at 1000 × 750 pixels preserves the original proportions with zero stretching.',
        },
      },
      {
        id: 'resizing-vs-cropping',
        heading: 'Resizing Is Different from Cropping',
        paragraphs: [
          'Resizing scales the entire visible image frame to new pixel dimensions. Cropping trims away unwanted outer regions.',
          'When turning a wide rectangular photograph into a square thumbnail, framing and cutting with [Crop Image](/tools/crop-image) first usually looks much cleaner than forcing both pixel dimensions to match and distorting the subject.',
        ],
        subsections: [
          {
            subheading: 'When to Crop First',
            body: 'If your destination requires a different aspect ratio (such as 16:9 banner or 1:1 avatar), crop unwanted edges first so the subject stays centered and unstretched.',
          },
          {
            subheading: 'When to Resize Directly',
            body: 'If your photo already matches the target proportions, resize proportionally directly in [Image Resizer](/tools/image-resizer).',
          },
        ],
      },
      {
        id: 'prepare-the-image',
        heading: 'Prepare the Image Step by Step',
        paragraphs: [
          'Following a clear sequence keeps dimensions proportional and avoids double-resizing:',
        ],
        steps: [
          {
            step: 1,
            title: 'Determine Required Width and Height',
            description: 'Confirm the pixel dimensions required by your website layout, social platform, or upload form.',
          },
          {
            step: 2,
            title: 'Calculate Aspect Ratio if Necessary',
            description: 'Use [Aspect Ratio Calculator](/tools/aspect-ratio-calculator) to check proportional width and height pairs.',
          },
          {
            step: 3,
            title: 'Crop Unwanted Regions Before Resizing',
            description: 'Trim outer edges in [Crop Image](/tools/crop-image) whenever your layout needs a different shape.',
          },
          {
            step: 4,
            title: 'Keep Proportional Scaling Enabled',
            description: 'Verify Ratio Locked is active in [Image Resizer](/tools/image-resizer) before entering target width or height.',
          },
          {
            step: 5,
            title: 'Choose an Appropriate Output Format',
            description: 'Select JPEG for photography or PNG/WebP for crisp graphics or transparent edges.',
          },
          {
            step: 6,
            title: 'Review at Actual Display Size',
            description: 'Inspect the exported file at its intended screen dimensions before publishing.',
          },
        ],
      },
      {
        id: 'avoid-unnecessary-enlargement',
        heading: 'Avoid Unnecessary Enlargement and Check File Size Separately',
        paragraphs: [
          'A 500-pixel-wide photograph enlarged to 2000 pixels does not gain the genuine fine detail of a native 2000-pixel photograph. Enlargement can satisfy a layout dimension check, but it cannot restore missing optical detail.',
          'Remember also that a resized image may still exceed an upload quota because pixel dimensions and byte size are distinct properties. When a form limits total kilobytes, adjust weight separately with [Photo Size Reducer](/tools/photo-size-reducer) or [Image Compressor](/tools/image-compressor).',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-images-to-pdf',
    title: 'How to Convert Images into a PDF Document',
    metaTitle: 'How to Convert Images into One PDF Document | Tooleora',
    metaDescription: 'Prepare photographs and screenshots for PDF conversion. Learn how to organize pages, choose paper sizes, set margins, and verify the final document.',
    categorySlug: 'pdf-tools',
    categoryName: 'PDF Tools',
    categoryPath: '/category/pdf-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'An image-based PDF shares photographs or screenshots in a fixed reading sequence. Learn how to prepare pages, pick A4 or US Letter paper layouts, and inspect the result.',
    primaryTool: {
      slug: 'image-to-pdf',
      name: 'Image to PDF',
      path: '/tools/image-to-pdf',
      actionLabel: 'Open Image to PDF',
    },
    featuredTools: [
      {
        slug: 'image-to-pdf',
        name: 'Image to PDF',
        path: '/tools/image-to-pdf',
        actionLabel: 'Open Image to PDF',
        context: 'Combine mixed JPG, PNG, and WebP images into ordered A4, US Letter, or Fit-to-Image PDF pages.',
      },
      {
        slug: 'jpg-to-pdf',
        name: 'JPG to PDF',
        path: '/tools/jpg-to-pdf',
        actionLabel: 'Open JPG to PDF',
        context: 'Package photographed JPEG pages into a structured multi-page PDF document.',
      },
      {
        slug: 'png-to-pdf',
        name: 'PNG to PDF',
        path: '/tools/png-to-pdf',
        actionLabel: 'Open PNG to PDF',
        context: 'Convert PNG screenshots and clean graphics into crisp PDF pages.',
      },
    ],
    relatedTools: [
      {
        slug: 'image-to-pdf',
        name: 'Image to PDF',
        path: '/tools/image-to-pdf',
        context: 'Arrange mixed image formats with A4, Letter, orientation, and margin options.',
      },
      {
        slug: 'jpg-to-pdf',
        name: 'JPG to PDF',
        path: '/tools/jpg-to-pdf',
        context: 'Dedicated converter for JPEG camera scans and photographs.',
      },
      {
        slug: 'png-to-pdf',
        name: 'PNG to PDF',
        path: '/tools/png-to-pdf',
        context: 'Turn PNG screenshots and diagrams into readable PDF pages.',
      },
      {
        slug: 'pdf-page-counter',
        name: 'PDF Page Counter',
        path: '/tools/pdf-page-counter',
        context: 'Verify exact page count and physical page dimensions after conversion.',
      },
      {
        slug: 'merge-pdf',
        name: 'Merge PDF',
        path: '/tools/merge-pdf',
        context: 'Combine your converted image PDF with other PDF reports or cover sheets.',
      },
    ],
    keyTakeaways: [
      'Confirm source photos are upright, legible, trimmed cleanly without losing signatures or page numbers, and arranged in order before converting.',
      'Choose JPG to PDF for JPEG photos, PNG to PDF for PNG screenshots/graphics, or Image to PDF for mixed image formats.',
      'A4 measures 210 × 297 mm and US Letter measures 8.5 × 11 inches; margins prevent important edges from crowding paper borders.',
      'Standard image-to-PDF conversion stores pages as images rather than searchable text—use separate OCR software if selectable text is mandatory.',
    ],
    sections: [
      {
        id: 'organize-source-images',
        heading: 'Organize the Source Images',
        paragraphs: [
          'An image-based PDF is helpful whenever photographs or screenshots must be shared in a fixed reading sequence. Preparing your source images first improves legibility and keeps pages consistent.',
          'Check that every photographed page is upright (fix sideways shots in [Rotate Image](/tools/rotate-image) if needed), fully visible, and sharp. Trim unwanted desk backgrounds with [Crop Image](/tools/crop-image), taking care not to cut off page numbers, signatures, or document corners, and give your files a clear reading sequence before uploading.',
        ],
      },
      {
        id: 'select-the-correct-tool',
        heading: 'Select the Correct Tool and Paper Layout',
        paragraphs: [
          'Pick the converter matched to your source file types, then set page size, orientation, and margins:',
          'A4 measures 210 × 297 millimeters, while US Letter measures 8.5 × 11 inches. Use portrait orientation for vertically formatted sheets and landscape for wide tables or screenshots. Adding margins creates breathing room around each image so edges do not sit right against the page boundary.',
        ],
        table: {
          caption: 'Selecting the Best Image-to-PDF Tool',
          headers: ['Source Files', 'Recommended Tool', 'Supported Formats & Layout Controls'],
          rows: [
            ['JPEG camera photographs', '[JPG to PDF](/tools/jpg-to-pdf)', 'JPG/JPEG · A4, US Letter, Fit-to-Image, margins & ordering'],
            ['PNG screenshots & diagrams', '[PNG to PDF](/tools/png-to-pdf)', 'PNG · A4, US Letter, Fit-to-Image, margins & ordering'],
            ['Mixed image formats together', '[Image to PDF](/tools/image-to-pdf)', 'JPG, PNG, WebP · A4, US Letter, Fit-to-Image & page reordering'],
          ],
        },
      },
      {
        id: 'convert-and-inspect',
        heading: 'Convert and Inspect',
        paragraphs: [
          'Always review the finished PDF in a viewer before submitting it to portals or clients:',
        ],
        steps: [
          {
            step: 1,
            title: 'Add and Order Your Images',
            description: 'Load your prepared photos or screenshots into [Image to PDF](/tools/image-to-pdf) and arrange them in reading sequence.',
          },
          {
            step: 2,
            title: 'Select Paper Size, Orientation & Margins',
            description: 'Choose A4 (210 × 297 mm), US Letter (8.5 × 11 in), or Fit to Image, plus Portrait/Landscape and margin padding.',
          },
          {
            step: 3,
            title: 'Generate and Open the Downloaded PDF',
            description: 'Inspect page orientation, text legibility, sequence, and confirm total page count in [PDF Page Counter](/tools/pdf-page-counter).',
          },
          {
            step: 4,
            title: 'Combine With Other Documents if Required',
            description: 'Use [Merge PDF](/tools/merge-pdf) if your image pages need to join an existing PDF cover sheet or report.',
          },
        ],
      },
      {
        id: 'what-about-searchable-text',
        heading: 'What About Searchable Text?',
        paragraphs: [
          'A photographed page placed inside a PDF generally remains an embedded raster image. Standard image-to-PDF conversion does not automatically run character recognition to turn handwriting or photos into selectable text.',
          'If searchable or copyable text is strictly required by an archive or portal, process the PDF or scans through a dedicated optical character recognition (OCR) workflow.',
        ],
        callout: {
          type: 'info',
          title: 'Need Searchable Text?',
          message: 'Visual image-to-PDF packaging preserves layout and sequence cleanly, while selectable text requires separate OCR software.',
        },
      },
    ],
  },
  {
    slug: 'how-to-calculate-gpa-and-cgpa',
    title: 'How to Calculate GPA and CGPA',
    metaTitle: 'How to Calculate GPA and CGPA with Credit Hours | Tooleora',
    metaDescription: 'Understand semester GPA and cumulative CGPA using grade points, credit hours, and worked examples. Learn why grading systems produce different results.',
    categorySlug: 'student-tools',
    categoryName: 'Student Tools',
    categoryPath: '/category/student-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'Semester GPA summarizes one academic term while CGPA combines multiple completed terms weighted by credit hours. Learn the exact math and why grading policies vary.',
    primaryTool: {
      slug: 'gpa-calculator',
      name: 'GPA Calculator',
      path: '/tools/gpa-calculator',
      actionLabel: 'Open GPA Calculator',
    },
    featuredTools: [
      {
        slug: 'gpa-calculator',
        name: 'GPA Calculator',
        path: '/tools/gpa-calculator',
        actionLabel: 'Open GPA Calculator',
        context: 'Calculate credit-weighted semester GPA using course grades and credit hours.',
      },
      {
        slug: 'cgpa-calculator',
        name: 'CGPA Calculator',
        path: '/tools/cgpa-calculator',
        actionLabel: 'Open CGPA Calculator',
        context: 'Combine multiple semesters weighted by each term’s credit load.',
      },
      {
        slug: 'grade-calculator',
        name: 'Grade Calculator',
        path: '/tools/grade-calculator',
        actionLabel: 'Open Grade Calculator',
        context: 'Track syllabus category weights inside a single course before final grades post.',
      },
      {
        slug: 'marks-percentage-calculator',
        name: 'Marks Percentage Calculator',
        path: '/tools/marks-percentage-calculator',
        actionLabel: 'Open Marks Percentage',
        context: 'Convert obtained exam marks out of maximum marks into percentages.',
      },
    ],
    relatedTools: [
      {
        slug: 'gpa-calculator',
        name: 'GPA Calculator',
        path: '/tools/gpa-calculator',
        context: 'Compute single-semester GPA with credit-hour weighting.',
      },
      {
        slug: 'cgpa-calculator',
        name: 'CGPA Calculator',
        path: '/tools/cgpa-calculator',
        context: 'Calculate cumulative GPA across semesters with differing credit totals.',
      },
      {
        slug: 'grade-calculator',
        name: 'Grade Calculator',
        path: '/tools/grade-calculator',
        context: 'Check running class average and needed final exam score.',
      },
      {
        slug: 'marks-percentage-calculator',
        name: 'Marks Percentage Calculator',
        path: '/tools/marks-percentage-calculator',
        context: 'Calculate test or total exam percentages cleanly.',
      },
    ],
    keyTakeaways: [
      'Semester GPA summarizes one term: multiply each course’s grade points by credit hours and divide total quality points by total credits.',
      'Cumulative CGPA weights every semester by its total credits rather than averaging semester GPAs equally.',
      'Confirm whether your institution uses a 4.0, 4.33, 5.0, 10.0, or another scale, plus local policies on repeated or pass/fail modules.',
      'There is no single universal GPA-to-percentage conversion formula—always rely on your university’s official conversion rules.',
    ],
    sections: [
      {
        id: 'calculate-semester-gpa',
        heading: 'Calculate Semester GPA',
        paragraphs: [
          'GPA and CGPA both describe academic performance, but they cover different scopes of coursework. Semester GPA summarizes a single academic term, whereas Cumulative GPA or CGPA combines relevant completed coursework across multiple terms.',
          'To calculate semester GPA, multiply each course’s grade points by its credit hours, sum those quality points, and divide by total semester credits. On an illustrative 4.0 grading scale:',
        ],
        table: {
          caption: 'Illustrative Semester GPA Calculation (35.8 ÷ 10 = 3.58)',
          headers: ['Course', 'Credits', 'Grade Points', 'Quality Points'],
          rows: [
            ['Mathematics', '3', '4.0', '12.0'],
            ['English', '3', '3.0', '9.0'],
            ['Computing', '4', '3.7', '14.8'],
            ['Total', '10', '', '35.8'],
          ],
        },
        keyPoints: [
          'Semester GPA = Total quality points ÷ Total credits.',
          '35.8 ÷ 10 = 3.58 GPA.',
          'Verify single-term calculations anytime in [GPA Calculator](/tools/gpa-calculator).',
        ],
      },
      {
        id: 'calculate-cgpa-across-semesters',
        heading: 'Calculate CGPA Across Semesters',
        paragraphs: [
          'When semesters carry different credit loads, multiply each semester’s GPA by its associated credit count before dividing by total combined credits in [CGPA Calculator](/tools/cgpa-calculator).',
        ],
        practicalScenario: {
          title: 'Two-Semester Credit-Weighted CGPA',
          scenario: 'Suppose Semester 1 finishes at 3.20 GPA over 15 credits, and Semester 2 finishes at 3.80 GPA over 18 credits.',
          solution: 'CGPA = [(3.20 × 15) + (3.80 × 18)] ÷ (15 + 18) = (48.0 + 68.4) ÷ 33 = 116.4 ÷ 33.',
          result: 'The cumulative result is approximately 3.53 CGPA (higher than the unweighted average 3.50 because Semester 2 carried 18 credits).',
        },
      },
      {
        id: 'why-grading-scales-matter',
        heading: 'Why Grading Scales Matter and GPA vs. Percentage',
        paragraphs: [
          'An A letter grade does not automatically represent the same grade-point number at every school. Check whether your institution uses a 4.0, 4.33, 5.0, 10.0, or another scale—and check official policies on repeated courses, withdrawn subjects, pass/fail modules, and failed attempts.',
          'Also note that GPA is not automatically interchangeable with a percentage score. No universal GPA-to-percentage conversion formula applies across every school or country—always use your university’s published conversion table when an official percentage is requested, or check raw exam scores directly with [Marks Percentage Calculator](/tools/marks-percentage-calculator) and [Grade Calculator](/tools/grade-calculator).',
        ],
        callout: {
          type: 'info',
          title: 'Follow Official Registrar Policies',
          message: 'Because universities handle repeated classes, honors weighting, and GPA-to-percentage conversions differently, treat online calculators as planning tools and confirm official standing on your transcript.',
        },
      },
    ],
  },
  {
    slug: 'json-formatting-and-base64-encoding-guide',
    title: 'Understanding JSON Formatting and Base64 Encoding',
    metaTitle: 'Understanding JSON Formatting and Base64 Encoding | Tooleora',
    metaDescription: 'Learn how JSON formatting, syntax validation, minification, Base64 encoding, and URL encoding differ through practical developer examples.',
    categorySlug: 'utility-tools',
    categoryName: 'Daily & Text Utilities',
    categoryPath: '/category/utility-tools',
    readTime: '4 min read',
    lastUpdated: 'December 2026',
    datePublished: '2026-11-01',
    dateModified: '2026-12-13',
    summary: 'Formatting and encoding both change how information appears, but solve distinct problems. Learn how JSON validation, minification, Base64, and URL encoding differ.',
    primaryTool: {
      slug: 'json-formatter',
      name: 'JSON Formatter & Validator',
      path: '/tools/json-formatter',
      actionLabel: 'Open JSON Formatter',
    },
    featuredTools: [
      {
        slug: 'json-formatter',
        name: 'JSON Formatter',
        path: '/tools/json-formatter',
        actionLabel: 'Open JSON Formatter',
        context: 'Validate JSON syntax, indent objects with 2 or 4 spaces, or minify compact payloads.',
      },
      {
        slug: 'base64-encoder-decoder',
        name: 'Base64 Encoder Decoder',
        path: '/tools/base64-encoder-decoder',
        actionLabel: 'Open Base64 Tool',
        context: 'Encode plain UTF-8 text to Base64 or decode Base64 strings back into readable text.',
      },
      {
        slug: 'url-encoder-decoder',
        name: 'URL Encoder Decoder',
        path: '/tools/url-encoder-decoder',
        actionLabel: 'Open URL Encoder',
        context: 'Percent-encode query parameters or full URLs cleanly before sharing or testing.',
      },
    ],
    relatedTools: [
      {
        slug: 'json-formatter',
        name: 'JSON Formatter',
        path: '/tools/json-formatter',
        context: 'Format, validate syntax, and minify JSON payloads.',
      },
      {
        slug: 'base64-encoder-decoder',
        name: 'Base64 Encoder Decoder',
        path: '/tools/base64-encoder-decoder',
        context: 'Convert between UTF-8 text and reversible Base64 strings.',
      },
      {
        slug: 'url-encoder-decoder',
        name: 'URL Encoder Decoder',
        path: '/tools/url-encoder-decoder',
        context: 'Escape spaces and reserved URL characters inside query values.',
      },
      {
        slug: 'uuid-generator',
        name: 'UUID Generator',
        path: '/tools/uuid-generator',
        context: 'Generate Version 4 UUIDs for mock JSON payloads and test records.',
      },
    ],
    keyTakeaways: [
      'JSON formatting adds indentation for readability while minification removes unnecessary whitespace outside strings.',
      'Valid JSON syntax only confirms proper grammar—it does not verify missing business fields or replace schema validation.',
      'Base64 converts bytes into reversible ASCII text (Hello → SGVsbG8=), and is not encryption.',
      'URL encoding escapes reserved characters (tea & coffee → tea%20%26%20coffee) so parameter values stay intact inside URLs.',
    ],
    sections: [
      {
        id: 'what-json-formatting-does',
        heading: 'What JSON Formatting Does (and Syntax vs. Business Data)',
        paragraphs: [
          'Formatting and encoding both alter how information is written, yet they solve different problems. Formatting makes structured data easier to read and inspect, whereas encoding translates information into characters suitable for a particular transport context.',
          'JSON represents structured values including objects, arrays, strings, numbers, booleans, and null. Compact JSON like {"active":true,"count":2} becomes much easier to inspect when pretty-printed across indented lines, whereas minification removes non-essential whitespace outside strings.',
          'Remember that syntax validity is not the same as valid business data: a JSON object can pass syntax checks while missing required application fields. Syntax validation in [JSON Formatter](/tools/json-formatter) does not replace schema validation or application-level checks.',
        ],
        subsections: [
          {
            subheading: 'Compact JSON',
            body: '{"active":true,"count":2} — minimal single-line syntax for compact payloads.',
          },
          {
            subheading: 'Readable Indented JSON',
            body: 'Multi-line 2-space or 4-space indentation lets you check keys, types, and nested brackets quickly.',
          },
        ],
      },
      {
        id: 'what-base64-encoding-does',
        heading: 'What Base64 Encoding Does',
        paragraphs: [
          'Base64 converts bytes into a restricted ASCII text representation. For example, encoding the plain text "Hello" in [Base64 Encoder & Decoder](/tools/base64-encoder-decoder) produces "SGVsbG8=", and decoding reverses that transformation back into "Hello".',
        ],
        callout: {
          type: 'tip',
          title: 'Base64 Is Not Encryption',
          message: 'Anyone with a Base64 decoder can read encoded text immediately without a secret key. Never treat Base64 as protection for passwords or confidential secrets.',
        },
      },
      {
        id: 'when-url-encoding-is-needed',
        heading: 'When URL Encoding Is Needed',
        paragraphs: [
          'A query parameter value often contains spaces or characters that carry structural meaning inside a URL (such as & or =). Escaping "tea & coffee" in [URL Encoder & Decoder](/tools/url-encoder-decoder) produces "tea%20%26%20coffee" so the ampersand stays inside the parameter value rather than splitting the query string.',
        ],
        table: {
          caption: 'Comparing Formatting, Base64 Encoding, and URL Percent-Encoding',
          headers: ['Operation', 'What Changes', 'Worked Example', 'Tool to Use'],
          rows: [
            ['JSON Formatting', 'Indentation & whitespace layout', '{"active":true,"count":2} → multi-line JSON', '[JSON Formatter](/tools/json-formatter)'],
            ['Base64 Encoding', 'UTF-8 bytes → ASCII Base64 text', 'Hello → SGVsbG8=', '[Base64 Encoder & Decoder](/tools/base64-encoder-decoder)'],
            ['URL Encoding', 'Spaces & delimiters → %XX codes', 'tea & coffee → tea%20%26%20coffee', '[URL Encoder & Decoder](/tools/url-encoder-decoder)'],
          ],
        },
      },
      {
        id: 'choose-the-correct-operation',
        heading: 'Choose the Correct Operation',
        paragraphs: [
          'Pick the utility matched to your task and always handle production credentials cautiously:',
        ],
        steps: [
          {
            step: 1,
            title: 'Inspect Structured Data with JSON Formatter',
            description: 'Use [JSON Formatter](/tools/json-formatter) to check syntax errors, indent objects, or minify valid JSON.',
          },
          {
            step: 2,
            title: 'Convert Text Strings with Base64 Encoder Decoder',
            description: 'Use [Base64 Encoder & Decoder](/tools/base64-encoder-decoder) whenever a workflow expects Base64 text.',
          },
          {
            step: 3,
            title: 'Escape Query Parameters with URL Encoder Decoder',
            description: 'Use [URL Encoder & Decoder](/tools/url-encoder-decoder) to encode or inspect percent-encoded query strings.',
          },
          {
            step: 4,
            title: 'Protect Sensitive Production Credentials',
            description: 'Avoid pasting private passwords, access tokens, or confidential production data into unnecessary tools.',
          },
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(categorySlug: string): GuideItem[] {
  if (categorySlug === 'student-utility') {
    return GUIDES.filter(
      (g) =>
        g.categorySlug === 'student-tools' ||
        g.categorySlug === 'utility-tools' ||
        g.categorySlug === 'student-utility'
    );
  }
  return GUIDES.filter((g) => g.categorySlug === categorySlug);
}

export function getGuidesForTool(toolSlug: string): GuideItem[] {
  return GUIDES.filter(
    (g) =>
      g.primaryTool.slug === toolSlug ||
      g.relatedTools.some((r) => r.slug === toolSlug) ||
      (g.featuredTools && g.featuredTools.some((ft) => ft.slug === toolSlug))
  );
}
