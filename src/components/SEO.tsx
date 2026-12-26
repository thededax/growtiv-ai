import { createContext, useContext, useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface SEOHeadData {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImageUrl: string;
  noindex: boolean;
  breadcrumbs: Array<{ name: string; url: string }>;
}

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogImage?: string; // default: '/og-image.png'
  noindex?: boolean; // default: false
  breadcrumbs?: Array<{ name: string; path: string }>;
}

export const SEOContext = createContext<((data: SEOHeadData) => void) | null>(null);

function upsertMeta(selectorAttr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${selectorAttr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(selectorAttr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SEO({
  title,
  description,
  canonicalPath,
  ogImage = '/og-image.png',
  noindex = false,
  breadcrumbs,
}: SEOProps) {
  const collectHead = useContext(SEOContext);

  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
  const metaDescription = description || SITE_CONFIG.mission;
  const resolvedNoindex = Boolean(noindex);

  const hasValidCanonical = !resolvedNoindex && canonicalPath !== undefined && canonicalPath !== '/404';
  const normalizedPath =
    canonicalPath === '' ? '/' : canonicalPath;
  const canonicalUrl = hasValidCanonical && normalizedPath !== undefined
    ? `${SITE_CONFIG.domain}${normalizedPath}`
    : undefined;

  const ogImageUrl = ogImage.startsWith('http')
    ? ogImage
    : `${SITE_CONFIG.domain}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

  let resolvedBreadcrumbs: Array<{ name: string; url: string }>;
  if (resolvedNoindex) {
    resolvedBreadcrumbs = [];
  } else if (breadcrumbs && breadcrumbs.length > 0) {
    resolvedBreadcrumbs = breadcrumbs.map((b) => ({
      name: b.name,
      url: `${SITE_CONFIG.domain}${b.path}`,
    }));
  } else if (normalizedPath === '/' || normalizedPath === undefined) {
    resolvedBreadcrumbs = [{ name: 'Home', url: `${SITE_CONFIG.domain}/` }];
  } else if (normalizedPath.startsWith('/work/')) {
    resolvedBreadcrumbs = [
      { name: 'Home', url: `${SITE_CONFIG.domain}/` },
      { name: 'Work', url: `${SITE_CONFIG.domain}/work` },
      { name: title || 'Case Study', url: canonicalUrl || `${SITE_CONFIG.domain}${normalizedPath}` },
    ];
  } else {
    resolvedBreadcrumbs = [
      { name: 'Home', url: `${SITE_CONFIG.domain}/` },
      { name: title || SITE_CONFIG.name, url: canonicalUrl || `${SITE_CONFIG.domain}${normalizedPath}` },
    ];
  }

  if (collectHead) {
    collectHead({
      title: fullTitle,
      description: metaDescription,
      canonicalUrl,
      ogImageUrl,
      noindex: resolvedNoindex,
      breadcrumbs: resolvedBreadcrumbs,
    });
  }

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta('name', 'description', metaDescription);
    upsertMeta('name', 'robots', resolvedNoindex ? 'noindex, nofollow' : 'index, follow');

    const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonicalUrl) {
      if (canonicalEl) {
        canonicalEl.setAttribute('href', canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', canonicalUrl);
        document.head.appendChild(link);
      }
    } else if (canonicalEl) {
      canonicalEl.remove();
    }

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDescription);
    upsertMeta('property', 'og:url', canonicalUrl || SITE_CONFIG.domain);
    upsertMeta('property', 'og:image', ogImageUrl);

    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', metaDescription);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    const sdEl = document.getElementById('structured-data');
    if (sdEl && sdEl.textContent) {
      try {
        const parsed = JSON.parse(sdEl.textContent);
        if (Array.isArray(parsed['@graph'])) {
          const filtered = parsed['@graph'].filter(
            (node: Record<string, unknown>) => node['@type'] !== 'BreadcrumbList'
          );
          if (resolvedBreadcrumbs.length > 0) {
            filtered.push({
              '@type': 'BreadcrumbList',
              '@id': `${SITE_CONFIG.domain}/#breadcrumb`,
              itemListElement: resolvedBreadcrumbs.map((b, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: b.name,
                item: b.url,
              })),
            });
          }
          parsed['@graph'] = filtered;
          sdEl.textContent = JSON.stringify(parsed);
        }
      } catch {
        // Ignore malformed JSON-LD in DOM
      }
    }
  }, [fullTitle, metaDescription, canonicalUrl, ogImageUrl, resolvedNoindex, resolvedBreadcrumbs]);

  return null;
}
