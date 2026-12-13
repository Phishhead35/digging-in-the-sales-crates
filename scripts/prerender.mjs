// ─────────────────────────────────────────────────────────────
//  DITSC Build-Time Prerender
//  Runs after `react-scripts build` (see package.json).
//  For every public route, writes build/<route>/index.html with:
//    • correct <title>, meta description, og:*, twitter:*, canonical
//    • crawler-readable page content injected into #root
//    • JSON-LD structured data (Article / MusicGroup)
//  Also regenerates build/sitemap.xml from the same route list,
//  so new blog posts and artist pages are picked up automatically.
//
//  Browsers are unaffected: React 18 createRoot() replaces the
//  injected placeholder content the moment the app mounts.
//
//  To add a static route, edit STATIC_PAGES below.
//  Artist, genre, and blog routes are read from src/data/*.
//
//  TRAILING SLASHES (fixed 2026-07-28 — see urlPath() below):
//  Every page is written as build/<route>/index.html, which is a
//  directory-style output. Static hosts (Cloudflare Pages included)
//  serve that by 301-redirecting a slash-less request to the
//  trailing-slash URL. og:url, the canonical tag, and sitemap.xml
//  were previously built from the slash-less `page.path`, so every
//  URL the sitemap told Google to crawl 301'd on arrival — Search
//  Console flagged this as "Redirect error" / "Page with redirect"
//  across 12 pages (GSC audit, 2026-07-28). urlPath() below is the
//  single place that decides the public URL shape; every page this
//  script generates — including next week's blog post or artist
//  page — routes through it automatically. Nothing else to remember
//  when adding new content.
//
//  PHASE 2 (Homepage & Content Hub, Aug 2026): added /watch-read to
//  STATIC_PAGES below and swapped it in for /blog in the crawler nav
//  list. /blog and every /blog/:slug entry (further down, generated
//  from BLOG_POSTS) are UNCHANGED — still generated, still in the
//  sitemap, still indexed. Watch & Read is additive, not a
//  replacement of the blog's URLs or SEO data.
//
//  SOURCE COUNT SYNC (2026-09-11): Turntable Lab became the fourth
//  live search source alongside Discogs, eBay, and CDandLP. Every
//  description/content string below that named the three sources
//  now names four, matching the same sweep already done in
//  Home.jsx, Layout.jsx, ArtistPage.jsx, Artists.jsx, and
//  BlogPost.jsx. This is the pair to useSEO.js: the two files
//  duplicate these strings on purpose (one sets the live meta tag,
//  this one bakes it into the static HTML crawlers see), so they
//  get edited together or crawlers and browsers disagree.
//
//  /search CONSOLIDATION (2026-10-01): /aggregator is retired. /search
//  is the one search URL: it is what every search box already used,
//  and "aggregator" meant nothing to visitors. /aggregator is no longer
//  generated here; public/_redirects 301s it to /search/, and every
//  crawler link below points at /search instead.
//
//  INTERNAL LINK SLASHES (2026-10-01): the a() helper now runs every
//  internal href through urlPath(), so crawler links point straight at
//  the trailing-slash URL instead of costing Googlebot a 308 hop.
//  This is the same fix applied to canonicals and the sitemap on
//  2026-07-28, extended to the links inside page content.
//
//  GUIDE PAGES (2026-10-03): short answer-first pages read from
//  src/data/guides.js, the same file GuidePage.jsx renders from, so
//  this HTML and the live page share one copy of the text. Adding a
//  guide there adds its static HTML and sitemap entry here.
//
//  BUNDLE PAGES (2026-10-05): /bundle (indexed) and /bundle/thanks
//  (noindex, kept out of the sitemap), read from src/data/bundle.js, the
//  same file BundlePage.jsx renders from.
//
//  FULL CRAWLER CONTENT (2026-10-04): the FAQ, About, homepage, Local
//  Shops and Watch & Read pages used to give crawlers one or two
//  sentences while visitors saw full pages. Each now carries the same
//  words people see, read from the same files the site renders from:
//  src/data/faq.js, src/data/about.js, src/data/partnerStores.js,
//  src/data/playlists.js and src/data/blog. Affiliate disclosures on
//  home, search, deals, artist and blog pages are built from
//  src/config/partners.js, the same rules the visible notices follow.
//  Rule: never put text here that a visitor can't see on that page.
//
//  SOCIAL PREVIEW IMAGES (2026-10-26): every blog post now gets og:image,
//  twitter:image and twitter:card=summary_large_image baked into the static
//  HTML (social crawlers do not run JavaScript). The image is the optional
//  `image` field on the post in src/data/blog/index.js, e.g.
//  image: '/og/<slug>.png' (1200x630, file lives in public/og/). A post
//  with no image, or whose file is missing from the build, falls back to
//  DEFAULT_OG_IMAGE (public/og/default.png) and logs a warning. Any
//  og:image / twitter:image / twitter:card tag already in the template is
//  stripped first, so a page never carries two of them.
//
//  SHOPS DIRECTORY (2026-10-29): /shops is the full list of partner record
//  stores, grouped by state, read from src/data/partnerStores.js (the same
//  file src/pages/ShopsDirectory.jsx renders from). Its title and
//  description must match the useSEO call in that page. The crawler copy
//  leaves out the eBay store link on purpose: it is an affiliate link, and
//  the crawler HTML carries no sponsored/nofollow markup.
//
//  HOMEPAGE FIXES (2026-11-20): removed "Condition graded. Lowest price
//  first. Every time." (not true for Discogs results); added the hero
//  newsletter pill and the Breaks Bible block to the crawler copy, so
//  Google and AI tools see the newsletter and the /bundle link; gave the
//  "Own a record store?" line its Learn more link. Description updated to
//  match useSEO in Home.jsx.
//
//  BUNDLE UNGATED (2026-11-20): /bundle now carries a direct link to the
//  sampler PDF (no email), Product + Offer JSON-LD for the $19 book, and a
//  social card (public/og/breaks-bible.png if present, else the default).
//  /bundle/thanks got its download link and a description from bundle.js.
//
//  GIFT GUIDE SUPPORT (2026-11-19): blog posts can now carry heroImage
//  (written under the H1) and itemList (ItemList JSON-LD). Article author
//  is now Person: Joe Nicholas on every post, matching the "By Joe
//  Nicholas" byline visitors already see. Body text understands **bold**
//  and *italic*, and Amazon and Awin (tidd.ly) links get rel="sponsored".
//  Every page's crawler copy now ends with the footer's newsletter and
//  Breaks Bible links (SITE_FOOTER_LINKS), matching the footer in Layout.jsx.
//
//  DOLLAR-SIGN FIX (2026-11-19): every html.replace() in renderPage now uses
//  a function replacer. A "$15" in the gift guide description was read as a
//  "$1" placeholder and pasted part of the meta tag into description,
//  og:description and twitter:description.
//
//  GUIDE REWRITE (2026-12-13): guide pages can now carry h2, table and faq
//  blocks (see the block list at the top of src/data/guides.js). Tables are
//  real <table> markup with <th> headings. Each guide gets an "Updated
//  <month year>" line under the H1, datePublished and dateModified on its
//  Article JSON-LD, FAQPage JSON-LD built from its faq block (faqJsonLd,
//  shared with blog posts), and its sitemap lastmod from dateModified.
// ─────────────────────────────────────────────────────────────

import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BUILD = path.join(ROOT, 'build');
const BASE = 'https://digginginthesalescrates.com';
const SITE = 'Digging in the Sales Crates';
// This Week in the Sales Crates signup. Kept in sync with NEWSLETTER_URL in
// src/pages/BlogPost.jsx: that one renders the live button, this one bakes the
// crawler-readable link, so they get edited together (same pairing note as
// useSEO.js above).
const NEWSLETTER_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=blog&utm_campaign=newsletter_signup';
// Guide pages use utm_medium=guide, matching newsletterUrl('guide') in
// GuidePage.jsx.
// About page uses utm_medium=about, matching newsletterUrl('about') in About.jsx.
const NEWSLETTER_ABOUT_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=about&utm_campaign=newsletter_signup';
// Bundle pages use utm_medium=bundle, matching newsletterUrl('bundle') in
// BundlePage.jsx.
const NEWSLETTER_BUNDLE_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=bundle&utm_campaign=newsletter_signup';
const NEWSLETTER_GUIDE_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=guide&utm_campaign=newsletter_signup';
// Footer uses utm_medium=footer, matching newsletterUrl('footer') in Layout.jsx.
const NEWSLETTER_FOOTER_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=footer&utm_campaign=newsletter_signup';
// Homepage hero pill uses utm_medium=homepage_hero, matching
// newsletterUrl('homepage_hero') in Home.jsx (2026-11-20). Before this, the
// pill only existed after JavaScript ran, so crawlers never saw a newsletter
// link on the homepage.
const NEWSLETTER_HOME_HERO_URL =
  'https://fromthesalescrates.beehiiv.com/subscribe' +
  '?utm_source=website&utm_medium=homepage_hero&utm_campaign=newsletter_signup';
// Homepage Breaks Bible block. Same words as BREAKS_BIBLE_HOME in Home.jsx;
// edit both together. When the EARLYBIRD offer ends, delete `offer` in both.
// Homepage holiday gift guide link, same words as GIFT_GUIDE_HOME in
// Home.jsx (2026-11-19, seasonal). Set to null in both after the holidays.
const GIFT_GUIDE_HOME = {
  label: 'Shopping for a record collector? Read our 2026 holiday gift guide',
  path: '/blog/holiday-gift-guide-for-record-collectors-2026',
};
const BREAKS_BIBLE_HOME = {
  eyebrow: 'THE BREAKS BIBLE',
  heading: 'KNOW THE BREAK, FIND THE RECORD',
  body: 'The records behind the most-sampled breaks, where to find them, and what to pay. Start with the free 10-break sampler, or get the full book for $19.',
  offer: 'First 100 copies: use code EARLYBIRD for $5 off.',
  button: 'Get the free sampler',
};

// The one place that decides the public URL shape for a route path.
// Matches the directory+index.html structure written below (outDir),
// so the sitemap/canonical/og:url always match what the static host
// actually serves — no redirect on arrival, ever.
const urlPath = (p) => (p === '/' || p.endsWith('/') ? p : `${p}/`);

// ── Social preview images ──
// Default card for any page that has no image of its own. File lives at
// public/og/default.png (1200x630) and is copied into build/ by the CRA build.
const DEFAULT_OG_IMAGE = '/og/default.png';
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
// Social sites need a full https URL, never a relative path.
const absoluteUrl = (u) =>
  /^https?:\/\//i.test(u) ? u : `${BASE}${u.startsWith('/') ? '' : '/'}${u}`;
// Picks the image for a post: its own `image` if that file made it into the
// build, otherwise the default. A full https URL on the post is trusted as is.
async function resolveOgImage(image, label) {
  if (image && /^https?:\/\//i.test(image)) return image;
  if (image) {
    const rel = image.replace(/^\/+/, '');
    try {
      await fs.access(path.join(BUILD, rel));
      return image;
    } catch {
      console.warn(`  ⚠ ${label}: image ${image} not found in build, using default card`);
    }
  }
  return DEFAULT_OG_IMAGE;
}
// Removes any og:image*, twitter:image* and twitter:card tag, whatever the
// attribute order, so the tags added below are the only ones on the page.
const OG_IMAGE_TAGS_RE =
  /<meta\b[^>]*?\b(?:property|name)\s*=\s*["'](?:og:image(?::[a-z_]+)?|twitter:image(?::alt)?|twitter:card)["'][^>]*>\s*/gi;

// ── Load data modules (src/data files are plain ESM; copy to a
//    temp .mjs so Node imports them regardless of package type) ──
async function loadDataModule(relPath) {
  const src = await fs.readFile(path.join(ROOT, relPath), 'utf8');
  const tmp = path.join(
    await fs.mkdtemp(path.join(os.tmpdir(), 'ditsc-')),
    'data.mjs'
  );
  await fs.writeFile(tmp, src);
  return import(pathToFileURL(tmp).href);
}

// ── HTML helpers ──
const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function replaceMeta(html, attr, key, value) {
  const re = new RegExp(
    `(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`,
    'i'
  );
  if (!re.test(html)) {
    console.warn(`  ⚠ meta ${key} not found in template`);
    return html;
  }
  // Function replacers here and below (2026-11-19): with a plain string,
  // replace() treats "$1", "$&" and friends in the TEXT as placeholders, so
  // a description like "from $15 slipmats" came out as "from <meta ...5
  // slipmats". A function's return value is always used as-is.
  return html.replace(re, (_, before, after) => `${before}${esc(value)}${after}`);
}

function renderPage(template, page) {
  const url = BASE + urlPath(page.path);
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${esc(page.title)}</title>`);
  html = replaceMeta(html, 'name', 'description', page.description);
  html = replaceMeta(html, 'property', 'og:title', page.title);
  html = replaceMeta(html, 'property', 'og:description', page.description);
  html = replaceMeta(html, 'property', 'og:url', url);
  html = replaceMeta(html, 'name', 'twitter:title', page.title);
  html = replaceMeta(html, 'name', 'twitter:description', page.description);
  if (page.ogType) {
    html = replaceMeta(html, 'property', 'og:type', page.ogType);
  }
  // Internal/personal pages: override the template's "index, follow".
  // This tag is what keeps /wishlist, /alerts and /email-parser out of
  // Google. robots.txt blocks none of them (as of 2026-10-04 it is just
  // "Allow: /" plus the sitemap), which is what you want: Google can only
  // obey a noindex tag on a page it is allowed to crawl.
  if (page.noindex) {
    html = replaceMeta(html, 'name', 'robots', 'noindex, follow');
  }

  // canonical + JSON-LD go just before </head>.
  // CanonicalTag.jsx updates (not duplicates) an existing canonical link.
  const canonical = BASE + urlPath(page.canonical || page.path);
  let headExtra = `<link rel="canonical" href="${esc(canonical)}"/>`;
  // Social preview image tags (blog posts set page.image). Strip whatever the
  // template carries, then add one complete set.
  if (page.image) {
    html = html.replace(OG_IMAGE_TAGS_RE, '');
    const img = esc(absoluteUrl(page.image));
    const alt = esc(page.imageAlt || page.title);
    headExtra +=
      `<meta property="og:image" content="${img}"/>` +
      `<meta property="og:image:secure_url" content="${img}"/>` +
      `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}"/>` +
      `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}"/>` +
      `<meta property="og:image:alt" content="${alt}"/>` +
      `<meta name="twitter:card" content="summary_large_image"/>` +
      `<meta name="twitter:image" content="${img}"/>` +
      `<meta name="twitter:image:alt" content="${alt}"/>`;
  }
  if (page.jsonLd) {
    for (const block of [].concat(page.jsonLd)) {
      headExtra += `<script type="application/ld+json">${JSON.stringify(block)}</script>`;
    }
  }
  html = html.replace('</head>', () => `${headExtra}</head>`);

  // Inject crawler-readable content into #root (React clears it on mount)
  if (page.content) {
    const wrapped =
      `<div style="max-width:820px;margin:0 auto;padding:32px 20px;` +
      `color:#e5e5e5;background:#0a0a0f">${page.content}${SITE_FOOTER_LINKS}</div>`;
    html = html.replace('<div id="root"></div>', () => `<div id="root">${wrapped}</div>`);
  }
  return html;
}

// The two links the site footer shows on every page (Layout.jsx, 2026-11-19).
// Built lazily because a() is defined below. Same words as the footer.
let SITE_FOOTER_LINKS = '';

// Internal links (starting with "/") go through urlPath() so they match
// the trailing-slash URL the host actually serves. External links and
// anything else pass through untouched.
const linkHref = (href) => (href.startsWith('/') ? urlPath(href) : href);
const a = (href, text) =>
  `<a href="${esc(linkHref(href))}" style="color:#f59e0b">${esc(text)}</a>`;
const p = (text) => `<p>${esc(text)}</p>`;
const h1 = (text) => `<h1>${esc(text)}</h1>`;

// Guide "parts" (see src/data/guides.js): plain text, an internal link,
// or the newsletter link.
const guidePart = (part) => {
  if (typeof part === 'string') return esc(part);
  if (part.em) return `<em>${esc(part.em)}</em>`;
  if (part.newsletter) return a(NEWSLETTER_GUIDE_URL, part.text);
  return a(part.href, part.text);
};
const guideParts = (parts) => parts.map(guidePart).join('');
// The plain words of a parts array, links included as their text. Used for
// FAQ answers in JSON-LD, which take text, not HTML.
const guidePartsText = (parts) =>
  parts.map((part) => (typeof part === 'string' ? part : part.em || part.text || '')).join('');
// ── Affiliate disclosure, mirroring <AffiliateDisclosure surface=...> ──
// Same rule as the visible notice: name only the monetized partners that
// partners.js says appear on this surface, add Amazon's own sentence only
// where Amazon links appear, and render nothing where nothing earns.
// AMAZON_SENTENCE must match AMAZON_DISCLOSURE_TEXT in
// src/components/AffiliateDisclosure.jsx (a JSX file Node can't import).
const AMAZON_SENTENCE = 'As an Amazon Associate I earn from qualifying purchases.';
const listNames = (names) =>
  names.length <= 1
    ? names.join('')
    : names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
let PARTNER_CFG = null; // set in main() from src/config/partners.js
const disclosure = (surface) => {
  if (!PARTNER_CFG) return '';
  const partners = PARTNER_CFG.monetizedOnSurface(surface);
  if (partners.length === 0) return '';
  const amazon = PARTNER_CFG.requiresOwnDisclosureOnSurface(surface) ? ` ${AMAZON_SENTENCE}` : '';
  return p(
    `Links to ${listNames(partners.map((x) => x.name))} are affiliate links. If you buy through them we may earn a commission, at no extra cost to you. It never changes what we show you or how results are ordered.${amazon}`
  );
};

// ── Shops directory helpers (/shops) ──
// Same grouping rule as src/pages/ShopsDirectory.jsx: by the two-letter
// state at the end of each store's `location`, in this display order.
// A state not listed still shows, after these.
const SHOP_STATE_ORDER = [
  ['MA', 'Massachusetts'],
  ['RI', 'Rhode Island'],
  ['NH', 'New Hampshire'],
];
const shopState = (store) => {
  const m = /,\s*([A-Z]{2})\s*$/.exec(store.location || '');
  return m ? m[1] : '';
};
function groupShopsByState(stores) {
  const groups = SHOP_STATE_ORDER
    .map(([code, name]) => ({ name, stores: stores.filter((s) => shopState(s) === code) }))
    .filter((g) => g.stores.length > 0);
  const knownCodes = SHOP_STATE_ORDER.map(([code]) => code);
  const other = stores.filter((s) => !knownCodes.includes(shopState(s)));
  if (other.length) groups.push({ name: 'More Shops', stores: other });
  return groups;
}
// Website and Discogs/Instagram links, labelled like the page's buttons.
// The eBay store link is left out on purpose (see the header note).
const shopLinksHtml = (st) => {
  const links = [];
  if (st.siteUrl) {
    links.push(a(st.siteUrl, 'Website'));
    links.push(a(st.url, 'Discogs'));
  } else {
    const label = /discogs\.com/i.test(st.url)
      ? 'Discogs'
      : /instagram\.com/i.test(st.url)
        ? 'Instagram'
        : 'Website';
    links.push(a(st.url, label));
  }
  return links.join(' · ');
};

// Same block types GuidePage.jsx renders (2026-12-13: h2, table, faq added).
function guideBlock(block) {
  switch (block.type) {
    case 'ul':
      return '<ul>' + block.items.map((item) => `<li>${guideParts(item)}</li>`).join('') + '</ul>';
    case 'h2':
      return `<h2>${esc(block.text)}</h2>`;
    case 'table':
      return (
        '<table>' +
        `<thead><tr>${block.columns
          .map((c) => (c ? `<th scope="col">${esc(c)}</th>` : '<td></td>'))
          .join('')}</tr></thead>` +
        `<tbody>${block.rows
          .map(
            (row) =>
              '<tr>' +
              row
                .map((cell, i) =>
                  i === 0 && block.rowHeaders
                    ? `<th scope="row">${esc(cell)}</th>`
                    : `<td>${esc(cell)}</td>`
                )
                .join('') +
              '</tr>'
          )
          .join('')}</tbody></table>`
      );
    case 'faq':
      return block.items.map((it) => `<h3>${esc(it.q)}</h3><p>${guideParts(it.a)}</p>`).join('');
    default:
      return `<p>${guideParts(block.parts)}</p>`;
  }
}
const guideBlocks = (blocks) => blocks.map(guideBlock).join('');

// ── Blog body blocks (see PostBody in src/pages/BlogPost.jsx) ──
// Strings are paragraphs and may hold inline [text](href) links. Objects are
// blocks: h2, table, embed, cta, faq, links. Keep this list in step with
// BlogPost.jsx, the same pairing as useSEO.js.
const unesc = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
// Amazon and Awin's tidd.ly short links added 2026-11-19 (gift guide).
// Keep in step with AFFILIATE_HOSTS in BlogPost.jsx.
const AFFILIATE_HREF =
  /^https?:\/\/(([^/]+\.)?(turntablelab|ebay|cdandlp|amazon)\.com|tidd\.ly)\//;
const inlineHtml = (text = '') =>
  esc(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      // esc() has already run on the whole string, and a() escapes again.
      // Undo the first pass so links with & in them (UTM tags) and labels
      // with quotes come out escaped exactly once (2026-11-19 fix; before
      // this, & in an inline link became &amp;amp;).
      const raw = unesc(href);
      const link = a(raw, unesc(label));
      return AFFILIATE_HREF.test(raw)
        ? link.replace('<a ', '<a rel="sponsored nofollow noopener" ')
        : link;
    })
    // **bold** and *italic*, same rules as Inline in BlogPost.jsx.
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');

function blockHtml(block) {
  if (typeof block === 'string') return `<p>${inlineHtml(block)}</p>`;
  switch (block.type) {
    case 'h2':
      return `<h2>${esc(block.text)}</h2>`;
    case 'table':
      return (
        '<table>' +
        (block.caption ? `<caption>${esc(block.caption)}</caption>` : '') +
        `<thead><tr>${block.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>` +
        `<tbody>${block.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${inlineHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`
      );
    case 'embed':
      return `<p>${esc(block.caption || block.title)} ${a(block.url, 'Watch on Facebook')}</p>`;
    case 'cta':
      return `<p>${a(block.href, block.label)}${block.note ? ' ' + esc(block.note) : ''}</p>`;
    case 'faq':
      return block.items.map((it) => `<h3>${esc(it.q)}</h3><p>${esc(it.a)}</p>`).join('');
    case 'links':
      return (
        (block.title ? `<h2>${esc(block.title)}</h2>` : '') +
        `<ul>${block.items.map((it) => `<li>${a(it.href, it.text)}</li>`).join('')}</ul>`
      );
    default:
      return '';
  }
}

// FAQPage JSON-LD, built from the same faq block that renders on the page so
// the visible FAQ and the markup cannot drift apart. Google no longer shows
// FAQ rich results for most sites; the markup is still valid and machine-readable.
function faqJsonLd(body = []) {
  const items = body.filter((b) => b && b.type === 'faq').flatMap((b) => b.items);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      // Blog answers are strings; guide answers are parts arrays.
      acceptedAnswer: {
        '@type': 'Answer',
        text: typeof it.a === 'string' ? it.a : guidePartsText(it.a),
      },
    })),
  };
}

// ItemList JSON-LD from a post's optional itemList: [{ name, url }]
// (2026-11-19, gift guide). Positions follow the list order.
function itemListJsonLd(post) {
  if (!post.itemList?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: post.title,
    itemListElement: post.itemList.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  };
}

// ── Main ──
async function main() {
  const template = await fs.readFile(path.join(BUILD, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('build/index.html: <div id="root"></div> not found — did the build change?');
  }

  const { BLOG_POSTS } = await loadDataModule('src/data/blog/index.js');
  const { ARTISTS, GENRES } = await loadDataModule('src/data/artists/index.js');
  const { GUIDES } = await loadDataModule('src/data/guides.js');
  const { BUNDLE, SIGNUP_REDIRECT_CONFIRMED } = await loadDataModule('src/data/bundle.js');
  const { BB_DOWNLOAD } = await loadDataModule('src/data/breaksBibleDownload.js');
  const { FAQS } = await loadDataModule('src/data/faq.js');
  const { ABOUT } = await loadDataModule('src/data/about.js');
  const { MA_STORES, RINH_STORES, HOME_STRIP_STORES } = await loadDataModule('src/data/partnerStores.js');
  const { VIDEO_SERIES } = await loadDataModule('src/data/playlists.js');
  const { PARTNER_PAGE } = await loadDataModule('src/data/partnerPage.js');
  PARTNER_CFG = await loadDataModule('src/config/partners.js');
  SITE_FOOTER_LINKS =
    `<p>${a(NEWSLETTER_FOOTER_URL, 'Free weekly newsletter')} · ` +
    `${a('/bundle', 'The Breaks Bible: free sampler')}</p>`;

  // Latest YouTube uploads, as the live site serves them (the Worker
  // refreshes this list every 6 hours). Read once at build time, so the
  // crawler copy is as fresh as the last deploy. Any failure just leaves
  // the list out; it can never break the build.
  let latestVideos = [];
  try {
    const res = await fetch(`${BASE}/api/latest-videos`, { signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const data = await res.json();
      latestVideos = (Array.isArray(data.videos) ? data.videos : [])
        .filter((v) => v && v.url && v.title)
        .slice(0, 6);
    }
  } catch (err) {
    console.warn(`(latest videos not added to /watch-read: ${err.message})`);
  }

  const pages = [];

  // ── Static pages ──
  const navLinks =
    '<ul>' +
    [
      ['/search', 'Search vinyl across Discogs, eBay, CDandLP & Turntable Lab'],
      // /email-parser removed from this list 2026-10-04 (internal tool, not
      // in the visible nav; the page itself still exists with noindex).
      ['/deals', 'Current vinyl deals'],
      ['/artists', 'Artist & genre pages'],
      ['/watch-read', 'Watch & Read: our videos and written stories'],
      ['/blog', 'Blog: sample connections, reissue alerts, and artist spotlights'],
      ['/shops', 'Independent record shops we dig in New England'],
      ['/local-shops', 'Find record shops near you'],
      ['/faq', 'FAQ'],
      ['/about', 'About Digging in the Sales Crates'],
      // Guide pages, from src/data/guides.js (2026-10-04).
      ...GUIDES.map((g) => [g.path, g.title]),
    ]
      .map(([href, text]) => `<li>${a(href, text)}</li>`)
      .join('') +
    '</ul>';

  const STATIC_PAGES = [
    {
      path: '/',
      title: `${SITE} | Vinyl Record Price Comparison`,
      // Description matches useSEO in Home.jsx; edit both together.
      // 2026-11-20: dropped "Find the lowest prices" (Discogs results show no
      // price) and added the guides, Breaks Bible, and newsletter.
      description:
        'Compare vinyl prices across Discogs, eBay, CDandLP, and Turntable Lab, plus record-buying guides, the Breaks Bible, and a free weekly newsletter.',
      content:
        h1(SITE) +
        p('Taking the Dig Out of Digging. Free vinyl record price comparison: search Discogs, eBay, CDandLP, and Turntable Lab at once and compare prices on any record in seconds. No sign-up required.') +
        // Hero newsletter pill, same text as the live button (2026-11-20).
        `<p>${a(NEWSLETTER_HOME_HERO_URL, 'Free weekly newsletter: sample connections and record sales. Join')}</p>` +
        // Shops We Dig: the short strip the homepage shows (stores flagged
        // homepageStrip in partnerStores.js), then a link to the full list.
        // No affiliate notice: the strip carries no affiliate links.
        '<h2>Shops We Dig</h2>' +
        p('Hand-picked independent stores worth your time and money. These are the real ones.') +
        '<ul>' +
        HOME_STRIP_STORES
          .map((st) => `<li><strong>${esc(st.name)}</strong> (${esc(st.type)}, ${esc(st.location)}). ${esc(st.desc)}</li>`)
          .join('') +
        '</ul>' +
        `<p>${a('/shops', `See all ${MA_STORES.length + RINH_STORES.length} shops`)}</p>` +
        // The live card has a "Learn more" button to the partner page; the
        // crawler copy had no link here until 2026-11-20.
        `<p>Own a record store? Get your shop in front of serious collectors. ${a(PARTNER_PAGE.path, 'Learn more')}</p>` +
        // Breaks Bible block, position 3 on the live page (2026-11-20).
        `<h2>${esc(BREAKS_BIBLE_HOME.heading)}</h2>` +
        p(BREAKS_BIBLE_HOME.body) +
        (BREAKS_BIBLE_HOME.offer ? p(BREAKS_BIBLE_HOME.offer) : '') +
        `<p>${a(BUNDLE.path, BREAKS_BIBLE_HOME.button)}</p>` +
        (GIFT_GUIDE_HOME ? `<p>${a(GIFT_GUIDE_HOME.path, GIFT_GUIDE_HOME.label)}</p>` : '') +
        '<h2>Stop Overpaying for Records</h2>' +
        // "Condition graded. Lowest price first. Every time." removed
        // 2026-11-20 (not true for Discogs results). Matches Home.jsx.
        p('Search Discogs, eBay, CDandLP, and Turntable Lab at the same time and compare listings side by side before you buy.') +
        navLinks,
    },
    {
      // The one search URL. /aggregator was retired 2026-10-01 and now
      // 301s here (see public/_redirects). /search used to carry
      // canonical: '/aggregator' and was kept out of the sitemap; both
      // of those are gone, so it is now a normal indexed page.
      path: '/search',
      title: `Search Vinyl Records | ${SITE}`,
      description:
        'Search vinyl records across Discogs, eBay, CDandLP, and Turntable Lab at once. Compare condition, price, and seller, then buy on the marketplace you prefer.',
      content:
        h1('Search Vinyl Records') +
        p('Search any artist, album, or label and see live listings from Discogs, eBay, CDandLP, and Turntable Lab side by side, sorted by price.') +
        disclosure('search'),
    },
    {
      path: '/deals',
      title: `Vinyl Deals & Price Alerts | ${SITE}`,
      description:
        'Current vinyl record deals, sales, and price alerts from Discogs, eBay, CDandLP, Turntable Lab, and partner record shops in Massachusetts and New England.',
      content:
        h1('Vinyl Deals & Price Alerts') +
        p('Hand-picked vinyl deals and marketplace sales, updated regularly, plus offers from local partner record shops.') +
        disclosure('deals'),
    },
    {
      path: '/wishlist',
      noindex: true, // kept out of sitemap.xml, see sitemap block
      title: `Vinyl Wishlist | ${SITE}`,
      description:
        'Save vinyl records you want to find and jump straight to live listings on Discogs, eBay, CDandLP, and Turntable Lab.',
      content: h1('Your Vinyl Wishlist') + p('Track the records you want and check live marketplace listings anytime.'),
    },
    {
      path: '/alerts',
      noindex: true, // kept out of sitemap.xml, see sitemap block
      title: `Price Alerts | ${SITE}`,
      description:
        'Set vinyl price alerts and catch deals on the records you want across Discogs, eBay, CDandLP, and Turntable Lab.',
      // Matches the page since 2026-10-04: alerts are saved in the browser
      // and nothing sends notifications.
      content: h1('Price Alerts') + p('Save records and target prices, then check them with one tap.'),
    },
    {
      path: '/email-parser',
      noindex: true, // kept out of sitemap.xml, see sitemap block
      title: `AI Email Deal Parser | ${SITE}`,
      description:
        'Paste any record store promo email and let AI extract every deal, discount, and promo code automatically.',
      content:
        h1('AI Email Deal Parser') +
        p('Paste a promo email from any record store and extract every deal, discount, and promo code automatically using AI.') +
        p('Works with Fat Beats, Get On Down, Mass Appeal, Discogs, eBay, Rough Trade, and more.'),
    },
    {
      path: '/local-shops',
      title: `Find Record Shops Near You | ${SITE}`,
      description:
        'Find independent record stores near you. Search by city, neighborhood, or zip code to see ratings, hours, and directions for local vinyl shops.',
      content:
        // Describes what this page actually does: a live map search. The
        // partner store directory is on the homepage, so it is linked
        // there rather than repeated here (visitors don't see it on this
        // page, and crawler text must match what visitors see).
        h1('Find Record Shops Near You') +
        p('Discover independent vinyl shops in your area. Enter your city, neighborhood, or zip code to get started.') +
        p('Each result links to the shop and gives you directions.') +
        `<p>${a('/', 'See the partner shops we dig in Massachusetts, Rhode Island, and New Hampshire')}</p>`,
    },
    {
      // Partner shop directory. Title and description match the useSEO call
      // in src/pages/ShopsDirectory.jsx; keep them in step. The body is the
      // same words the page shows, built from the same data file.
      path: '/shops',
      title: `Independent Record Stores in New England | ${SITE}`,
      description:
        "Hand-picked independent record stores in Massachusetts, Rhode Island, and New Hampshire, with locations, specialties, and links to each shop's site and Discogs store.",
      content:
        h1('Independent Record Shops We Dig') +
        p(
          `${MA_STORES.length + RINH_STORES.length} independent stores in Massachusetts, Rhode Island, and New Hampshire that we think are worth your time and money. Click through to a shop's site or Discogs store to see what's in the bins.`
        ) +
        disclosure('home') +
        groupShopsByState([...MA_STORES, ...RINH_STORES])
          .map(
            (g) =>
              `<h2>${esc(g.name)}</h2><ul>` +
              g.stores
                .map(
                  (st) =>
                    `<li><strong>${esc(st.name)}</strong> (${esc(st.type)}, ${esc(st.location)}). ${esc(st.desc)} ${shopLinksHtml(st)}</li>`
                )
                .join('') +
              '</ul>'
          )
          .join('') +
        p('Own a record store? Get your shop in front of serious collectors.') +
        `<p>${a('/local-shops', 'Somewhere else? Search any city or zip code for record shops near you')}</p>`,
    },
    {
      // Partner With Us. Hidden from Google 2026-10-04 until it had real
      // copy; indexed since 2026-10-29, when the copy shipped. The words come
      // from src/data/partnerPage.js, the same file the page renders from, so
      // title, description and body match what visitors see. To hide the
      // page again, add `noindex: true` here.
      path: PARTNER_PAGE.path,
      title: PARTNER_PAGE.seoTitle,
      description: PARTNER_PAGE.description,
      content:
        h1(PARTNER_PAGE.title) +
        p(PARTNER_PAGE.lead) +
        `<h2>${esc(PARTNER_PAGE.stepsHeading)}</h2><ol>` +
        PARTNER_PAGE.steps
          .map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`)
          .join('') +
        '</ol>' +
        `<h2>${esc(PARTNER_PAGE.getHeading)}</h2><ul>` +
        PARTNER_PAGE.gets.map((g) => `<li>${esc(g)}</li>`).join('') +
        '</ul>' +
        `<h2>${esc(PARTNER_PAGE.costHeading)}</h2>` +
        p(PARTNER_PAGE.cost) +
        `<h2>${esc(PARTNER_PAGE.honestHeading)}</h2>` +
        p(PARTNER_PAGE.honest) +
        `<h2>${esc(PARTNER_PAGE.videoHeading)}</h2>` +
        p(PARTNER_PAGE.video) +
        `<h2>${esc(PARTNER_PAGE.applyHeading)}</h2>` +
        p(PARTNER_PAGE.applyIntro) +
        `<p>${a(PARTNER_PAGE.formUrl, PARTNER_PAGE.applyButtonLabel)} ${esc(PARTNER_PAGE.applyButtonNote)}</p>` +
        `<p>${esc(PARTNER_PAGE.emailFallbackLead)} ${a(`mailto:${PARTNER_PAGE.email}`, PARTNER_PAGE.email)}. ${esc(PARTNER_PAGE.emailCopyNote)}</p>` +
        `<p>${a('/shops', 'See the shops already listed')}</p>`,
    },
    {
      path: '/faq',
      title: `FAQ | ${SITE}`,
      description:
        'How Digging in the Sales Crates works: searching Discogs, eBay, CDandLP, and Turntable Lab at once, affiliate links, wishlists, and more.',
      // Every question and answer, from src/data/faq.js (the same text the
      // page shows), plus FAQPage JSON-LD so search engines and AI
      // assistants can quote the answers directly.
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.flatMap((section) =>
          section.items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          }))
        ),
      },
      content:
        h1('Frequently Asked Questions') +
        p('Everything you need to know about how Digging in the Sales Crates works. Still have a question? Email hello@digginginthesalescrates.com') +
        FAQS.map(
          (section) =>
            `<h2>${esc(section.category)}</h2>` +
            section.items.map((item) => `<h3>${esc(item.q)}</h3>` + p(item.a)).join('')
        ).join(''),
    },
    {
      // About page. SEO strings mirror useSEO in src/pages/About.jsx; keep in sync.
      // The JSON-LD tells search engines and AI answer tools who built the
      // site and why, which is most of this page's SEO job.
      path: '/about',
      title: `About | ${SITE}`,
      description:
        'Why Joe Nicholas built Digging in the Sales Crates: 30 years of collecting records, too many browser tabs, and a free search across Discogs, eBay, CDandLP, and Turntable Lab.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `About ${SITE}`,
        url: `${BASE}/about/`,
        about: {
          '@type': 'Organization',
          name: SITE,
          url: BASE,
          slogan: 'Taking the Dig Out of Digging',
          founder: { '@type': 'Person', name: 'Joe Nicholas' },
          sameAs: [
            'https://www.tiktok.com/@ditsc.com',
            'https://www.facebook.com/digginginthesalescrates/',
            'https://www.youtube.com/@digginginthesalescrates',
          ],
        },
        mainEntity: {
          '@type': 'Person',
          name: 'Joe Nicholas',
          description: 'Record collector for almost 30 years and creator of Digging in the Sales Crates.',
        },
      },
      // The full bio from src/data/about.js, the same text the page shows
      // (this used to be a shorter summary).
      content:
        h1(ABOUT.title) +
        p(ABOUT.mission) +
        ABOUT.intro.map((parts) => `<p>${guideParts(parts)}</p>`).join('') +
        '<ul>' +
        ABOUT.crates.map((c) => `<li><strong>${esc(c.who)}</strong>: ${esc(c.what)}</li>`).join('') +
        '</ul>' +
        ABOUT.sections
          .map(
            (sec) =>
              `<h2>${esc(sec.heading)}</h2>` +
              sec.paragraphs.map((parts) => `<p>${guideParts(parts)}</p>`).join('')
          )
          .join('') +
        `<p>${a(NEWSLETTER_ABOUT_URL, 'Get the free newsletter')}</p>` +
        p(ABOUT.signoff) +
        `<p>${esc(ABOUT.contactLead)} ${a(`mailto:${ABOUT.email}`, ABOUT.email)}</p>`,
    },
    {
      // Phase 2, new. /blog and /blog/:slug (below) are unchanged and still
      // generated/indexed — this is additive, not a replacement.
      path: '/watch-read',
      title: `Watch & Read | ${SITE}`,
      description:
        'Videos, stories, and recurring series from us: the latest YouTube uploads, weekly playlist series, and written vinyl-collecting guides.',
      content:
        // Same three sections the page shows: latest uploads (as served
        // by /api/latest-videos at build time), the weekly series from
        // src/data/playlists.js, and the written stories.
        h1('Watch & Read') +
        p('Videos, stories, and recurring series from us.') +
        (latestVideos.length
          ? '<h2>Latest from Us</h2><ul>' +
            latestVideos.map((v) => `<li>${a(v.url, v.title)}</li>`).join('') +
            '</ul>'
          : '') +
        '<h2>Recurring Video Series</h2><ul>' +
        VIDEO_SERIES.map(
          (sr) => `<li>${a(sr.playlistUrl, sr.name)}: ${esc(sr.description || '')}</li>`
        ).join('') +
        '</ul>' +
        '<h2>Written Stories</h2><ul>' +
        Object.values(BLOG_POSTS)
          .sort((x, y) => (x.date < y.date ? 1 : -1))
          .map((post) => `<li>${a(`/blog/${post.slug}`, post.title)}</li>`)
          .join('') +
        '</ul>' +
        `<p>${a('/blog', 'Read all stories')} · ${a('https://www.youtube.com/@digginginthesalescrates', 'Visit our YouTube channel')}</p>`,
    },
  ];
  pages.push(...STATIC_PAGES);

  // ── Guide pages ──
  for (const guide of GUIDES) {
    pages.push({
      path: guide.path,
      title: guide.seoTitle,
      description: guide.description,
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.description,
          url: BASE + urlPath(guide.path),
          ...(guide.datePublished ? { datePublished: guide.datePublished } : {}),
          ...(guide.dateModified ? { dateModified: guide.dateModified } : {}),
          author: { '@type': 'Person', name: 'Joe Nicholas' },
          publisher: { '@type': 'Organization', name: SITE, url: BASE },
        },
        faqJsonLd(guide.blocks),
      ].filter(Boolean),
      content:
        h1(guide.title) +
        // "Updated December 2026", same line GuidePage.jsx shows under the H1.
        (guide.updated
          ? `<p>Updated ${
              guide.dateModified
                ? `<time datetime="${esc(guide.dateModified)}">${esc(guide.updated)}</time>`
                : esc(guide.updated)
            }</p>`
          : '') +
        guideBlocks(guide.blocks),
    });
  }

  // ── Free Breaks Bible Sampler (/bundle) ──
  // Landing page: indexed. Crawler text mirrors what the page shows, in the
  // same order: intro, direct sampler download (ungated 2026-11-20), buy
  // block, the two lists, then the optional newsletter card.
  //
  // The PDF link is written by hand, not with a(): a() sends internal links
  // through urlPath(), which would add a trailing slash and break the file
  // URL (/breaks-bible-sampler.pdf/ does not exist).
  const samplerLink = (label) =>
    `<a href="${esc(BUNDLE.downloadUrl)}" style="color:#f59e0b">${esc(label)}</a>`;
  // Social card: the book cover if public/og/breaks-bible.png exists
  // (1200x630), otherwise the default card. Drop the file in and redeploy;
  // nothing else to change.
  const bundleImage = await resolveOgImage('/og/breaks-bible.png', 'bundle');
  pages.push({
    path: BUNDLE.path,
    title: BUNDLE.seoTitle,
    description: BUNDLE.description,
    image: bundleImage,
    imageAlt: 'The Breaks Bible by Digging in the Sales Crates',
    // Product + Offer for the $19 book. Product has no author field, so Joe
    // is named in the description instead of as an author.
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'The Breaks Bible',
      description:
        'A PDF guide by Joe Nicholas to 100 of the most-sampled breaks: the source records to hunt and what to pay for each. A free 10-break sampler is also available.',
      image: [absoluteUrl(bundleImage)],
      brand: { '@type': 'Brand', name: SITE },
      offers: {
        '@type': 'Offer',
        price: '19.00',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: BASE + urlPath(BUNDLE.path),
      },
    },
    content:
      h1(BUNDLE.title) +
      BUNDLE.intro.map(p).join('') +
      `<p>${samplerLink(BUNDLE.downloadButton)}</p>` +
      p(BUNDLE.downloadNote) +
      `<h2>${esc(BUNDLE.buyHeading)}</h2>` +
      p(BUNDLE.buyLead) +
      p(BUNDLE.buyEarlyBird) +
      `<p>${a(BUNDLE.buyUrl, BUNDLE.buyButton)}</p>` +
      `<h2>${esc(BUNDLE.forYouHeading)}</h2><ul>` +
      BUNDLE.forYouIf.map((t) => `<li>${esc(t)}</li>`).join('') +
      '</ul>' +
      `<h2>${esc(BUNDLE.insideHeading)}</h2><ul>` +
      BUNDLE.inside.map((i) => `<li><strong>${esc(i.name)}</strong>: ${esc(i.what)}</li>`).join('') +
      '</ul>' +
      `<h2>${esc(BUNDLE.newsletterHeading)}</h2>` +
      p(BUNDLE.newsletterPitch) +
      `<p>${a(NEWSLETTER_BUNDLE_URL, BUNDLE.signupButton)}</p>`,
  });
  // Download page: kept out of Google and out of the sitemap.
  pages.push({
    path: BUNDLE.thanksPath,
    noindex: true, // kept out of sitemap.xml, see sitemap block
    title: BUNDLE.thanksSeoTitle,
    // Was a hardcoded "Hip-Hop Dig Bundle" line until 2026-11-20.
    description: BUNDLE.thanksDescription,
    content:
      h1(BUNDLE.thanksTitle) +
      p(BUNDLE.thanksLead) +
      `<p>${samplerLink(BUNDLE.downloadButton)}</p>` +
      p(BUNDLE.thanksNote) +
      p(BUNDLE.thanksFriday),
  });
  // Breaks Bible post-purchase download page: kept out of Google and out of the sitemap.
  // The PDF is never in the HTML. The page checks the Stripe session in the browser.
  pages.push({
    path: BB_DOWNLOAD.path,
    noindex: true, // kept out of sitemap.xml, see sitemap block
    title: BB_DOWNLOAD.seoTitle,
    description: BB_DOWNLOAD.description,
    content: h1(BB_DOWNLOAD.title) + p(BB_DOWNLOAD.lead),
  });

  // ── Artists index ──
  const artistEntries = Object.values(ARTISTS);
  const genreEntries = Object.values(GENRES);
  pages.push({
    path: '/artists',
    title: `Artist Pages | ${SITE}`,
    description:
      "Browse vinyl records by artist. Find essential releases, collector's notes, and marketplace links for hip-hop, soul, funk, and jazz artists.",
    content:
      h1('Artist & Genre Pages') +
      '<ul>' +
      artistEntries.map((ar) => `<li>${a(`/artists/${ar.slug}`, `${ar.name} vinyl records`)}</li>`).join('') +
      genreEntries.map((g) => `<li>${a(`/genres/${g.slug}`, `${g.name} vinyl records`)}</li>`).join('') +
      '</ul>',
  });

  // ── Artist & genre pages ──
  const artistPage = (entry, kind) => ({
    path: `/${kind}/${entry.slug}`,
    title: entry.seo?.title || `${entry.name} Vinyl Records | ${SITE}`,
    description: entry.seo?.description || '',
    jsonLd:
      kind === 'artists'
        ? {
            '@context': 'https://schema.org',
            '@type': 'MusicGroup',
            name: entry.name,
            genre: entry.genres,
            url: `${BASE}${urlPath(`/artists/${entry.slug}`)}`,
          }
        : undefined,
    content:
      h1(`${entry.name} Vinyl Records`) +
      (entry.tagline ? p(entry.tagline) : '') +
      (entry.bio || []).map((t) => `<p>${inlineHtml(t)}</p>`).join('') +
      (entry.essentialRecords?.length
        ? '<h2>Essential Records</h2><ul>' +
          entry.essentialRecords
            .map((r) => `<li>${esc(r.title)} (${esc(r.year)}, ${esc(r.label)})</li>`)
            .join('') +
          '</ul>'
        : '') +
      p('Compare live listings for these records on Discogs, eBay, CDandLP, and Turntable Lab:') +
      a('/search', `Search ${entry.name} vinyl`) +
      disclosure('artist'),
  });
  pages.push(...artistEntries.map((e) => artistPage(e, 'artists')));
  pages.push(...genreEntries.map((e) => artistPage(e, 'genres')));

  // ── Blog index (UNCHANGED in Phase 2 — /blog stays live and indexed.
  //    Linked from the primary nav and footer again since 2026-10-09;
  //    see Layout.jsx) ──
  const posts = Object.values(BLOG_POSTS).sort((x, y) => (x.date < y.date ? 1 : -1));
  pages.push({
    path: '/blog',
    title: `Blog | ${SITE}`,
    description:
      'Sample connections, reissue alerts, artist spotlights, and market trends for vinyl collectors and crate diggers.',
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Digging in the Sales Crates blog',
    content:
      h1('From the Crates') +
      posts
        .map(
          (post) =>
            `<article><h2>${a(`/blog/${post.slug}`, post.title)}</h2>` +
            `<p><em>${esc(post.dateDisplay || post.date)}</em></p>` +
            p(post.excerpt || '') +
            '</article>'
        )
        .join(''),
  });

  // ── Blog posts (UNCHANGED in Phase 2 — every existing URL keeps working) ──
  // Social preview image per post: post.image, else the default card.
  const postImages = {};
  try {
    await fs.access(path.join(BUILD, DEFAULT_OG_IMAGE.replace(/^\/+/, '')));
  } catch {
    console.warn(`  ⚠ default social card ${DEFAULT_OG_IMAGE} missing from build: add public${DEFAULT_OG_IMAGE}`);
  }
  for (const post of posts) {
    postImages[post.slug] = await resolveOgImage(post.image, `blog/${post.slug}`);
  }
  pages.push(
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: post.seo?.title || `${post.title} | ${SITE}`,
      description: post.seo?.description || post.excerpt || '',
      ogType: 'article',
      image: postImages[post.slug],
      imageAlt: post.title,
      jsonLd: [{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        image: [absoluteUrl(postImages[post.slug])],
        datePublished: post.date,
        description: post.seo?.description || post.excerpt || '',
        url: `${BASE}${urlPath(`/blog/${post.slug}`)}`,
        // Person since 2026-11-19 (was the Organization). Matches the
        // "By Joe Nicholas" byline on every post.
        author: { '@type': 'Person', name: 'Joe Nicholas', url: `${BASE}/about/` },
        publisher: { '@type': 'Organization', name: SITE, url: BASE },
      }, faqJsonLd(post.body), itemListJsonLd(post)].filter(Boolean),
      content:
        `<article>${h1(post.title)}` +
        `<p><em>${esc(post.series || '')} · ${esc(post.dateDisplay || post.date)}</em></p>` +
        // Optional hero image, same as the live page (BlogPost.jsx).
        (post.heroImage
          ? `<p><img src="${esc(post.heroImage.src)}" alt="${esc(post.heroImage.alt)}" ` +
            `width="${esc(post.heroImage.width)}" height="${esc(post.heroImage.height)}" ` +
            `style="max-width:100%;height:auto"/></p>`
          : '') +
        (post.body || []).map(blockHtml).join('') +
        `</article>` +
        disclosure('blog') +
        `<p>${a(NEWSLETTER_URL, 'Join This Week in the Sales Crates, our free weekly newsletter')}</p>` +
        `<p>${a('/blog', '← All posts')} · ${a('/search', 'Search vinyl prices')}</p>`,
    }))
  );

  // ── Write pages (root '/' overwrites build/index.html last) ──
  let count = 0;
  for (const page of pages.sort((x) => (x.path === '/' ? 1 : -1))) {
    const outDir = page.path === '/' ? BUILD : path.join(BUILD, ...page.path.split('/').filter(Boolean));
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, 'index.html'), renderPage(template, page));
    count++;
  }

  // ── Regenerate sitemap.xml from the same route list ──
  const today = new Date().toISOString().slice(0, 10);
  const lastmodFor = (pg) => {
    const post = posts.find((ps) => `/blog/${ps.slug}` === pg.path);
    // Guides use their dateModified (2026-12-13).
    const guide = GUIDES.find((g) => g.path === pg.path);
    return post?.date || guide?.dateModified || today;
  };
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .filter((pg) => !pg.canonical) // skip any page that canonicals elsewhere (none today)
      // Skip internal/personal pages (noindex: true): /wishlist, /alerts
      // and /email-parser, plus /featured-partners until it has real copy. Listing them here back when robots.txt blocked
      // them triggered the Sep 16, 2026 "Blocked by robots.txt" Search
      // Console warning. robots.txt no longer blocks anything, but these
      // pages still carry noindex, so submitting them would only produce
      // "Excluded by noindex" rows.
      .filter((pg) => !pg.noindex)
      .map(
        (pg) =>
          `  <url>\n    <loc>${BASE}${urlPath(pg.path)}</loc>\n` +
          `    <lastmod>${lastmodFor(pg)}</lastmod>\n  </url>`
      )
      .join('\n') +
    '\n</urlset>\n';
  await fs.writeFile(path.join(BUILD, 'sitemap.xml'), sitemap);

  console.log(`✔ Prerendered ${count} routes + sitemap.xml`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
