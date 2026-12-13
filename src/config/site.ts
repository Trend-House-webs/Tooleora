/**
 * Centralized Site & SEO Configuration for Tooleora
 * Single source of truth for the production host and core metadata.
 */

export const SITE_URL = 'https://www.tooleora.online';
export const SITE_NAME = 'Tooleora';
export const SITE_TAGLINE = 'Everyday tools, made simple.';
export const SITE_DESCRIPTION =
  "Edit images, organize PDFs, calculate grades, and work with text using Tooleora's free browser-based tools. Find the right utility for your everyday task.";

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

