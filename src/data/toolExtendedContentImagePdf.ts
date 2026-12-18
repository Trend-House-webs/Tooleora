import { ToolExtendedContent } from './toolExtendedContentTypes';

export const IMAGE_PDF_EXTENDED_CONTENT: Record<string, ToolExtendedContent> = {
  'image-resizer': {
    heroTag: 'Pixel Scaling · HTML5 Canvas Engine',
    heroBenefits: [
      { title: 'Exact Dimensions', subtitle: 'Set px width, height, or %' },
      { title: 'Aspect Lock', subtitle: 'Prevents stretched photos' },
      { title: 'Browser Local', subtitle: 'Up to 50 MB per image' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Coastal Limestone Arch (2400 × 1800 px)',
    preview: {
      title: 'Resize Controls',
      controlLabel: 'Target Width',
      controlValue: '1200 × 900 px',
      secondaryLabel: 'Scale Mode',
      secondaryValue: '50% · Aspect Locked',
      progressPercent: 50,
      ctaLabel: 'Resize Your Image',
    },
    tips: [
      {
        label: 'Keep Aspect Ratio Locked',
        detail: 'Enable the aspect-ratio lock for portraits and product photos so height recalculates automatically as you type width.',
      },
      {
        label: 'Use Percentage Mode for Fast Halving',
        detail: 'Switch to 50% or 25% scale presets when shrinking oversized camera photos for blog posts or email attachments.',
      },
      {
        label: 'Avoid Heavy Upscaling',
        detail: 'Scaling a small thumbnail up past 100% creates interpolated pixels and softness; always resize down from a high-resolution original.',
      },
      {
        label: 'Pair With Compression When Needed',
        detail: 'Resizing cuts pixel area while quality compression shrinks bytes per pixel—combine both when hitting strict upload caps.',
      },
    ],
    useCases: [
      { icon: 'globe', label: 'Website Banners' },
      { icon: 'printer', label: 'Blog Thumbnails' },
      { icon: 'mail', label: 'Email Photos' },
      { icon: 'file', label: 'CMS & Listings' },
    ],
    limitations: [
      'Accepts JPG, PNG, WebP, GIF, and BMP images up to 50 MB inside your browser memory.',
      'Outputs PNG when source transparency is needed or JPEG/WebP when selected; animated GIF frames flatten to a still frame.',
      'Upscaling beyond original width and height cannot create new optical detail.',
      'Browser canvas limits cap extreme panoramas beyond 16,384 px per edge.',
    ],
    quickFixes: [
      {
        symptom: 'Image looks stretched?',
        solution: 'Turn on the Aspect Ratio Lock toggle before adjusting either width or height.',
      },
      {
        symptom: 'File still above a KB limit?',
        solution: 'Drop the resized image into Photo Size Reducer to hit an exact kilobyte ceiling.',
        linkSlug: 'photo-size-reducer',
        linkText: 'Open Photo Size Reducer',
      },
    ],
    faqs: [
      {
        question: 'Does resizing an image change its file size?',
        answer: 'Yes. Reducing pixel dimensions generally reduces byte weight as well, while increasing dimensions can increase file size depending on the selected output format.',
      },
      {
        question: 'What is the difference between resizing and compressing?',
        answer: 'Resizing changes pixel width and height, while Image Compressor adjusts encoding quality or color palette without altering pixel dimensions.',
      },
      {
        question: 'Can I resize transparent PNG images?',
        answer: 'Yes. Selecting PNG output preserves alpha transparency when resizing down or up on the HTML5 Canvas.',
      },
      {
        question: 'Can I upscale a small photo to make it sharper?',
        answer: 'No. Scaling above 100% enlarges pixel dimensions using canvas interpolation, which cannot invent optical detail missing from the original photo.',
      },
    ],
  },
  'jpg-to-png': {
    heroTag: 'Format Conversion · Lossless PNG Output',
    heroBenefits: [
      { title: 'Lossless Wrapper', subtitle: 'Stops repeat JPEG loss' },
      { title: 'Batch Ready', subtitle: 'Convert multiple files' },
      { title: 'No Server Uploads', subtitle: 'Processed in tab RAM' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'Minimalist Watch Flat-Lay (JPEG -> PNG)',
    preview: {
      title: 'Conversion Setup',
      controlLabel: 'Output Format',
      controlValue: 'PNG (Lossless)',
      secondaryLabel: 'Color Depth',
      secondaryValue: '24-bit RGBA Ready',
      progressPercent: 85,
      ctaLabel: 'Convert JPG to PNG',
    },
    tips: [
      {
        label: 'Use PNG Before Heavy Graphic Edits',
        detail: 'Converting JPG to PNG avoids stacking extra JPEG compression artifacts if you plan to annotate or composite slides.',
      },
      {
        label: 'Expect Larger File Sizes',
        detail: 'Lossless DEFLATE compression retains every decoded pixel of a photograph, so PNG output typically weighs more than the source JPG.',
      },
      {
        label: 'Convert Multiple Files Together',
        detail: 'Drop several JPG files into the queue to convert and download them individually or together.',
      },
      {
        label: 'Need Alpha Transparency?',
        detail: 'JPG files have no transparency layer; converting to PNG prepares an RGBA container if you intend to edit out backgrounds later.',
      },
    ],
    useCases: [
      { icon: 'layers', label: 'Design Mockups' },
      { icon: 'file', label: 'Slide Decks' },
      { icon: 'printer', label: 'Screenshots' },
      { icon: 'globe', label: 'Web Graphics' },
    ],
    limitations: [
      'Converting JPG to PNG does not restore visual details already discarded when the original JPEG was compressed.',
      'JPG sources contain opaque RGB channels only, so the exported PNG starts with a solid background.',
      'Photographic PNG files are significantly larger in kilobytes than JPG or WebP equivalents.',
      'Supports up to 50 MB per source file.',
    ],
    quickFixes: [
      {
        symptom: 'Output PNG file became huge?',
        solution: 'For web photos that do not require lossless editing, switch to JPG to WebP for much smaller files.',
        linkSlug: 'jpg-to-webp',
        linkText: 'Try JPG to WebP',
      },
      {
        symptom: 'Need to inspect alpha channel edges?',
        solution: 'Verify transparent regions cleanly against dark and light grids in Transparent Background Checker.',
        linkSlug: 'transparent-background-checker',
        linkText: 'Check Transparency',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser JPG-to-PNG Encoding Works',
      intro: 'Your browser decodes compressed JPEG 8x8 DCT blocks into raw RGBA pixels in memory, then re-encodes them into lossless PNG scanlines.',
      cards: [
        {
          title: '1. Local JPEG Decoding',
          body: 'The browser decodes your .jpg or .jpeg bitmap at full pixel resolution without transmitting bytes over the network.',
        },
        {
          title: '2. Lossless PNG Canvas Export',
          body: 'HTMLCanvasElement.toBlob("image/png") wraps pixel rows using lossless DEFLATE filtering so no further generation loss occurs.',
        },
      ],
      privacyNote: 'All decoding and encoding run strictly inside local browser memory and discard temporary object URLs on reset.',
    },
    faqs: [
      {
        question: 'Does converting JPG to PNG improve image quality?',
        answer: 'No. Converting to PNG preserves the current image pixels without further JPEG loss, but it cannot recover detail already discarded in the source JPG.',
      },
      {
        question: 'Why is the converted PNG larger than the source JPG?',
        answer: 'JPEG uses lossy compression tuned for photographs, whereas PNG uses lossless compression that retains every pixel value cleanly.',
      },
      {
        question: 'Does JPG to PNG make the background transparent?',
        answer: 'No. Source JPG files have no transparency layer, so the exported PNG keeps the original solid background.',
      },
      {
        question: 'Does conversion keep original width and height?',
        answer: 'Yes. Pixel dimensions are preserved 1:1 during browser encoding.',
      },
    ],
  },
  'png-to-jpg': {
    heroTag: 'Format Conversion · Compact JPEG Export',
    heroBenefits: [
      { title: 'Smaller Photos', subtitle: 'Fast JPEG compression' },
      { title: 'White Matte Fill', subtitle: 'Clean solid backdrop' },
      { title: 'Portal Friendly', subtitle: 'Accepted everywhere' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'PNG Graphic -> Compact JPEG',
    preview: {
      title: 'Conversion Setup',
      controlLabel: 'Output Format',
      controlValue: 'JPEG (Universal)',
      secondaryLabel: 'Alpha Handling',
      secondaryValue: 'Solid White Fill',
      progressPercent: 78,
      ctaLabel: 'Convert PNG to JPG',
    },
    tips: [
      {
        label: 'Great for Large PNG Screenshots',
        detail: 'Screenshots and camera exports saved as PNG drop dramatically in file size when re-encoded as JPG.',
      },
      {
        label: 'Check Transparent Edges First',
        detail: 'Because JPG does not support alpha channels, transparent pixels are flattened cleanly onto a white canvas background.',
      },
      {
        label: 'Ideal for Strict Portal Uploads',
        detail: 'Many passport, visa, scholarship, and job application portals reject .png files and explicitly require .jpg.',
      },
      {
        label: 'Fine-Tune Byte Size After Conversion',
        detail: 'If your new JPG still exceeds a strict upload limit, trim quality or target exact KB limits afterwards.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Application Forms' },
      { icon: 'mail', label: 'Smaller Emails' },
      { icon: 'globe', label: 'Blog Images' },
      { icon: 'share', label: 'Social Uploads' },
    ],
    limitations: [
      'JPEG does not support alpha transparency; transparent areas become opaque white.',
      'JPEG uses lossy compression, which can add slight ringing around sharp UI text or line art.',
      'Max supported file weight is 50 MB per image.',
      'Does not preserve multi-frame APNG animation.',
    ],
    quickFixes: [
      {
        symptom: 'Need transparency kept AND small bytes?',
        solution: 'Convert PNG to WebP instead—WebP supports both alpha transparency and compact compression.',
        linkSlug: 'png-to-webp',
        linkText: 'Use PNG to WebP',
      },
      {
        symptom: 'Form asks for 50 KB max?',
        solution: 'Run your converted JPG through Photo Size Reducer to meet exact KB caps.',
        linkSlug: 'photo-size-reducer',
        linkText: 'Open Photo Size Reducer',
      },
    ],
    methodologyFallback: {
      heading: 'How Alpha Compositing & JPEG Encoding Work',
      intro: 'Before writing JPEG bytes, the browser composites any semi-transparent pixels onto an opaque white surface.',
      cards: [
        {
          title: '1. White Matte Compositing',
          body: 'Transparent PNG pixels are painted over #FFFFFF so dark anti-aliased edges do not turn black in JPEG.',
        },
        {
          title: '2. YCbCr JPEG Encoding',
          body: 'The canvas exports standard image/jpeg data compatible with virtually every legacy and modern portal.',
        },
      ],
      privacyNote: 'Conversion runs locally inside your browser tab without remote storage.',
    },
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer: 'Because JPEG does not support transparency, transparent areas are filled with your selected background color—White (#ffffff), Black (#000000), or any custom hex value.',
      },
      {
        question: 'What JPEG quality setting should I start with?',
        answer: 'The Output Quality slider defaults to 90% for sharp everyday photos and screenshots; you can lower it toward 60%–75% when smaller file sizes matter more.',
      },
      {
        question: 'When should I keep PNG or switch to WebP instead?',
        answer: 'If you need transparent corners or sharp UI logos, keep PNG or convert PNG to WebP instead of flattening to JPG.',
      },
      {
        question: 'Does PNG to JPG change my pixel dimensions?',
        answer: 'No. Original pixel width and height are preserved cleanly.',
      },
    ],
  },
  'jpg-to-webp': {
    heroTag: 'Modern Web Format · Smaller WebP Bytes',
    heroBenefits: [
      { title: '25–35% Lighter', subtitle: 'Beats legacy JPEG size' },
      { title: 'SEO & Core Web Vitals', subtitle: 'Faster LCP image load' },
      { title: 'Client-Side', subtitle: 'Instant browser export' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Web Hero Photo (JPG -> Modern WebP)',
    preview: {
      title: 'WebP Export Setup',
      controlLabel: 'Target Format',
      controlValue: 'image/webp',
      secondaryLabel: 'Resolution',
      secondaryValue: '100% Original Kept',
      progressPercent: 82,
      ctaLabel: 'Convert JPG to WebP',
    },
    tips: [
      {
        label: 'Boost PageSpeed & LCP Scores',
        detail: 'Replacing heavy JPG hero banners with WebP reduces payload weight without visibly softening details.',
      },
      {
        label: 'Ideal for E-Commerce Galleries',
        detail: 'Convert product catalogs in batches to keep mobile shoppers loading galleries quickly over cellular networks.',
      },
      {
        label: 'Resize First for Maximum Savings',
        detail: 'If your JPG is 4000 px wide for an 800 px card, resize pixels first before converting to WebP.',
      },
      {
        label: 'Keep Original Archives Separately',
        detail: 'Save a backup copy of master camera JPGs if downstream print shops or older tools require JPEG.',
      },
    ],
    useCases: [
      { icon: 'globe', label: 'Core Web Vitals' },
      { icon: 'layers', label: 'Product Galleries' },
      { icon: 'printer', label: 'Blog Articles' },
      { icon: 'share', label: 'Fast Previews' },
    ],
    limitations: [
      'Older desktop email clients and legacy portal upload forms sometimes still require JPG instead of WebP.',
      'Safari, Chrome, Firefox, and Edge support WebP encoding, though older OS browsers may fall back.',
      'Re-encoding a heavily compressed JPG as WebP cannot sharpen existing compression artifacts.',
      'Supports files up to 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Platform rejected .webp upload?',
        solution: 'Switch back to standard JPEG in seconds using WebP to JPG.',
        linkSlug: 'webp-to-jpg',
        linkText: 'Convert WebP to JPG',
      },
      {
        symptom: 'Image dimensions also too wide?',
        solution: 'Downscale oversized widths first in Image Resizer.',
        linkSlug: 'image-resizer',
        linkText: 'Resize Image Pixels',
      },
    ],
    methodologyFallback: {
      heading: 'Why WebP Outperforms Standard JPEG on the Web',
      intro: 'WebP applies VP8 predictive intra-frame coding across variable block sizes, squeezing more detail into fewer kilobytes.',
      cards: [
        {
          title: 'Predictive Block Compression',
          body: 'Neighboring pixel blocks predict gradients smoothly, eliminating blocky JPEG edges at comparable file weights.',
        },
        {
          title: 'Browser Native Encoder',
          body: 'HTMLCanvasElement encodes image/webp natively in Chrome, Firefox, Edge, and modern Safari with zero external server hops.',
        },
      ],
      privacyNote: 'Images stay inside your browser tab during decoding and WebP encoding.',
    },
    faqs: [
      {
        question: 'Does JPG to WebP always shrink file size?',
        answer: 'Most high-resolution JPEGs become smaller as WebP, though an already heavily compressed JPG encoded at a high WebP quality (90%–100%) can stay close in size or grow—compare Original vs. Converted WEBP size before saving.',
      },
      {
        question: 'Is WebP supported across modern web browsers?',
        answer: 'Yes. Chrome, Edge, Firefox, Opera, and modern Safari natively display WebP images.',
      },
      {
        question: 'Does JPG to WebP change my pixel width and height?',
        answer: 'No. Width and height remain 1:1 while the file encodes into WebP.',
      },
      {
        question: 'What if an older portal rejects .webp files?',
        answer: 'Use WebP to JPG anytime to export standard JPEG files back for legacy portals.',
      },
    ],
  },
  'png-to-webp': {
    heroTag: 'Modern Web Format · Alpha-Safe WebP',
    heroBenefits: [
      { title: 'Keeps Transparency', subtitle: 'Full RGBA alpha channel' },
      { title: 'Dramatic Savings', subtitle: 'Smaller than PNG-24' },
      { title: 'Browser Native', subtitle: 'Zero server upload' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'Transparent PNG Graphic -> Lightweight WebP',
    preview: {
      title: 'Alpha WebP Export',
      controlLabel: 'Output Format',
      controlValue: 'WebP + Alpha',
      secondaryLabel: 'Transparency',
      secondaryValue: 'Preserved Intact',
      progressPercent: 86,
      ctaLabel: 'Convert PNG to WebP',
    },
    tips: [
      {
        label: 'Best Upgrade for Transparent Web UI Assets',
        detail: 'Unlike JPG, WebP preserves clean alpha transparency around logos, product cutouts, and hero badges at a fraction of PNG file weight.',
      },
      {
        label: 'Verify Cutout Edges Visually',
        detail: 'Drop exported WebP files into Transparent Background Checker to confirm crisp alpha edges over dark and light themes.',
      },
      {
        label: 'Ideal for WordPress, Shopify & React Apps',
        detail: 'Modern CMS platforms and static sites serve WebP directly to slash bandwidth on transparent graphics.',
      },
      {
        label: 'Keep Master PNG for Print Design',
        detail: 'Desktop publishing and print workflows often prefer master lossless PNG or TIFF files.',
      },
    ],
    useCases: [
      { icon: 'layers', label: 'Transparent Logos' },
      { icon: 'globe', label: 'Fast Web Apps' },
      { icon: 'palette', label: 'UI Illustrations' },
      { icon: 'file', label: 'Product Cutouts' },
    ],
    limitations: [
      'Legacy Microsoft Office versions and older form portals may reject .webp uploads.',
      'WebP exports at high browser quality—for pixel-exact archival graphics, retain master PNGs.',
      'Animated APNG frames flatten to the primary frame.',
      'Maximum file cap is 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Need universal desktop compatibility?',
        solution: 'Use WebP to PNG to switch back to standard PNG.',
        linkSlug: 'webp-to-png',
        linkText: 'Convert WebP to PNG',
      },
      {
        symptom: 'Checking if background is truly transparent?',
        solution: 'Inspect alpha channels visually with Transparent Background Checker.',
        linkSlug: 'transparent-background-checker',
        linkText: 'Inspect Alpha Channel',
      },
    ],
    methodologyFallback: {
      heading: 'How Transparent PNG-to-WebP Conversion Works',
      intro: 'Canvas preserves the 4th RGBA alpha plane during conversion rather than flattening onto solid white.',
      cards: [
        {
          title: 'RGBA Alpha Preservation',
          body: 'Transparent and semi-transparent shadow edges transfer cleanly into the WebP bitstream.',
        },
        {
          title: 'Compact Payload Size',
          body: 'WebP typically trims heavy 24-bit/32-bit PNG assets significantly without harsh jagged edges.',
        },
      ],
      privacyNote: 'Runs entirely inside your browser tab without storing graphics externally.',
    },
    faqs: [
      {
        question: 'Does PNG to WebP keep transparent backgrounds?',
        answer: 'Yes. WebP natively supports alpha transparency, so clear backgrounds and drop shadows stay transparent.',
      },
      {
        question: 'How does WebP save so much space over PNG?',
        answer: 'WebP compresses both RGB pixel blocks and alpha transparency channels far more compactly than standard PNG DEFLATE encoding.',
      },
      {
        question: 'Can WordPress and Shopify display WebP cutouts?',
        answer: 'Yes, all modern browsers and major e-commerce/CMS platforms render transparent WebP files seamlessly.',
      },
      {
        question: 'Are image dimensions changed?',
        answer: 'No, your original width and height remain identical.',
      },
    ],
  },
  'webp-to-jpg': {
    heroTag: 'Compatibility Export · Universal JPEG',
    heroBenefits: [
      { title: 'Works Everywhere', subtitle: 'Accepted by old software' },
      { title: 'Clean White Matte', subtitle: 'No black alpha artifacts' },
      { title: 'Instant Batching', subtitle: 'Browser local export' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'WebP Download -> Universal .JPG',
    preview: {
      title: 'Compatibility Setup',
      controlLabel: 'Output Format',
      controlValue: 'JPEG (.jpg)',
      secondaryLabel: 'Alpha Matte',
      secondaryValue: '#FFFFFF Background',
      progressPercent: 90,
      ctaLabel: 'Convert WebP to JPG',
    },
    tips: [
      {
        label: 'Fix Rejected Web Downloads Fast',
        detail: 'Images saved from modern websites often download as .webp; convert them to .jpg for PowerPoint, Word, WhatsApp docs, or government portals.',
      },
      {
        label: 'Transparent WebPs Turn Clean White',
        detail: 'We paint a clean white background beneath transparent WebP areas so edges stay neat rather than turning pitch black.',
      },
      {
        label: 'Adjust Output Quality & Background Fill',
        detail: 'Pick White, Black, or any custom hex backdrop and adjust Output Quality between 10% and 100% before saving.',
      },
      {
        label: 'Shrink Further If Submitting Online',
        detail: 'After converting to JPG, run strict KB checks with Photo Size Reducer if needed.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Legacy Portals' },
      { icon: 'printer', label: 'Office Documents' },
      { icon: 'mail', label: 'Email Clients' },
      { icon: 'camera', label: 'Photo Viewers' },
    ],
    limitations: [
      'Transparency cannot be stored inside JPEG and fills with your selected background color.',
      'Animated WebP files export their first frame only.',
      'Re-encoding WebP into JPEG typically increases file size slightly.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Need to keep transparency instead?',
        solution: 'Convert WebP to PNG so clear backgrounds stay intact.',
        linkSlug: 'webp-to-png',
        linkText: 'Convert WebP to PNG',
      },
      {
        symptom: 'Want a printable PDF document?',
        solution: 'Pack converted JPGs directly into JPG to PDF Converter.',
        linkSlug: 'jpg-to-pdf',
        linkText: 'Create PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser WebP-to-JPG Conversion Works',
      intro: 'Modern browsers decode WebP natively onto an opaque canvas before encoding standard baseline JPEG.',
      cards: [
        {
          title: 'Safe Alpha Flattening',
          body: 'Any transparent WebP regions are filled with your chosen solid color (#FFFFFF by default) before JPEG encoding.',
        },
        {
          title: 'Universal Compatibility',
          body: 'Produces standard .jpg files readable by legacy image editors, printers, and upload portals.',
        },
      ],
      privacyNote: 'All image decoding and encoding execute inside your browser tab.',
    },
    faqs: [
      {
        question: 'Why do websites save images as WebP instead of JPG?',
        answer: 'Websites serve WebP to save bandwidth and speed up page loading, though older desktop apps and upload forms still expect .jpg.',
      },
      {
        question: 'Will transparent WebP images turn black?',
        answer: 'No. Tooleora lets you fill transparent pixels with White, Black, or any custom background color before saving as JPG.',
      },
      {
        question: 'Can I control JPEG output quality?',
        answer: 'Yes, use the Output Quality slider (10% to 100%, default 90%) and compare Original vs. Converted JPG size before downloading.',
      },
      {
        question: 'Is resolution reduced during conversion?',
        answer: 'No, full pixel width and height are preserved.',
      },
    ],
  },
  'webp-to-png': {
    heroTag: 'Compatibility Export · Alpha-Safe PNG',
    heroBenefits: [
      { title: 'Keeps Transparency', subtitle: 'Full alpha channel kept' },
      { title: 'Lossless Output', subtitle: 'Crisp UI & sticker edges' },
      { title: 'Zero Server Upload', subtitle: 'Processed locally' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'Transparent WebP -> Editable PNG',
    preview: {
      title: 'PNG Export Setup',
      controlLabel: 'Output Format',
      controlValue: 'PNG (RGBA)',
      secondaryLabel: 'Transparency',
      secondaryValue: 'Fully Preserved',
      progressPercent: 92,
      ctaLabel: 'Convert WebP to PNG',
    },
    tips: [
      {
        label: 'Best Choice for Logos & Stickers',
        detail: 'Always choose WebP to PNG instead of JPG when the source WebP graphic has a transparent background.',
      },
      {
        label: 'Avoid Extra Compression Artifacts',
        detail: 'PNG wraps decoded WebP pixels losslessly, making it clean to open in Photoshop, Canva, Figma, or PowerPoint.',
      },
      {
        label: 'Expect Larger File Sizes',
        detail: 'Because PNG stores uncompressed/DEFLATE pixel scanlines without lossy quantization, file weight rises compared to WebP.',
      },
      {
        label: 'Check Alpha Quality',
        detail: 'Verify semi-transparent edges over checkerboard backgrounds in Transparent Background Checker.',
      },
    ],
    useCases: [
      { icon: 'layers', label: 'Logos & Icons' },
      { icon: 'palette', label: 'Figma & Canva' },
      { icon: 'file', label: 'Presentations' },
      { icon: 'printer', label: 'Print Prep' },
    ],
    limitations: [
      'Animated WebP files export the initial frame as a static PNG.',
      'Lossless PNG files are typically larger in bytes than the input WebP.',
      'Does not invent resolution beyond original pixels.',
      '50 MB max size per input image.',
    ],
    quickFixes: [
      {
        symptom: 'PNG output too heavy for email?',
        solution: 'Compress lossless/quantized PNG bytes with Image Compressor.',
        linkSlug: 'image-compressor',
        linkText: 'Compress PNG',
      },
      {
        symptom: 'Opaque photo needs smaller size?',
        solution: 'Use WebP to JPG for compact solid photographs.',
        linkSlug: 'webp-to-jpg',
        linkText: 'Convert WebP to JPG',
      },
    ],
    methodologyFallback: {
      heading: 'How Lossless WebP-to-PNG Decoding Works',
      intro: 'The browser decodes WebP RGB and alpha planes onto a transparent canvas and packages them as standard RGBA PNG.',
      cards: [
        {
          title: 'Alpha-Intact Canvas Draw',
          body: 'Transparent pixels remain alpha = 0 without white or black matte contamination.',
        },
        {
          title: 'Universal Editor Support',
          body: 'Produces standard PNG files compatible with every design app, slide deck, and OS previewer.',
        },
      ],
      privacyNote: 'Zero network uploads; images decode and re-pack strictly in tab memory.',
    },
    faqs: [
      {
        question: 'Does WebP to PNG preserve transparent backgrounds?',
        answer: 'Yes. Transparency from the source WebP file transfers directly into the PNG alpha channel.',
      },
      {
        question: 'When should I use WebP to PNG vs. WebP to JPG?',
        answer: 'Use WebP to PNG for graphics, logos, stickers, and transparent cutouts; use WebP to JPG for standard photos needing smaller file sizes.',
      },
      {
        question: 'Why is the output PNG larger than the WebP?',
        answer: 'PNG uses lossless encoding to retain every pixel cleanly rather than compact WebP compression.',
      },
      {
        question: 'Are pixel dimensions preserved?',
        answer: 'Yes. Original width and height remain identical.',
      },
    ],
  },
  'image-to-pdf': {
    heroTag: 'Document Builder · Multi-Format to PDF',
    heroBenefits: [
      { title: 'Any Image Format', subtitle: 'JPG, PNG, WebP supported' },
      { title: 'Page Sizing', subtitle: 'A4, Letter, or Fit Image' },
      { title: 'Multi-Page', subtitle: 'Reorder before export' },
    ],
    sampleImage: '/assets/samples/sample-architectural-facade.jpg',
    sampleCaption: 'Mixed Images -> Single Multi-Page PDF',
    preview: {
      title: 'PDF Assembly',
      controlLabel: 'Page Size',
      controlValue: 'A4 / Fit Image',
      secondaryLabel: 'Orientation',
      secondaryValue: 'Portrait / Landscape',
      progressPercent: 80,
      ctaLabel: 'Build PDF Document',
    },
    tips: [
      {
        label: 'Mix JPG, PNG & WebP Seamlessly',
        detail: 'Ideal when combining scanned receipts (JPG), screenshots (PNG), and web figures (WebP) into one PDF packet.',
      },
      {
        label: 'Choose A4 or US Letter for Printing',
        detail: 'Standard paper sizes add uniform margins so physical printers do not clip photo edges.',
      },
      {
        label: 'Use Fit-to-Image for Screen Reading',
        detail: 'Matches each PDF page dimension directly to the image aspect ratio with zero white borders.',
      },
      {
        label: 'Compress Heavy Photos First',
        detail: 'Shrink oversized 10 MB camera photos beforehand if your final PDF needs to stay under an email attachment cap.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'ID & Forms' },
      { icon: 'graduation', label: 'Homework Scans' },
      { icon: 'printer', label: 'Print Packets' },
      { icon: 'mail', label: 'Invoice Bundles' },
    ],
    limitations: [
      'Non-JPG/PNG images (such as WebP) are canvas-normalized locally before PDF embedding.',
      'No OCR text layer is generated; output pages contain embedded raster images.',
      'Large batches of 20+ uncompressed smartphone photos can consume noticeable tab RAM.',
      'Up to 50 MB per source image.',
    ],
    quickFixes: [
      {
        symptom: 'Resulting PDF too large for portal?',
        solution: 'Compress source images first with Image Compressor before assembling.',
        linkSlug: 'image-compressor',
        linkText: 'Compress Images First',
      },
      {
        symptom: 'Need to reorder or combine existing PDFs?',
        solution: 'Combine generated PDFs with other PDF documents in Merge PDF.',
        linkSlug: 'merge-pdf',
        linkText: 'Open Merge PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Multi-Image PDF Packing Works',
      intro: 'Tooleora normalizes source images and embeds each sheet into a compliant PDF document locally in your browser.',
      cards: [
        {
          title: 'Smart Sheet Scaling',
          body: 'Images are scaled proportionally inside A4, US Letter, or exact-fit page bounds without distortion.',
        },
        {
          title: 'Local PDF Assembly',
          body: 'Page cross-reference tables and streams are generated in memory and downloaded straight as .pdf.',
        },
      ],
      privacyNote: 'Sensitive scans, receipts, and ID photos stay strictly inside your browser tab.',
    },
    faqs: [
      {
        question: 'Can I combine JPG, PNG, and WebP images into a single PDF?',
        answer: 'Yes. Upload mixed JPG, PNG, WebP, GIF, and BMP files, arrange their sequence, and download one combined PDF.',
      },
      {
        question: 'Can I reorder pages before creating the PDF?',
        answer: 'Yes. Each image card includes Move Up, Move Down, and Remove buttons so you can set the exact page order.',
      },
      {
        question: 'What paper sizes and margins are available?',
        answer: 'You can switch between Portrait and Landscape orientation, A4 and US Letter paper format, and None (0mm), 10mm, or 20mm margins.',
      },
      {
        question: 'Are watermarks added to exported PDFs?',
        answer: 'Never. Every PDF exports cleanly without watermarks or extra branding.',
      },
    ],
  },
  'crop-image': {
    heroTag: 'Framing Tool · Aspect & Freehand Crop',
    heroBenefits: [
      { title: 'Interactive Box', subtitle: 'Drag corners smoothly' },
      { title: 'Ratio Presets', subtitle: '1:1, 16:9, 4:3, Free' },
      { title: 'Zero Quality Tax', subtitle: 'Original pixel crop' },
    ],
    sampleImage: '/assets/samples/sample-botanical-cafe.jpg',
    sampleCaption: 'Botanical Cafe Table (Freehand & Ratio Crop)',
    preview: {
      title: 'Crop Frame',
      controlLabel: 'Aspect Preset',
      controlValue: '16:9 / 1:1 / Free',
      secondaryLabel: 'Selection',
      secondaryValue: 'Pixel-Accurate Box',
      progressPercent: 72,
      ctaLabel: 'Crop Your Image',
    },
    tips: [
      {
        label: 'Lock Ratios for Clean Feeds',
        detail: 'Pick 1:1 for square avatars, 4:3 for classic framing, or 16:9 for YouTube and hero banners.',
      },
      {
        label: 'Trim Unwanted Edges First',
        detail: 'Cropping out distracting clutter before resizing or compressing keeps focus sharply on your subject.',
      },
      {
        label: 'Drag Handles or Fine-Tune Dimensions',
        detail: 'Adjust the crop frame visually in real time to verify subject centering before exporting.',
      },
      {
        label: 'Choose PNG When Keeping Crisp Line Art',
        detail: 'Export cropped screenshots or graphics as PNG when crisp edges matter.',
      },
    ],
    useCases: [
      { icon: 'share', label: 'Profile Avatars' },
      { icon: 'camera', label: 'Photo Framing' },
      { icon: 'globe', label: 'Banner Crops' },
      { icon: 'printer', label: 'Screenshot Trim' },
    ],
    limitations: [
      'Cropping discards pixels outside the selected rectangle permanently in the exported copy.',
      'Processes one image cleanly per interactive framing session.',
      'Animated GIF frames are cropped as a static frame.',
      'Maximum upload size is 50 MB.',
    ],
    quickFixes: [
      {
        symptom: 'Need platform-specific social sizes automatically?',
        solution: 'Use Social Media Image Resizer for instant Instagram, YouTube, and LinkedIn templates.',
        linkSlug: 'social-media-resizer',
        linkText: 'Open Social Resizer',
      },
      {
        symptom: 'Preparing an ID or passport headshot?',
        solution: 'Use Passport Photo Resizer for exact US/UK/India/EU pixel presets.',
        linkSlug: 'passport-photo-resizer',
        linkText: 'Open Passport Resizer',
      },
    ],
    methodologyFallback: {
      heading: 'How Pixel-Accurate Canvas Cropping Works',
      intro: 'Your visual selection maps screen coordinates back to natural image pixel offsets so full sensor resolution is preserved.',
      cards: [
        {
          title: 'Coordinate Mapping',
          body: 'Canvas drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh) extracts the exact rectangle from native image pixels.',
        },
        {
          title: 'Zero Server Round-Trips',
          body: 'Dragging crop handles updates immediately at 60 fps inside your browser.',
        },
      ],
      privacyNote: 'Images remain completely in client memory until you save the cropped result.',
    },
    faqs: [
      {
        question: 'Does cropping reduce the sharpness of the kept area?',
        answer: 'No. Cropping extracts the exact pixels inside your width, height, and X/Y offset frame into a lossless PNG without stretching.',
      },
      {
        question: 'Can I crop freely without locking an aspect ratio?',
        answer: 'Yes. Choose Freeform mode to set any pixel width and height independently, or select 1:1, 4:3, 16:9, or 3:2 presets.',
      },
      {
        question: 'Can I adjust exact pixel X and Y offsets?',
        answer: 'Yes. You can enter precise Offset X (Left) and Offset Y (Top) pixel coordinates alongside Crop Width and Crop Height.',
      },
      {
        question: 'What image formats are supported?',
        answer: 'You can upload JPG, PNG, WebP, GIF, and BMP images up to 50 MB and export the cropped area as a lossless PNG.',
      },
    ],
  },
  'rotate-flip-image': {
    heroTag: 'Orientation Suite · Rotate & Mirror Combined',
    heroBenefits: [
      { title: '90° & Mirroring', subtitle: 'Turn + flip together' },
      { title: 'Clean Pixel Swap', subtitle: 'No aspect distortion' },
      { title: 'Instant Download', subtitle: 'Processed locally' },
    ],
    sampleImage: '/assets/samples/sample-architectural-facade.jpg',
    sampleCaption: 'Architectural Facade (Orientation & Mirror)',
    preview: {
      title: 'Transform Queue',
      controlLabel: 'Operations',
      controlValue: '90° CW/CCW + Flip',
      secondaryLabel: 'Dimensions',
      secondaryValue: 'Swapped Cleanly',
      progressPercent: 90,
      ctaLabel: 'Rotate & Flip Image',
    },
    tips: [
      {
        label: 'Fix Sideways Phone Photos Permanently',
        detail: 'Baking a 90° rotation into actual pixel rows fixes photos that look upright on phones but sideways in web forms.',
      },
      {
        label: 'Combine Rotation + Mirroring in One Pass',
        detail: 'Save an extra re-encoding step by applying both orientation fix and horizontal selfie flip before downloading.',
      },
      {
        label: 'Check Text Readability After Flip',
        detail: 'Mirroring horizontally fixes reversed webcam selfies where background signs read backwards.',
      },
      {
        label: 'Keep PNG for Graphics',
        detail: 'Use PNG when rotating transparent logos so alpha margins stay clean.',
      },
    ],
    useCases: [
      { icon: 'camera', label: 'Sideways Scans' },
      { icon: 'share', label: 'Mirrored Selfies' },
      { icon: 'file', label: 'Receipt Orientation' },
      { icon: 'layers', label: 'Design Assets' },
    ],
    limitations: [
      'Rotation uses exact orthogonal 90° / 180° / 270° steps to prevent blurry diagonal resampling.',
      'Re-encoding lossy JPEG pixels applies one clean export pass.',
      'Max supported file size is 50 MB.',
      'Animated GIFs flatten to a single frame.',
    ],
    quickFixes: [
      {
        symptom: 'Only want to batch-mirror multiple images into a ZIP?',
        solution: 'Use the dedicated Flip Image tool for multi-file ZIP export.',
        linkSlug: 'flip-image',
        linkText: 'Open Batch Flip Image',
      },
      {
        symptom: 'Need to rotate pages inside a PDF instead?',
        solution: 'Turn scanned PDF sheets permanently with Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Combined Canvas Matrix Transforms Work',
      intro: 'Canvas translation, rotation radians, and negative scaling flip and rotate pixels in a single composite draw.',
      cards: [
        {
          title: 'Single-Pass Matrix',
          body: 'Combining ctx.rotate() and ctx.scale(-1, 1) avoids double-encoding loss.',
        },
        {
          title: 'Dimension Re-Mapping',
          body: 'At 90° and 270°, output canvas width and height swap accurately so nothing clips.',
        },
      ],
      privacyNote: 'Transformations run purely inside your browser memory.',
    },
    faqs: [
      {
        question: 'Why do phone photos sometimes rotate back after uploading elsewhere?',
        answer: 'Many phones leave pixels sideways and write an EXIF Orientation tag. Saving through Tooleora writes pixels physically upright so every viewer displays them right-side up.',
      },
      {
        question: 'Can I rotate and flip horizontally at the same time?',
        answer: 'Yes. Toggle any combination of 90° steps and horizontal/vertical flips before saving.',
      },
      {
        question: 'Does rotating clip corners of the image?',
        answer: 'No. Orthogonal 90°, 180°, and 270° turns automatically expand or swap the canvas dimensions to fit 100% of the image.',
      },
      {
        question: 'Does this keep PNG transparency?',
        answer: 'Yes, transparent PNG backgrounds remain clear.',
      },
    ],
  },
  'add-watermark': {
    heroTag: 'Brand Protection · Custom Text Overlays',
    heroBenefits: [
      { title: 'Custom Text', subtitle: 'Font size, color & opacity' },
      { title: '9-Point Anchors', subtitle: 'Corners, edges & center' },
      { title: 'Browser Assets', subtitle: 'Processed in browser memory' },
    ],
    sampleImage: '/assets/samples/sample-wildlife-heron.jpg',
    sampleCaption: 'Wildlife Marsh Heron (Protected Proof Copy)',
    preview: {
      title: 'Watermark Layer',
      controlLabel: 'Placement',
      controlValue: '9-Point Anchor Grid',
      secondaryLabel: 'Opacity',
      secondaryValue: '10%–100% Adjustable',
      progressPercent: 45,
      ctaLabel: 'Watermark Your Image',
    },
    tips: [
      {
        label: 'Use 25%–50% Opacity for Clean Proofs',
        detail: 'Semi-transparent text marks protect client proofs without obscuring lighting and framing details.',
      },
      {
        label: 'Pick Center Anchor for Strict Proof Previews',
        detail: 'Centering your watermark text across the main subject discourages simple edge cropping on draft proofs.',
      },
      {
        label: 'Match Text Contrast to the Image Backdrop',
        detail: 'Switch between White, Black, Blue, or custom text colors so attribution stays legible over bright or dark regions.',
      },
      {
        label: 'Keep Unwatermarked Originals Backed Up',
        detail: 'Always download a separate stamped copy so your clean master stays editable.',
      },
    ],
    useCases: [
      { icon: 'camera', label: 'Client Proofs' },
      { icon: 'shield', label: 'Digital Products' },
      { icon: 'file', label: 'ID Copy Marking' },
      { icon: 'share', label: 'Social Branding' },
    ],
    limitations: [
      'Flattens the text watermark permanently into the exported copy (cannot be toggled off after download).',
      'Supports customizable text overlays positioned across 9 anchor points (does not upload separate image logo overlays or tiled repeats).',
      'Processes one base photo at a time in browser memory.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Preparing a graphic before stamping attribution?',
        solution: 'Adjust pixel width or aspect framing first in Image Resizer.',
        linkSlug: 'image-resizer',
        linkText: 'Resize Before Stamp',
      },
      {
        symptom: 'Need to stamp AND shrink for email?',
        solution: 'Run your watermarked copy through Image Compressor afterward.',
        linkSlug: 'image-compressor',
        linkText: 'Compress Proof',
      },
    ],
    methodologyFallback: {
      heading: 'How Composite Canvas Watermarking Works',
      intro: 'Your base photo paints onto a full-resolution canvas first, followed by an alpha-blended text layer anchored to your chosen position.',
      cards: [
        {
          title: 'Global Alpha Blending',
          body: 'Canvas globalAlpha controls transparency smoothly between subtle proof marks and bold attribution stamps.',
        },
        {
          title: '9-Point Anchor Grid',
          body: 'Corner, mid-edge, and center anchors calculate proportional padding relative to image dimensions.',
        },
      ],
      privacyNote: 'Client proofs and watermarked document copies are processed locally in your browser without server uploads.',
    },
    faqs: [
      {
        question: 'What text watermark styling controls are available?',
        answer: 'You can customize Watermark Text, Font Size (14px–120px), Opacity (10%–100%), Text Color (White, Black, Blue, or custom color), and 9 placement anchor buttons.',
      },
      {
        question: 'What opacity works best for client photo proofs?',
        answer: 'Most photographers pick 25% to 50% opacity in white or light gray so lighting and sharpness stay readable while marking the copy.',
      },
      {
        question: 'Can I preview placement before downloading?',
        answer: 'Yes. Every text, font size, opacity, color, or anchor position adjustment updates the live preview before exporting.',
      },
      {
        question: 'Does watermarking alter my original resolution?',
        answer: 'No. The exported lossless PNG keeps your base image’s original pixel dimensions intact.',
      },
    ],
  },
  'social-media-resizer': {
    heroTag: 'Platform Presets · Smart Cropped Framing',
    heroBenefits: [
      { title: 'Exact Presets', subtitle: 'IG, YT, LinkedIn, X' },
      { title: 'No Squishing', subtitle: 'Center cover framing' },
      { title: 'Fast Exports', subtitle: 'Zero account needed' },
    ],
    sampleImage: '/assets/samples/sample-botanical-cafe.jpg',
    sampleCaption: 'Cafe Shot -> 1:1 Post / 9:16 Story / 16:9 Thumb',
    preview: {
      title: 'Platform Target',
      controlLabel: 'Preset Frame',
      controlValue: '1080 × 1080 / 1280 × 720',
      secondaryLabel: 'Scale Strategy',
      secondaryValue: 'Proportional Cover',
      progressPercent: 80,
      ctaLabel: 'Resize for Social',
    },
    tips: [
      {
        label: 'Match Feed Aspect Ratios Before Posting',
        detail: 'Exporting 1080×1080, 1080×1350 (4:5 portrait), or 1280×720 stops social apps from cropping heads or headlines unpredictably.',
      },
      {
        label: 'Check Vertical 9:16 Safe Zones',
        detail: 'Keep key text away from the top and bottom 15% of Stories and Reels where app UI overlays appear.',
      },
      {
        label: 'Start From High-Resolution Originals',
        detail: 'Feed platforms look sharpest when uploading full target widths rather than upscaling tiny thumbnails.',
      },
      {
        label: 'Pair With Crop Image for Off-Center Subjects',
        detail: 'If your main subject sits near the far left or right edge, pre-crop closer before applying platform presets.',
      },
    ],
    useCases: [
      { icon: 'share', label: 'Instagram Feeds' },
      { icon: 'camera', label: 'YouTube Thumbs' },
      { icon: 'globe', label: 'LinkedIn Headers' },
      { icon: 'printer', label: 'X / Facebook Ads' },
    ],
    limitations: [
      'Cover-fit cropping trims outer edges automatically when source and target aspect ratios differ.',
      'Does not upscale tiny low-res logos cleanly past their source sharpness.',
      'Platform UI dimensions change periodically; preset sizes reflect standard current specifications.',
      'Max 50 MB source image.',
    ],
    quickFixes: [
      {
        symptom: 'Important edge got cropped off?',
        solution: 'Pick custom manual framing in Crop Image first to shift your focal center.',
        linkSlug: 'crop-image',
        linkText: 'Manual Crop First',
      },
      {
        symptom: 'Want exact aspect ratio numbers?',
        solution: 'Calculate custom pixel widths and heights in Aspect Ratio Calculator.',
        linkSlug: 'aspect-ratio-calculator',
        linkText: 'Check Aspect Ratio',
      },
    ],
    methodologyFallback: {
      heading: 'How Cover-Fit Social Canvas Resizing Works',
      intro: 'Instead of stretching an image awkwardly, the canvas scales proportionally to fill the exact target frame and crops excess margins evenly.',
      cards: [
        {
          title: 'Zero Aspect Distortion',
          body: 'Faces, products, and typography keep exact geometric proportions across every social preset.',
        },
        {
          title: 'Pixel-Exact Target Canvas',
          body: 'Exports match platform-recommended width × height pixels cleanly.',
        },
      ],
      privacyNote: 'Unpublished campaign graphics and creator thumbnails stay purely on your device.',
    },
    faqs: [
      {
        question: 'What is the difference between Cover (Fill) and Fit (Pad)?',
        answer: 'Cover (Fill) scales proportionally to fill the entire target preset and trims overflowing outer edges, whereas Fit (Pad) keeps the full uncropped photo inside the frame with solid background padding.',
      },
      {
        question: 'Which Instagram and video sizes are included?',
        answer: 'Built-in presets include Instagram Square (1080×1080), Portrait (1080×1350), Landscape (1080×566), Story/Reel (1080×1920), Facebook (1200×630), YouTube Thumbnail (1280×720), LinkedIn (1200×627), and X/Twitter (1200×675).',
      },
      {
        question: 'Can I enter custom width and height instead of using a preset?',
        answer: 'Yes. You can enter any custom Width and Height between 50 and 5,000 pixels alongside Cover or Fit framing.',
      },
      {
        question: 'What output format does Social Media Image Resizer download?',
        answer: 'Exports are saved directly as {filename}-{W}x{H}.jpg at 92% JPEG quality ready for social uploads.',
      },
    ],
  },
  'rotate-image': {
    heroTag: 'Orientation Tool · Exact 90° Steps',
    heroBenefits: [
      { title: 'Clean 90° / 180°', subtitle: 'Zero edge clipping' },
      { title: 'Pixel-Baked Fix', subtitle: 'Fixes EXIF rotation' },
      { title: 'Browser Local', subtitle: 'Up to 50 MB files' },
    ],
    sampleImage: '/assets/samples/sample-architectural-facade.jpg',
    sampleCaption: 'Architectural Facade (90° CW / CCW / 180°)',
    preview: {
      title: 'Rotation Angle',
      controlLabel: 'Angle Step',
      controlValue: '90° · 180° · 270°',
      secondaryLabel: 'Output Edges',
      secondaryValue: 'Swapped Width/Height',
      progressPercent: 75,
      ctaLabel: 'Rotate Your Image',
    },
    tips: [
      {
        label: 'Fix Rotated Phone & Scanner Uploads',
        detail: 'Some portals ignore EXIF rotation metadata; saving a freshly rotated copy guarantees upright display on any website.',
      },
      {
        label: 'Use 90° Left/Right for Quick Corrections',
        detail: 'Tap Rotate Left or Rotate Right in live preview until headers and portraits align properly.',
      },
      {
        label: 'Preserve Alpha Channels on Logos',
        detail: 'PNG inputs keep transparent corners intact across all orthogonal rotation steps.',
      },
      {
        label: 'Need Flipping Too?',
        detail: 'If your photo is also mirrored backwards, switch to Rotate & Flip Image to handle both together.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Receipt Scans' },
      { icon: 'camera', label: 'Phone Photos' },
      { icon: 'graduation', label: 'Written Notes' },
      { icon: 'printer', label: 'Print Prep' },
    ],
    limitations: [
      'Supports clean 90° orthogonal steps (90°, 180°, 270°) to preserve crisp pixel grids.',
      'Does not perform free-angle horizon straightening.',
      'Animated GIF frames flatten to a single rotated frame.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Text looks backwards left-to-right?',
        solution: 'Mirror the image horizontally using Flip Image.',
        linkSlug: 'flip-image',
        linkText: 'Open Flip Image',
      },
      {
        symptom: 'Rotating a multi-page PDF instead?',
        solution: 'Turn scanned PDF sheets permanently inside Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Orthogonal Canvas Rotation Works',
      intro: 'Unlike EXIF header tweaks that some viewers ignore, Rotate Image physically reorders the pixel array onto a swapped canvas.',
      cards: [
        {
          title: 'Physical Pixel Rewriting',
          body: 'Width and height swap on 90° and 270° rotations so every device renders the upright frame consistently.',
        },
        {
          title: 'Sharp Grid Alignment',
          body: 'Orthogonal 90° increments map every source pixel 1:1 to an output coordinate without blurring.',
        },
      ],
      privacyNote: 'Images stay inside your browser tab without remote uploads.',
    },
    faqs: [
      {
        question: 'Does rotating an image crop off the sides?',
        answer: 'No. Rotating by 90°, 180°, or 270° automatically swaps or maintains the canvas bounds so zero pixels are lost.',
      },
      {
        question: 'Why does a photo look upright on my phone but sideways in an application form?',
        answer: 'Phones often store sideways pixel data plus an EXIF tag. Re-saving through Rotate Image aligns the physical pixels cleanly.',
      },
      {
        question: 'Can I rotate PNGs with transparent backgrounds?',
        answer: 'Yes, transparency is preserved completely.',
      },
      {
        question: 'Can I rotate multiple photos and export them together?',
        answer: 'Yes. Select multiple images, apply clockwise, counter-clockwise, or 180-degree rotation, and download individual files or a bundled ZIP archive.',
      },
    ],
  },
  'flip-image': {
    heroTag: 'Mirror Tool · Batch ZIP Support',
    heroBenefits: [
      { title: 'H & V Mirror', subtitle: 'Horizontal or vertical' },
      { title: 'Batch Ready', subtitle: 'Flip multiple + ZIP' },
      { title: 'Zero Server', subtitle: 'Canvas local speed' },
    ],
    sampleImage: '/assets/samples/sample-architectural-facade.jpg',
    sampleCaption: 'Architectural Facade (Horizontal Mirror)',
    preview: {
      title: 'Mirror Settings',
      controlLabel: 'Direction',
      controlValue: 'Horizontal / Vertical',
      secondaryLabel: 'Batch Export',
      secondaryValue: 'ZIP Archive Ready',
      progressPercent: 88,
      ctaLabel: 'Flip Your Images',
    },
    tips: [
      {
        label: 'Fix Backwards Front-Camera Selfies',
        detail: 'Horizontal flip immediately restores readable t-shirts, signs, and natural facial framing from webcam captures.',
      },
      {
        label: 'Batch Flip & Download One ZIP',
        detail: 'Drop a group of photos together and use Download All as ZIP for fast bulk saving.',
      },
      {
        label: 'Combine Horizontal + Vertical for 180° Inversion',
        detail: 'Toggling both axes mirrors horizontally and flips vertically in one operation.',
      },
      {
        label: 'Check Text Direction Before Saving',
        detail: 'Remember that flipping photos with street signs or brand labels horizontally will reverse readable text.',
      },
    ],
    useCases: [
      { icon: 'camera', label: 'Webcam Selfies' },
      { icon: 'layers', label: 'UI Asset Sets' },
      { icon: 'share', label: 'Product Angles' },
      { icon: 'file', label: 'Batch Mirrors' },
    ],
    limitations: [
      'Flipping alters text readability left-to-right when labels appear in frame.',
      'Re-encoding lossy JPEGs creates one standard output pass; PNGs stay crisp.',
      'Large batches of 20+ full camera RAW/JPEG files depend on available browser tab RAM.',
      'Supports JPG, PNG, WebP, and BMP up to 50 MB each.',
    ],
    quickFixes: [
      {
        symptom: 'Image is rotated 90° instead of mirrored?',
        solution: 'Turn it cleanly by 90° steps in Rotate Image.',
        linkSlug: 'rotate-image',
        linkText: 'Open Rotate Image',
      },
      {
        symptom: 'Need both 90° rotation and mirror?',
        solution: 'Use Rotate & Flip Image to apply both together.',
        linkSlug: 'rotate-flip-image',
        linkText: 'Open Rotate & Flip',
      },
    ],
    methodologyFallback: {
      heading: 'How Batch Canvas Mirroring & ZIP Export Work',
      intro: 'Each image renders through a negative Canvas scale transform (-1) and optionally packs directly into a client-side JSZip archive.',
      cards: [
        {
          title: 'Negative Axis Scaling',
          body: 'ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1) reverses pixel coordinates cleanly without cropping.',
        },
        {
          title: 'Collision-Safe ZIP Filenames',
          body: 'Duplicate names are auto-numbered inside the generated ZIP so batch outputs never overwrite one another.',
        },
      ],
      privacyNote: 'All image pixels and ZIP archives stay 100% inside local browser memory.',
    },
    faqs: [
      {
        question: 'Can I flip multiple images at once?',
        answer: 'Yes. Select multiple JPG, PNG, WebP, or BMP files together and download all flipped images in a single ZIP archive.',
      },
      {
        question: 'Does flipping reduce image pixel dimensions?',
        answer: 'No. Output width and height remain identical to the input file.',
      },
      {
        question: 'When should I use horizontal flip?',
        answer: 'Horizontal mirroring fixes reversed front-camera selfies, mirrors directional arrows, or balances layout composition.',
      },
      {
        question: 'Is transparency preserved on flipped PNGs?',
        answer: 'Yes, transparent regions transfer cleanly.',
      },
    ],
  },
  'image-metadata-viewer': {
    heroTag: 'File & Bitmap Inspector · Local Browser APIs',
    heroBenefits: [
      { title: 'Dimensions & Ratio', subtitle: 'Pixels, MP, orientation' },
      { title: 'File Attributes', subtitle: 'Exact bytes, MIME, modified' },
      { title: 'Color Depth', subtitle: '24-bit sRGB / 32-bit RGBA' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Inspect Dimensions, Megapixels, Aspect Ratio & File Properties',
    preview: {
      title: 'Property Inspector',
      controlLabel: 'Read Fields',
      controlValue: 'Pixels · MP · Ratio',
      secondaryLabel: 'File Details',
      secondaryValue: 'Bytes · MIME · Depth',
      progressPercent: 95,
      ctaLabel: 'View Image Properties',
    },
    tips: [
      {
        label: 'Verify Pixel Dimensions Before Uploading',
        detail: 'Check exact natural width and height plus total megapixels before submitting images to CMS platforms or forms.',
      },
      {
        label: 'Inspect Exact Byte Weight & MIME Type',
        detail: 'Confirm both formatted KB/MB weight and exact byte count alongside the file’s MIME media type and last-modified date.',
      },
      {
        label: 'Check Aspect Ratio & Orientation Quickly',
        detail: 'See whether an asset is Landscape, Portrait, or Square along with its simplified integer aspect ratio.',
      },
      {
        label: 'Review Estimated Color Depth',
        detail: 'View estimated color depth (24-bit sRGB for JPEG or 32-bit RGBA for alpha-capable formats) right inside your browser.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Portal Prep' },
      { icon: 'globe', label: 'Web Asset QA' },
      { icon: 'camera', label: 'Photo Audits' },
      { icon: 'layers', label: 'Design Specs' },
    ],
    limitations: [
      'Reads browser-accessible bitmap and File properties only; it does not extract camera EXIF shooting tags (such as ISO, shutter speed, or GPS coordinates).',
      'Inspects image properties in read-only mode without modifying or stripping data from the source file.',
      'Estimated color depth reflects standard browser decoding profiles (24-bit sRGB vs. 32-bit RGBA) rather than custom ICC color profiles.',
      'Max 50 MB image input.',
    ],
    quickFixes: [
      {
        symptom: 'Need physical print dimensions in inches and cm?',
        solution: 'Check 300, 150, and 72 DPI print sizes in Image DPI Checker.',
        linkSlug: 'image-dpi-checker',
        linkText: 'Open DPI Checker',
      },
      {
        symptom: 'Need to check alpha background transparency?',
        solution: 'Test PNG, WebP, SVG, and GIF alpha pixels in Transparent Background Checker.',
        linkSlug: 'transparent-background-checker',
        linkText: 'Check Transparency',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser Image Property Inspection Works',
      intro: 'Tooleora reads intrinsic image dimensions from browser Image decoding and file attributes from the local File API.',
      cards: [
        {
          title: 'Intrinsic Pixel & Ratio Check',
          body: 'Extracts naturalWidth, naturalHeight, total megapixels, orientation, and the GCD-simplified aspect ratio locally.',
        },
        {
          title: 'File & Format Details',
          body: 'Reads exact byte count, MIME media type, estimated bit depth, and last-modified timestamp with one-click Copy Data.',
        },
      ],
      privacyNote: 'Images stay inside your browser tab while properties are inspected locally.',
    },
    faqs: [
      {
        question: 'Does this viewer show GPS coordinates or camera EXIF tags?',
        answer: 'No. It displays file and bitmap properties readable directly by browser APIs—pixel dimensions, megapixels, aspect ratio, orientation, exact byte size, MIME type, estimated color depth, and modified date—without extracting camera EXIF or GPS tags.',
      },
      {
        question: 'Does inspecting properties edit or strip metadata from my file?',
        answer: 'No. The viewer is strictly read-only and leaves your original file untouched.',
      },
      {
        question: 'Which image formats can I inspect?',
        answer: 'You can inspect JPG, PNG, WebP, GIF, BMP, and SVG files up to 50 MB.',
      },
      {
        question: 'Can I copy the property summary?',
        answer: 'Yes. Use the Copy Data button to copy the formatted property table to your clipboard.',
      },
    ],
  },
  'passport-photo-resizer': {
    heroTag: 'ID Dimension Cropper · Global Size Presets',
    heroBenefits: [
      { title: 'Exact Pixel Specs', subtitle: 'US 600×600, UK, EU, IN' },
      { title: 'Live Head Framing', subtitle: 'Pan & zoom crop control' },
      { title: 'Local Processing', subtitle: 'ID photos stay on device' },
    ],
    sampleImage: '/assets/samples/sample-studio-portrait.jpg',
    sampleCaption: 'Front-Facing Studio Portrait (Centered Framing)',
    preview: {
      title: 'Passport Frame',
      controlLabel: 'Preset Output',
      controlValue: '600 × 600 px (2×2 in)',
      secondaryLabel: 'Scale Reference',
      secondaryValue: '300 PPI Print Basis',
      progressPercent: 90,
      ctaLabel: 'Resize ID Photo',
    },
    tips: [
      {
        label: 'Start With Clean Lighting & Neutral Backdrop',
        detail: 'Shoot against an even off-white/light wall with no harsh shadows across the face or background before cropping.',
      },
      {
        label: 'Understand Pixel vs. DPI Rules',
        detail: 'Resizing alone does not guarantee acceptance by an issuing portal—verify exact head-height ratio, background shade, and file KB limit on your authority guidelines.',
      },
      {
        label: 'Pick Your Target Country Preset',
        detail: 'Switch cleanly between US 2×2 inch (600×600 px), India 35×45 mm / 2×2 in, UK/EU 35×45 mm (413×531 px at 300 PPI), or enter custom millimeter/pixel dimensions.',
      },
      {
        label: 'Shrink KB Weight If Portal Caps Size',
        detail: 'If your finished portrait exceeds a 50 KB or 200 KB form limit, adjust quality or run Photo Size Reducer.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Passport Renewals' },
      { icon: 'graduation', label: 'Exam Portals' },
      { icon: 'globe', label: 'Visa Applications' },
      { icon: 'printer', label: 'Print Sheet Prep' },
    ],
    limitations: [
      'Resizing alone does not guarantee acceptance; portals inspect background color, expression, glasses, shadows, and file size independently.',
      'Does not alter backgrounds or perform biometric compliance scoring.',
      'Output embeds pixel width/height calculated for standard 300 PPI print equivalents; check if your portal specifically reads JPEG JFIF DPI header bytes.',
      'Max input size is 50 MB.',
    ],
    quickFixes: [
      {
        symptom: 'Portal requires under 50 KB or 20 KB?',
        solution: 'Keep exact pixels or slightly adjust quality in Photo Size Reducer.',
        linkSlug: 'photo-size-reducer',
        linkText: 'Hit Exact KB Cap',
      },
      {
        symptom: 'Want to check print PPI vs pixel size?',
        solution: 'Verify pixel-to-print ratios in Image DPI Checker.',
        linkSlug: 'image-dpi-checker',
        linkText: 'Check Print PPI',
      },
    ],
    methodologyFallback: {
      heading: 'How Pixel Dimensions Relate to Physical Passport Print Sizes',
      intro: 'Digital ID portals validate pixel dimensions (width × height) and byte caps, while print dimensions equal pixels divided by 300 PPI.',
      cards: [
        {
          title: 'Pixel dimensions vs. DPI metadata',
          body: 'A 2 × 2 inch US photo at 300 PPI equals 600 × 600 pixels; a 35 × 45 mm EU/UK/Schengen format at 300 PPI equals 413 × 531 pixels.',
        },
        {
          title: 'Local Privacy for Sensitive IDs',
          body: 'Your portrait crops and resizes completely inside your browser without uploading personal biometric photos.',
        },
      ],
      privacyNote: 'Resizing runs strictly inside your browser tab; verify your issuing authority’s current rules before submission.',
    },
    faqs: [
      {
        question: 'Does resizing a passport photo guarantee portal acceptance?',
        answer: 'No. Resizing alone does not guarantee acceptance—passport agencies also check background tone, lighting, shadows, head proportion, expression, and file size caps.',
      },
      {
        question: 'Does the exported file write embedded EXIF DPI metadata?',
        answer: 'Browser canvas export sets the exact pixel dimensions matching 300 PPI print ratios (such as 600×600 px for 2×2 in and 413×531 px for 35×45 mm) without adding custom JFIF/EXIF DPI headers.',
      },
      {
        question: 'What pixel presets are included?',
        answer: 'Presets include 600×600 px (US Square / 2×2 in), 413×531 px (35×45 mm print ratio for UK/EU/Australia), 590×826 px (Canada 50×70 mm print ratio), and 390×567 px.',
      },
      {
        question: 'What if my portal also requires a strict kilobyte limit?',
        answer: 'After sizing your portrait dimensions here, you can reduce the exported JPEG under 20 KB, 50 KB, or 100 KB with Photo Size Reducer.',
      },
    ],
  },
  'photo-size-reducer': {
    heroTag: 'Strict KB Capper · Iterative Binary Search',
    heroBenefits: [
      { title: 'Exact KB Presets', subtitle: '20, 50, 100, 200, 500 KB' },
      { title: 'Smart Step-Down', subtitle: 'Quality + scale fallback' },
      { title: 'Honest Check', subtitle: 'Verifies final Blob bytes' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: '1.1 MB Coastal Photo -> Strictly <= 50 KB',
    preview: {
      title: 'KB Target Engine',
      controlLabel: 'Target Ceiling',
      controlValue: '20 · 50 · 100 · 200 KB',
      secondaryLabel: 'Verification',
      secondaryValue: 'finalSize <= maxBytes',
      progressPercent: 60,
      ctaLabel: 'Reduce Photo to KB',
    },
    tips: [
      {
        label: 'Use Presets for Exam & Government Portals',
        detail: 'Pick 20 KB, 50 KB, 100 KB, 200 KB, or 500 KB in one click—or type any custom kilobyte limit.',
      },
      {
        label: 'Allow Auto-Downscale for Tiny Caps',
        detail: 'Fitting a 12-megapixel photo below 20 KB or 50 KB by quality alone is often mathematically impossible; gradual dimension scaling lets the engine hit tight limits cleanly.',
      },
      {
        label: 'Expect Honest Best-Effort Warnings',
        detail: 'If an extremely tiny KB target cannot be met cleanly without breaking readability, Tooleora verifies the output Blob and alerts you transparently.',
      },
      {
        label: 'JPG Reaches Tighter Limits Than PNG',
        detail: 'Transparent or screenshot PNGs should export as JPG/WebP when hitting strict kilobyte caps.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Exam Applications' },
      { icon: 'file', label: 'Job & Gov Forms' },
      { icon: 'camera', label: 'Signature Scans' },
      { icon: 'mail', label: 'Strict Portals' },
    ],
    limitations: [
      'Very small limits (like 5 KB or 10 KB on dense 4K photography) may require aggressive dimension reduction.',
      'Outputs solid JPEG/WebP when hitting aggressive byte caps, flattening PNG transparency.',
      'Validates files up to 50 MB inside local browser memory.',
      'Single image per pass for precise multi-iteration convergence.',
    ],
    quickFixes: [
      {
        symptom: 'Got a Target Size Not Fully Achieved notice?',
        solution: 'Crop extra background margins first in Crop Image or enter a slightly higher target limit.',
        linkSlug: 'crop-image',
        linkText: 'Trim Margins First',
      },
      {
        symptom: 'Need manual 10%–100% quality control without KB target?',
        solution: 'Use Image Compressor for open quality-slider tuning.',
        linkSlug: 'image-compressor',
        linkText: 'Open Image Compressor',
      },
    ],
    methodologyFallback: {
      heading: 'How Target File-Size Adjustment Works',
      intro: 'Instead of guessing one quality percentage, the tool tests JPEG and WebP quality steps in your browser and reduces dimensions proportionally only if needed.',
      cards: [
        {
          title: 'Step-by-Step Quality Search',
          body: 'Tests JPEG/WebP encoding steps to find the highest clarity setting that stays safely below your target KB ceiling.',
        },
        {
          title: 'Strict File-Size Check',
          body: 'Every candidate export is measured directly against your KB ceiling before confirming the target has been reached.',
        },
      ],
      privacyNote: 'All compression steps run privately inside your browser tab.',
    },
    faqs: [
      {
        question: 'How does Photo Size Reducer reach strict limits like 20 KB or 50 KB?',
        answer: 'It tests lower JPEG quality steps at full resolution first, then scales pixel dimensions down when needed until the exported file fits under your target cap.',
      },
      {
        question: 'Why can very small limits cause blurriness or a warning?',
        answer: 'Detailed high-resolution photos sometimes cannot fit under tiny caps like 15 KB or 20 KB without visible JPEG compression artifacts or reduced dimensions; if the target is unreachable, Tooleora shows a clear best-effort warning.',
      },
      {
        question: 'Should I use Photo Size Reducer or Image Compressor?',
        answer: 'Use Photo Size Reducer when a portal enforces a maximum KB size (like 50 KB or 100 KB). Use Image Compressor when you want to tune quality manually while keeping original pixel dimensions.',
      },
      {
        question: 'Can I set a custom KB limit instead of using the presets?',
        answer: 'Yes. Besides 20 KB, 50 KB, 100 KB, 200 KB, and 500 KB presets, you can type any custom target from 5 to 10,000 KB.',
      },
    ],
  },
  'bmp-to-jpg': {
    heroTag: 'Legacy Bitmap Converter · Rapid Compression',
    heroBenefits: [
      { title: 'Huge Byte Drop', subtitle: '90%+ lighter than BMP' },
      { title: 'Batch Convert', subtitle: 'Multiple .bmp at once' },
      { title: 'Local Canvas', subtitle: 'Zero server transfer' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'Uncompressed .BMP Bitmap -> Compact .JPG',
    preview: {
      title: 'Bitmap Conversion',
      controlLabel: 'Target Format',
      controlValue: 'JPEG (.jpg)',
      secondaryLabel: 'Typical Reduction',
      secondaryValue: 'Uncompressed -> Compact',
      progressPercent: 92,
      ctaLabel: 'Convert BMP to JPG',
    },
    tips: [
      {
        label: 'Shrink Multi-Megabyte Windows Bitmaps',
        detail: 'Raw 24-bit BMP files store zero compression; converting to JPG routinely cuts 10 MB bitmaps down below 500 KB.',
      },
      {
        label: 'Ideal for Scanner & CAD Exports',
        detail: 'Legacy engineering software and flat-bed scanners that emit .bmp convert immediately into web-friendly .jpg.',
      },
      {
        label: 'Fast Single-File Conversion',
        detail: 'Drop a .bmp file into the converter to decode the uncompressed pixel grid and encode a high-clarity 90% JPEG right away.',
      },
      {
        label: 'Switch to PNG If Line Art Must Stay Lossless',
        detail: 'Convert the resulting file or run graphics through JPG to PNG if downstream workflows need lossless frames.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Legacy Software' },
      { icon: 'printer', label: 'Scanner Exports' },
      { icon: 'mail', label: 'Email Ready' },
      { icon: 'globe', label: 'Web Uploads' },
    ],
    limitations: [
      'JPG applies lossy compression, so sharp single-pixel CAD drawings may show subtle edge softness.',
      'Does not support rare OS/2 or proprietary 16-bit RLE BMP variants outside browser decoder support.',
      'Original BMP file remains unchanged on disk.',
      'Maximum file size is 50 MB.',
    ],
    quickFixes: [
      {
        symptom: 'Need even smaller size for forms?',
        solution: 'Compress converted JPGs further in Photo Size Reducer.',
        linkSlug: 'photo-size-reducer',
        linkText: 'Reduce to KB Cap',
      },
      {
        symptom: 'Want a printable document instead?',
        solution: 'Pack converted JPGs directly into JPG to PDF Converter.',
        linkSlug: 'jpg-to-pdf',
        linkText: 'Convert to PDF',
      },
    ],
    methodologyFallback: {
      heading: 'Why BMP Files Shrink Dramatically When Converted to JPG',
      intro: 'BMP stores raw uncompressed RGB values for every single pixel, whereas JPEG encodes frequency blocks efficiently.',
      cards: [
        {
          title: 'Raw Uncompressed Input',
          body: 'A 1920×1080 24-bit BMP consumes roughly 6.2 MB on disk regardless of visual simplicity.',
        },
        {
          title: 'Browser Canvas JPEG Export',
          body: 'Encoding to standard JPEG slashes storage size while retaining full visual clarity for photos and scans.',
        },
      ],
      privacyNote: 'Bitmaps decode and convert locally in browser RAM without uploading large raw files.',
    },
    faqs: [
      {
        question: 'Why are BMP files so much larger than JPGs?',
        answer: 'Standard BMP files store uncompressed raw pixel color values, whereas JPEG compresses redundant visual detail cleanly.',
      },
      {
        question: 'Does converting BMP to JPG change pixel dimensions?',
        answer: 'No. Width and height stay identical while byte size drops sharply.',
      },
      {
        question: 'What JPEG quality setting is used?',
        answer: 'The converter encodes at 90% JPEG quality (and lets you adjust quality) over a clean white canvas.',
      },
      {
        question: 'Why are original BMP files so much larger than JPGs?',
        answer: 'Standard BMP bitmaps store raw uncompressed pixel grids, whereas JPEG uses perceptual compression to shrink photo file size dramatically for email and web uploads.',
      },
    ],
  },
  'transparent-background-checker': {
    heroTag: 'Alpha Channel Inspector · Backdrop Test',
    heroBenefits: [
      { title: 'True Alpha Test', subtitle: 'Separates white vs clear' },
      { title: 'Live Grid Switch', subtitle: 'Checker, White, Black, Blue' },
      { title: 'Pixel Coverage', subtitle: 'Counts transparent %' },
    ],
    sampleImage: '/assets/samples/sample-product-watch.jpg',
    sampleCaption: 'Inspect Alpha Pixel Ratio Against Multi-Tone Backdrops',
    preview: {
      title: 'Backdrop Tester',
      controlLabel: 'Test Surfaces',
      controlValue: 'Checker · Dark · Light',
      secondaryLabel: 'Alpha Metric',
      secondaryValue: 'Transparent % Readout',
      progressPercent: 100,
      ctaLabel: 'Inspect Transparency',
    },
    tips: [
      {
        label: 'Spot Fake Checkerboard Images Instantly',
        detail: 'Many internet "transparent PNGs" actually have gray-and-white squares baked into solid pixels; switch to Dark Black mode to catch fakes immediately.',
      },
      {
        label: 'Test Logos Against Dark & Bright Themes',
        detail: 'Toggle between Dark, Light, and Accent swatches to spot ugly white halos around anti-aliased edges.',
      },
      {
        label: 'Read Exact Transparent Pixel Ratio',
        detail: 'Inspect what percentage of pixels actually carry alpha < 255.',
      },
      {
        label: 'Supported Alpha Formats',
        detail: 'Test PNG, WebP, SVG, and transparent GIF graphics cleanly.',
      },
    ],
    useCases: [
      { icon: 'layers', label: 'Brand Logos' },
      { icon: 'palette', label: 'Sticker Cutouts' },
      { icon: 'globe', label: 'UI Icons' },
      { icon: 'file', label: 'Slide Assets' },
    ],
    limitations: [
      'Inspects existing alpha channels without automatically erasing backgrounds.',
      'JPG files have no alpha channel support and always test at 0% transparency.',
      'Max file size is 50 MB.',
      'Processes one asset at a time for detailed edge inspection.',
    ],
    quickFixes: [
      {
        symptom: 'Transparent PNG is too heavy for web?',
        solution: 'Keep full alpha while slashing bytes via PNG to WebP.',
        linkSlug: 'png-to-webp',
        linkText: 'Convert PNG to WebP',
      },
      {
        symptom: 'Need alpha removed onto solid white?',
        solution: 'Flatten transparent backgrounds cleanly using PNG to JPG.',
        linkSlug: 'png-to-jpg',
        linkText: 'Flatten to JPG',
      },
    ],
    methodologyFallback: {
      heading: 'How Pixel-Level Alpha Channel Inspection Works',
      intro: 'Canvas ImageData reads every pixel’s 4th RGBA byte (alpha 0–255) to verify true transparency.',
      cards: [
        {
          title: 'RGBA Alpha Scan',
          body: 'Reads ctx.getImageData() across the image to measure fully transparent (0), semi-transparent (1–254), and opaque (255) pixels.',
        },
        {
          title: 'Multi-Surface Preview',
          body: 'Renders the asset live over checkerboard, #FFFFFF, #111111, and #0866FF surfaces so hidden fringe halos stand out.',
        },
      ],
      privacyNote: 'Graphics stay inside your browser memory throughout alpha scanning.',
    },
    faqs: [
      {
        question: 'How do I tell if a PNG actually has a transparent background?',
        answer: 'Drop the PNG into Transparent Background Checker and toggle between Black, Blue, and Checkerboard surfaces—real transparent areas shift color smoothly while fake checkerboards stay frozen.',
      },
      {
        question: 'Why does my logo show a faint white halo on dark mode?',
        answer: 'Semi-transparent anti-aliased edge pixels mixed with light mattes reveal halos against dark backgrounds—testing dark surfaces catches this before publishing.',
      },
      {
        question: 'Does this tool remove solid backgrounds?',
        answer: 'No. It inspects and verifies existing alpha transparency in PNG, WebP, SVG, and GIF files.',
      },
      {
        question: 'Can I test transparent WebP assets here?',
        answer: 'Yes, WebP alpha channels are inspected pixel-by-pixel just like PNGs.',
      },
    ],
  },
  'aspect-ratio-calculator': {
    heroTag: 'Proportion Math · Exact GCD Scaling',
    heroBenefits: [
      { title: 'Auto GCD Ratio', subtitle: 'Reduces 1920×1080 to 16:9' },
      { title: 'Missing Side Solve', subtitle: 'Lock ratio, calc width/height' },
      { title: 'Standard Presets', subtitle: '16:9, 4:3, 21:9, 1:1, 9:16' },
    ],
    sampleImage: '/assets/samples/sample-botanical-cafe.jpg',
    sampleCaption: 'Proportion Grid (16:9 · 4:3 · 1:1 · 9:16)',
    preview: {
      title: 'Ratio Solver',
      controlLabel: 'Example Input',
      controlValue: '1920 × 1080 px',
      secondaryLabel: 'Simplified GCD',
      secondaryValue: '16 : 9 (1.78:1)',
      progressPercent: 100,
      ctaLabel: 'Open Ratio Calculator',
    },
    tips: [
      {
        label: 'Find Exact Missing Dimension Before Exporting',
        detail: 'Enter a target ratio like 16:9 or 4:5 and type your known width to compute the distortion-free height immediately.',
      },
      {
        label: 'Verify Non-Standard Screen Resolutions',
        detail: 'Paste odd pixel dimensions like 1440×900 or 3840×1600 to get exact simplified GCD integers.',
      },
      {
        label: 'Compare Print & Video Standards',
        detail: 'Tap presets for YouTube (16:9), Reels/Shorts (9:16), Instagram Square (1:1), or Ultrawide (21:9).',
      },
      {
        label: 'Apply Exact Numbers in Crop or Resize',
        detail: 'Copy calculated pixel pairs straight into Image Resizer or Crop Image.',
      },
    ],
    useCases: [
      { icon: 'globe', label: 'Responsive CSS' },
      { icon: 'camera', label: 'Video Framing' },
      { icon: 'printer', label: 'Print Layouts' },
      { icon: 'share', label: 'Social Feeds' },
    ],
    limitations: [
      'Mathematical scaling solver only—upload files in Image Resizer or Crop Image to modify actual image pixels.',
      'Fractional target heights round to integer CSS/raster pixels.',
      'Near-standard camera ratios (like 1366×768) reduce mathematically by small GCDs rather than rounding to 16:9.',
      'Runs purely with local arithmetic.',
    ],
    quickFixes: [
      {
        symptom: 'Ready to crop an image to your ratio?',
        solution: 'Apply preset framing visually inside Crop Image.',
        linkSlug: 'crop-image',
        linkText: 'Open Crop Image',
      },
      {
        symptom: 'Want to scale an actual image to calculated pixels?',
        solution: 'Enter your calculated width and height inside Image Resizer.',
        linkSlug: 'image-resizer',
        linkText: 'Open Image Resizer',
      },
    ],
    methodologyFallback: {
      heading: 'How Euclidean GCD Aspect Ratio Simplification Works',
      intro: 'The greatest common divisor of width and height reduces large pixel dimensions to their cleanest integer ratio.',
      cards: [
        {
          title: 'Simplified Ratio Reduction',
          body: 'Divide both W and H by gcd(W, H)—for example, gcd(1920, 1080) = 120 gives exactly 16:9.',
        },
        {
          title: 'Proportional Cross-Multiplication',
          body: 'Target Height = round(Target Width × Original Height / Original Width) keeps proportions faithful without stretching.',
        },
      ],
      privacyNote: 'Pure client-side JavaScript arithmetic; zero external calls.',
    },
    faqs: [
      {
        question: 'How do I calculate missing width or height from an aspect ratio?',
        answer: 'Select a ratio preset like 16:9 or 4:3 (or enter custom ratio numbers), choose whether to enter Width or Height, and the matching pixel dimension updates automatically.',
      },
      {
        question: 'How does Find Aspect Ratio from Pixels work?',
        answer: 'It divides your pixel width and height by their Greatest Common Divisor (GCD) to show the simplified ratio (such as 16:9 for 1920×1080) alongside the decimal X:1 value.',
      },
      {
        question: 'Does Aspect Ratio Calculator resize my image files?',
        answer: 'No. It calculates exact proportional dimensions and simplified ratios that you can copy into Image Resizer or Crop Image.',
      },
      {
        question: 'Which ratio presets are built in?',
        answer: 'You can switch between 16:9 (Widescreen), 9:16 (Vertical Reels/Shorts), 4:3 (Classic), 1:1 (Square), 21:9 (Ultrawide), and 3:2 (35mm Classic).',
      },
    ],
  },
  'image-dpi-checker': {
    heroTag: 'Print Size Calculator · Pixels ÷ DPI',
    heroBenefits: [
      { title: '300 / 150 / 72 DPI', subtitle: 'Physical print sizes' },
      { title: 'Inches & Centimeters', subtitle: 'Side-by-side table' },
      { title: 'Browser Local', subtitle: 'Read-only pixel check' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Pixel Resolution -> Physical Print Inches & cm',
    preview: {
      title: 'Print Size Table',
      controlLabel: 'Standard DPI',
      controlValue: '300 · 150 · 72 DPI',
      secondaryLabel: 'Physical Units',
      secondaryValue: 'Inches & Centimeters',
      progressPercent: 95,
      ctaLabel: 'Check Print Size',
    },
    tips: [
      {
        label: 'Focus on Total Pixel Count for Print Quality',
        detail: 'A 3000×2400 px image prints cleanly at 10×8 inches (300 DPI) because print sharpness depends on total available pixels.',
      },
      {
        label: 'Match DPI to Viewing Distance',
        detail: 'Use 300 DPI for handheld photo albums and flyers, 150 DPI for wall posters, and 72 DPI for screen previews.',
      },
      {
        label: 'Compare Both Inches and Centimeters',
        detail: 'Check exact width and height across both measurement units before sending artwork to a print shop.',
      },
      {
        label: 'Start From High-Resolution Originals',
        detail: 'Upscaling a small web thumbnail does not create fine detail for large physical prints.',
      },
    ],
    useCases: [
      { icon: 'printer', label: 'Photo Lab Prints' },
      { icon: 'file', label: 'Brochures & Flyers' },
      { icon: 'camera', label: 'Wall Posters' },
      { icon: 'graduation', label: 'Thesis Figures' },
    ],
    limitations: [
      'Calculates physical print dimensions directly from pixel width and height (Pixels ÷ DPI); it does not read or modify embedded EXIF/JFIF DPI header tags.',
      'True perceived print sharpness also depends on camera focus, motion blur, and prior JPEG compression.',
      'Does not resample, resize, or edit the uploaded file.',
      'Max file upload is 50 MB.',
    ],
    quickFixes: [
      {
        symptom: 'Want exact MIME type, bytes, and modified date too?',
        solution: 'Inspect full browser file properties in Image Metadata Viewer.',
        linkSlug: 'image-metadata-viewer',
        linkText: 'Inspect Properties',
      },
      {
        symptom: 'Need portrait dimensions for ID or passport templates?',
        solution: 'Crop portrait pixel presets in Passport Photo Resizer.',
        linkSlug: 'passport-photo-resizer',
        linkText: 'Open Passport Resizer',
      },
    ],
    methodologyFallback: {
      heading: 'How Pixel Dimensions Translate to Physical Print Inches & cm',
      intro: 'Physical print width and height equal pixel dimensions divided by target print density (Inches = Pixels ÷ DPI, cm = Inches × 2.54).',
      cards: [
        {
          title: '300, 150 & 72 DPI Benchmarks',
          body: 'Compares high-quality photo printing (300 DPI), poster printing (150 DPI), and screen resolution (72 DPI) in one table.',
        },
        {
          title: 'Direct Pixel-Based Math',
          body: 'Calculates accurate physical bounds straight from naturalWidth × naturalHeight in browser memory.',
        },
      ],
      privacyNote: 'Images are evaluated locally in browser memory without sending files to external servers.',
    },
    faqs: [
      {
        question: 'Does this tool read embedded DPI metadata from image headers?',
        answer: 'No. It inspects your image’s actual pixel dimensions, megapixels, aspect ratio, and file size, then calculates physical print sizes in inches and centimeters at 300, 150, and 72 DPI.',
      },
      {
        question: 'How many pixels do I need for a crisp 4×6 inch photo print?',
        answer: 'At 300 DPI, a 4×6 inch print uses 1200 × 1800 pixels (about 2.16 megapixels).',
      },
      {
        question: 'What DPI should posters or banners use?',
        answer: 'Large wall posters viewed from a few feet away typically print well at 150 DPI, whereas handheld photos and brochures benefit from 300 DPI.',
      },
      {
        question: 'Does checking print dimensions change or edit my file?',
        answer: 'No. Your original file is measured read-only inside your browser without altering pixels or headers.',
      },
    ],
  },

  // ---------------- PDF TOOLS (7) ----------------
  'jpg-to-pdf': {
    heroTag: 'Document Builder · JPG Photos to PDF',
    heroBenefits: [
      { title: 'Multi-JPG Order', subtitle: 'Arrange page sequence' },
      { title: 'Paper Presets', subtitle: 'A4 or US Letter' },
      { title: 'Browser Built', subtitle: 'Local PDF 1.4 output' },
    ],
    preview: {
      title: 'PDF Page Setup',
      controlLabel: 'Page Format',
      controlValue: 'A4 · US Letter',
      secondaryLabel: 'Margins & Layout',
      secondaryValue: '0–20 mm · Portrait/Land.',
      progressPercent: 84,
      ctaLabel: 'Create JPG PDF',
    },
    tips: [
      {
        label: 'Compile Scanned Forms & Receipts in Sequence',
        detail: 'Add multiple JPG scans, verify page order with Move up and Move down arrows, and keep related paperwork in one file.',
      },
      {
        label: 'Use Standard A4 or US Letter Paper',
        detail: 'Consistent standard page frames give mixed phone photos clean, printable borders.',
      },
      {
        label: 'Fix Sideways Scans Before Conversion',
        detail: 'Phone photos tilted sideways should be turned upright in Rotate Image first—or rotated afterward in Rotate PDF.',
      },
      {
        label: 'Reduce Huge Camera Files First',
        detail: 'Compress multi-megabyte JPGs in Image Compressor beforehand if the final PDF needs to meet portal upload limits.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Assignment Scans' },
      { icon: 'file', label: 'Application Forms' },
      { icon: 'printer', label: 'Printable Packets' },
      { icon: 'mail', label: 'Expense Receipts' },
    ],
    limitations: [
      'Accepts .jpg and .jpeg images exclusively (switch to Image to PDF for mixed PNG or WebP batches).',
      'Embeds each photo onto a standard A4 or US Letter page without running OCR text recognition.',
      'Large batches of high-resolution photos depend on available browser tab memory.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Have PNG screenshots mixed in?',
        solution: 'Combine JPG, PNG, and WebP together cleanly in Image to PDF.',
        linkSlug: 'image-to-pdf',
        linkText: 'Use Image to PDF',
      },
      {
        symptom: 'Want to rotate a sideways page afterward?',
        solution: 'Correct orientation on individual or all pages in Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser JPG-to-PDF Packaging Works',
      intro: 'Each queued JPEG photo is proportionally scaled inside your chosen A4 or US Letter margin box into a compliant PDF 1.4 container.',
      cards: [
        {
          title: 'Ordered Multi-Page Assembly',
          body: 'Reorder queued photos at any point with Move up and Move down before compiling converted-document.pdf.',
        },
        {
          title: 'Proportional Margin Scaling',
          body: 'Centers photos onto white sheets using 0, 5, 10, or 20 mm margins while keeping aspect ratios intact.',
        },
      ],
      privacyNote: 'PDF generation runs inside local browser memory without uploading photos externally.',
    },
    faqs: [
      {
        question: 'Can I combine multiple JPG files into one PDF?',
        answer: 'Yes. Add one or more JPG or JPEG files, set their sequence with Move up and Move down, and download a single PDF.',
      },
      {
        question: 'Can I adjust margins and orientation?',
        answer: 'Yes. Choose A4 or US Letter paper, Portrait or Landscape orientation, and 0, 5, 10, or 20 mm margins before downloading.',
      },
      {
        question: 'Does JPG to PDF fix sideways phone photos automatically?',
        answer: 'If a photo appears sideways, rotate the image first with Rotate Image or correct pages afterward using Rotate PDF.',
      },
      {
        question: 'Are watermarks added to output PDFs?',
        answer: 'Never. Generated PDFs contain only your selected photos and clean white page borders.',
      },
    ],
  },
  'png-to-pdf': {
    heroTag: 'Document Builder · Crisp PNGs to PDF',
    heroBenefits: [
      { title: 'White Backing', subtitle: 'Clean transparent PNGs' },
      { title: 'Paper & Margins', subtitle: 'A4, Letter, 0–20 mm' },
      { title: 'Browser Built', subtitle: 'Local PDF 1.4 output' },
    ],
    preview: {
      title: 'PNG PDF Setup',
      controlLabel: 'Page Frame',
      controlValue: 'A4 / US Letter',
      secondaryLabel: 'Alpha Handling',
      secondaryValue: '#FFFFFF White Backing',
      progressPercent: 86,
      ctaLabel: 'Create PNG PDF',
    },
    tips: [
      {
        label: 'Best Choice for Interface Screenshots & Diagrams',
        detail: 'Keep dashboard captures, charts, and documentation graphics clear when sharing multi-page handouts.',
      },
      {
        label: 'Match Orientation to Wide Screenshots',
        detail: 'Switch Orientation to Landscape (Horizontal) when compiling wide desktop captures so charts fit comfortably.',
      },
      {
        label: 'Automatic White Backing for Transparent PNGs',
        detail: 'Transparent PNG cutouts and icons composite onto solid #FFFFFF paper instead of showing dark alpha boxes.',
      },
      {
        label: 'Trim Oversized Screenshots Before Packaging',
        detail: 'Compress heavy PNGs beforehand if your final PDF needs to stay under an email attachment limit.',
      },
    ],
    useCases: [
      { icon: 'code', label: 'UI Documentation' },
      { icon: 'file', label: 'Slide Handouts' },
      { icon: 'graduation', label: 'Chart Reports' },
      { icon: 'printer', label: 'Print Proofs' },
    ],
    limitations: [
      'Accepts .png files strictly (switch to Image to PDF for mixed JPG, PNG, and WebP batches).',
      'Places each image onto standard A4 or US Letter sheets using 0, 5, 10, or 20 mm margins.',
      'Does not perform OCR text extraction on screenshot content.',
      'Max 50 MB per input PNG.',
    ],
    quickFixes: [
      {
        symptom: 'Generated PDF feels heavier than expected?',
        solution: 'Compress large PNG captures before compiling or convert photos with JPG to PDF.',
        linkSlug: 'image-compressor',
        linkText: 'Compress PNGs First',
      },
      {
        symptom: 'Need to append onto an existing PDF?',
        solution: 'Combine converted-pngs.pdf with other documents in Merge PDF.',
        linkSlug: 'merge-pdf',
        linkText: 'Open Merge PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Clean White-Backed PNG Packaging Works',
      intro: 'Each PNG is composited over a solid white (#FFFFFF) canvas and scaled proportionally onto A4 or US Letter sheets.',
      cards: [
        {
          title: 'Clean Alpha Transparency Backing',
          body: 'Prevents transparent logos, wireframes, and diagrams from rendering with dark boxes in PDF viewers.',
        },
        {
          title: 'Browser Memory Compilation',
          body: 'Assembles queued screenshots sequentially into converted-pngs.pdf directly inside your browser.',
        },
      ],
      privacyNote: 'Screenshots and transparent diagrams are compiled locally in your browser.',
    },
    faqs: [
      {
        question: 'Why convert PNG screenshots into a PDF?',
        answer: 'Packing screenshots into one PDF keeps pages in reading order with consistent A4 or US Letter layout for sharing or printing.',
      },
      {
        question: 'Can transparent PNG backgrounds cause display issues in PDF?',
        answer: 'No. This tool places transparent PNG pixels over a solid white (#FFFFFF) background before placing them on PDF pages.',
      },
      {
        question: 'Should wide desktop screenshots use Portrait or Landscape?',
        answer: 'Landscape (Horizontal) usually fits wide desktop screenshots with less empty space above and below the graphic.',
      },
      {
        question: 'Can I reorder screenshots before exporting the PDF?',
        answer: 'Yes. Use the page-order controls after uploading screenshots so slides, receipts, and UI captures appear in exact reading sequence.',
      },
    ],
  },
  'pdf-metadata-viewer': {
    heroTag: 'Document Inspector · Header & Properties',
    heroBenefits: [
      { title: 'Standard & Info', subtitle: 'Title, Author, Producer' },
      { title: 'Dates & Lock', subtitle: 'Created, Modified, Enc.' },
      { title: 'Read-Only Safe', subtitle: 'Inspects without edits' },
    ],
    preview: {
      title: 'Metadata Fields',
      controlLabel: 'Inspected Tags',
      controlValue: 'Author · Creator · Producer',
      secondaryLabel: 'Dates & Version',
      secondaryValue: 'PDF Standard · Encryption',
      progressPercent: 95,
      ctaLabel: 'Inspect PDF Properties',
    },
    tips: [
      {
        label: 'Check Title & Author Before External Sharing',
        detail: 'Confirm whether an exported resume, manuscript, or proposal embeds old filenames or author names in its Info dictionary.',
      },
      {
        label: 'Interpret "Not embedded" Accurately',
        detail: 'Many PDF exporters omit optional fields such as Title, Author, Subject, or Creator, leaving them empty when inspected.',
      },
      {
        label: 'Verify PDF Standard & Encryption Status',
        detail: 'Confirm the %PDF-x.y version header and whether the file carries encryption flags before archiving.',
      },
      {
        label: 'Switch to Page Counter for Sheet Dimensions',
        detail: 'When you need per-page mm/inch sheet sizes and average KB per page, use PDF Page Counter.',
      },
    ],
    useCases: [
      { icon: 'shield', label: 'Submission Checks' },
      { icon: 'file', label: 'Document Audits' },
      { icon: 'graduation', label: 'Academic Theses' },
      { icon: 'code', label: 'PDF Toolchain QA' },
    ],
    limitations: [
      'Read-only property viewer—does not edit, strip, or overwrite PDF metadata.',
      'Password-protected PDFs with unreadable headers cannot expose locked metadata.',
      'Supports PDF files up to 100 MB in browser memory.',
      'Displays standard PDF Info dictionary properties rather than custom XMP XML trees.',
    ],
    quickFixes: [
      {
        symptom: 'Need page dimensions in mm and inches?',
        solution: 'Inspect per-page sheet dimensions and average KB/page in PDF Page Counter.',
        linkSlug: 'pdf-page-counter',
        linkText: 'Open PDF Page Counter',
      },
      {
        symptom: 'Need to extract specific pages before sharing?',
        solution: 'Pull only required pages into a new file via Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Open Split PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Local PDF Property Inspection Works',
      intro: 'Checks the PDF signature in the file header and reads embedded Info dictionary properties locally in your browser.',
      cards: [
        {
          title: 'Header & Encryption Verification',
          body: 'Detects PDF version numbers and flags whether the file structure reports encryption.',
        },
        {
          title: 'Read-Only Local Parsing',
          body: 'Inspects Title, Author, Subject, Creator, Producer, timestamps, size, and page count without changing the original file.',
        },
      ],
      privacyNote: 'Reads document properties locally inside browser memory without server uploads.',
    },
    faqs: [
      {
        question: 'Why are some metadata fields missing or empty?',
        answer: 'Not every PDF creator writes all metadata fields. If a field such as Title, Author, or Subject was not embedded when exported, it appears as Not embedded or omitted.',
      },
      {
        question: 'Does viewing metadata change the PDF?',
        answer: 'No. Inspection is completely read-only and leaves the original file unchanged.',
      },
      {
        question: 'How is PDF Metadata Viewer different from PDF Page Counter?',
        answer: 'PDF Metadata Viewer inspects Title, Author, Creator, Producer, dates, version, and encryption, whereas PDF Page Counter focuses on page counts, KB per page, and sheet dimensions.',
      },
      {
        question: 'Can password-protected PDFs be inspected?',
        answer: 'Encrypted PDFs that block structure parsing without a password cannot reveal locked internal attributes.',
      },
    ],
  },
  'merge-pdf': {
    heroTag: 'Multi-PDF Combiner · Custom Page Order',
    heroBenefits: [
      { title: 'Sequence Control', subtitle: 'Move up / down ordering' },
      { title: 'Page Count Check', subtitle: 'Per-file & total readout' },
      { title: '100 MB Limit', subtitle: 'Vector text preserved' },
    ],
    preview: {
      title: 'Merge Queue',
      controlLabel: 'Combine Mode',
      controlValue: 'Multi-PDF Sequencer',
      secondaryLabel: 'Max File Size',
      secondaryValue: '100 MB per PDF',
      progressPercent: 85,
      ctaLabel: 'Merge Your PDFs',
    },
    tips: [
      {
        label: 'Verify Page Counts & Sequence Before Merging',
        detail: 'Check each queued file’s page count and order documents cleanly with Move up and Move down arrows first.',
      },
      {
        label: 'Double-Check First and Last Pages After Download',
        detail: 'Open the merged PDF once saved to confirm cover sheets, main sections, and appendices appear in order.',
      },
      {
        label: 'Trim Unneeded Pages Before Combining',
        detail: 'If one document contains extra pages you do not want in the final packet, extract only the needed range in Split PDF first.',
      },
      {
        label: 'Fix Sideways Scans Before Assembly',
        detail: 'Turn sideways scanned sheets upright in Rotate PDF beforehand so every page reads smoothly.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Report Packets' },
      { icon: 'graduation', label: 'Course Submissions' },
      { icon: 'mail', label: 'Client Proposals' },
      { icon: 'printer', label: 'Print Bundles' },
    ],
    limitations: [
      'Requires at least 2 valid PDF files to combine.',
      'Strictly password-encrypted PDFs that fail decoding cannot be copied into a merged document.',
      'Merges complete queued PDFs sequentially; extract sub-ranges first in Split PDF when needed.',
      'Max 100 MB per PDF file within available browser memory.',
    ],
    quickFixes: [
      {
        symptom: 'Only want pages 1–3 from one of the PDFs?',
        solution: 'Extract that section first in Split PDF before adding it to the merge queue.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Pages First',
      },
      {
        symptom: 'Need to add scanned JPG photos too?',
        solution: 'Package JPG scans into a PDF via JPG to PDF Converter, then merge them together.',
        linkSlug: 'jpg-to-pdf',
        linkText: 'Convert JPG to PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Sequential In-Browser PDF Merging Works',
      intro: 'Reads each queued document’s page tree locally and appends every page in your chosen file order into one combined PDF.',
      cards: [
        {
          title: 'Native Vector Text & Fonts',
          body: 'Transfers existing page objects directly without rasterizing crisp typography into blurry images.',
        },
        {
          title: 'Preserves Individual Page Dimensions',
          body: 'Mixed page sizes such as Portrait A4 covers and Landscape charts retain their original proportions.',
        },
      ],
      privacyNote: 'Selected PDFs remain in local browser tab memory without server uploads.',
    },
    faqs: [
      {
        question: 'Does merging PDFs keep original text selectable?',
        answer: 'Yes. Direct page copying preserves native selectable vector text, fonts, and embedded graphics.',
      },
      {
        question: 'Can I merge PDFs with different page sizes like A4 and US Letter?',
        answer: 'Yes. Each page keeps its original width, height, and orientation inside the merged file.',
      },
      {
        question: 'Why does the order matter when merging?',
        answer: 'Pages are appended strictly in the queue order from top to bottom, so arranging documents before merging prevents misplaced covers or appendices.',
      },
      {
        question: 'Does merging change my original PDF files?',
        answer: 'No. Your original files remain untouched while a separate merged PDF downloads.',
      },
    ],
  },
  'split-pdf': {
    heroTag: 'Page Extractor · Ranges & Odd/Even',
    heroBenefits: [
      { title: 'Custom Ranges', subtitle: 'e.g. 4-7 or 1-3, 5' },
      { title: 'Odd / Even Mode', subtitle: 'Alternating sheet extract' },
      { title: 'Non-Destructive', subtitle: 'Source file untouched' },
    ],
    preview: {
      title: 'Page Selector',
      controlLabel: 'Extraction Modes',
      controlValue: 'Custom Range · Odd/Even',
      secondaryLabel: 'Output Type',
      secondaryValue: 'Standalone Extracted PDF',
      progressPercent: 78,
      ctaLabel: 'Extract PDF Pages',
    },
    tips: [
      {
        label: 'Combine Single Pages & Hyphenated Ranges',
        detail: 'Enter expressions like "4-7" or "1-3, 5, 10-12" in Custom Range or Pages to isolate the exact material needed.',
      },
      {
        label: 'Use Odd / Even Mode for Two-Sided Scans',
        detail: 'Switch Extraction Method to Even / Odd Pages when separating front and back scans from a simplex feeder.',
      },
      {
        label: 'Count PDF Positions Rather Than Printed Footers',
        detail: 'Documents with cover pages or Roman numerals offset printed footer numbers, so verify positions from page 1 to N.',
      },
      {
        label: 'Keep Your Original PDF Safe',
        detail: 'Extraction creates a brand-new standalone PDF download without editing or overwriting your original file.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Signed Sections' },
      { icon: 'graduation', label: 'Book Chapters' },
      { icon: 'mail', label: 'Portal Uploads' },
      { icon: 'printer', label: 'Handout Trim' },
    ],
    limitations: [
      'Encrypted PDFs locked against reading cannot be extracted without unlocking first.',
      'Saves selected pages or odd/even pages into a single standalone extracted PDF per download.',
      'Max 100 MB per PDF document in browser memory.',
      'Out-of-range page numbers are flagged with inline validation before download.',
    ],
    quickFixes: [
      {
        symptom: 'Want to combine extracted pages with another document?',
        solution: 'Join extracted sections cleanly inside Merge PDF.',
        linkSlug: 'merge-pdf',
        linkText: 'Open Merge PDF',
      },
      {
        symptom: 'Extracted pages are sideways?',
        solution: 'Rotate selected pages upright in Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser PDF Page Extraction Works',
      intro: 'Parses your custom range or odd/even rule into PDF page positions and copies those exact pages into a new standalone document.',
      cards: [
        {
          title: 'Custom Range & Odd/Even Modes',
          body: 'Handles comma-separated pages, hyphenated spans (e.g. 4-7), and odd-only or even-only selections.',
        },
        {
          title: 'Preserves Original Typography & Images',
          body: 'Copies native PDF page objects cleanly so extracted text stays sharp and selectable.',
        },
      ],
      privacyNote: 'Sensitive contracts and multi-page statements are extracted locally inside your browser.',
    },
    faqs: [
      {
        question: 'Can I extract one page?',
        answer: 'Yes. Select Custom Range or Pages and enter a single page number such as "5" to download a one-page PDF.',
      },
      {
        question: 'Does extracting pages alter my original PDF?',
        answer: 'No. Your source document stays untouched on your device while a separate extracted PDF is created.',
      },
      {
        question: 'Are printed page labels always the same as PDF page positions?',
        answer: 'Not always. Documents with title pages or Roman-numeral front matter may label PDF page 4 as printed page 1, so extraction follows PDF positions 1 through N.',
      },
      {
        question: 'Can I extract only odd or only even pages?',
        answer: 'Yes. Switch Extraction Method to Even / Odd Pages and choose Odd pages only or Even pages only.',
      },
    ],
  },
  'rotate-pdf': {
    heroTag: 'Sheet Orientation · Selective Page Rotation',
    heroBenefits: [
      { title: 'All or Selected', subtitle: 'Rotate all or chosen pages' },
      { title: '90° / 180° / 270°', subtitle: 'Permanent PDF save' },
      { title: 'Vector Safe', subtitle: 'No re-scan or blur' },
    ],
    preview: {
      title: 'Rotation Rule',
      controlLabel: 'Target Pages',
      controlValue: 'All or Specific Pages',
      secondaryLabel: 'Angle Options',
      secondaryValue: '90° CW · 180° · 270° Left',
      progressPercent: 85,
      ctaLabel: 'Rotate PDF Pages',
    },
    tips: [
      {
        label: 'Fix Mixed-Orientation Scans Selectively',
        detail: 'Pick Specific pages only (e.g., "3" or "2, 4-5") to rotate sideways charts upright without disturbing upright pages.',
      },
      {
        label: 'Save Rotation Permanently in the File',
        detail: 'Browser viewer rotate buttons reset once closed; downloading from Rotate PDF writes permanent orientation into the file.',
      },
      {
        label: 'Use 180° Flip for Upside-Down Feeder Scans',
        detail: 'Sheets fed upside down straighten out immediately with a single 180° Flip rotation.',
      },
      {
        label: 'Confirm Page Numbers Before Rotating',
        detail: 'Verify the loaded total page count first so selective page numbers stay within 1 to N.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Sideways Scans' },
      { icon: 'printer', label: 'Landscape Tables' },
      { icon: 'graduation', label: 'Exam Sheets' },
      { icon: 'mail', label: 'Signed Forms' },
    ],
    limitations: [
      'Supports 90° clockwise, 180° flip, and 270° (90° left) orthogonal rotations.',
      'Password-protected PDFs cannot be modified without unlocking first.',
      'Max 100 MB per PDF document.',
      'Updates page rotation metadata without cropping margins or changing paper size.',
    ],
    quickFixes: [
      {
        symptom: 'Need to remove blank pages after rotating?',
        solution: 'Keep only needed pages afterward in Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Needed Pages',
      },
      {
        symptom: 'Rotating a JPG or PNG image instead of a PDF?',
        solution: 'Rotate standalone image files cleanly inside Rotate Image.',
        linkSlug: 'rotate-image',
        linkText: 'Open Rotate Image',
      },
    ],
    methodologyFallback: {
      heading: 'How Permanent PDF Page Rotation Works',
      intro: 'Reads each target page’s existing rotation angle and applies your 90°, 180°, or 270° offset modulo 360°.',
      cards: [
        {
          title: 'All Pages or Specific Pages',
          body: 'Apply uniform correction across the whole packet or fix isolated sideways pages by number or range.',
        },
        {
          title: 'Zero Re-Compression',
          body: 'Vector fonts, signatures, and scanned images stay untouched without lossy re-encoding.',
        },
      ],
      privacyNote: 'Documents rotate locally in browser memory without external file uploads.',
    },
    faqs: [
      {
        question: 'Can I rotate only one page in a PDF?',
        answer: 'Yes. Select Specific pages only and enter that page number (such as "3") or range (such as "3, 5-7") to rotate only those pages.',
      },
      {
        question: 'Why does rotating in a browser viewer not stay saved?',
        answer: 'Most PDF viewers only rotate the temporary screen preview; saving from Rotate PDF updates the file itself so it opens upright everywhere.',
      },
      {
        question: 'Does rotating pages blur text or scans?',
        answer: 'No. Updating page rotation metadata preserves original text crispness and image quality.',
      },
      {
        question: 'What rotation angles are available?',
        answer: 'You can rotate pages 90° Clockwise, 180° Flip (upside down), or 270° (90° Left).',
      },
    ],
  },
  'pdf-page-counter': {
    heroTag: 'Sheet Inspector · Page Count & Dimensions',
    heroBenefits: [
      { title: 'Total Page Count', subtitle: 'Full document tally' },
      { title: 'Weight Per Page', subtitle: 'File size & avg KB/page' },
      { title: 'Sheet Dimensions', subtitle: 'Pages 1–10 in mm & in' },
    ],
    preview: {
      title: 'Page Summary',
      controlLabel: 'Measured Stats',
      controlValue: 'Pages · Avg KB/Page',
      secondaryLabel: 'Dimensions Preview',
      secondaryValue: 'Pages 1–10 (mm, in, pt)',
      progressPercent: 100,
      ctaLabel: 'Count PDF Pages',
    },
    tips: [
      {
        label: 'Check Strict Upload & Print Page Limits Early',
        detail: 'Verify exact total PDF pages before printing packets or uploading forms with strict maximum page rules.',
      },
      {
        label: 'Spot Heavy Files With Average KB per Page',
        detail: 'Compare total file size against average KB per page to see if embedded scans or photos are inflating document weight.',
      },
      {
        label: 'Verify Physical Page Dimensions (mm & in)',
        detail: 'Inspect Page 1 dimensions and the Per-Page Dimensions Preview (first 10 pages) for A4 vs. US Letter consistency.',
      },
      {
        label: 'Remember Printed Sheets Differ From PDF Pages',
        detail: 'Double-sided (duplex) printing or multi-page-per-sheet layouts use fewer physical paper sheets than total PDF pages.',
      },
    ],
    useCases: [
      { icon: 'printer', label: 'Print Estimates' },
      { icon: 'graduation', label: 'Thesis Page Caps' },
      { icon: 'file', label: 'Portal Submissions' },
      { icon: 'calculator', label: 'File Weight Checks' },
    ],
    limitations: [
      'Inspects one PDF file at a time (up to 100 MB) rather than batch folders.',
      'Reports Total Pages for the full document, while the Per-Page Dimensions Preview table lists up to the first 10 pages.',
      'Password-protected PDFs locked against parsing cannot be counted without unlocking first.',
      'Displays page counts and sheet sizes rather than word count or Author/Producer metadata tags.',
    ],
    quickFixes: [
      {
        symptom: 'PDF exceeds a portal page limit?',
        solution: 'Extract only the required pages into a smaller PDF using Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Fewer Pages',
      },
      {
        symptom: 'Need Title, Author, or Producer metadata?',
        solution: 'Inspect embedded document info tags separately inside PDF Metadata Viewer.',
        linkSlug: 'pdf-metadata-viewer',
        linkText: 'Open PDF Metadata Viewer',
      },
    ],
    methodologyFallback: {
      heading: 'How In-Browser PDF Page Counting & Dimension Checks Work',
      intro: 'Reads the document’s internal page catalog tree without rendering heavy bitmaps, returning full page totals and physical dimensions.',
      cards: [
        {
          title: 'Fast Catalog Readout',
          body: 'Counts all PDF pages in milliseconds and divides total bytes by page count to display average KB per page.',
        },
        {
          title: 'PostScript Point Conversion',
          body: 'Converts page box points (72 pt = 1 in = 25.4 mm) for pages 1–10 into millimeters, inches, points, and orientation.',
        },
      ],
      privacyNote: 'Files remain locally inside browser memory without server uploads.',
    },
    faqs: [
      {
        question: 'Is page count the same as printed sheet count?',
        answer: 'Not always. Printing double-sided (duplex) or placing multiple PDF pages onto one sheet uses fewer physical sheets than the total PDF page count.',
      },
      {
        question: 'Does this tool modify the PDF?',
        answer: 'No. Counting pages and reading dimensions is completely read-only and leaves your PDF unchanged.',
      },
      {
        question: 'Why does the dimensions table show up to 10 pages?',
        answer: 'Total Pages and average KB per page always reflect the entire PDF document, while the per-page dimensions preview displays pages 1–10 to keep long documents fast to inspect.',
      },
      {
        question: 'How is PDF Page Counter different from PDF Metadata Viewer?',
        answer: 'PDF Page Counter reports full page counts, average KB per page, and physical dimensions (mm, in, pt), whereas PDF Metadata Viewer inspects Title, Author, Creator, Producer, dates, and encryption.',
      },
    ],
  },
};
