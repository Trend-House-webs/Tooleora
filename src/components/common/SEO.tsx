import { useEffect } from 'react';
import { getCanonicalUrl, DEFAULT_OG_IMAGE, OG_IMAGES, getCategoryOgImage, getOgImageAlt } from '../../config/site';

export interface SEOProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  schema?: Record<string, any> | Array<Record<string, any>>;
}

function resolveDefaultOgImage(canonicalPath: string): string {
  const clean = canonicalPath.trim().replace(/^\/+|\/+$/g, '');
  if (clean === 'guides' || clean.startsWith('guides/')) {
    return OG_IMAGES.guides;
  }
  if (clean.startsWith('category/')) {
    const slug = clean.replace('category/', '');
    return getCategoryOgImage(slug);
  }
  return DEFAULT_OG_IMAGE;
}

function serializeSchemaJson(schema?: Record<string, any> | Array<Record<string, any>>): string {
  if (!schema) return '';
  const schemas = Array.isArray(schema) ? schema : [schema];
  if (schemas.length === 0) return '';
  if (schemas.length === 1) {
    return JSON.stringify(schemas[0], null, 2);
  }
  const cleanSchemas = schemas.map((s) => {
    const { '@context': _, ...rest } = s;
    return rest;
  });
  return JSON.stringify(
    { '@context': 'https://schema.org', '@graph': cleanSchemas },
    null,
    2
  );
}

export function SEO({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  ogImageAlt,
  noindex = false,
  schema,
}: SEOProps) {
  const serializedSchema = serializeSchemaJson(schema);

  useEffect(() => {
    // 1. Document title
    document.title = title;

    // Helper to set or create meta tag
    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Helper to set or create link tag
    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    const canonicalUrl = getCanonicalUrl(canonicalPath);
    const socialImage = ogImage || resolveDefaultOgImage(canonicalPath);
    const socialImageAlt = ogImageAlt || getOgImageAlt(socialImage);

    // 2. Primary Meta & Canonical Tags
    setMeta('name', 'description', description);
    setLink('canonical', canonicalUrl);

    // Robots indexing control
    if (noindex) {
      setMeta('name', 'robots', 'noindex, nofollow');
    } else {
      setMeta('name', 'robots', 'index, follow');
    }

    // 3. Open Graph Tags
    setMeta('property', 'og:site_name', 'Tooleora');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', socialImage);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', socialImageAlt);

    // 4. Twitter Card Tags
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', socialImage);
    setMeta('name', 'twitter:image:alt', socialImageAlt);

    // 5. Schema.org Structured Data
    let scriptTag = document.getElementById('seo-structured-data') as HTMLScriptElement | null;
    if (serializedSchema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'seo-structured-data';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = serializedSchema;
    } else if (scriptTag) {
      scriptTag.remove();
    }

    return () => {
      if (noindex) {
        setMeta('name', 'robots', 'index, follow');
      }
    };
  }, [title, description, canonicalPath, ogType, ogImage, ogImageAlt, noindex, serializedSchema]);

  return null;
}
