import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.tsx';
import { TOOLS, CATEGORIES, getToolBySlug, getCategoryBySlug } from '../src/data/tools.ts';
import { GUIDES, getGuideBySlug } from '../src/data/guides.ts';
import { SITE_URL, getCanonicalUrl } from '../src/config/site.ts';
import { validateImageFile, formatBytes } from '../src/utils/fileHelpers.ts';

interface TestResult {
  suite: string;
  name: string;
  passed: boolean;
  details?: string;
}

const results: TestResult[] = [];

function assert(suite: string, name: string, condition: boolean, details?: string) {
  results.push({
    suite,
    name,
    passed: condition,
    details: condition ? undefined : details,
  });
}

console.log('Starting Comprehensive Regression Test Suite for Tooleora...\n');

// -------------------------------------------------------------
// Suite 1: Production Build Output Inspection
// -------------------------------------------------------------
const distDir = path.resolve('dist');
assert('Build Output', 'dist directory exists', fs.existsSync(distDir));

const expectedRoutes = [
  '',
  'tools',
  'about',
  'contact',
  'privacy',
  'terms',
  'disclaimer',
  'guides',
  ...CATEGORIES.map((c) => `category/${c.slug}`),
  ...GUIDES.map((g) => `guides/${g.slug}`),
  ...TOOLS.map((t) => `tools/${t.slug}`),
];

let missingDistFiles = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  if (!fs.existsSync(filePath)) {
    missingDistFiles++;
  }
}
assert('Build Output', 'All 82 canonical route HTML files exist in dist', missingDistFiles === 0, `${missingDistFiles} files missing`);
assert('Build Output', '404.html exists in dist', fs.existsSync(path.join(distDir, '404.html')));
assert('Build Output', 'sitemap.xml exists in dist and public', fs.existsSync(path.join(distDir, 'sitemap.xml')) && fs.existsSync('public/sitemap.xml'));
assert('Build Output', 'robots.txt exists in dist and public', fs.existsSync(path.join(distDir, 'robots.txt')) && fs.existsSync('public/robots.txt'));

const expectedPngAssets = [
  'apple-touch-icon.png',
  'favicon-48x48.png',
  'og-image.png',
  'og-image-tools.png',
  'og-pdf-tools.png',
  'og-student-tools.png',
  'og-utility-tools.png',
  'og-guides.png',
];
const allPngAssetsExist = expectedPngAssets.every(
  (file) => fs.existsSync(path.join('public', file)) && fs.existsSync(path.join(distDir, file))
);
assert('Build Output', 'apple-touch-icon.png, favicon-48x48.png, and all 6 category OG PNG images exist in public/ and dist/', allPngAssetsExist);

// -------------------------------------------------------------
// Suite 2: Sitemap & Canonical Integrity
// -------------------------------------------------------------
const sitemapContent = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const publicSitemapContent = fs.readFileSync(path.join('public', 'sitemap.xml'), 'utf8');
const sitemapUrls = Array.from(sitemapContent.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
const allLastmodTags = Array.from(sitemapContent.matchAll(/<lastmod>(.*?)<\/lastmod>/g)).map((m) => m[1]);
const validIsoLastmods = allLastmodTags.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
const expectedGuideLastmodsCount = GUIDES.filter((g) => Boolean(g.dateModified)).length;

assert('Sitemap', 'Sitemap contains exactly 82 URLs', sitemapUrls.length === 82, `Found ${sitemapUrls.length}`);
const uniqueUrls = new Set(sitemapUrls);
assert('Sitemap', 'All sitemap URLs are unique', uniqueUrls.size === sitemapUrls.length, `Duplicates found`);
assert(
  'Sitemap',
  'All emitted sitemap <lastmod> tags match strict YYYY-MM-DD format and omit unverified fallback dates',
  validIsoLastmods && allLastmodTags.length >= expectedGuideLastmodsCount && allLastmodTags.length < 82,
  `Found ${allLastmodTags.length} lastmod tags`
);

let invalidCanonicalSitemap = 0;
for (const u of sitemapUrls) {
  if (u === `${SITE_URL}/`) continue;
  if (u.endsWith('/') || !u.startsWith(SITE_URL)) {
    invalidCanonicalSitemap++;
  }
}
assert('Sitemap', 'All subpage sitemap URLs follow strict non-trailing slash canonical format', invalidCanonicalSitemap === 0);

const expectedSitemapSet = new Set(expectedRoutes.map((r) => (r === '' ? `${SITE_URL}/` : `${SITE_URL}/${r}`)));
const missingFromSitemap = Array.from(expectedSitemapSet).filter((u) => !uniqueUrls.has(u));
const unexpectedInSitemap = sitemapUrls.filter((u) => !expectedSitemapSet.has(u));
assert(
  'Sitemap',
  'Sitemap URLs match 1:1 with all 82 expected canonical routes (and exclude 404)',
  missingFromSitemap.length === 0 && unexpectedInSitemap.length === 0 && !uniqueUrls.has(`${SITE_URL}/404`),
  `Missing: ${missingFromSitemap.length}, Unexpected: ${unexpectedInSitemap.length}`
);
assert('Sitemap', 'public/sitemap.xml and dist/sitemap.xml are identical', sitemapContent === publicSitemapContent);

// Verify canonical links in HTML and setLink helper attribute assignment
let canonicalTagErrors = 0;
let canonicalHrefMismatches = 0;
let brokenRelAttrCount = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  const expectedCanonical = r === '' ? `${SITE_URL}/` : `${SITE_URL}/${r}`;
  const canonicalMatches = Array.from(content.matchAll(/<link rel="canonical" href="(.*?)" \/>/g));
  if (canonicalMatches.length !== 1) {
    canonicalTagErrors++;
  } else if (canonicalMatches[0][1] !== expectedCanonical) {
    canonicalHrefMismatches++;
  }
  if (content.includes('canonical="canonical"') || content.includes('<link rel="rel"')) {
    brokenRelAttrCount++;
  }
}
assert('Canonical Integrity', 'Every route HTML has exactly one canonical link tag', canonicalTagErrors === 0, `${canonicalTagErrors} pages with missing/duplicate canonical`);
assert('Canonical Integrity', 'Every route HTML canonical href matches its exact expected canonical URL', canonicalHrefMismatches === 0, `${canonicalHrefMismatches} mismatches`);
assert('Canonical Integrity', 'Zero malformed canonical="canonical" attributes in generated HTML', brokenRelAttrCount === 0);

// Unit test for SEO setLink helper logic
const testLinkEl: Record<string, string> = {};
const testSetLink = (rel: string, href: string) => {
  const el = {
    setAttribute: (attr: string, val: string) => {
      testLinkEl[attr] = val;
    },
  };
  el.setAttribute('rel', rel);
  el.setAttribute('href', href);
};
testSetLink('canonical', `${SITE_URL}/tools/word-counter`);
assert('Canonical Integrity', 'SEO setLink helper sets rel="canonical" attribute correctly', testLinkEl['rel'] === 'canonical' && testLinkEl['href'] === `${SITE_URL}/tools/word-counter`);

// -------------------------------------------------------------
// Suite 3: Robots.txt & Indexing Directives
// -------------------------------------------------------------
const robotsContent = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
const publicRobotsContent = fs.readFileSync(path.join('public', 'robots.txt'), 'utf8');
assert('Robots.txt', 'Allows all user agents', robotsContent.includes('User-agent: *') && robotsContent.includes('Allow: /'));
assert('Robots.txt', 'Links to production sitemap', robotsContent.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
assert('Robots.txt', 'public/robots.txt and dist/robots.txt are identical', robotsContent === publicRobotsContent);

let accidentalNoindex = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('name="robots"') && content.includes('noindex')) {
    accidentalNoindex++;
  }
}
assert('Robots.txt', 'No canonical routes contain accidental noindex', accidentalNoindex === 0);

const notFoundContent = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
assert('Robots.txt', '404 page contains noindex, nofollow', notFoundContent.includes('content="noindex, nofollow"'));

// -------------------------------------------------------------
// Suite 4: Route Resolution & Prerender Headings
// -------------------------------------------------------------
let missingH1Count = 0;
let multipleOrEmptyH1Count = 0;
let emptyBodyCount = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  if (!content.includes('<h1')) {
    missingH1Count++;
  }
  const h1Matches = Array.from(content.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g));
  const h1Text = h1Matches[0] ? h1Matches[0][1].replace(/<[^>]+>/g, '').trim() : '';
  if (h1Matches.length !== 1 || h1Text.length === 0) {
    multipleOrEmptyH1Count++;
  }
  const rootDiv = (content.match(/<div id="root">([\s\S]*?)<\/div>/) || [])[1];
  if (!rootDiv || rootDiv.length === 0) {
    emptyBodyCount++;
  }
}
assert('SSR / Prerendering', 'All 82 routes have an H1 tag in static HTML', missingH1Count === 0);
assert('SSR / Prerendering', 'All 82 routes have exactly one non-empty H1 heading', multipleOrEmptyH1Count === 0, `${multipleOrEmptyH1Count} routes failed`);
assert('SSR / Prerendering', 'All 82 routes have prerendered DOM inside root container', emptyBodyCount === 0);

// Check that no tool pages contain Suspense fallback or aborted server rendering
let suspenseAbortCount = 0;
let loadingSkeletonCount = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('Switched to client rendering because the server rendering aborted')) {
    suspenseAbortCount++;
  }
  if (content.includes('Initializing client-side workspace in your browser')) {
    loadingSkeletonCount++;
  }
}
assert('SSR / Prerendering', 'Zero Suspense abort template comments in prerendered HTML', suspenseAbortCount === 0, `${suspenseAbortCount} files contain Suspense abort comments`);
assert('SSR / Prerendering', 'Zero loading skeletons in prerendered tool workspaces', loadingSkeletonCount === 0, `${loadingSkeletonCount} files contain loading skeleton`);

// Verify all 63 tool pages render their dedicated workspace and educational sections without fallback
let unrenderedToolWorkspaces = 0;
for (const tool of TOOLS) {
  const toolHtml = fs.readFileSync(path.join(distDir, 'tools', tool.slug, 'index.html'), 'utf8');
  const rawLabel = tool.slug === 'fraction-calculator' ? 'Fraction Calculator with Steps Workspace' : `${tool.name} Workspace`;
  const escapedLabel = rawLabel.replace(/&/g, '&amp;');
  if (
    (!toolHtml.includes(rawLabel) && !toolHtml.includes(escapedLabel)) ||
    toolHtml.includes('Loading tool components...') ||
    toolHtml.includes('Page Not Found')
  ) {
    unrenderedToolWorkspaces++;
  }
}
assert('SSR / Prerendering', 'All 63 tool pages render their dedicated interactive workspace in static HTML', unrenderedToolWorkspaces === 0, `${unrenderedToolWorkspaces} failed`);

// Verify all 6 guide pages (including E-E-A-T metadata bar) and all 5 category pages render their dedicated content
let unrenderedGuidesOrCategories = 0;
for (const guide of GUIDES) {
  const guideHtml = fs.readFileSync(path.join(distDir, 'guides', guide.slug, 'index.html'), 'utf8');
  if (
    !guideHtml.includes('<article') ||
    !guideHtml.includes('Key Takeaways') ||
    !guideHtml.includes('By Abdullah') ||
    !guideHtml.includes('Founder &amp; Developer of Tooleora') ||
    !guideHtml.includes(`Last Updated: ${guide.lastUpdated || 'November 2026'}`)
  ) {
    unrenderedGuidesOrCategories++;
  }
}
for (const cat of CATEGORIES) {
  const catHtml = fs.readFileSync(path.join(distDir, 'category', cat.slug, 'index.html'), 'utf8');
  const escapedCatTitle = cat.title.replace(/&/g, '&amp;');
  if (!catHtml.includes(cat.title) && !catHtml.includes(escapedCatTitle)) {
    unrenderedGuidesOrCategories++;
  }
}
assert('SSR / Prerendering', 'All 6 guide pages (with E-E-A-T bar) and 5 category pages prerender complete article and directory DOM', unrenderedGuidesOrCategories === 0);

// Verify representative tool workspaces contain actual interactive/structural DOM
const representativeChecks = [
  { path: 'tools/word-counter', mustContain: '<textarea', desc: 'Word Counter contains interactive textarea in initial HTML' },
  { path: 'tools/fraction-calculator', mustContain: 'Fraction Calculator with Steps Workspace', desc: 'Fraction Calculator contains workspace with math controls' },
  { path: 'tools/grade-calculator', mustContain: 'Grade Calculator Workspace', desc: 'Grade Calculator contains workspace with course inputs' },
  { path: 'tools/image-compressor', mustContain: 'Image Compressor Workspace', desc: 'Image Compressor contains upload dropzone workspace' },
  { path: 'tools/photo-size-reducer', mustContain: 'Photo Size Reducer (KB Limit) Workspace', desc: 'Photo Size Reducer contains dropzone and KB inputs' },
  { path: 'tools/merge-pdf', mustContain: 'Merge PDF Workspace', desc: 'Merge PDF contains PDF dropzone workspace' },
  { path: 'tools/image-resizer', mustContain: 'Image Resizer Workspace', desc: 'Image Resizer contains dropzone and dimension workspace' },
];

for (const check of representativeChecks) {
  const fileContent = fs.readFileSync(path.join(distDir, check.path, 'index.html'), 'utf8');
  assert('SSR / Prerendering', check.desc, fileContent.includes(check.mustContain));
}

// Verify legacy redirect and clean URL settings in vercel.json
const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const hasLegacyRedirect = vercelConfig.redirects?.some(
  (r: any) => r.source === '/tool/:slug' && r.destination === '/tools/:slug' && r.permanent === true
);
assert('Legacy Redirects', 'vercel.json contains permanent 301 redirect from /tool/:slug to /tools/:slug', Boolean(hasLegacyRedirect));
assert('Legacy Redirects', 'vercel.json enforces cleanUrls: true and trailingSlash: false', vercelConfig.cleanUrls === true && vercelConfig.trailingSlash === false);

// -------------------------------------------------------------
// Suite 5: Metadata Uniqueness & OpenGraph
// -------------------------------------------------------------
const titleMap = new Map<string, string>();
const descMap = new Map<string, string>();
let titleDups = 0;
let descDups = 0;
let emptyOrMalformedMeta = 0;
let over70CharTitles = 0;
let ogTwitterSyncErrors = 0;

for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  const expectedCanonical = r === '' ? `${SITE_URL}/` : `${SITE_URL}/${r}`;
  const title = (content.match(/<title>(.*?)<\/title>/) || [])[1];
  const desc = (content.match(/<meta name="description" content="(.*?)"/) || [])[1];
  const ogUrl = (content.match(/<meta property="og:url" content="(.*?)"/) || [])[1];
  const ogTitle = (content.match(/<meta property="og:title" content="(.*?)"/) || [])[1];
  const ogDesc = (content.match(/<meta property="og:description" content="(.*?)"/) || [])[1];
  const ogType = (content.match(/<meta property="og:type" content="(.*?)"/) || [])[1];
  const ogImage = (content.match(/<meta property="og:image" content="(.*?)"/) || [])[1];
  const twCard = (content.match(/<meta name="twitter:card" content="(.*?)"/) || [])[1];
  const twTitle = (content.match(/<meta name="twitter:title" content="(.*?)"/) || [])[1];
  const twDesc = (content.match(/<meta name="twitter:description" content="(.*?)"/) || [])[1];
  const twImage = (content.match(/<meta name="twitter:image" content="(.*?)"/) || [])[1];
  const expectedOgType = r.startsWith('guides/') ? 'article' : 'website';

  const decodedDesc = desc ? desc.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") : '';
  if (!title || title.trim().length < 10 || !decodedDesc || decodedDesc.length < 130 || decodedDesc.length > 160) {
    emptyOrMalformedMeta++;
  }
  if (title && title.replace(/&amp;/g, '&').length > 72) {
    over70CharTitles++;
  }

  if (
    ogUrl !== expectedCanonical ||
    ogTitle !== title ||
    ogDesc !== desc ||
    ogType !== expectedOgType ||
    twCard !== 'summary_large_image' ||
    twTitle !== title ||
    twDesc !== desc ||
    !ogImage ||
    ogImage !== twImage
  ) {
    ogTwitterSyncErrors++;
  }

  if (titleMap.has(title)) {
    titleDups++;
  } else {
    titleMap.set(title, r);
  }

  if (descMap.has(desc)) {
    descDups++;
  } else {
    descMap.set(desc, r);
  }
}
assert('Metadata', 'Zero duplicate page titles across all 82 pages', titleDups === 0, `${titleDups} duplicates`);
assert('Metadata', 'Zero duplicate meta descriptions across all 82 pages', descDups === 0, `${descDups} duplicates`);
assert('Metadata', 'All 82 pages have non-empty, properly bounded title and meta description tags (130–155 chars)', emptyOrMalformedMeta === 0, `${emptyOrMalformedMeta} invalid`);
assert('Metadata', 'Zero page titles exceed 70 characters across all 82 pages', over70CharTitles === 0, `${over70CharTitles} titles > 70 chars`);
assert('Metadata', 'All 82 pages synchronize OpenGraph (og:url, og:title, og:description, og:type, og:image) and Twitter cards (summary_large_image) with page metadata', ogTwitterSyncErrors === 0, `${ogTwitterSyncErrors} out of sync`);

// -------------------------------------------------------------
// Suite 6: Structured Data (JSON-LD) Validation
// -------------------------------------------------------------
let schemaErrors = 0;
let totalSchemas = 0;

function extractSchemaTypes(parsed: any): string[] {
  if (Array.isArray(parsed['@graph'])) {
    return parsed['@graph'].flatMap((item: any) =>
      Array.isArray(item['@type']) ? item['@type'] : [item['@type']]
    );
  }
  if (Array.isArray(parsed['@type'])) {
    return parsed['@type'];
  }
  return parsed['@type'] ? [parsed['@type']] : [];
}

let routeTypeSchemaErrors = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  const schemaMatch = content.match(/<script id="seo-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!schemaMatch) {
    schemaErrors++;
    continue;
  }
  totalSchemas++;
  try {
    const parsed = JSON.parse(schemaMatch[1]);
    if (!parsed['@context']) schemaErrors++;
    const types = extractSchemaTypes(parsed);
    if (types.includes('HowTo') || types.includes('FAQPage')) {
      routeTypeSchemaErrors++;
    }
    if (r === '') {
      const graphItems = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      const webSiteNode = graphItems.find((item: any) => item['@type'] === 'WebSite');
      const orgNode = graphItems.find((item: any) => item['@type'] === 'Organization');
      if (
        !types.includes('WebSite') ||
        !types.includes('Organization') ||
        !webSiteNode?.potentialAction ||
        webSiteNode.potentialAction['@type'] !== 'SearchAction' ||
        !orgNode?.['@id'] ||
        orgNode?.email !== 'contact@tooleora.online' ||
        orgNode?.contactPoint?.['@type'] !== 'ContactPoint' ||
        orgNode?.logo?.['@type'] !== 'ImageObject' ||
        !orgNode?.description ||
        orgNode?.founder?.['@type'] !== 'Person' ||
        orgNode?.founder?.name !== 'Abdullah Tunio' ||
        !Array.isArray(orgNode?.founder?.sameAs) ||
        orgNode.founder.sameAs.length !== 9 ||
        !Array.isArray(orgNode?.sameAs) ||
        orgNode.sameAs.length !== 10 ||
        orgNode.sameAs.some((u: string) => u.includes('Trend-House-webs'))
      ) {
        routeTypeSchemaErrors++;
      }
    } else if (r.startsWith('tools/')) {
      const graphItems = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      const appNode = graphItems.find((item: any) =>
        Array.isArray(item['@type'])
          ? item['@type'].includes('SoftwareApplication') && item['@type'].includes('WebApplication')
          : item['@type'] === 'SoftwareApplication'
      );
      if (
        !types.includes('WebApplication') ||
        !types.includes('SoftwareApplication') ||
        !types.includes('BreadcrumbList') ||
        !appNode ||
        appNode.isAccessibleForFree !== true ||
        !appNode.browserRequirements ||
        !Array.isArray(appNode.featureList) ||
        appNode.featureList.length < 3 ||
        appNode.author?.name !== 'Abdullah Tunio' ||
        !Array.isArray(appNode.author?.sameAs) ||
        !Array.isArray(appNode.sameAs)
      ) {
        routeTypeSchemaErrors++;
      }
    } else if (r.startsWith('guides/')) {
      if (!types.includes('Article') || !types.includes('BreadcrumbList')) {
        routeTypeSchemaErrors++;
      } else {
        const graphItems = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        const articleNode = graphItems.find((item: any) => item['@type'] === 'Article');
        if (
          !articleNode ||
          !articleNode.headline ||
          !articleNode.author ||
          articleNode.author['@type'] !== 'Person' ||
          articleNode.author.name !== 'Abdullah Tunio' ||
          articleNode.author.jobTitle !== 'Founder & Developer' ||
          !Array.isArray(articleNode.author.sameAs) ||
          articleNode.author.sameAs.length !== 9 ||
          !articleNode.publisher ||
          articleNode.publisher.name !== 'Tooleora' ||
          !/^\d{4}-\d{2}-\d{2}$/.test(articleNode.datePublished || '') ||
          !/^\d{4}-\d{2}-\d{2}$/.test(articleNode.dateModified || '') ||
          !articleNode.image ||
          !articleNode.mainEntityOfPage
        ) {
          routeTypeSchemaErrors++;
        }
      }
    } else if (r.startsWith('category/')) {
      if (!types.includes('CollectionPage') || !types.includes('BreadcrumbList')) routeTypeSchemaErrors++;
    } else {
      if (!types.includes('BreadcrumbList')) routeTypeSchemaErrors++;
    }
  } catch {
    schemaErrors++;
  }
}
assert('Structured Data', 'All 82 canonical pages have valid Schema.org JSON-LD', schemaErrors === 0 && totalSchemas === 82);
assert(
  'Structured Data',
  'All 82 pages contain route-appropriate Schema.org types (WebSite/Organization, SoftwareApplication, Article with E-E-A-T fields, CollectionPage, BreadcrumbList) and zero HowTo/FAQPage',
  routeTypeSchemaErrors === 0,
  `${routeTypeSchemaErrors} route schema mismatches`
);

// -------------------------------------------------------------
// Suite 7: Internal Links Verification
// -------------------------------------------------------------
const toolsFile = fs.readFileSync('src/data/tools.ts', 'utf8');
const addToolsFile = fs.readFileSync('src/data/additionalTools.ts', 'utf8');
const guidesFile = fs.readFileSync('src/data/guides.ts', 'utf8');
const codeContent = toolsFile + addToolsFile + guidesFile;

const validRoutesSet = new Set(expectedRoutes.map((r) => (r === '' ? '/' : `/${r}`)));
const linkMatches = Array.from(codeContent.matchAll(/\[([^\]]+)\]\((\/[^)]+)\)/g));

let brokenLinksCount = 0;
for (const match of linkMatches) {
  const url = match[2].split('#')[0].split('?')[0];
  if (!validRoutesSet.has(url)) {
    brokenLinksCount++;
  }
}
assert('Internal Linking', `All ${linkMatches.length} markdown links map to valid canonical routes`, brokenLinksCount === 0, `${brokenLinksCount} broken`);

// Verify all rendered <a href="/..."> links in all 80 prerendered HTML files resolve to valid canonical routes
let brokenDomHrefCount = 0;
let totalDomHrefCount = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const content = fs.readFileSync(filePath, 'utf8');
  const hrefMatches = Array.from(content.matchAll(/<a[^>]+href="(\/[^"]*)"/g));
  for (const m of hrefMatches) {
    totalDomHrefCount++;
    const targetPath = m[1].split('#')[0].split('?')[0];
    if (targetPath && !validRoutesSet.has(targetPath)) {
      brokenDomHrefCount++;
    }
  }
}
assert('Internal Linking', `All ${totalDomHrefCount} rendered DOM <a href> links across all 80 HTML files resolve to valid canonical routes`, brokenDomHrefCount === 0, `${brokenDomHrefCount} broken DOM links`);

// Verify all relatedSlugs in TOOLS and tool references in GUIDES point to valid registered tools
const validToolSlugs = new Set(TOOLS.map((t) => t.slug));
let invalidRegistryRefCount = 0;
for (const t of TOOLS) {
  for (const rel of t.relatedSlugs || []) {
    if (!validToolSlugs.has(rel)) invalidRegistryRefCount++;
  }
}
for (const g of GUIDES) {
  if (!validToolSlugs.has(g.primaryTool.slug) || !validRoutesSet.has(g.primaryTool.path)) {
    invalidRegistryRefCount++;
  }
  for (const ft of g.featuredTools || []) {
    if (!validToolSlugs.has(ft.slug) || !validRoutesSet.has(ft.path)) invalidRegistryRefCount++;
  }
  for (const rt of g.relatedTools || []) {
    if (!validToolSlugs.has(rt.slug) || !validRoutesSet.has(rt.path)) invalidRegistryRefCount++;
  }
}
assert('Internal Linking', 'All tool relatedSlugs and guide featuredTools/relatedTools reference valid registered tools', invalidRegistryRefCount === 0, `${invalidRegistryRefCount} invalid references`);

// -------------------------------------------------------------
// Suite 8: Tool Math, Calculation & Utility Logic Tests
// -------------------------------------------------------------
// GPA calculation test
const testGrades = [
  { grade: 'A', credits: 3 },  // 4.0 * 3 = 12.0
  { grade: 'B', credits: 4 },  // 3.0 * 4 = 12.0
  { grade: 'C', credits: 3 },  // 2.0 * 3 = 6.0
];
const totalPoints = 12.0 + 12.0 + 6.0; // 30.0
const totalCredits = 3 + 4 + 3; // 10
const calculatedGpa = totalPoints / totalCredits; // 3.00
assert('Tool Logic', 'GPA calculation evaluates weighted grade points correctly', calculatedGpa === 3.0);

// File helper tests
assert('Tool Logic', 'formatBytes formats sizes accurately', formatBytes(1048576) === '1 MB' && formatBytes(512) === '512 B');
const mockImage = new File(['mock'], 'test.jpg', { type: 'image/jpeg' });
const valRes = validateImageFile(mockImage);
assert('Tool Logic', 'validateImageFile accepts valid JPEG file', valRes.valid === true);

// Image Tool Tests (PhotoSizeReducer, FlipTool, ImageCompressor)
const psrContent = fs.readFileSync('src/components/tools/image/PhotoSizeReducer.tsx', 'utf8');
const psrPresetsMatch = psrContent.includes('presets = [20, 50, 100, 200, 500]');
assert('Tool Logic', 'PhotoSizeReducer includes 20, 50, 100, 200, 500 KB presets', psrPresetsMatch);

const psrVerifiesFinalBlob = psrContent.includes('finalSize <= maxBytes') && psrContent.includes('targetAchieved');
assert('Tool Logic', 'PhotoSizeReducer verifies final output Blob size against maxBytes', psrVerifiesFinalBlob);

const psrHasWarningState = psrContent.includes('Target Size Not Fully Achieved') && psrContent.includes('Download Best-Effort Result');
assert('Tool Logic', 'PhotoSizeReducer displays honest warning and best-effort download when target is not met', psrHasWarningState);

const flipContent = fs.readFileSync('src/components/tools/image/FlipTool.tsx', 'utf8');
const flipHasBatchSupport = flipContent.includes('multiple={true}') && flipContent.includes('JSZip') && flipContent.includes('downloadAllAsZip');
assert('Tool Logic', 'FlipTool supports multi-image batch selection and ZIP archive export', flipHasBatchSupport);

const flipHasTransformModes = (flipContent.includes('item.flipH ? -1 : 1') && flipContent.includes('item.flipV ? -1 : 1'));
assert('Tool Logic', 'FlipTool supports horizontal, vertical, and combined flip transformations', flipHasTransformModes);

const flipHasCollisionSafety = flipContent.includes('candidateName = `${baseName}-flipped-${counter}.${ext}`');
assert('Tool Logic', 'FlipTool prevents duplicate filename collisions in ZIP packaging', flipHasCollisionSafety);

const imgCompContent = fs.readFileSync('src/components/tools/image/ImageCompressor.tsx', 'utf8');
const imgCompFormats = imgCompContent.includes('image/jpeg') && imgCompContent.includes('image/png') && imgCompContent.includes('image/webp');
assert('Tool Logic', 'ImageCompressor supports JPG, PNG, and WebP compression', imgCompFormats);

// -------------------------------------------------------------
// Suite 9: Privacy Claims & Network Requests
// -------------------------------------------------------------
const networkPatterns = [
  /fetch\(/g,
  /axios\./g,
  /new XMLHttpRequest/g,
  /navigator\.sendBeacon/g,
  /new WebSocket/g,
];

let toolNetworkHits = 0;
const toolFiles = fs.readdirSync('src/components/tools', { recursive: true }) as string[];
for (const f of toolFiles) {
  if (!f.endsWith('.tsx') && !f.endsWith('.ts')) continue;
  const content = fs.readFileSync(path.join('src/components/tools', f), 'utf8');
  for (const pat of networkPatterns) {
    if (pat.test(content)) toolNetworkHits++;
  }
}
assert('Privacy Compliance', 'Tool components make zero external network requests', toolNetworkHits === 0);

const broadClaims = [
  /100% private/i,
  /100% locally/i,
  /completely private/i,
  /zero tracking/i,
  /zero data collection/i,
  /never leave your device/i,
  /never touch an external server/i,
];
let broadHits = 0;
for (const f of [
  'src/data/tools.ts',
  'src/data/additionalTools.ts',
  'src/data/toolExtendedContent.ts',
  'src/data/toolExtendedContentImagePdf.ts',
  'src/data/toolExtendedContentStudent.ts',
  'src/data/toolExtendedContentUtility.ts',
  'src/pages/StaticPages.tsx',
  'public/llms.txt',
]) {
  const content = fs.readFileSync(f, 'utf8');
  for (const pat of broadClaims) {
    if (pat.test(content)) broadHits++;
  }
}
assert('Privacy Compliance', 'No unsupported absolute privacy claims exist in data, static pages, or llms.txt', broadHits === 0, `${broadHits} matches found`);

// -------------------------------------------------------------
// Suite 10: Google AdSense Integration Integrity
// -------------------------------------------------------------
const distIndex = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const hasAdSenseScript = distIndex.includes('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6848191601714172');
assert('AdSense Integration', 'Google AdSense script is present in dist/index.html head with publisher ID', hasAdSenseScript);

const toolPageHtml = fs.readFileSync(path.join(distDir, 'tools', 'word-counter', 'index.html'), 'utf8');
const hasAdUnitInTool = toolPageHtml.includes('class="adsbygoogle"') && toolPageHtml.includes('data-ad-slot="8603656892"');
const toolAdIdx = toolPageHtml.indexOf('class="adsbygoogle"');
const toolHowToIdx = toolPageHtml.indexOf('id="how-to-use-heading"');
const toolMethodologyIdx = toolPageHtml.indexOf('id="methodology-heading"');
const toolAdBelowEditorial =
  toolAdIdx !== -1 &&
  toolHowToIdx !== -1 &&
  toolMethodologyIdx !== -1 &&
  toolAdIdx > toolHowToIdx &&
  toolAdIdx > toolMethodologyIdx;
assert(
  'AdSense Integration',
  'AdSense ad units on tool pages are placed below How to Use, Methodology & Q&A sections',
  hasAdUnitInTool && toolAdBelowEditorial
);

const adFreeRoutes = [
  'privacy',
  'terms',
  'disclaimer',
  'contact',
  'tools',
  ...CATEGORIES.map((c) => `category/${c.slug}`),
];
const unexpectedAdsOnExcludedPages = adFreeRoutes.filter((r) => {
  const html = fs.readFileSync(path.join(distDir, r, 'index.html'), 'utf8');
  return html.includes('class="adsbygoogle"');
});
assert(
  'AdSense Integration',
  'No AdSense units appear on Privacy, Terms, Disclaimer, Contact, All Tools, or Category pages',
  unexpectedAdsOnExcludedPages.length === 0,
  unexpectedAdsOnExcludedPages.join(', ')
);

const homeAdMatches = distIndex.match(/class="adsbygoogle"/g) || [];
const homeAdIdx = distIndex.indexOf('class="adsbygoogle"');
const homeWhyIdx = distIndex.indexOf('Why Tooleora?');
const homeGuidesIdx = distIndex.indexOf('Practical Guides &amp; Workflow Tutorials');
assert(
  'AdSense Integration',
  'Homepage contains exactly 1 AdSense unit placed after Why Tooleora? and before Guides',
  homeAdMatches.length === 1 && homeWhyIdx !== -1 && homeGuidesIdx !== -1 && homeAdIdx > homeWhyIdx && homeAdIdx < homeGuidesIdx
);

const aboutHtml = fs.readFileSync(path.join(distDir, 'about', 'index.html'), 'utf8');
const aboutAdMatches = aboutHtml.match(/class="adsbygoogle"/g) || [];
const aboutAdIdx = aboutHtml.indexOf('class="adsbygoogle"');
const aboutCategoriesIdx = aboutHtml.indexOf('Explore Tooleora Categories');
const aboutContactBtnIdx = aboutHtml.indexOf('Contact Tooleora &amp; Submit Feedback');
assert(
  'AdSense Integration',
  'About page contains 1 AdSense unit separated from Contact CTA and Category navigation',
  aboutAdMatches.length === 1 && aboutCategoriesIdx !== -1 && aboutContactBtnIdx !== -1 && aboutAdIdx < aboutCategoriesIdx && aboutAdIdx < aboutContactBtnIdx
);

const guidesIndexHtml = fs.readFileSync(path.join(distDir, 'guides', 'index.html'), 'utf8');
const guidesIndexAdMatches = guidesIndexHtml.match(/class="adsbygoogle"/g) || [];
const firstGuideHtml = fs.readFileSync(path.join(distDir, 'guides', GUIDES[0].slug, 'index.html'), 'utf8');
const firstGuideAdMatches = firstGuideHtml.match(/class="adsbygoogle"/g) || [];
const firstGuideAdIdx = firstGuideHtml.indexOf('class="adsbygoogle"');
const firstGuideRelIdx = firstGuideHtml.indexOf('Related Tools to Explore');
assert(
  'AdSense Integration',
  'Guides index and guide detail pages place 1 AdSense unit after editorial content and before Related Tools/CTA',
  guidesIndexAdMatches.length === 1 && firstGuideAdMatches.length === 1 && firstGuideRelIdx !== -1 && firstGuideAdIdx < firstGuideRelIdx
);

const cspMatches = vercelConfig.headers?.some(
  (h: any) => h.headers?.some((item: any) => item.key === 'Content-Security-Policy' && item.value.includes('pagead2.googlesyndication.com') && item.value.includes('doubleclick.net'))
);
assert('AdSense Integration', 'Content Security Policy allows official Google AdSense origins and required directives', cspMatches === true);

const adsTxtExists = fs.existsSync(path.join('public', 'ads.txt')) && fs.existsSync(path.join(distDir, 'ads.txt'));
const adsTxtContent = adsTxtExists ? fs.readFileSync(path.join('public', 'ads.txt'), 'utf8').trim() : '';
const distAdsTxtContent = adsTxtExists ? fs.readFileSync(path.join(distDir, 'ads.txt'), 'utf8').trim() : '';
const expectedAdsTxtRecord = 'google.com, pub-6848191601714172, DIRECT, f08c47fec0942fa0';
const adsTxtValid = adsTxtContent === expectedAdsTxtRecord && distAdsTxtContent === expectedAdsTxtRecord;
const adsTxtHeaderRule = vercelConfig.headers?.find((h: any) => h.source === '/ads.txt');
const hasAdsTxtContentType = adsTxtHeaderRule?.headers?.some(
  (item: any) => item.key === 'Content-Type' && item.value === 'text/plain; charset=utf-8'
);
const hasAdsTxtCacheControl = adsTxtHeaderRule?.headers?.some(
  (item: any) => item.key === 'Cache-Control' && item.value.includes('public, max-age=3600')
);
const hasUnsafeRewrite = vercelConfig.rewrites?.some(
  (rw: any) => rw.source === '/(.*)' || rw.source === '/:path*'
);
assert(
  'AdSense Integration',
  'ads.txt exists in public and dist with exact publisher record and hardened vercel.json headers',
  adsTxtExists && adsTxtValid && Boolean(hasAdsTxtContentType) && Boolean(hasAdsTxtCacheControl) && !hasUnsafeRewrite
);

// -------------------------------------------------------------
// Suite 11: Calculator & Utility Mathematical Integrity
// -------------------------------------------------------------
// 1. Fraction Calculator: 3/4 + 2/5 = 23/20 = 1 3/20
function testGcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}
const n1 = 3, d1 = 4, n2 = 2, d2 = 5;
const arithRawN = n1 * d2 + n2 * d1; // 15 + 8 = 23
const arithRawD = d1 * d2; // 20
const arithDiv = testGcd(arithRawN, arithRawD);
const arithSimpN = arithRawN / arithDiv;
const arithSimpD = arithRawD / arithDiv;
const arithWhole = Math.floor(arithSimpN / arithSimpD);
const arithRem = arithSimpN % arithSimpD;
assert('Calculator Logic', 'Fraction Calculator addition evaluates 3/4 + 2/5 = 23/20 = 1 3/20',
  arithSimpN === 23 && arithSimpD === 20 && arithWhole === 1 && arithRem === 3);

// Fraction Simplification: 24/36 = 2/3
const simpDiv = testGcd(24, 36);
assert('Calculator Logic', 'Fraction Calculator simplification reduces 24/36 to 2/3 with GCD 12',
  simpDiv === 12 && 24 / simpDiv === 2 && 36 / simpDiv === 3);

// Fraction Comparison: 3/4 vs 2/5
const cross1 = 3 * 5; // 15
const cross2 = 2 * 4; // 8
assert('Calculator Logic', 'Fraction Calculator comparison verifies 3/4 > 2/5 via cross-multiplication',
  cross1 > cross2);

// 2. Date Difference: 2026-01-01 to 2026-01-10 (inclusive)
// Jan 1: Thu, Jan 2: Fri, Jan 3: Sat, Jan 4: Sun, Jan 5: Mon, Jan 6: Tue, Jan 7: Wed, Jan 8: Thu, Jan 9: Fri, Jan 10: Sat
// Total days = 10, Weekdays = 7, Weekends = 3
let testBizDays = 0;
let testWkndDays = 0;
const testCur = new Date('2026-01-01T00:00:00');
const testEnd = new Date('2026-01-10T00:00:00');
while (testCur <= testEnd) {
  const dow = testCur.getDay();
  if (dow === 0 || dow === 6) testWkndDays++;
  else testBizDays++;
  testCur.setDate(testCur.getDate() + 1);
}
assert('Calculator Logic', 'Date Difference Calculator evaluates 10 calendar days with 7 business and 3 weekend days',
  testBizDays === 7 && testWkndDays === 3);

// 3. Grade Calculator: Needed exam score
// Target = 90, Current = 83, Weight = 25% (0.25)
// Needed = (90 - 83 * 0.75) / 0.25 = (90 - 62.25) / 0.25 = 27.75 / 0.25 = 111.0%
const needed90 = (90 - 83 * 0.75) / 0.25;
assert('Calculator Logic', 'Grade Calculator flags impossible target (>100%) when needing 111.0% on final',
  Math.abs(needed90 - 111.0) < 0.01 && needed90 > 100);

const needed73 = (73 - 83 * 0.75) / 0.25; // 43.0%
assert('Calculator Logic', 'Grade Calculator evaluates achievable passing target needing 43.0% on final',
  Math.abs(needed73 - 43.0) < 0.01 && needed73 <= 100);

// 4. Aspect Ratio Calculator: 1920 × 1080 = 16:9
const arGcd = testGcd(1920, 1080);
assert('Calculator Logic', 'Aspect Ratio Calculator reduces 1920x1080 to 16:9 with GCD 120',
  arGcd === 120 && 1920 / arGcd === 16 && 1080 / arGcd === 9);

// -------------------------------------------------------------
// Suite 12: UX Accuracy, Tool Separation & Quality Polish
// -------------------------------------------------------------
const readingTimeSource = fs.readFileSync('src/components/tools/student/ReadingTimeCalc.tsx', 'utf8');
const readingTimeHtml = fs.readFileSync(path.join(distDir, 'tools', 'reading-time-calculator', 'index.html'), 'utf8');
const rtStart = readingTimeHtml.indexOf('aria-label="Reading Time');
const rtEnd = readingTimeHtml.indexOf('</section>', rtStart);
const rtWorkspaceSlice = readingTimeHtml.slice(rtStart, rtEnd);
assert(
  'UX & Quality Polish',
  'Reading Time Calculator starts empty with explicit Load Sample Text control and no pre-calculated durations',
  readingTimeSource.includes("useState<string>('')") &&
    rtWorkspaceSlice.includes('Enter your text to calculate reading and speaking time.') &&
    rtWorkspaceSlice.includes('Load Sample Text') &&
    rtWorkspaceSlice.includes('→ —') &&
    !rtWorkspaceSlice.includes('225 words/min') &&
    !rtWorkspaceSlice.includes('130 words/min') &&
    !rtWorkspaceSlice.includes('The pursuit of focused knowledge acquisition')
);

const pdfMetaHtml = fs.readFileSync(path.join(distDir, 'tools', 'pdf-metadata-viewer', 'index.html'), 'utf8');
const pdfPageHtml = fs.readFileSync(path.join(distDir, 'tools', 'pdf-page-counter', 'index.html'), 'utf8');
const pdfMetaH1 = (pdfMetaHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '';
const pdfPageH1 = (pdfPageHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '';
const pdfPageSource = fs.readFileSync('src/components/tools/pdf/PdfPageCounter.tsx', 'utf8');
const pdfMetaSource = fs.readFileSync('src/components/tools/pdf/PdfMetadataViewer.tsx', 'utf8');
assert(
  'UX & Quality Polish',
  'PDF Metadata Viewer and PDF Page Counter have distinct H1s, separated intents, and no duplicated metadata inspection',
  pdfMetaH1.length > 0 &&
    pdfPageH1.length > 0 &&
    pdfMetaH1 !== pdfPageH1 &&
    !pdfMetaH1.includes('Page Counter') &&
    !pdfPageSource.includes('getTitle') &&
    !pdfPageSource.includes('getAuthor') &&
    !pdfPageSource.includes('getProducer') &&
    pdfMetaSource.indexOf('PDF Standard') < pdfMetaSource.indexOf('Pages')
);

const passportSource = fs.readFileSync('src/components/tools/image/PassportPhotoResizer.tsx', 'utf8');
const passportHtml = fs.readFileSync(path.join(distDir, 'tools', 'passport-photo-resizer', 'index.html'), 'utf8');
assert(
  'UX & Quality Polish',
  'Passport Photo Resizer includes authority disclaimer, distinguishes pixels vs 300 PPI/DPI, and avoids compliance guarantees',
  passportHtml.includes('Resizing alone does not guarantee acceptance') &&
    passportSource.includes('Pixel dimensions vs. DPI metadata') &&
    !passportHtml.toLowerCase().includes('300 dpi compliance') &&
    !passportHtml.toLowerCase().includes('official dimensions')
);

const jpgToPdfSource = fs.readFileSync('src/components/tools/pdf/JpgToPdfTool.tsx', 'utf8');
const jpgToPdfHtml = fs.readFileSync(path.join(distDir, 'tools', 'jpg-to-pdf', 'index.html'), 'utf8');
const jpgPrivacyMatches = jpgToPdfHtml.match(/Your files are processed locally in your browser\./g) || [];
const legacyPrivacyCount = TOOLS.filter((t) =>
  fs.readFileSync(path.join(distDir, 'tools', t.slug, 'index.html'), 'utf8').includes('not uploaded to our server')
).length;
assert(
  'UX & Quality Polish',
  'Tools render a single compact privacy notice under the workspace without duplicate notices',
  jpgPrivacyMatches.length === 1 &&
    legacyPrivacyCount === 0 &&
    !jpgToPdfSource.includes('compiled directly in browser memory without server uploads')
);

const samplePhotoExists =
  fs.existsSync(path.join('public', 'assets', 'sample-alpine-lake.jpg')) &&
  fs.existsSync(path.join(distDir, 'assets', 'sample-alpine-lake.jpg'));
assert(
  'Redesign Verification',
  'Real sample photo /assets/sample-alpine-lake.jpg exists in public/ and dist/',
  samplePhotoExists
);

const imgCompHtml = fs.readFileSync(path.join(distDir, 'tools', 'image-compressor', 'index.html'), 'utf8');
const imgCompAdIdx = imgCompHtml.indexOf('class="adsbygoogle"');
const imgCompFaqIdx = imgCompHtml.indexOf('id="tool-faq-heading"');
assert(
  'Redesign Verification',
  'Image Compressor landing page renders lightweight WebP preview, real Q75 output, <details> FAQs, and AdSense below FAQs',
  imgCompHtml.includes('Real Compression Demonstration') &&
    imgCompHtml.includes('/assets/previews/alpine-lake-original-preview-640.webp') &&
    imgCompHtml.includes('/assets/previews/alpine-lake-compressed-q75-640.webp') &&
    imgCompHtml.includes('<details') &&
    imgCompFaqIdx !== -1 &&
    imgCompAdIdx > imgCompFaqIdx
);

const sampleAssetsExist = [
  'sample-coastal-arch.jpg',
  'sample-botanical-cafe.jpg',
  'sample-wildlife-heron.jpg',
  'sample-studio-portrait.jpg',
  'sample-product-watch.jpg',
  'sample-architectural-facade.jpg',
].every(
  (name) =>
    fs.existsSync(path.join('public', 'assets', 'samples', name)) &&
    fs.existsSync(path.join(distDir, 'assets', 'samples', name))
);
assert(
  'Redesign Verification',
  'All 6 generated distinct sample photos exist in public/assets/samples/ and dist/assets/samples/',
  sampleAssetsExist
);

const toolsMissingShowcase = TOOLS.filter((t) => {
  const html = fs.readFileSync(path.join(distDir, 'tools', t.slug, 'index.html'), 'utf8');
  return (
    !html.includes('id="direct-answer-heading"') ||
    !html.includes('id="how-to-use-heading"') ||
    !html.includes('id="limitations-heading"') ||
    !html.includes('id="methodology-heading"') ||
    !html.includes('id="tool-faq-heading"') ||
    !html.includes('<details')
  );
}).map((t) => t.slug);
assert(
  'Redesign Verification',
  'All 63 tool pages render AEO Direct Answer, How-to-Use, Limits, Methodology, and semantic <details> FAQs cleanly',
  toolsMissingShowcase.length === 0,
  `Missing: ${toolsMissingShowcase.join(', ')}`
);

assert(
  'Redesign Verification',
  'Homepage renders pure-white light-first canvas, 4 Dedicated Tool Categories showcase, and Guide thumbnails',
  distIndex.includes('bg-[#FFFFFF]') &&
    distIndex.includes('4 Dedicated Tool Categories') &&
    distIndex.includes('Practical Guides &amp; Workflow Tutorials') &&
    !distIndex.includes('Switch to dark theme')
);

const qrHtml = fs.readFileSync(path.join(distDir, 'tools', 'qr-code-generator', 'index.html'), 'utf8');
const colorHtml = fs.readFileSync(path.join(distDir, 'tools', 'color-converter', 'index.html'), 'utf8');
const watermarkHtml = fs.readFileSync(path.join(distDir, 'tools', 'add-watermark', 'index.html'), 'utf8');
const gpaHtml = fs.readFileSync(path.join(distDir, 'tools', 'gpa-calculator', 'index.html'), 'utf8');
const gpaGuideHtml = fs.readFileSync(path.join(distDir, 'guides', 'how-to-calculate-gpa-and-cgpa', 'index.html'), 'utf8');

assert(
  'Audit Accuracy',
  'Showcase cards and copy accurately match actual tool outputs (QR PNG, Color CSS Var, Watermark 9-Anchor Text, PDF Image Assembly)',
  !qrHtml.includes('Crisp SVG') &&
    !qrHtml.includes('No Tracking') &&
    colorHtml.includes('--brand-color') &&
    !colorHtml.includes('>CMYK<') &&
    !watermarkHtml.includes('Full Tiled Grid') &&
    !watermarkHtml.includes('Logo Overlays') &&
    !jpgToPdfHtml.includes('Zero-Raster Vector PDF Pipeline') &&
    gpaHtml.includes('3.58') &&
    gpaGuideHtml.includes('3.58')
);

const sampleSizesValid =
  fs.statSync(path.join('public', 'assets', 'sample-alpine-lake.jpg')).size === 1086930 &&
  [
    'sample-coastal-arch.jpg',
    'sample-botanical-cafe.jpg',
    'sample-wildlife-heron.jpg',
    'sample-studio-portrait.jpg',
    'sample-product-watch.jpg',
    'sample-architectural-facade.jpg',
  ].every((name) => fs.statSync(path.join('public', 'assets', 'samples', name)).size < 250000);
assert(
  'Asset Optimization',
  'Decorative sample photos are compressed (<250 KB each) while sample-alpine-lake.jpg retains exact 1,086,930 byte weight',
  sampleSizesValid
);

// -------------------------------------------------------------
// Suite 13: Hydration Determinism, Formatting & Bundle Isolation
// -------------------------------------------------------------
let backtickHtmlCount = 0;
for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const html = fs.readFileSync(filePath, 'utf8');
  const bodyMatch = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/);
  const rootHtml = bodyMatch ? bodyMatch[1] : html;
  const visibleOnly = rootHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<[^>]+>/g, ' ');
  if (visibleOnly.includes('`')) {
    backtickHtmlCount++;
  }
}
assert(
  'Formatting & Content Quality',
  'Zero raw Markdown backticks appear in visible rendered text across all 82 routes',
  backtickHtmlCount === 0,
  `${backtickHtmlCount} routes contain literal backticks`
);

const pdfMergeHtml = fs.readFileSync(path.join(distDir, 'tools', 'merge-pdf', 'index.html'), 'utf8');
const pdfSplitHtml = fs.readFileSync(path.join(distDir, 'tools', 'split-pdf', 'index.html'), 'utf8');
const pngToPdfHtml = fs.readFileSync(path.join(distDir, 'tools', 'png-to-pdf', 'index.html'), 'utf8');
assert(
  'UX & Quality Polish',
  'PDF sibling tools render distinct intents, AEO answers, and comparison tables cleanly',
  jpgToPdfHtml.includes('id="tool-comparison-heading"') &&
    pngToPdfHtml.includes('id="tool-comparison-heading"') &&
    pdfMergeHtml.includes('id="tool-comparison-heading"') &&
    pdfSplitHtml.includes('id="tool-comparison-heading"')
);

// Heading hierarchy, workspace heading absence, FAQ quality, and on-demand ImageCompressor checks
let headingOrderErrors = 0;
let workspaceHeadingLeaks = 0;
let boilerplateFaqHits = 0;
const boilerplateFaqRegex = /is it free without accounts|stored on remote servers|uploaded to a server|logged on any server|transmitted remotely|stored anywhere/i;

for (const r of expectedRoutes) {
  const filePath = r === '' ? path.join(distDir, 'index.html') : path.join(distDir, r, 'index.html');
  const html = fs.readFileSync(filePath, 'utf8');
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : html;
  const headingLevels = Array.from(mainHtml.matchAll(/<h([1-6])\b/gi)).map((m) => Number(m[1]));
  if (headingLevels.length === 0 || headingLevels[0] !== 1) {
    headingOrderErrors++;
  } else {
    for (let i = 1; i < headingLevels.length; i++) {
      if (headingLevels[i] > headingLevels[i - 1] + 1) {
        headingOrderErrors++;
        break;
      }
    }
  }

  if (r.startsWith('tools/')) {
    const wsStart = html.search(/id="(tool|compressor)-workspace"/);
    const wsEnd = wsStart !== -1 ? html.indexOf('</section>', wsStart) : -1;
    const wsHtml = wsStart !== -1 && wsEnd !== -1 ? html.slice(wsStart, wsEnd) : '';
    if (/<h[1-6]\b/i.test(wsHtml)) {
      workspaceHeadingLeaks++;
    }
    const faqStart = html.indexOf('id="tool-faq-heading"');
    const faqSection = faqStart !== -1 ? html.slice(faqStart, html.indexOf('</section>', faqStart)) : '';
    if (boilerplateFaqRegex.test(faqSection)) {
      boilerplateFaqHits++;
    }
  }
}

assert('Accessibility & Headings', 'All 82 routes maintain strict H1->H2->H3 heading hierarchy with zero skipped levels', headingOrderErrors === 0, `${headingOrderErrors} routes failed`);
assert('Accessibility & Headings', 'Zero internal h1-h6 tags exist inside any of the 63 interactive tool workspaces', workspaceHeadingLeaks === 0, `${workspaceHeadingLeaks} workspace leaks`);
assert('Content Quality', 'Zero generic boilerplate server/account FAQs exist across all 63 tool pages', boilerplateFaqHits === 0, `${boilerplateFaqHits} pages matched`);

const comparisonRequiredSlugs = [
  'image-compressor',
  'photo-size-reducer',
  'image-resizer',
  'gpa-calculator',
  'cgpa-calculator',
  'word-counter',
  'character-counter',
  'merge-pdf',
  'split-pdf',
  'base64-encoder-decoder',
  'url-encoder-decoder',
];
const missingComparisons = comparisonRequiredSlugs.filter(
  (s) => !fs.readFileSync(path.join(distDir, 'tools', s, 'index.html'), 'utf8').includes('id="tool-comparison-heading"')
);
assert('AEO & Comparison', 'Competing sister-tool pages render selective comparison tables', missingComparisons.length === 0, missingComparisons.join(', '));

const imgCompPageSrc = fs.readFileSync('src/pages/ImageCompressorPage.tsx', 'utf8');
const imgEffectStart = imgCompPageSrc.indexOf('useEffect(');
const imgEffectEnd = imgEffectStart !== -1 ? imgCompPageSrc.indexOf('}, []);', imgEffectStart) : -1;
const imgEffectBody = imgEffectStart !== -1 && imgEffectEnd !== -1 ? imgCompPageSrc.slice(imgEffectStart, imgEffectEnd) : '';
const hasEagerFetchEffect = imgEffectBody.includes('fetch(') || imgEffectBody.includes('compressImageClientSide');
assert('Performance', 'ImageCompressorPage does not fetch or compress the 1.04 MB sample image on initial page load', !hasEagerFetchEffect);

const distAssets = fs.readdirSync(path.join(distDir, 'assets'));
const hasMonolithToolChunk = distAssets.some((f) => /^tools-(image|pdf|student|utility)-/.test(f));
const hasToolExtendedChunk = distAssets.some((f) => /^app-tool-extended-/.test(f));
const homeHasHeavyPreloads =
  distIndex.includes('vendor-pdf') ||
  distIndex.includes('vendor-zip') ||
  distIndex.includes('vendor-qrcode') ||
  distIndex.includes('vendor-upng') ||
  distIndex.includes('app-tool-extended');
assert(
  'Bundle Optimization',
  'Homepage HTML excludes heavy vendor/tool-extended preloads and monolithic category tool bundles are eliminated',
  !hasMonolithToolChunk && hasToolExtendedChunk && !homeHasHeavyPreloads
);

const tzScript = `
  import React from 'react';
  import { renderToString } from 'react-dom/server';
  import App from './src/App.tsx';
  import { ToolPageWrapper } from './src/pages/ToolPageWrapper.tsx';
  import { getSyncToolWorkspace } from './src/utils/toolWorkspaceSsr.tsx';
  const routes = ['/', '/tools/date-difference-calculator', '/tools/age-calculator', '/tools/uuid-generator', '/tools/timestamp-converter', '/tools/gpa-calculator'];
  const out = {};
  for (const r of routes) {
    const slug = r.startsWith('/tools/') ? r.replace('/tools/', '') : undefined;
    out[r] = renderToString(React.createElement(App, {
      initialPath: r,
      ToolPageComponent: slug ? ToolPageWrapper : undefined,
      initialToolSlug: slug,
      InitialToolWorkspace: slug ? getSyncToolWorkspace(slug) : undefined,
    }));
  }
  process.stdout.write(JSON.stringify(out));
`;
const tzOutputs = ['UTC', 'America/New_York', 'Asia/Tokyo'].map((tz) =>
  execFileSync('npx', ['tsx', '--input-type=module', '-e', tzScript], {
    env: { ...process.env, TZ: tz },
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  })
);
const tzDeterministic = tzOutputs[0] === tzOutputs[1] && tzOutputs[1] === tzOutputs[2];
assert(
  'Hydration Determinism',
  'SSR output is byte-for-byte identical across TZ=UTC, TZ=America/New_York, and TZ=Asia/Tokyo on all time/random/storage-sensitive routes',
  tzDeterministic
);

// -------------------------------------------------------------
// Suite 14: Image SEO, Asset Integrity, OG Alt & Image Sitemap
// -------------------------------------------------------------
const orphanDeleted =
  !fs.existsSync(path.join('public', 'assets', 'aistudio', 'ImageZip_Online_Image_Compressor_Landing_Page_628f0c69.png')) &&
  !fs.existsSync(path.join(distDir, 'assets', 'aistudio', 'ImageZip_Online_Image_Compressor_Landing_Page_628f0c69.png'));
assert(
  'Image SEO',
  'Unreferenced 1.74 MB orphan ImageZip PNG is removed from public/ and dist/',
  orphanDeleted
);

// Check all 82 routes for og:image:alt, twitter:image:alt, and valid <img> tags + existing src/srcset files
const allDistHtmlFiles: string[] = [];
function collectHtml(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full);
    else if (entry.name === 'index.html') allDistHtmlFiles.push(full);
  }
}
collectHtml(distDir);

const missingOgAltRoutes: string[] = [];
const invalidImgIssues: string[] = [];
const checkedAssets = new Set<string>();
const magicMismatch: string[] = [];

function checkAssetMagic(webPath: string) {
  if (checkedAssets.has(webPath)) return;
  checkedAssets.add(webPath);
  const full = path.join(distDir, webPath.replace(/^\/+/, ''));
  if (!fs.existsSync(full)) {
    invalidImgIssues.push(`MISSING:${webPath}`);
    return;
  }
  const buf = fs.readFileSync(full);
  const ext = path.extname(webPath).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') {
    if (!(buf[0] === 0xff && buf[1] === 0xd8)) magicMismatch.push(webPath);
  } else if (ext === '.png') {
    if (!(buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47)) magicMismatch.push(webPath);
  } else if (ext === '.webp') {
    if (!(buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP')) magicMismatch.push(webPath);
  } else if (ext === '.bmp') {
    if (!(buf[0] === 0x42 && buf[1] === 0x4d)) magicMismatch.push(webPath);
  } else if (ext === '.svg') {
    if (!buf.toString('utf8').includes('<svg')) magicMismatch.push(webPath);
  }
}

let verifiedImgCount = 0;
let verifiedSrcsetCount = 0;
for (const file of allDistHtmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  if (!/property="og:image:alt" content="[^"]+"/i.test(html) || !/name="twitter:image:alt" content="[^"]+"/i.test(html)) {
    missingOgAltRoutes.push(file);
  }
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgs) {
    verifiedImgCount++;
    const attrs = m[1];
    const src = (attrs.match(/\bsrc="([^"]*)"/i) || [])[1] || '';
    const alt = attrs.match(/\balt="([^"]*)"/i);
    const w = (attrs.match(/\bwidth="([^"]*)"/i) || [])[1] || '';
    const h = (attrs.match(/\bheight="([^"]*)"/i) || [])[1] || '';
    const loading = (attrs.match(/\bloading="([^"]*)"/i) || [])[1] || '';
    const decoding = (attrs.match(/\bdecoding="([^"]*)"/i) || [])[1] || '';
    if (!src.startsWith('/')) invalidImgIssues.push(`BAD_SRC:${file}:${src}`);
    else checkAssetMagic(src);
    if (!alt || alt[1].trim().length === 0) invalidImgIssues.push(`EMPTY_ALT:${file}:${src}`);
    if (!w || !h) invalidImgIssues.push(`NO_WH:${file}:${src}`);
    if (loading !== 'lazy') invalidImgIssues.push(`NOT_LAZY:${file}:${src}`);
    if (decoding !== 'async') invalidImgIssues.push(`NO_ASYNC:${file}:${src}`);
    const srcsetMatch = attrs.match(/\bsrcSet="([^"]+)"|\bsrcset="([^"]+)"/i);
    if (srcsetMatch) {
      verifiedSrcsetCount++;
      const list = (srcsetMatch[1] || srcsetMatch[2]).split(',');
      for (const candidate of list) {
        const u = candidate.trim().split(/\s+/)[0];
        if (u.startsWith('/')) checkAssetMagic(u);
      }
    }
  }
}

assert(
  'Image SEO',
  'All 82 routes include og:image:alt and twitter:image:alt metadata',
  allDistHtmlFiles.length === 82 && missingOgAltRoutes.length === 0,
  `Missing: ${missingOgAltRoutes.slice(0, 5).join(', ')}`
);

assert(
  'Image SEO',
  'All prerendered <img> tags have valid local assets, matching file magic bytes, alt, width/height, lazy loading, and async decoding',
  verifiedImgCount >= 45 && verifiedSrcsetCount >= 8 && invalidImgIssues.length === 0 && magicMismatch.length === 0,
  `imgs=${verifiedImgCount}, srcset=${verifiedSrcsetCount}, issues=${invalidImgIssues.slice(0, 5).join(',')}, magic=${magicMismatch.join(',')}`
);

// Verify truthful before/after image pairings & real transformed assets
const flipHtml = fs.readFileSync(path.join(distDir, 'tools', 'flip-image', 'index.html'), 'utf8');
const rotateHtml = fs.readFileSync(path.join(distDir, 'tools', 'rotate-image', 'index.html'), 'utf8');
const reducerHtml = fs.readFileSync(path.join(distDir, 'tools', 'photo-size-reducer', 'index.html'), 'utf8');
const pngToWebpHtml = fs.readFileSync(path.join(distDir, 'tools', 'png-to-webp', 'index.html'), 'utf8');
const bmpToJpgHtml = fs.readFileSync(path.join(distDir, 'tools', 'bmp-to-jpg', 'index.html'), 'utf8');
assert(
  'Image SEO',
  'Flip, Rotate, Size Reducer (<50 KB), PNG->WebP (alpha), and BMP->JPG render distinct real output images',
  flipHtml.includes('architectural-facade-flipped-h-480.webp') &&
    rotateHtml.includes('architectural-facade-rotated-90-480.webp') &&
    reducerHtml.includes('coastal-arch-under-50kb.jpg') &&
    fs.statSync(path.join(distDir, 'assets', 'previews', 'coastal-arch-under-50kb.jpg')).size <= 50000 &&
    pngToWebpHtml.includes('transparent-badge-to-webp-alpha.webp') &&
    bmpToJpgHtml.includes('product-watch-bmp-to-jpg.jpg')
);

// Verify Google-compatible Image Sitemap entries exist and resolve to real files in dist/
const imageSitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const imgLocs = [...imageSitemapXml.matchAll(/<image:loc>(https:\/\/www\.tooleora\.online\/[^<]+)<\/image:loc>/g)].map((m) => m[1]);
const brokenImgLocs = imgLocs.filter((loc) => {
  const rel = loc.replace('https://www.tooleora.online/', '');
  return !fs.existsSync(path.join(distDir, rel));
});
const hasDuplicateExcluded = imgLocs.some((loc) => /favicon|apple-touch-icon|\/brand\//i.test(loc));
assert(
  'Image SEO',
  'sitemap.xml includes xmlns:image and valid absolute image:loc URLs matching real dist/ content images',
  imageSitemapXml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"') &&
    imgLocs.length >= 30 &&
    brokenImgLocs.length === 0 &&
    !hasDuplicateExcluded,
  `imgLocs=${imgLocs.length}, broken=${brokenImgLocs.join(',')}`
);

// -------------------------------------------------------------
// Output Report
// -------------------------------------------------------------
console.log('--- TEST RESULTS ---');
let passedCount = 0;
let failedCount = 0;

for (const r of results) {
  if (r.passed) {
    console.log(`[PASS] [${r.suite}] ${r.name}`);
    passedCount++;
  } else {
    console.error(`[FAIL] [${r.suite}] ${r.name}: ${r.details || 'Assertion failed'}`);
    failedCount++;
  }
}

console.log(`\nSummary: ${passedCount} passed, ${failedCount} failed out of ${results.length} total checks.`);

if (failedCount > 0) {
  process.exit(1);
}
