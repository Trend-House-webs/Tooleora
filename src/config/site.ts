/**
 * Centralized Site & SEO Configuration for Tooleora
 * Single source of truth for the production host and core metadata.
 */

export const SITE_URL = 'https://www.tooleora.online';
export const SITE_NAME = 'Tooleora';
export const SITE_TAGLINE = 'Everyday tools, made simple.';
export const SITE_DESCRIPTION =
  'Free online tools for everyday tasks: compress and resize images, merge and split PDFs, calculate GPA and percentages, and format text in your browser.';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const OG_IMAGES = {
  default: `${SITE_URL}/og-image.png`,
  image: `${SITE_URL}/og-image-tools.png`,
  pdf: `${SITE_URL}/og-pdf-tools.png`,
  student: `${SITE_URL}/og-student-tools.png`,
  utility: `${SITE_URL}/og-utility-tools.png`,
  guides: `${SITE_URL}/og-guides.png`,
} as const;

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

