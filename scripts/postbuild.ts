import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');

if (!fs.existsSync(distDir)) {
  console.error('Dist directory does not exist! Please run vite build first.');
  process.exit(1);
}

let baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Preserve external hashed /assets/*.css link so browsers cache styles across all 82 routes without 81 KB HTML duplication per page
const cssLinkRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="\/?(assets\/[^"]+\.css)"[^>]*>/i;
const cssMatch = baseHtml.match(cssLinkRegex);
if (cssMatch && cssMatch[1]) {
  const cssFullPath = path.join(distDir, cssMatch[1]);
  if (fs.existsSync(cssFullPath)) {
    const cssSize = fs.statSync(cssFullPath).size;
    console.log(`Using external immutable stylesheet /${cssMatch[1]} (${(cssSize / 1024).toFixed(1)} KB uncompressed).`);
  }
}

import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.tsx';
import { ToolPageWrapper } from '../src/pages/ToolPageWrapper.tsx';
import { ImageCompressorPage } from '../src/pages/ImageCompressorPage.tsx';
import { getSyncToolWorkspace } from '../src/utils/toolWorkspaceSsr.tsx';
import { TOOLS, CATEGORIES } from '../src/data/tools.ts';
import { GUIDES } from '../src/data/guides.ts';
import { SITE_URL, SITE_DESCRIPTION, OG_IMAGES, getCategoryOgImage, getOgImageAlt, BRAND_SAME_AS, FOUNDER_PERSON_SCHEMA } from '../src/config/site.ts';

interface PageMetadata {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  schema?: Record<string, any> | Array<Record<string, any>>;
  priority?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  lastmod?: string;
}

const staticPages: PageMetadata[] = [
  {
    path: 'tools',
    title: 'All Online Tools — Browse the Directory | Tooleora',
    description: 'Find the right Tooleora utility by browsing image editors, PDF tools, academic calculators, text utilities, and developer tools in one directory.',
    ogImage: OG_IMAGES.default,
    priority: '0.9',
    changefreq: 'daily',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'All Tools Directory', item: `${SITE_URL}/tools` },
      ],
    },
  },
  {
    path: 'about',
    title: 'About Tooleora — Practical Browser-Based Tools',
    description: 'Learn why Abdullah Tunio created Tooleora, how its browser-based utilities work, and the approach behind its everyday digital tools.',
    ogImage: OG_IMAGES.default,
    priority: '0.6',
    changefreq: 'monthly',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'About Tooleora', item: `${SITE_URL}/about` },
      ],
    },
  },
  {
    path: 'contact',
    title: 'Contact Tooleora — Feedback and Tool Support',
    description: 'Contact Tooleora to report a tool issue, suggest an improvement, or ask a question about the platform and its browser-based utilities.',
    ogImage: OG_IMAGES.default,
    priority: '0.5',
    changefreq: 'monthly',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact Tooleora', item: `${SITE_URL}/contact` },
      ],
    },
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | Tooleora',
    description: "Understand Tooleora's browser-based processing, local storage, hosting requests, third-party resources, advertising, and contact form data handling.",
    ogImage: OG_IMAGES.default,
    priority: '0.4',
    changefreq: 'monthly',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy` },
      ],
    },
  },
  {
    path: 'terms',
    title: 'Terms of Service | Tooleora',
    description: "Read the conditions governing use of Tooleora's online tools, user responsibilities, permitted use, service availability, and result verification.",
    ogImage: OG_IMAGES.default,
    priority: '0.4',
    changefreq: 'monthly',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${SITE_URL}/terms` },
      ],
    },
  },
  {
    path: 'disclaimer',
    title: 'Website Disclaimer & Tool Limitations | Tooleora',
    description: "Understand the limitations of Tooleora's utilities, calculation estimates, image transformations, file conversions, and general informational content.",
    ogImage: OG_IMAGES.default,
    priority: '0.4',
    changefreq: 'monthly',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: `${SITE_URL}/disclaimer` },
      ],
    },
  },
];

const categoryPages: PageMetadata[] = CATEGORIES.map((cat) => {
  const catTools = TOOLS.filter((t) =>
    cat.id === 'student-utility'
      ? t.category === 'student' || t.category === 'utility' || t.category === 'student-utility'
      : t.category === cat.id
  );

  return {
    path: `category/${cat.slug}`,
    title: cat.metaTitle || `${cat.title} — Free Online Utilities | Tooleora`,
    description: cat.metaDescription || cat.description,
    ogImage: getCategoryOgImage(cat.slug),
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: cat.lastModified,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${cat.title} — Tooleora`,
        description: cat.description,
        url: `${SITE_URL}/category/${cat.slug}`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: catTools.map((t, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/tools/${t.slug}`,
            name: t.name,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: cat.title, item: `${SITE_URL}/category/${cat.slug}` },
        ],
      },
    ],
  };
});

const getToolFeatureList = (tool: (typeof TOOLS)[number]): string[] => [
  `Browser-based ${tool.name} interface`,
  'Direct calculation and local download support',
  'No account or software installation required',
];

const toolPages: PageMetadata[] = TOOLS.map((tool) => {
  const getCategoryDetails = () => {
    switch (tool.category) {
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
  };
  const { name: categoryName, href: categoryHref } = getCategoryDetails();

  const schemas: any[] = [
    {
      '@context': 'https://schema.org',
      '@type': ['WebApplication', 'SoftwareApplication'],
      name: tool.name,
      url: `${SITE_URL}/tools/${tool.slug}`,
      description: tool.metaDescription || tool.description,
      applicationCategory:
        tool.category === 'image'
          ? 'MultimediaApplication'
          : tool.category === 'student'
          ? 'EducationalApplication'
          : 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      isAccessibleForFree: true,
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      featureList: getToolFeatureList(tool),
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
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: categoryName, item: `${SITE_URL}${categoryHref}` },
        { '@type': 'ListItem', position: 3, name: tool.name, item: `${SITE_URL}/tools/${tool.slug}` },
      ],
    },
  ];

  return {
    path: `tools/${tool.slug}`,
    title: tool.metaTitle || `${tool.name} | Tooleora`,
    description: tool.metaDescription || tool.description,
    ogImage: getCategoryOgImage(tool.category),
    priority: tool.isPopular || tool.isFeatured ? '0.8' : '0.75',
    changefreq: 'weekly',
    lastmod: tool.lastModified,
    schema: schemas,
  };
});

const guidesHubPage: PageMetadata = {
  path: 'guides',
  title: 'Practical Tool Tutorials & Guides | Tooleora',
  description: 'Learn how image compression, file formats, PDF conversion, academic calculations, JSON formatting, and other everyday digital tasks work.',
  ogType: 'website',
  ogImage: OG_IMAGES.guides,
  priority: '0.85',
  changefreq: 'weekly',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Practical Tool Tutorials & Guides | Tooleora',
      description: 'Learn how image compression, file formats, PDF conversion, academic calculations, JSON formatting, and other everyday digital tasks work.',
      url: `${SITE_URL}/guides`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      ],
    },
  ],
};

const guidePages: PageMetadata[] = GUIDES.map((guide) => ({
  path: `guides/${guide.slug}`,
  title: guide.metaTitle,
  description: guide.metaDescription,
  ogType: 'article',
  ogImage: OG_IMAGES.guides,
  priority: '0.8',
  changefreq: 'monthly',
  lastmod: guide.dateModified,
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.summary,
      image: OG_IMAGES.guides,
      url: `${SITE_URL}/guides/${guide.slug}`,
      datePublished: guide.datePublished || '2026-11-01',
      dateModified: guide.dateModified || '2026-11-28',
      author: FOUNDER_PERSON_SCHEMA,
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Tooleora',
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/og-image.png`,
        },
        sameAs: [...BRAND_SAME_AS],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/guides/${guide.slug}`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: `${SITE_URL}/guides/${guide.slug}` },
      ],
    },
  ],
}));

const allPages: PageMetadata[] = [
  ...staticPages,
  guidesHubPage,
  ...guidePages,
  ...categoryPages,
  ...toolPages,
];

function serializeSchema(schema: Record<string, any> | Array<Record<string, any>>): string {
  if (Array.isArray(schema)) {
    if (schema.length === 1) {
      return JSON.stringify(schema[0], null, 2);
    }
    const cleanSchemas = schema.map((s) => {
      const { '@context': _, ...rest } = s;
      return rest;
    });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': cleanSchemas }, null, 2);
  }
  return JSON.stringify(schema, null, 2);
}

function customizeHtml(html: string, page: PageMetadata, bodyContent?: string): string {
  let updated = html;
  const canonicalUrl = `${SITE_URL}/${page.path}`;
  const ogImageUrl = page.ogImage || OG_IMAGES.default;

  // Replace Title
  updated = updated.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);

  // Replace Description
  updated = updated.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );

  // Replace Canonical
  updated = updated.replace(
    /<link rel="canonical" href=".*?" \/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Replace og:type
  updated = updated.replace(
    /<meta property="og:type" content=".*?" \/>/,
    `<meta property="og:type" content="${page.ogType || 'website'}" />`
  );

  // Replace og:url
  updated = updated.replace(
    /<meta property="og:url" content=".*?" \/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // Replace og:title
  updated = updated.replace(
    /<meta property="og:title" content=".*?" \/>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );

  // Replace og:description
  updated = updated.replace(
    /<meta property="og:description" content=".*?" \/>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );

  // Replace og:image & og:image:alt
  const ogImageAltText = page.ogImageAlt || getOgImageAlt(ogImageUrl);
  updated = updated.replace(
    /<meta property="og:image" content=".*?" \/>/,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );
  if (updated.includes('property="og:image:alt"')) {
    updated = updated.replace(
      /<meta property="og:image:alt" content=".*?" \/>/,
      `<meta property="og:image:alt" content="${escapeHtml(ogImageAltText)}" />`
    );
  } else {
    updated = updated.replace(
      /<meta property="og:image:height" content=".*?" \/>/,
      `$&\n    <meta property="og:image:alt" content="${escapeHtml(ogImageAltText)}" />`
    );
  }

  // Replace twitter:card
  updated = updated.replace(
    /<meta name="twitter:card" content=".*?" \/>/,
    `<meta name="twitter:card" content="summary_large_image" />`
  );

  // Replace twitter:title
  updated = updated.replace(
    /<meta name="twitter:title" content=".*?" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );

  // Replace twitter:description
  updated = updated.replace(
    /<meta name="twitter:description" content=".*?" \/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );

  // Replace twitter:image & twitter:image:alt
  updated = updated.replace(
    /<meta name="twitter:image" content=".*?" \/>/,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );
  if (updated.includes('name="twitter:image:alt"')) {
    updated = updated.replace(
      /<meta name="twitter:image:alt" content=".*?" \/>/,
      `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAltText)}" />`
    );
  } else {
    updated = updated.replace(
      /<meta name="twitter:image" content=".*?" \/>/,
      `$&\n    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAltText)}" />`
    );
  }

  // Inject or replace JSON-LD Schema
  const existingSchemaRegex = /<script id="seo-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/;
  if (page.schema) {
    const jsonLd = serializeSchema(page.schema);
    const scriptTag = `<script id="seo-structured-data" type="application/ld+json">\n${jsonLd}\n    </script>`;
    if (existingSchemaRegex.test(updated)) {
      updated = updated.replace(existingSchemaRegex, () => scriptTag);
    } else {
      updated = updated.replace('</head>', `  ${scriptTag}\n</head>`);
    }
  } else if (existingSchemaRegex.test(updated)) {
    updated = updated.replace(existingSchemaRegex, '');
  }

  if (page.noindex) {
    if (updated.includes('name="robots"')) {
      updated = updated.replace(
        /<meta name="robots" content=".*?" \/>/,
        '<meta name="robots" content="noindex, nofollow" />'
      );
    } else {
      updated = updated.replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n  </head>');
    }
  } else {
    if (updated.includes('name="robots"')) {
      updated = updated.replace(
        /<meta name="robots" content=".*?" \/>/,
        '<meta name="robots" content="index, follow" />'
      );
    } else {
      updated = updated.replace('</head>', '  <meta name="robots" content="index, follow" />\n  </head>');
    }
  }

  // Inject prerendered semantic body content into <div id="root">
  if (bodyContent) {
    updated = updated.replace('<div id="root"></div>', () => `<div id="root">${bodyContent}</div>`);
  }

  return updated;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&(?!amp;|lt;|gt;|quot;|#39;)/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

let generatedCount = 0;

for (const page of allPages) {
  const targetDir = path.join(distDir, page.path);
  fs.mkdirSync(targetDir, { recursive: true });

  let prerenderedBody = '';
  const isToolRoute = page.path.startsWith('tools/');
  const toolSlug = isToolRoute ? page.path.replace('tools/', '') : undefined;
  try {
    prerenderedBody = renderToString(
      React.createElement(App, {
        initialPath: `/${page.path}`,
        ToolPageComponent: isToolRoute ? ToolPageWrapper : undefined,
        initialToolSlug: toolSlug,
        InitialToolWorkspace: toolSlug ? getSyncToolWorkspace(toolSlug) : undefined,
        InitialCompressorPage: toolSlug === 'image-compressor' ? ImageCompressorPage : undefined,
      })
    );
  } catch (err: any) {
    console.warn(`[Prerender Notice] Route /${page.path} fallback to client-side shell:`, err?.message);
  }

  const htmlContent = customizeHtml(baseHtml, page, prerenderedBody);
  fs.writeFileSync(path.join(targetDir, 'index.html'), htmlContent);
  generatedCount++;
}

// Update dist/index.html (Homepage root) with WebSite and Organization Schema and prerendered DOM
const homepageSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Tooleora',
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/tools?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Tooleora',
    url: `${SITE_URL}/`,
    email: 'contact@tooleora.online',
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/apple-touch-icon.png`,
      contentUrl: `${SITE_URL}/apple-touch-icon.png`,
      width: 180,
      height: 180,
      caption: 'Tooleora',
    },
    image: `${SITE_URL}/og-image.png`,
    description: `Tooleora provides ${TOOLS.length} free browser-based utilities for images, PDFs, academic calculations, and developer workflows.`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'contact@tooleora.online',
      url: `${SITE_URL}/contact`,
    },
    founder: FOUNDER_PERSON_SCHEMA,
    sameAs: [...BRAND_SAME_AS],
  },
];
let homepageHtml = baseHtml;
const hpJsonLd = serializeSchema(homepageSchemas);
const hpScriptTag = `<script id="seo-structured-data" type="application/ld+json">\n${hpJsonLd}\n    </script>`;
const hpSchemaRegex = /<script id="seo-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/;
if (hpSchemaRegex.test(homepageHtml)) {
  homepageHtml = homepageHtml.replace(hpSchemaRegex, () => hpScriptTag);
} else {
  homepageHtml = homepageHtml.replace('</head>', `  ${hpScriptTag}\n</head>`);
}
try {
  const hpBody = renderToString(React.createElement(App as React.ComponentType<{ initialPath?: string }>, { initialPath: '/' }));
  if (hpBody) {
    homepageHtml = homepageHtml.replace('<div id="root"></div>', () => `<div id="root">${hpBody}</div>`);
  }
} catch (err: any) {
  console.warn('[Prerender Notice] Homepage fallback to client-side shell:', err?.message);
}
fs.writeFileSync(path.join(distDir, 'index.html'), homepageHtml);

// Generate 404.html
const notFoundPage: PageMetadata = {
  path: '404',
  title: 'Page Not Found — Tooleora',
  description: 'The requested tool or page could not be found on Tooleora.',
  noindex: true,
};
let notFoundBody = '';
try {
  notFoundBody = renderToString(React.createElement(App as React.ComponentType<{ initialPath?: string }>, { initialPath: '/404' }));
} catch (err: any) {
  console.warn('[Prerender Notice] 404 fallback:', err?.message);
}
const notFoundHtml = customizeHtml(baseHtml, notFoundPage, notFoundBody);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function extractSitemapImagesFromHtml(html: string): Array<{ loc: string; title?: string }> {
  const seen = new Set<string>();
  const images: Array<{ loc: string; title?: string }> = [];
  const imgRegex = /<img\b([^>]*)>/gi;
  let match: RegExpExecArray | null;
  while ((match = imgRegex.exec(html)) !== null) {
    const attrs = match[1];
    const srcMatch = attrs.match(/\bsrc="([^"]+)"/i);
    if (!srcMatch) continue;
    const rawSrc = decodeHtmlEntities(srcMatch[1]).trim();
    // Skip non-local, data, blob, favicon, logo, and ad URLs
    if (!rawSrc.startsWith('/') || rawSrc.startsWith('//')) continue;
    if (/^\/(favicon|apple-touch-icon|brand\/)/i.test(rawSrc)) continue;
    // Skip empty alt (decorative images)
    const altMatch = attrs.match(/\balt="([^"]*)"/i);
    const altText = altMatch ? decodeHtmlEntities(altMatch[1]).trim() : '';
    if (!altText) continue;
    // Verify image file exists on disk in dist/
    const diskPath = path.join(distDir, rawSrc.replace(/^\/+/, ''));
    if (!fs.existsSync(diskPath) || !fs.statSync(diskPath).isFile()) continue;
    const absUrl = `${SITE_URL}${rawSrc}`;
    if (seen.has(absUrl)) continue;
    seen.add(absUrl);
    images.push({ loc: absUrl, title: altText.slice(0, 140) });
  }
  return images;
}

// Generate valid XML Sitemap with Google Image Sitemap extension directly from rendered dist/ HTML
const homepageImages = extractSitemapImagesFromHtml(homepageHtml);
const sitemapUrls: Array<{
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
  images: Array<{ loc: string; title?: string }>;
}> = [
  { loc: `${SITE_URL}/`, changefreq: 'daily', priority: '1.0', images: homepageImages },
  ...allPages.map((p) => {
    const htmlFile = path.join(distDir, p.path, 'index.html');
    const htmlContent = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, 'utf8') : '';
    return {
      loc: `${SITE_URL}/${p.path}`,
      lastmod: p.lastmod,
      changefreq: p.changefreq || 'weekly',
      priority: p.priority || '0.7',
      images: extractSitemapImagesFromHtml(htmlContent),
    };
  }),
];

const totalSitemapImages = sitemapUrls.reduce((acc, u) => acc + u.images.length, 0);

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapUrls
  .map((u) => {
    const imageNodes = u.images
      .map(
        (img) => `\n    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>${img.title ? `\n      <image:title>${escapeXml(img.title)}</image:title>` : ''}
    </image:image>`
      )
      .join('');
    return `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${imageNodes}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);

if (fs.existsSync(path.join(publicDir, 'ads.txt'))) {
  fs.copyFileSync(path.join(publicDir, 'ads.txt'), path.join(distDir, 'ads.txt'));
}
if (fs.existsSync(path.join(publicDir, 'robots.txt'))) {
  fs.copyFileSync(path.join(publicDir, 'robots.txt'), path.join(distDir, 'robots.txt'));
}
if (fs.existsSync(path.join(publicDir, 'llms.txt'))) {
  fs.copyFileSync(path.join(publicDir, 'llms.txt'), path.join(distDir, 'llms.txt'));
}

console.log(`Generated static routes: ${generatedCount} pages + 404.html in dist.`);
console.log(`Generated sitemap.xml with ${sitemapUrls.length} verified production URLs and ${totalSitemapImages} image entries in public/ and dist/.`);
