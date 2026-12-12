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
        question: 'Does Image Resizer upload my photos to a remote server?',
        answer: 'No. Your browser decodes the selected image onto an HTML5 Canvas element, resamples it locally, and generates a downloadable Blob inside tab memory.',
      },
      {
        question: 'What is the difference between resizing and cropping?',
        answer: 'Resizing scales the entire image proportionally to fewer or more pixels, while Crop Image trims away outer edges to change composition or aspect ratio.',
      },
      {
        question: 'Can I resize PNG images without losing transparent backgrounds?',
        answer: 'Yes. Keeping PNG output preserves the alpha transparency channel during Canvas downscaling.',
      },
      {
        question: 'What is the largest image size supported?',
        answer: 'Tooleora validates files up to 50 MB and relies on your browser Canvas engine, which comfortably handles standard high-resolution camera and smartphone images.',
      },
    ],
  },
  'jpg-to-png': {
    heroTag: 'Format Conversion · Lossless PNG Output',
    heroBenefits: [
      { title: 'Lossless Wrapper', subtitle: 'Stops repeat JPEG loss' },
      { title: 'Batch Ready', subtitle: 'Convert multiple files' },
      { title: 'Zero Uploads', subtitle: 'Processed in tab RAM' },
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
        question: 'Does converting JPG to PNG improve photo sharpness?',
        answer: 'No. PNG locks in the current image without further lossy compression, but it cannot recover blurry blocks or artifacts already present in the JPG.',
      },
      {
        question: 'Why is the converted PNG larger than the original JPG?',
        answer: 'JPEG uses lossy frequency compression tuned for photos, whereas PNG uses lossless compression that preserves every pixel value accurately.',
      },
      {
        question: 'Will my JPG automatically get a transparent background?',
        answer: 'No. JPG stores no transparency data, so the output PNG keeps the original solid background ready for graphic editors.',
      },
      {
        question: 'Is there a daily file limit?',
        answer: 'No daily cap applies—files up to 50 MB each are processed directly on your device.',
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
      privacyNote: 'Conversion runs locally inside your browser tab with zero remote storage.',
    },
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer: 'JPEG has no alpha channel, so transparent backgrounds are filled with clean solid white before encoding.',
      },
      {
        question: 'How much smaller is a JPG compared to PNG?',
        answer: 'For photographs and rich gradients, JPG files are frequently 60% to 85% smaller than lossless PNG equivalents.',
      },
      {
        question: 'Should I convert logos with crisp text to JPG?',
        answer: 'For sharp logos requiring transparency, keep PNG or use PNG to WebP. Use JPG primarily for photos or portals mandating .jpg files.',
      },
      {
        question: 'Can I batch convert multiple PNGs?',
        answer: 'Yes, you can add multiple PNG files at once and download each converted JPG right away.',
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
        question: 'Is WebP supported across modern browsers?',
        answer: 'Yes. Chrome, Edge, Firefox, Opera, and modern Safari (macOS Big Sur+ / iOS 14+) natively display WebP images.',
      },
      {
        question: 'Does JPG to WebP change my pixel width and height?',
        answer: 'No. Every pixel column and row is preserved 1:1 while the byte container switches to image/webp.',
      },
      {
        question: 'Why convert JPG to WebP for SEO?',
        answer: 'Lighter image payloads accelerate Largest Contentful Paint (LCP), directly improving Core Web Vitals and mobile load time.',
      },
      {
        question: 'What if I need JPEG again later?',
        answer: 'You can convert WebP back to standard JPG anytime using Tooleora’s WebP to JPG tool.',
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
        label: 'Batch Convert Multiple Saved Files',
        detail: 'Drop an entire folder of .webp downloads into the workspace at once.',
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
      'Transparency cannot be stored inside JPEG and becomes solid white.',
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
          body: 'Any transparent WebP regions are filled with #FFFFFF before JPEG encoding.',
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
        answer: 'No. Tooleora composites transparent pixels onto a white background before saving as JPG.',
      },
      {
        question: 'Can I convert several WebP photos at once?',
        answer: 'Yes, batch selection converts multiple WebP images in parallel inside your browser.',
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
        answer: 'Use WebP to PNG for graphics, logos, screenshots, and transparent cutouts; use WebP to JPG for standard photographs needing small file size.',
      },
      {
        question: 'Why is the output PNG larger than the WebP?',
        answer: 'PNG prioritizes lossless pixel fidelity rather than aggressive size compression.',
      },
      {
        question: 'Are files uploaded anywhere?',
        answer: 'No, your browser completes the conversion completely locally.',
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
      'Non-JPG/PNG images (such as WebP) are canvas-normalized locally before pdf-lib embedding.',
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
      intro: 'Tooleora normalizes source images in the browser and embeds each sheet into a compliant PDF document via pdf-lib.',
      cards: [
        {
          title: 'Smart Sheet Scaling',
          body: 'Images are scaled proportionally inside A4, US Letter, or exact-fit page bounds without distortion.',
        },
        {
          title: 'Zero-Server pdf-lib Assembly',
          body: 'Page cross-reference tables and streams are generated in memory and downloaded straight as .pdf.',
        },
      ],
      privacyNote: 'Sensitive scans, receipts, and ID photos stay strictly inside your browser tab.',
    },
    faqs: [
      {
        question: 'Can I combine JPG and PNG files into a single PDF?',
        answer: 'Yes. You can upload mixed JPG, PNG, and WebP files and compile them together into one ordered PDF.',
      },
      {
        question: 'Which page size should I pick?',
        answer: 'Pick A4 or US Letter if the PDF will be printed or uploaded to formal portals, or Fit to Image for clean edge-to-edge screen viewing.',
      },
      {
        question: 'Does Image to PDF work offline after loading?',
        answer: 'Yes, because pdf-lib builds the PDF binary inside your browser without calling an API.',
      },
      {
        question: 'Are watermarks added to exported PDFs?',
        answer: 'Never. Exported PDFs are completely clean without watermarks or page limits.',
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
        question: 'Does cropping reduce the sharpness of the remaining area?',
        answer: 'No. Cropping extracts the exact native pixels inside your selection box without shrinking them.',
      },
      {
        question: 'Can I crop freely without locking an aspect ratio?',
        answer: 'Yes. Select Free mode to drag any width or height independently, or pick preset ratios like 1:1, 4:3, and 16:9.',
      },
      {
        question: 'Can I undo a crop if I cut too close?',
        answer: 'Your original file on disk is untouched, and you can readjust the crop box before or after downloading.',
      },
      {
        question: 'What formats are supported?',
        answer: 'JPG, PNG, WebP, GIF, and BMP images up to 50 MB.',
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
    heroTag: 'Brand Protection · Text & Logo Overlays',
    heroBenefits: [
      { title: 'Text or Logo', subtitle: 'Custom font & opacity' },
      { title: '9-Point / Tile', subtitle: 'Corner or full grid' },
      { title: 'Private Assets', subtitle: 'Photos never uploaded' },
    ],
    sampleImage: '/assets/samples/sample-wildlife-heron.jpg',
    sampleCaption: 'Wildlife Marsh Heron (Protected Proof Copy)',
    preview: {
      title: 'Watermark Layer',
      controlLabel: 'Placement',
      controlValue: 'Corner / Center / Tiled',
      secondaryLabel: 'Opacity',
      secondaryValue: '10%–100% Adjustable',
      progressPercent: 45,
      ctaLabel: 'Watermark Your Image',
    },
    tips: [
      {
        label: 'Use 25%–45% Opacity for Clean Proofs',
        detail: 'Semi-transparent text or logos protect client proofs without obscuring lighting and framing details.',
      },
      {
        label: 'Pick Tiled Diagonal Mode for Strict Samples',
        detail: 'Repeating diagonal stamps discourage tight cropping around corners when sharing draft work.',
      },
      {
        label: 'Upload a Transparent PNG Logo',
        detail: 'For image watermarks, choose a transparent PNG mark so no boxy background sits over your photo.',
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
      'Flattens the watermark permanently into the exported copy (cannot be toggled off after download).',
      'Processes one base photo and optional logo overlay at a time in browser memory.',
      'Extreme diagonal tiling on ultra-large photos uses proportional font scaling.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Logo watermark has a white box?',
        solution: 'Check if your overlay mark actually has transparency in Transparent Background Checker.',
        linkSlug: 'transparent-background-checker',
        linkText: 'Check Logo Alpha',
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
      intro: 'Your base photo paints onto a full-resolution canvas first, followed by an alpha-blended text or PNG layer.',
      cards: [
        {
          title: 'Global Alpha Blending',
          body: 'Canvas globalAlpha controls transparency smoothly between subtle proof marks and bold brand stamps.',
        },
        {
          title: 'Exact Coordinate Grid',
          body: 'Corner, center, and tiled repeat layouts calculate proportional padding relative to image width.',
        },
      ],
      privacyNote: 'Sensitive client proofs and watermarked ID copies never touch an external server.',
    },
    faqs: [
      {
        question: 'Can I add both text and custom brand logos?',
        answer: 'Yes. Switch between custom text strings (with size, color, rotation, and opacity controls) or upload a PNG logo mark.',
      },
      {
        question: 'What opacity works best for client photo proofs?',
        answer: 'Most photographers choose 25% to 45% opacity in soft white or neutral gray so details remain clear while blocking unauthorized reuse.',
      },
      {
        question: 'Is this safe for marking scanned ID documents?',
        answer: 'Yes—because watermarking happens locally inside your browser tab, sensitive ID scans are never transmitted to any server.',
      },
      {
        question: 'Does watermarking alter my original resolution?',
        answer: 'No. Your base image exports at its full natural pixel dimensions.',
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
        question: 'Does Social Media Image Resizer stretch my image to fit?',
        answer: 'No. It scales proportionally to cover the selected social template so subjects never appear squished or elongated.',
      },
      {
        question: 'Which Instagram sizes are included?',
        answer: 'Standard square posts (1080×1080), portrait posts (1080×1350), and full-screen Stories/Reels (1080×1920) are built in.',
      },
      {
        question: 'What resolution works best for YouTube thumbnails?',
        answer: 'YouTube recommends 1280×720 px (16:9 widescreen), which is selectable with one click.',
      },
      {
        question: 'Can I keep photos private before campaign launch?',
        answer: 'Yes. Everything runs client-side inside your browser without uploading draft creative to external servers.',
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
      privacyNote: 'Images stay inside your browser tab with zero remote uploads.',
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
        question: 'Is there any server delay?',
        answer: 'No—rotation runs instantly inside your browser tab.',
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
    heroTag: 'EXIF & Property Inspector · Local Parser',
    heroBenefits: [
      { title: 'Camera & EXIF', subtitle: 'ISO, aperture, lens, GPS' },
      { title: 'Dimensions & Type', subtitle: 'Pixels, ratio, MIME, size' },
      { title: 'Privacy Safe', subtitle: 'Inspect before sharing' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Inspect Dimensions, MIME, Aspect Ratio & EXIF Tags',
    preview: {
      title: 'Inspector Output',
      controlLabel: 'Read Fields',
      controlValue: 'EXIF · Camera · GPS',
      secondaryLabel: 'Core Metrics',
      secondaryValue: 'Px · MP · File Size',
      progressPercent: 95,
      ctaLabel: 'Inspect Image Metadata',
    },
    tips: [
      {
        label: 'Check GPS Tags Before Public Sharing',
        detail: 'Smartphone JPEGs often embed exact latitude and longitude coordinates; verify here before posting files online.',
      },
      {
        label: 'Verify Exact Pixel Resolution & Megapixels',
        detail: 'Check natural pixel dimensions, aspect ratio, and raw byte weight instantly for any image.',
      },
      {
        label: 'Understand Stripped Social Downloads',
        detail: 'Images downloaded from WhatsApp, Instagram, or Canvas exports naturally contain little or no EXIF camera metadata.',
      },
      {
        label: 'Re-Save to Strip EXIF Automatically',
        detail: 'Need a clean copy with zero camera/GPS tags? Run the photo through Image Compressor or Image Resizer to strip EXIF.',
      },
    ],
    useCases: [
      { icon: 'shield', label: 'Privacy Audits' },
      { icon: 'camera', label: 'EXIF Camera Log' },
      { icon: 'file', label: 'Spec Verification' },
      { icon: 'globe', label: 'Web Asset QA' },
    ],
    limitations: [
      'PNG, WebP, and social-media downloads frequently lack EXIF blocks, showing basic pixel and file properties only.',
      'This viewer inspects metadata without modifying the original file.',
      'Proprietary RAW camera maker-notes outside standard EXIF tags may not parse.',
      'Max 50 MB image input.',
    ],
    quickFixes: [
      {
        symptom: 'Want to strip GPS and camera tags?',
        solution: 'Re-encode a clean copy without EXIF metadata in Image Compressor.',
        linkSlug: 'image-compressor',
        linkText: 'Strip via Compressor',
      },
      {
        symptom: 'Need print DPI / PPI sizes instead?',
        solution: 'Check 300/150/72 PPI physical print dimensions in Image DPI Checker.',
        linkSlug: 'image-dpi-checker',
        linkText: 'Open DPI Checker',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser EXIF & Pixel Inspection Works',
      intro: 'Binary ArrayBuffer headers are scanned in JavaScript for EXIF TIFF tags while the browser Image decoder reports exact natural pixel dimensions.',
      cards: [
        {
          title: 'Local Binary Header Scan',
          body: 'ExifReader / binary tag parsing extracts Make, Model, FocalLength, ExposureTime, ISO, DateTimeOriginal, and GPS tags locally.',
        },
        {
          title: 'Zero File Transmission',
          body: 'Inspecting sensitive photos for hidden location coordinates never uploads the file anywhere.',
        },
      ],
      privacyNote: 'Your photo bytes remain strictly inside your browser session while metadata headers are read.',
    },
    faqs: [
      {
        question: 'Why does my image show pixel size but no camera EXIF data?',
        answer: 'Messaging apps, screenshots, and web exports usually strip EXIF camera blocks automatically, leaving only core pixel dimensions, format, and byte size.',
      },
      {
        question: 'Can this tool tell if GPS coordinates are attached to my photo?',
        answer: 'Yes. If standard EXIF GPS tags are present in a JPEG, the inspector lists them so you know before sharing.',
      },
      {
        question: 'How do I remove EXIF metadata after checking?',
        answer: 'Run the photo through Tooleora’s Image Compressor or Image Resizer—HTML5 Canvas exports do not carry over source EXIF blocks.',
      },
      {
        question: 'Is my photo uploaded when viewing metadata?',
        answer: 'Never. Both binary header parsing and dimension checks happen offline in browser memory.',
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
        question: 'Does using Passport Photo Resizer guarantee portal acceptance?',
        answer: 'No. Resizing alone does not guarantee acceptance—it sizes your image accurately to common pixel presets, while lighting, neutral expression, plain background, and file KB caps must still meet your issuing agency’s rules.',
      },
      {
        question: 'What pixel size is a 2×2 inch passport photo?',
        answer: 'At the standard 300 PPI reference, 2 × 2 inches equals 600 × 600 pixels. Many US online application portals also accept 600×600 up to 1200×1200 px square photos.',
      },
      {
        question: 'Why does my 35×45 mm photo say 413×531 px?',
        answer: '35 mm ÷ 25.4 × 300 PPI ≈ 413 px wide, and 45 mm ÷ 25.4 × 300 PPI ≈ 531 px tall.',
      },
      {
        question: 'Are personal portrait photos sent to any server?',
        answer: 'Never. Cropping and resizing execute 100% locally in your browser.',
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
      heading: 'How Iterative KB Convergence Works',
      intro: 'Instead of guessing one quality percentage, the engine runs binary quality search inside browser Canvas and downscales proportionally only if needed.',
      cards: [
        {
          title: 'Binary Quality Search',
          body: 'Tests JPEG/WebP encoding steps to find the highest clarity setting that stays safely below your target KB ceiling.',
        },
        {
          title: 'Strict Blob Byte Check',
          body: 'Every candidate Blob is checked directly (finalSize <= maxBytes) before marking the target achieved.',
        },
      ],
      privacyNote: 'All compression iterations run privately inside your browser tab.',
    },
    faqs: [
      {
        question: 'How does Photo Size Reducer hit exact limits like 50 KB or 100 KB?',
        answer: 'It iterates across JPEG/WebP quality levels via binary search—and gently scales pixel dimensions if needed—until the verified output Blob falls at or below your KB cap.',
      },
      {
        question: 'What happens if a tiny limit like 15 KB cannot be reached cleanly?',
        answer: 'Tooleora never hides a failed target: it shows a transparent warning with the smallest achievable best-effort result you can inspect and download.',
      },
      {
        question: 'Should I use this or Image Compressor?',
        answer: 'Use Photo Size Reducer when an upload form gives you a hard kilobyte cap (like 50 KB). Use Image Compressor when you want full-resolution compression with a quality slider.',
      },
      {
        question: 'Are scanned signatures and ID photos kept private?',
        answer: 'Yes. Everything runs in local browser memory with zero server uploads.',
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
        label: 'Batch Process Multiple Files',
        detail: 'Drop a stack of .bmp files into the dropzone together for instant parallel conversion.',
      },
      {
        label: 'Switch to PNG If Line Art Must Stay Lossless',
        detail: 'Convert the resulting bitmap or run through JPG to PNG if downstream workflows need lossless frames.',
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
        question: 'Can I upload multiple BMP files at once?',
        answer: 'Yes, multi-file selection is built right into the dropzone.',
      },
      {
        question: 'Does this run offline in my browser?',
        answer: 'Yes—your browser decodes the BMP and writes the JPEG directly inside local memory.',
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
        question: 'How do I calculate height from width at a fixed 16:9 ratio?',
        answer: 'Select 16:9 or enter your original width/height, then enter your desired width—the calculator multiplies by 9/16 automatically.',
      },
      {
        question: 'Why does 1366×768 not reduce cleanly to 16:9?',
        answer: 'Mathematically, gcd(1366, 768) is 2, reducing strictly to 683:384 (1.7786:1), which is very close to—but not identically equal to—16:9.',
      },
      {
        question: 'Does Aspect Ratio Calculator modify my image files?',
        answer: 'No, it calculates exact mathematical dimensions you can use in Crop Image, Image Resizer, or CSS.',
      },
      {
        question: 'What is the difference between 4:5 and 4:3?',
        answer: '4:5 is taller than wide (portrait social feeds), whereas 4:3 is wider than tall (classic photography and slides).',
      },
    ],
  },
  'image-dpi-checker': {
    heroTag: 'Print Resolution Checker · PPI Matrix',
    heroBenefits: [
      { title: '72 / 150 / 300 PPI', subtitle: 'Instant physical sizes' },
      { title: 'Print Readiness', subtitle: 'Clear 4×6, 8×10 status' },
      { title: 'EXIF Header Scan', subtitle: 'Reads embedded DPI tag' },
    ],
    sampleImage: '/assets/samples/sample-coastal-arch.jpg',
    sampleCaption: 'Pixel Resolution -> Physical Print Inches & cm',
    preview: {
      title: 'Print Matrix',
      controlLabel: 'Standard PPI',
      controlValue: '300 PPI (Photo Print)',
      secondaryLabel: 'Physical Sizes',
      secondaryValue: 'Inches & Centimeters',
      progressPercent: 95,
      ctaLabel: 'Check Print DPI',
    },
    tips: [
      {
        label: 'Focus on Total Pixel Count, Not Just Header DPI',
        detail: 'A 3000×2400 px image prints crisp at 10×8 inches (300 PPI) regardless of whether the file header tag says 72 or 300.',
      },
      {
        label: 'Match PPI to Viewing Distance',
        detail: 'Use 300 PPI for handheld photos and brochures, 150 PPI for large posters, and 72–96 PPI for screens.',
      },
      {
        label: 'Inspect Both Inches and Centimeters',
        detail: 'Compare maximum crisp print sizes in inches and cm side by side before sending files to print shops.',
      },
      {
        label: 'Never Fake Print Sharpness by Upscaling',
        detail: 'Stretching a tiny 600 px web thumbnail up to 3000 px fills numbers without recovering crisp print detail.',
      },
    ],
    useCases: [
      { icon: 'printer', label: 'Photo Lab Prints' },
      { icon: 'file', label: 'Brochures & Flyers' },
      { icon: 'camera', label: 'Wall Posters' },
      { icon: 'graduation', label: 'Thesis Figures' },
    ],
    limitations: [
      'Inspects embedded metadata DPI headers and calculates physical print sizes without re-encoding or upscaling pixels.',
      'PNG/WebP assets exported from web canvases often contain default 72/96 or omitted pHYs DPI chunks.',
      'True perceived print sharpness also depends on original focus and JPEG compression quality.',
      'Max file upload is 50 MB.',
    ],
    quickFixes: [
      {
        symptom: 'Need camera lens & GPS EXIF tags too?',
        solution: 'Open full EXIF camera fields in Image Metadata Viewer.',
        linkSlug: 'image-metadata-viewer',
        linkText: 'Inspect Full EXIF',
      },
      {
        symptom: 'Need exact 300 PPI ID pixel framing?',
        solution: 'Crop portrait dimensions cleanly in Passport Photo Resizer.',
        linkSlug: 'passport-photo-resizer',
        linkText: 'Open Passport Resizer',
      },
    ],
    methodologyFallback: {
      heading: 'How Pixel Dimensions Translate to Physical Print Inches & cm',
      intro: 'Print size in inches equals natural pixel count divided by target PPI density (Pixels / PPI = Inches).',
      cards: [
        {
          title: '300 PPI Crisp Print Rule',
          body: 'Divide pixel width and height by 300 to see the largest gallery-grade print size without visible pixellation.',
        },
        {
          title: 'Embedded Header vs. Real Sharpness',
          body: 'Reads JFIF/EXIF XResolution headers when present while grounding every calculation on actual pixel resolution.',
        },
      ],
      privacyNote: 'Images are inspected locally in browser memory without sending files to print servers.',
    },
    faqs: [
      {
        question: 'My camera photo says 72 DPI—is it too low quality to print?',
        answer: 'Not necessarily! Many cameras tag high-res 4000×3000 px photos at 72 DPI by default, yet 4000 ÷ 300 = 13.3 inches wide at full 300 PPI lab sharpness.',
      },
      {
        question: 'How many pixels do I need for a crisp 4×6 inch photo print?',
        answer: 'At 300 PPI, a 4×6 inch print needs 1200 × 1800 pixels (around 2.2 megapixels).',
      },
      {
        question: 'What PPI should posters or banners use?',
        answer: 'Large wall posters viewed from several feet away print cleanly at 150 PPI, while handheld flyers need 300 PPI.',
      },
      {
        question: 'Does checking DPI upload my images?',
        answer: 'No, binary header checks and pixel math execute locally in your browser.',
      },
    ],
  },

  // ---------------- PDF TOOLS (7) ----------------
  'jpg-to-pdf': {
    heroTag: 'Document Builder · JPG Images to PDF',
    heroBenefits: [
      { title: 'Multi-JPG Order', subtitle: 'Combine & arrange pages' },
      { title: 'Paper Presets', subtitle: 'A4, Letter, or Fit Image' },
      { title: 'Browser Built', subtitle: 'Compiled via pdf-lib' },
    ],
    preview: {
      title: 'PDF Page Setup',
      controlLabel: 'Page Format',
      controlValue: 'A4 · US Letter · Auto',
      secondaryLabel: 'Source Type',
      secondaryValue: '.jpg / .jpeg Images',
      progressPercent: 84,
      ctaLabel: 'Create JPG PDF',
    },
    tips: [
      {
        label: 'Compile Scanned Pages in Order',
        detail: 'Upload multi-page receipts, notes, or forms as JPGs and arrange sequence arrows before building the PDF.',
      },
      {
        label: 'Use A4/Letter for Formal Submissions',
        detail: 'Standard paper frames ensure uniform margins across mixed smartphone photos.',
      },
      {
        label: 'Use Fit-to-Image for Zero Borders',
        detail: 'Matches page dimensions directly to each JPG aspect ratio without white padding.',
      },
      {
        label: 'Compress Heavy Photos First',
        detail: 'Running giant camera JPEGs through Image Compressor beforehand creates compact, email-friendly PDFs.',
      },
    ],
    useCases: [
      { icon: 'graduation', label: 'Assignment Scans' },
      { icon: 'file', label: 'Application Packets' },
      { icon: 'printer', label: 'Printable Portfolios' },
      { icon: 'mail', label: 'Expense Receipts' },
    ],
    limitations: [
      'Accepts .jpg and .jpeg images exclusively (use Image to PDF for mixed PNG/WebP batches).',
      'Produces image-based PDF pages without OCR searchable text recognition.',
      'Heavy batches of 30+ high-megapixel photos depend on available browser tab RAM.',
      'Max 50 MB per image.',
    ],
    quickFixes: [
      {
        symptom: 'Have PNG screenshots mixed in?',
        solution: 'Combine JPG, PNG, and WebP together seamlessly in Image to PDF.',
        linkSlug: 'image-to-pdf',
        linkText: 'Use Image to PDF',
      },
      {
        symptom: 'Want to rotate sideways pages after creation?',
        solution: 'Adjust page angles cleanly in Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Direct JPG-to-PDF Embedding Works',
      intro: 'JPEG bitstreams embed cleanly inside PDF containers via pdf-lib without unnecessary recompression.',
      cards: [
        {
          title: 'Direct JPEG Stream Embed',
          body: 'pdf-lib embeds native JPEG data directly into PDF page streams to preserve photo sharpness.',
        },
        {
          title: 'Proportional Margin Scaling',
          body: 'Centers photos inside A4, US Letter, or Auto bounds while keeping original aspect ratio intact.',
        },
      ],
      privacyNote: 'PDF generation executes locally inside browser tab RAM.',
    },
    faqs: [
      {
        question: 'Can I combine multiple JPG photos into one PDF document?',
        answer: 'Yes. Add as many JPG files as needed, arrange their order, and generate one combined PDF file.',
      },
      {
        question: 'Does JPG to PDF reduce image clarity?',
        answer: 'No unnecessary recompression is forced when embedding native JPG streams.',
      },
      {
        question: 'What is the difference between JPG to PDF and Image to PDF?',
        answer: 'JPG to PDF embeds JPEG streams cleanly, while Image to PDF also converts PNG and WebP files seamlessly.',
      },
      {
        question: 'Are watermarks added to output PDFs?',
        answer: 'Never. Every page is clean and watermark-free.',
      },
    ],
  },
  'png-to-pdf': {
    heroTag: 'Document Builder · Crisp PNGs to PDF',
    heroBenefits: [
      { title: 'Lossless Sheets', subtitle: 'Ideal for screenshots' },
      { title: 'Page Margins', subtitle: 'A4, Letter, or Auto' },
      { title: 'Zero Server', subtitle: 'Local pdf-lib build' },
    ],
    preview: {
      title: 'PNG PDF Setup',
      controlLabel: 'Page Frame',
      controlValue: 'A4 / Letter / Exact Fit',
      secondaryLabel: 'Source Format',
      secondaryValue: 'Lossless .png',
      progressPercent: 86,
      ctaLabel: 'Create PNG PDF',
    },
    tips: [
      {
        label: 'Best Choice for Sharp UI Screenshots',
        detail: 'Embedding lossless PNGs keeps tiny dashboard text, charts, and code snippets razor crisp inside your PDF.',
      },
      {
        label: 'Order Slides Before Export',
        detail: 'Reorder multiple PNG slides sequentially to turn exported presentation screens into a clean handout PDF.',
      },
      {
        label: 'Match Orientation to Screenshots',
        detail: 'Select Landscape or Fit-to-Image when packing wide desktop screenshots.',
      },
      {
        label: 'Trim Screenshot File Weight First If Huge',
        detail: 'Quantize heavy UI PNGs in Image Compressor first if your PDF needs strict email size limits.',
      },
    ],
    useCases: [
      { icon: 'code', label: 'UI Documentation' },
      { icon: 'file', label: 'Slide Handouts' },
      { icon: 'graduation', label: 'Chart Reports' },
      { icon: 'printer', label: 'Print Proofs' },
    ],
    limitations: [
      'Accepts .png files strictly (switch to Image to PDF for mixed formats).',
      'Lossless PNG embeds yield heavier PDFs than JPEG photo embeds.',
      'Does not run text OCR on screenshot text.',
      'Max 50 MB per input PNG.',
    ],
    quickFixes: [
      {
        symptom: 'Generated PDF exceeds email size limit?',
        solution: 'Compress source PNGs or convert to JPG first before packing.',
        linkSlug: 'image-compressor',
        linkText: 'Compress PNGs First',
      },
      {
        symptom: 'Need to join with an existing PDF?',
        solution: 'Append your new PDF onto existing documents in Merge PDF.',
        linkSlug: 'merge-pdf',
        linkText: 'Open Merge PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Lossless PNG Embedding Works in PDF',
      intro: 'pdf-lib reads lossless PNG color and alpha streams directly into PDF XObject images.',
      cards: [
        {
          title: 'Razor-Sharp Text & Charts',
          body: 'Avoids JPEG mosquito noise around diagrams, invoices, and code captures.',
        },
        {
          title: 'Client-Side PDF Cross-Reference',
          body: 'Constructs a compliant PDF byte array straight in browser memory ready for instant saving.',
        },
      ],
      privacyNote: 'Screenshots and sensitive dashboards are compiled purely on your device.',
    },
    faqs: [
      {
        question: 'Why convert PNG to PDF instead of JPG to PDF?',
        answer: 'PNG avoids compression blur around crisp text, charts, tables, and UI screenshots.',
      },
      {
        question: 'Can I turn multiple PNG screenshots into one multi-page PDF?',
        answer: 'Yes, upload multiple PNGs and compile them into one ordered document.',
      },
      {
        question: 'Will transparent PNGs show black boxes in PDF?',
        answer: 'No, pdf-lib maps alpha transparency cleanly over PDF page white.',
      },
      {
        question: 'Does this upload screenshots to any server?',
        answer: 'Never. Everything runs in local browser memory.',
      },
    ],
  },
  'pdf-metadata-viewer': {
    heroTag: 'Document Inspector · Header & Properties',
    heroBenefits: [
      { title: 'Standard & Info', subtitle: 'Title, Author, Producer' },
      { title: 'Page Geometry', subtitle: 'Page size & PDF version' },
      { title: 'Zero Uploads', subtitle: 'Read locally via pdf-lib' },
    ],
    preview: {
      title: 'Metadata Fields',
      controlLabel: 'Inspected Tags',
      controlValue: 'Author · Creator · Producer',
      secondaryLabel: 'Dates & Size',
      secondaryValue: 'Created · Modified · Pages',
      progressPercent: 95,
      ctaLabel: 'Inspect PDF Properties',
    },
    tips: [
      {
        label: 'Audit Author & Software Fields Before Submitting',
        detail: 'Check whether a resume, manuscript, or contract exposes internal usernames, Word versions, or creation timestamps.',
      },
      {
        label: 'Inspect PDF Standard & Page Dimensions',
        detail: 'Verify exact PDF version/standard and sheet sizes alongside document info fields.',
      },
      {
        label: 'Spot Blank vs Populated Metadata Fields',
        detail: 'Tooleora clearly distinguishes missing metadata tags from populated strings.',
      },
      {
        label: 'Use Dedicated Page Counter for Sheet Totals Only',
        detail: 'When checking bulk page totals and dimensions without metadata tags, switch to PDF Page Counter.',
      },
    ],
    useCases: [
      { icon: 'shield', label: 'Submission Audits' },
      { icon: 'file', label: 'Legal & Contracts' },
      { icon: 'graduation', label: 'Academic Theses' },
      { icon: 'code', label: 'PDF Toolchain QA' },
    ],
    limitations: [
      'Reads metadata only—does not edit or strip PDF properties in place.',
      'Password-encrypted PDFs cannot be parsed without unlocking first.',
      'Validates PDF files up to 100 MB in local memory.',
      'XMP XML payloads outside standard Info dictionary may show core fields only.',
    ],
    quickFixes: [
      {
        symptom: 'Only need fast page counts & paper sizes?',
        solution: 'Open the streamlined PDF Page Counter.',
        linkSlug: 'pdf-page-counter',
        linkText: 'Open PDF Page Counter',
      },
      {
        symptom: 'Want to extract clean pages from a document?',
        solution: 'Select specific page ranges in Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Open Split PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Client-Side PDF Info Dictionary Parsing Works',
      intro: 'pdf-lib parses the PDF trailer and Info dictionary straight from your file’s ArrayBuffer in browser memory.',
      cards: [
        {
          title: 'PDF Standard & Info Dictionary',
          body: 'Extracts Title, Author, Subject, Keywords, Creator, Producer, CreationDate, and ModificationDate cleanly.',
        },
        {
          title: 'Private Local Parsing',
          body: 'Confidential contracts and manuscripts are never transmitted across external networks.',
        },
      ],
      privacyNote: 'Reads document headers locally inside browser memory without storing files.',
    },
    faqs: [
      {
        question: 'What metadata can a PDF file contain?',
        answer: 'PDFs commonly store Title, Author, Subject, Keywords, Creator app (e.g., Word or Docs), Producer library, and creation/modification timestamps.',
      },
      {
        question: 'How is PDF Metadata Viewer different from PDF Page Counter?',
        answer: 'PDF Metadata Viewer inspects internal document properties like Author, Creator, Producer, and dates, whereas PDF Page Counter focuses strictly on counting pages and checking sheet sizes.',
      },
      {
        question: 'Can it open password-protected PDFs?',
        answer: 'Encrypted PDFs requiring an open password cannot be inspected without decryption.',
      },
      {
        question: 'Do confidential documents get uploaded?',
        answer: 'No. Your browser parses the PDF binary locally.',
      },
    ],
  },
  'merge-pdf': {
    heroTag: 'Document Assembler · Multi-PDF Combiner',
    heroBenefits: [
      { title: 'Drag-Free Ordering', subtitle: 'Up/down sheet sequencing' },
      { title: 'Total Page Readout', subtitle: 'Counts pages per file' },
      { title: '100 MB Limit', subtitle: 'Built locally via pdf-lib' },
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
        label: 'Verify Page Order Before Merging',
        detail: 'Check each queued PDF’s page count and reorder entries cleanly with up/down controls prior to building.',
      },
      {
        label: 'Combine Cover Letters, Resumes & Transcripts',
        detail: 'Bundle separate application documents into a single clean PDF portfolio without watermarks.',
      },
      {
        label: 'Extract Unneeded Pages First',
        detail: 'If one PDF includes extra appendix pages, trim it first using Split PDF before merging.',
      },
      {
        label: 'Fix Rotated Pages Before Assembly',
        detail: 'If one scanned sheet sits sideways, turn it upright in Rotate PDF beforehand.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Job Portfolios' },
      { icon: 'graduation', label: 'Course Packets' },
      { icon: 'mail', label: 'Client Contracts' },
      { icon: 'printer', label: 'Print Bundles' },
    ],
    limitations: [
      'Password-protected or DRM-encrypted PDFs cannot be copied into a merged container.',
      'Merges full documents sequentially; extract specific sub-ranges beforehand via Split PDF.',
      'Large merges exceeding 100 MB total depend on device RAM availability.',
      'Interactive AcroForms may flatten depending on source structure.',
    ],
    quickFixes: [
      {
        symptom: 'Need only pages 1–3 of a larger PDF?',
        solution: 'Extract that specific range first using Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Range First',
      },
      {
        symptom: 'Have scanned JPGs to append?',
        solution: 'Turn JPG scans into a PDF via JPG to PDF Converter first, then merge.',
        linkSlug: 'jpg-to-pdf',
        linkText: 'Convert JPG to PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How In-Browser PDF Copying & Merging Works',
      intro: 'pdf-lib initializes a fresh PDF container and copies page object trees from each queued document in order.',
      cards: [
        {
          title: 'Lossless Vector & Text Copy',
          body: 'copyPages() preserves crisp vector fonts, selectable text, and embedded graphics without rasterizing pages to blurry images.',
        },
        {
          title: 'Sequential Assembly',
          body: 'All pages append strictly in your chosen sequence and download immediately as one merged .pdf.',
        },
      ],
      privacyNote: 'Documents stay purely in local tab memory without cloud file queues.',
    },
    faqs: [
      {
        question: 'Does merging PDFs turn selectable text into blurry images?',
        answer: 'No. pdf-lib copies underlying vector text, fonts, and embedded graphics intact so text stays sharp and selectable.',
      },
      {
        question: 'Is there a limit on how many PDFs I can combine?',
        answer: 'There is no artificial count cap; performance scales smoothly up to 100 MB per file within browser tab memory.',
      },
      {
        question: 'Can I merge PDFs with different page sizes like A4 and Letter?',
        answer: 'Yes. Each page keeps its original dimensions cleanly inside the combined document.',
      },
      {
        question: 'Are merged documents stored on Tooleora servers?',
        answer: 'Never. Merging executes strictly in your browser.',
      },
    ],
  },
  'split-pdf': {
    heroTag: 'Page Extractor · Ranges & Individual Picks',
    heroBenefits: [
      { title: 'Flexible Ranges', subtitle: 'e.g. 1-3, 5, 8-10' },
      { title: 'Vector Safe', subtitle: 'Keeps text selectable' },
      { title: 'Zero Server', subtitle: 'Local pdf-lib slicing' },
    ],
    preview: {
      title: 'Page Selector',
      controlLabel: 'Range Syntax',
      controlValue: '1-3, 5, 8-12',
      secondaryLabel: 'Output Type',
      secondaryValue: 'Clean Extracted PDF',
      progressPercent: 78,
      ctaLabel: 'Extract PDF Pages',
    },
    tips: [
      {
        label: 'Use Ranges & Single Pages Together',
        detail: 'Enter formats like "1-3, 6, 9-12" to pull exactly the sections you need in one shot.',
      },
      {
        label: 'Remove Sensitive Cover or Appendix Sheets',
        detail: 'Extract only the required pages from multi-page statements before emailing or uploading to portals.',
      },
      {
        label: 'Check Total Page Count First',
        detail: 'The workspace automatically displays total page count once your PDF loads so ranges stay within bounds.',
      },
      {
        label: 'Keep Source PDF Intact',
        detail: 'Splitting creates a brand-new extracted download while leaving your original file untouched on disk.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Bank Statements' },
      { icon: 'graduation', label: 'Book Chapters' },
      { icon: 'mail', label: 'Signed Pages' },
      { icon: 'printer', label: 'Handout Trim' },
    ],
    limitations: [
      'Cannot split encrypted/password-locked PDFs without unlocking them first.',
      'Extracts specified page ranges into a clean output PDF per run.',
      'Max file limit is 100 MB in browser memory.',
      'Out-of-range page numbers are rejected cleanly with validation feedback.',
    ],
    quickFixes: [
      {
        symptom: 'Want to recombine extracted pages with another file?',
        solution: 'Join multiple PDFs cleanly inside Merge PDF.',
        linkSlug: 'merge-pdf',
        linkText: 'Open Merge PDF',
      },
      {
        symptom: 'Extracted pages are sideways?',
        solution: 'Fix page orientation in Rotate PDF.',
        linkSlug: 'rotate-pdf',
        linkText: 'Open Rotate PDF',
      },
    ],
    methodologyFallback: {
      heading: 'How Browser PDF Page Extraction Works',
      intro: 'Your page range expression parses into zero-based page indices copied directly from the source PDF into a fresh document.',
      cards: [
        {
          title: 'Range & Comma Parsing',
          body: 'Expands expressions like "1-3, 5" cleanly, deduplicates order, and rejects invalid page numbers.',
        },
        {
          title: 'Vector Fidelity Preserved',
          body: 'Extracted sheets preserve original typography, links, and resolution.',
        },
      ],
      privacyNote: 'Extracting sensitive multi-page PDFs executes 100% locally in your browser.',
    },
    faqs: [
      {
        question: 'How do I format page ranges in Split PDF?',
        answer: 'Separate individual pages and ranges with commas—for example, "1-3, 5, 10-12" extracts pages 1, 2, 3, 5, 10, 11, and 12.',
      },
      {
        question: 'Does splitting degrade text or image sharpness?',
        answer: 'No. Pages are copied structurally without rasterization.',
      },
      {
        question: 'Does it overwrite my original PDF?',
        answer: 'No, your original file stays untouched while a new extracted PDF downloads.',
      },
      {
        question: 'Can I extract pages from a 100-page report offline?',
        answer: 'Yes, up to 100 MB runs quickly in browser memory.',
      },
    ],
  },
  'rotate-pdf': {
    heroTag: 'Sheet Orientation · Selective Page Rotation',
    heroBenefits: [
      { title: 'All or Selected', subtitle: 'Rotate all or specific pages' },
      { title: '90° / 180° / 270°', subtitle: 'Permanent PDF save' },
      { title: 'Vector Safe', subtitle: 'No blurry re-scan' },
    ],
    preview: {
      title: 'Rotation Rule',
      controlLabel: 'Target Pages',
      controlValue: 'All or Custom Range',
      secondaryLabel: 'Angle Options',
      secondaryValue: '90° CW · 90° CCW · 180°',
      progressPercent: 85,
      ctaLabel: 'Rotate PDF Pages',
    },
    tips: [
      {
        label: 'Fix Mixed-Orientation Scans Selectively',
        detail: 'Use Custom Pages mode (e.g., "2, 4-5") to turn only sideways landscape tables upright without flipping portrait pages.',
      },
      {
        label: 'Bake Rotation Permanently',
        detail: 'Temporary view rotation in Chrome or Preview resets when emailed; saving here updates every page’s internal Rotate flag permanently.',
      },
      {
        label: 'Fix Upside-Down Scans With 180°',
        detail: 'Apply 180° directly when pages were fed upside down through a document feeder.',
      },
      {
        label: 'Verify Page Count Shown After Upload',
        detail: 'Check loaded page count immediately before entering selective page numbers.',
      },
    ],
    useCases: [
      { icon: 'file', label: 'Sideways Scans' },
      { icon: 'printer', label: 'Landscape Tables' },
      { icon: 'graduation', label: 'Exam Sheets' },
      { icon: 'mail', label: 'Signed Contracts' },
    ],
    limitations: [
      'Supports 90°, 180°, and 270° orthogonal PDF page rotations.',
      'Password-protected PDFs cannot be modified locally.',
      'Max 100 MB per PDF document.',
      'Updates page orientation dictionaries without cropping margins.',
    ],
    quickFixes: [
      {
        symptom: 'Also need to drop extra blank pages?',
        solution: 'Keep only needed sheets afterwards in Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Clean Pages',
      },
      {
        symptom: 'Rotating a JPG photo instead of a PDF?',
        solution: 'Turn images upright cleanly inside Rotate Image.',
        linkSlug: 'rotate-image',
        linkText: 'Open Rotate Image',
      },
    ],
    methodologyFallback: {
      heading: 'How Permanent PDF Page Rotation Works',
      intro: 'pdf-lib reads each target page’s existing rotation angle and adds your 90°, 180°, or 270° offset modulo 360°.',
      cards: [
        {
          title: 'Cumulative Angle Math',
          body: 'Preserves existing page orientation properly so turning a 90° page by another 90° outputs 180°.',
        },
        {
          title: 'Zero Re-Compression',
          body: 'Fonts, tables, and embedded scans remain intact without lossy re-encoding.',
        },
      ],
      privacyNote: 'Scanned files rotate inside browser memory without touching remote servers.',
    },
    faqs: [
      {
        question: 'Can I rotate only page 3 of a 10-page PDF?',
        answer: 'Yes. Switch target mode to custom pages and enter "3" or "3, 5-7" to rotate only those sheets.',
      },
      {
        question: 'Why does rotating in my browser PDF viewer not save?',
        answer: 'Viewer toolbar buttons only adjust temporary display zoom/angle; Rotate PDF updates the PDF file structure permanently.',
      },
      {
        question: 'Does rotating blur text?',
        answer: 'No. Page dictionary orientation updates without re-rendering text or images.',
      },
      {
        question: 'What is the max file size?',
        answer: 'PDFs up to 100 MB are supported directly inside your browser.',
      },
    ],
  },
  'pdf-page-counter': {
    heroTag: 'Sheet Inspector · Instant Page & Size Count',
    heroBenefits: [
      { title: 'Exact Page Total', subtitle: 'Batch multi-PDF tally' },
      { title: 'Sheet Dimensions', subtitle: 'A4, Letter, Width × Height' },
      { title: 'Zero Server', subtitle: 'Up to 100 MB files' },
    ],
    preview: {
      title: 'Sheet Summary',
      controlLabel: 'Read Metrics',
      controlValue: 'Page Count · Paper Size',
      secondaryLabel: 'Multi-File Mode',
      secondaryValue: 'Combined Total Pages',
      progressPercent: 100,
      ctaLabel: 'Count PDF Pages',
    },
    tips: [
      {
        label: 'Batch-Count Multiple PDFs at Once',
        detail: 'Drop a folder of assignments, invoices, or chapters together to get individual counts plus a combined sheet total.',
      },
      {
        label: 'Check Uniform Paper Sizes Before Printing',
        detail: 'Spot mismatched A4 vs. US Letter page dimensions early before sending print packets.',
      },
      {
        label: 'Verify Strict Portal Page Limits',
        detail: 'Check exact page count prior to uploading scholarship, visa, or journal PDFs with strict page caps.',
      },
      {
        label: 'Need Author/Creator Info Tags Instead?',
        detail: 'Inspect internal Title, Author, and Producer fields separately in PDF Metadata Viewer.',
      },
    ],
    useCases: [
      { icon: 'printer', label: 'Print Shop Quotes' },
      { icon: 'graduation', label: 'Thesis Page Caps' },
      { icon: 'file', label: 'Batch Filing' },
      { icon: 'calculator', label: 'Billing Sheets' },
    ],
    limitations: [
      'Counts pages and inspects physical sheet dimensions—does not read or display Author/Title metadata tags.',
      'Password-protected PDFs cannot be opened without decryption.',
      'Max 100 MB per PDF document.',
      'Does not count word density inside pages.',
    ],
    quickFixes: [
      {
        symptom: 'Over a portal page limit?',
        solution: 'Trim unnecessary appendix pages quickly in Split PDF.',
        linkSlug: 'split-pdf',
        linkText: 'Extract Fewer Pages',
      },
      {
        symptom: 'Want to check Author & Producer tags?',
        solution: 'Inspect document metadata separately inside PDF Metadata Viewer.',
        linkSlug: 'pdf-metadata-viewer',
        linkText: 'Inspect PDF Metadata',
      },
    ],
    methodologyFallback: {
      heading: 'How Fast PDF Page Counting & Sheet Inspection Work',
      intro: 'pdf-lib reads the document’s internal /Pages catalog tree and MediaBox dimensions without rendering heavy page bitmaps.',
      cards: [
        {
          title: 'Instant Catalog Readout',
          body: 'Reading page tree counts takes milliseconds even on 500-page PDFs because visual rendering is skipped.',
        },
        {
          title: 'MediaBox Point-to-Paper Mapping',
          body: 'Converts PDF points (72 pt/in) cleanly into standard Letter (8.5×11 in) or A4 (210×297 mm) labels.',
        },
      ],
      privacyNote: 'Files stay strictly inside browser memory without uploading documents externally.',
    },
    faqs: [
      {
        question: 'Can I count pages across several PDFs together?',
        answer: 'Yes. Upload multiple PDF files at once to see each file’s page count, sheet size, and combined total.',
      },
      {
        question: 'How is this different from PDF Metadata Viewer?',
        answer: 'PDF Page Counter strictly checks page counts and paper dimensions (A4, US Letter), while PDF Metadata Viewer inspects Author, Creator, Producer, and dates.',
      },
      {
        question: 'Does it work on huge 500-page textbooks?',
        answer: 'Yes, up to 100 MB per file—page tree counting runs without rendering every page image.',
      },
      {
        question: 'Are documents sent to any server?',
        answer: 'Never. Parsing occurs locally in your browser.',
      },
    ],
  },
};
