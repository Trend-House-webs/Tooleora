/**
 * Centralized Site & SEO Configuration for Tooleora
 * Single source of truth for the production host and core metadata.
 */

export const SITE_URL = 'https://www.tooleora.online';
export const SITE_NAME = 'Tooleora';
export const SITE_TAGLINE = 'Everyday tools, made simple.';
export const SITE_DESCRIPTION =
  'Use 63 free online tools to compress images, combine PDFs, calculate grades and edit text. Process files in your browser without creating an account.';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const OG_IMAGES = {
  default: `${SITE_URL}/og-image.png`,
  image: `${SITE_URL}/og-image-tools.png`,
  pdf: `${SITE_URL}/og-pdf-tools.png`,
  student: `${SITE_URL}/og-student-tools.png`,
  utility: `${SITE_URL}/og-utility-tools.png`,
  guides: `${SITE_URL}/og-guides.png`,
} as const;

export const OG_IMAGE_ALTS: Record<keyof typeof OG_IMAGES, string> = {
  default: 'Tooleora — 63 free browser-based image, PDF, student, and everyday utility tools',
  image: 'Tooleora Image Tools — Compress, resize, crop, rotate, and convert photos in your browser',
  pdf: 'Tooleora PDF Tools — Merge, split, rotate, inspect, and convert images to PDF in your browser',
  student: 'Tooleora Student Tools — Free GPA, CGPA, grade, fraction, and academic calculators',
  utility: 'Tooleora Utility Tools — Word counter, JSON formatter, Base64, QR code, and text utilities',
  guides: 'Tooleora Guides — Practical tutorials for image compression, PDFs, GPA math, and web encoding',
};

export function getOgImageAlt(imageUrl?: string): string {
  switch (imageUrl) {
    case OG_IMAGES.image:
      return OG_IMAGE_ALTS.image;
    case OG_IMAGES.pdf:
      return OG_IMAGE_ALTS.pdf;
    case OG_IMAGES.student:
      return OG_IMAGE_ALTS.student;
    case OG_IMAGES.utility:
      return OG_IMAGE_ALTS.utility;
    case OG_IMAGES.guides:
      return OG_IMAGE_ALTS.guides;
    default:
      return OG_IMAGE_ALTS.default;
  }
}

export function getCategoryOgImage(categoryOrSlug?: string): string {
  switch (categoryOrSlug) {
    case 'image':
    case 'image-tools':
      return OG_IMAGES.image;
    case 'pdf':
    case 'pdf-tools':
      return OG_IMAGES.pdf;
    case 'student':
    case 'student-tools':
      return OG_IMAGES.student;
    case 'utility':
    case 'utility-tools':
    case 'student-utility':
      return OG_IMAGES.utility;
    case 'guides':
      return OG_IMAGES.guides;
    default:
      return OG_IMAGES.default;
  }
}

export const BRAND_SAME_AS = [
  'https://www.crunchbase.com/organization/tooleora',
  'https://about.me/abdullahtunio/',
  'https://gravatar.com/abdullahtunio',
  'https://peerlist.io/abdullahtunio',
  'https://dev.to/abdullahtunio',
  'https://www.linkedin.com/in/abdullah-tunio-dev',
  'https://hashnode.com/@abdullahtunio',
  'https://medium.com/@abdullahtunio',
  'https://www.producthunt.com/@abdullahtunio',
  'https://www.saashub.com/u/abdullahtunio',
] as const;

export const FOUNDER_SAME_AS = [
  'https://about.me/abdullahtunio/',
  'https://gravatar.com/abdullahtunio',
  'https://peerlist.io/abdullahtunio',
  'https://dev.to/abdullahtunio',
  'https://www.linkedin.com/in/abdullah-tunio-dev',
  'https://hashnode.com/@abdullahtunio',
  'https://medium.com/@abdullahtunio',
  'https://www.producthunt.com/@abdullahtunio',
  'https://www.saashub.com/u/abdullahtunio',
] as const;

export const FOUNDER_PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#founder`,
  name: 'Abdullah Tunio',
  alternateName: 'Abdullah',
  jobTitle: 'Founder & Developer',
  url: `${SITE_URL}/about`,
  sameAs: [...FOUNDER_SAME_AS],
};

/**
 * Returns a normalized, single-source-of-truth canonical URL.
 * Trailing slash is preserved for the homepage root ('/'), and omitted for all subpages.
 */
export function getCanonicalUrl(path: string = ''): string {
  const cleanPath = path.trim().replace(/^\/+|\/+$/g, '');
  if (!cleanPath) {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}/${cleanPath}`;
}

