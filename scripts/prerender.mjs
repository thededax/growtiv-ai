import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const ROUTES = [
  '/',
  '/services',
  '/work',
  '/work/elite-fitness',
  '/work/urbanity-salon',
  '/work/90ml-cafe',
  '/work/desi-chulha',
  '/work/badal-automobile',
  '/work/studio-keshri',
  '/work/parchar-india',
  '/work/heppyz-salon',
  '/about',
  '/contact',
  '/404',
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function replaceOrInsertMeta(html, attrName, attrValue, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(
    `<meta\\s+${attrName}=["']${attrValue}["']\\s+content=["'][^"']*["']\\s*/?>`,
    'i'
  );
  const tag = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function updateStructuredData(html, breadcrumbs) {
  const sdRegex = /(<script\s+type="application\/ld\+json"\s+id="structured-data">)([\s\S]*?)(<\/script>)/i;
  const match = html.match(sdRegex);
  if (!match) return html;

  try {
    const data = JSON.parse(match[2]);
    if (Array.isArray(data['@graph'])) {
      const filtered = data['@graph'].filter((node) => node['@type'] !== 'BreadcrumbList');
      if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
        filtered.push({
          '@type': 'BreadcrumbList',
          '@id': 'https://growtivai.vercel.app/#breadcrumb',
          itemListElement: breadcrumbs.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            item: b.url,
          })),
        });
      }
      data['@graph'] = filtered;
    }
    const serialized = JSON.stringify(data, null, 2).replace(/<\/script/gi, '<\\/script');
    return html.replace(sdRegex, `${match[1]}\n${serialized}\n    ${match[3]}`);
  } catch {
    return html;
  }
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template: ${templatePath}`);
  }
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle: ${ssrEntryPath}`);
  }
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const { html: appHtml, head } = render(route);

    let outHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    // Update <title>
    outHtml = outHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(head.title)}</title>`
    );

    // Update description & robots
    outHtml = replaceOrInsertMeta(outHtml, 'name', 'description', head.description);
    outHtml = replaceOrInsertMeta(
      outHtml,
      'name',
      'robots',
      head.noindex ? 'noindex, nofollow' : 'index, follow'
    );

    // Update or remove canonical link
    const canonicalRegex = /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>\s*/i;
    if (head.canonicalUrl && !head.noindex) {
      const canonicalTag = `<link rel="canonical" href="${escapeHtml(head.canonicalUrl)}" />\n`;
      if (canonicalRegex.test(outHtml)) {
        outHtml = outHtml.replace(canonicalRegex, canonicalTag);
      } else {
        outHtml = outHtml.replace('</head>', `    ${canonicalTag}  </head>`);
      }
    } else {
      outHtml = outHtml.replace(canonicalRegex, '');
    }

    // Update OG tags
    outHtml = replaceOrInsertMeta(outHtml, 'property', 'og:title', head.title);
    outHtml = replaceOrInsertMeta(outHtml, 'property', 'og:description', head.description);
    outHtml = replaceOrInsertMeta(
      outHtml,
      'property',
      'og:url',
      head.canonicalUrl || 'https://growtivai.vercel.app'
    );
    outHtml = replaceOrInsertMeta(outHtml, 'property', 'og:image', head.ogImageUrl);

    // Update Twitter tags
    outHtml = replaceOrInsertMeta(outHtml, 'name', 'twitter:title', head.title);
    outHtml = replaceOrInsertMeta(outHtml, 'name', 'twitter:description', head.description);
    outHtml = replaceOrInsertMeta(outHtml, 'name', 'twitter:image', head.ogImageUrl);

    // Update JSON-LD BreadcrumbList
    outHtml = updateStructuredData(outHtml, head.breadcrumbs);

    // Keep hero-bg.webp preload ONLY on '/'
    if (route !== '/') {
      outHtml = outHtml.replace(
        /\s*<link\s+rel=["']preload["']\s+as=["']image["']\s+href=["']\/hero-bg\.webp["'][^>]*\/?>/gi,
        ''
      );
    }

    let outFile;
    if (route === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const subDir = path.join(distDir, route.replace(/^\//, ''));
      fs.mkdirSync(subDir, { recursive: true });
      outFile = path.join(subDir, 'index.html');
    }

    fs.writeFileSync(outFile, outHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log('Cleaned up dist-ssr/');
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
