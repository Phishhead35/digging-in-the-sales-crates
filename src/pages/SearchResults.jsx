import artistDictionary from '../data/artistDictionary.json';
import { fuzzyMatchArtist } from '../utils/fuzzyMatch';
import SearchSuggestion from '../components/SearchSuggestion';
import SearchTypeahead from '../components/SearchTypeahead';
import useSearchTypeahead from '../hooks/useSearchTypeahead';
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { withSlash } from '../utils/withSlash';
import { Search, ExternalLink, ShoppingCart, Heart, AlertCircle, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { searchDiscogs, searchEbay, searchCDandLP, searchTurntableLab, formatPrice } from '../utils/api';
import useSEO from '../hooks/useSEO';
import { AffiliateDisclosure, AffiliateBadge } from '../components/AffiliateDisclosure';
import { isMonetized } from '../config/partners';
import { PARTNER_STORES } from '../data/partnerStores';
import {
  trackStoreClick,
  trackSelectItem,
  trackSearch,
  trackViewSearchResults,
  trackNoResults,
  trackFilterChange,
  trackPagination,
  trackWishlistAdd,
  trackWishlistRemove,
  trackApiError,
  trackNavClick,
  marketplaceFromUrl,
  CLICK_SOURCES,
} from '../utils/analytics';

// Number of results requested per page. Also used to size the loading-skeleton
// grid below, so the skeleton's height roughly matches the real results grid's
// height and swapping loading -> loaded doesn't cause a big layout shift (CLS).
const RESULTS_PER_PAGE = 20;

// Most pages the pagination control will offer. Discogs reports every release
// that matches, and a popular title can run to hundreds of pages ("Kind of
// Blue" reported 364 against 34 visible results on 2026-10-29). Nobody pages
// that deep, and the counter contradicted the result count on the page. Only
// Discogs paginates (see doSearch), so this caps that one source.
const MAX_PAGES = 10;

// ── Cover image loading (LCP fix, 2026-11-30) ─────────────────
// Cloudflare Web Analytics for Nov 16-30 2026 showed LCP 81% good, with every
// poor load on /search/ and every debug entry pointing at a Discogs cover in
// .record-card (3.8 to 4.4 seconds). Three changes address it:
//
//   1. doSearch now fetches all four sources at the same time instead of one
//      after another (see the comment inside doSearch). Cover images cannot
//      start downloading until results render, and results waited on the
//      slowest chain of four API calls. This is the big one.
//   2. The first EAGER_IMAGE_COUNT cards load their covers right away at high
//      priority. Before, only card 1 did, and cards 2 to 4 were lazy and low
//      priority even though they sit in the first row on desktop. All four
//      are the same size, so whichever paints first becomes the LCP element.
//   3. A preconnect to the image hosts (below) opens the connection while the
//      API calls are still running, so the first cover does not also pay for
//      DNS and TLS setup.
//
// Discogs image URLs are signed, so the w:600 size in the URL cannot be
// changed client-side without breaking the signature. Not attempted.
const EAGER_IMAGE_COUNT = 4;

// Runs once when this module loads. Guarded for any non-browser build step,
// and skipped if the tag already exists (for example if a prerendered page
// already has it baked in). No crossorigin attribute on purpose: the card
// images are plain <img> requests without CORS, and a preconnect only gets
// reused when its credentials mode matches the request.
const IMAGE_HOSTS = ['https://i.discogs.com', 'https://i.ebayimg.com'];
if (typeof document !== 'undefined' && document.head) {
  for (const host of IMAGE_HOSTS) {
    if (!document.head.querySelector(`link[rel="preconnect"][href="${host}"]`)) {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = host;
      document.head.appendChild(link);
    }
  }
}

// ── Partner store card slot ───────────────────────────────────
// One rotating partner store card sits in the results grid at position 5
// (index 4). It shipped 2026-07-09 to fix two weeks of zero store clicks,
// because partner shops only lived on the homepage. It was lost on
// 2026-09-11 when this whole file was replaced for the Turntable Lab push,
// and restored 2026-10-29.
//
// The card is inserted AFTER ranking, into a fixed slot, so price sorting
// and the unpriced weave can never bury it. It is not a result: it does not
// count toward `position` on record clicks, which stays the rank among real
// results. With fewer than five results it goes at the end instead of
// vanishing. The store is picked once per search (not per render), from the
// rotation pool in src/data/partnerStores.js. Add or edit partners there.
const PARTNER_CARD_INDEX = 4;

function pickPartnerStore() {
  if (!PARTNER_STORES.length) return null;
  return PARTNER_STORES[Math.floor(Math.random() * PARTNER_STORES.length)];
}

// ── Source presentation ───────────────────────────────────────
// Badge label, badge colors, and the human store name used in GA4.
// Previously these were nested ternaries in three separate places, which
// is why adding a fourth source meant touching three spots. One map now.
// The `|| SOURCE_META.cdandlp` fallback below preserves the old behavior
// exactly: anything unrecognized rendered green and read "CDANDLP".
const SOURCE_META = {
  discogs:      { label: 'DISCOGS',       bg: 'rgba(245,158,11,0.9)', fg: '#000', store: 'Discogs' },
  ebay:         { label: 'EBAY',          bg: 'rgba(0,100,210,0.9)',  fg: '#fff', store: 'eBay' },
  cdandlp:      { label: 'CDANDLP',       bg: 'rgba(0,160,100,0.9)',  fg: '#fff', store: 'CDandLP' },
  turntablelab: { label: 'TURNTABLE LAB', bg: 'rgba(139,92,246,0.9)', fg: '#fff', store: 'Turntable Lab' },
};

// Order of the filter tabs. 'all' first, then sources in the order they
// were added to the site.
const SOURCES = ['all', 'discogs', 'ebay', 'cdandlp', 'turntablelab'];

const SOURCE_TAB_LABEL = {
  all: 'All Sources',
  discogs: 'Discogs',
  ebay: 'eBay',
  cdandlp: 'CDandLP',
  turntablelab: 'Turntable Lab',
};

// ── Price normalization and sorting ───────────────────────────
// Results arrive source by source (Discogs, then eBay, then CDandLP, then
// Turntable Lab) and used to render in that order, so page position
// reflected which API answered first rather than which copy was cheapest.
// On a price-comparison site that is the wrong default.
//
// CURRENCY: display and ranking are handled separately and deliberately.
//   - DISPLAY uses the result's own currency, so a CDandLP record shows
//     EUR 15.00 rather than a wrong $15.00. That was a live bug: RecordCard
//     called formatPrice() with no currency argument, so every EUR price
//     rendered with a dollar sign.
//   - RANKING converts to USD with the approximate rates below. Sort order
//     only needs to be roughly right to be useful; a few percent of drift
//     never reorders anything that matters. A displayed price in the wrong
//     currency, by contrast, is simply false.
//
// These rates are for RANKING ONLY. Refresh them occasionally. Do not wire
// them into anything the visitor sees, and do not add a live FX lookup to
// the search path for this: it buys nothing and adds a dependency that can
// fail mid-search.
const FX_TO_USD = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
};

/** Approximate USD value for ranking. null when there is no usable price. */
function priceForRanking(result) {
  const raw = Number(result.lowest_price);
  if (!Number.isFinite(raw) || raw <= 0) return null;
  const code = String(result.currency || 'USD').toUpperCase();
  const rate = FX_TO_USD[code];
  // Unknown currency: rank at face value rather than dropping the result.
  return raw * (rate === undefined ? 1 : rate);
}

/**
 * Cheapest first, among results that actually have a price.
 *
 * Records with no price render "Price varies". Left to a naive numeric sort
 * those become 0 or NaN and float to the top, burying every result that does
 * have a price, so they are pulled out before this comparator ever runs.
 */
function byPriceAsc(a, b) {
  return priceForRanking(a) - priceForRanking(b);
}

// ── Why unpriced results are interleaved, not appended ────────
//
// The first version of this sort pushed every unpriced result to the end of
// the list. That is correct in the narrow sense (you cannot rank a price you
// do not have) and wrong in practice, because it buries an entire source.
//
// Discogs /database/search returns RELEASES, not listings. There is no
// lowest_price on a release, so every Discogs card renders "View Deals" and
// carries no number. Under append-last, all 20 Discogs results landed behind
// every eBay, CDandLP and Turntable Lab result, on page 2 and beyond.
// Discogs is the deepest catalog on the site and often the cheapest copy once
// you click through. Hiding it is a worse outcome than the source-grouped
// ordering this sort replaced.
//
// So: priced results are ranked cheapest first and keep the top slot, and
// unpriced results are woven in at a fixed cadence. A visitor scanning the
// first screen sees the genuinely cheapest listings AND a Discogs entry,
// which is the honest picture. Nothing is hidden and nothing is promoted.
//
// UNPRICED_CADENCE = 5 puts one unpriced card after every five priced ones,
// so roughly one card in six on each screen is a catalog match. Raise it to
// show fewer of them, lower it to show more. Do not set it below 1.
const UNPRICED_CADENCE = 5;

/**
 * Rank the combined result set.
 *
 * Priced results: cheapest first, USD-normalized.
 * Unpriced results: original arrival order preserved (Discogs returns its own
 * relevance ranking, and re-sorting it alphabetically would be worse than
 * leaving it alone).
 *
 * Returns a NEW array. Does not mutate the input.
 */
function rankResults(list) {
  const priced = [];
  const unpriced = [];

  for (const r of list) {
    (priceForRanking(r) === null ? unpriced : priced).push(r);
  }

  // Nothing to weave: one bucket is empty, so the answer is the other bucket.
  if (priced.length === 0) return unpriced;
  if (unpriced.length === 0) return priced.sort(byPriceAsc);

  priced.sort(byPriceAsc);

  const out = [];
  let pi = 0;
  let ui = 0;

  while (pi < priced.length || ui < unpriced.length) {
    for (let n = 0; n < UNPRICED_CADENCE && pi < priced.length; n++) {
      out.push(priced[pi++]);
    }
    if (ui < unpriced.length) out.push(unpriced[ui++]);

    // Priced list exhausted: dump the remaining unpriced results and stop,
    // rather than looping one at a time.
    if (pi >= priced.length) {
      while (ui < unpriced.length) out.push(unpriced[ui++]);
    }
  }

  return out;
}

// ── Relevance tiers ───────────────────────────────────────────
// Price sorting alone ranked "Third Kind Of Blue" (a different album, $9.81)
// above Miles Davis "Kind of Blue" for the search "Kind of Blue", because it
// was cheaper. Cheapest-first is only the right order among results that are
// actually the record the visitor typed.
//
// Each result gets a tier from how its TITLE matches the query. Lower tiers
// come first, and rankResults() (cheapest first, unpriced woven in) then runs
// inside each tier, so price still decides the order among equally good
// matches.
//
//   0  title is exactly the query, or artist + title is, or a known artist
//      name sits right in front of it ("Miles Davis Kind Of Blue 180g")
//   1  title starts with the query ("Kind Of Blue Live In Paris")
//   2  query appears inside a longer title ("Third Kind Of Blue")
//   3  every word of the query is there, but not as a phrase
//   4  at least half the words of a longer query are there
//   5  anything else
//
// This looks at titles only. It does not look up artists or promote an
// artist's catalog; the dictionary below is used for one thing, recognizing
// "Miles Davis" as an artist name sitting in front of the title. Set
// RELEVANCE_RANKING to false to go back to pure price order.
const RELEVANCE_RANKING = true;

function normalizeText(s) {
  return String(s || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Artist names and aliases from the typeahead dictionary, normalized.
// Defensive on purpose: if the dictionary shape ever changes this just ends
// up empty and the artist-in-front check quietly never fires.
const KNOWN_ARTISTS = (() => {
  const set = new Set();
  const list = Array.isArray(artistDictionary && artistDictionary.artists) ? artistDictionary.artists : [];
  for (const a of list) {
    const names = [a && a.canonicalForm].concat(Array.isArray(a && a.aliases) ? a.aliases : []);
    for (const n of names) {
      const key = normalizeText(n);
      if (key) set.add(key);
    }
  }
  return set;
})();

function endsWithKnownArtist(prefix) {
  const words = prefix.split(' ');
  for (let k = Math.min(4, words.length); k >= 1; k--) {
    if (KNOWN_ARTISTS.has(words.slice(-k).join(' '))) return true;
  }
  return false;
}

// Listing words that say nothing about which record it is.
const TITLE_NOISE = new Set(['vinyl', 'lp', '2lp', '3lp', 'cd', 'record', 'records']);

function stripTrailingNoise(normalized) {
  const words = normalized.split(' ');
  while (words.length > 1 && TITLE_NOISE.has(words[words.length - 1])) words.pop();
  return words.join(' ');
}

// Pull the title apart the way each source writes it:
//   Discogs, CDandLP    "Miles Davis - Kind Of Blue"   (CDandLP may lead with "- ")
//   Turntable Lab       "Miles Davis: Kind Of Blue (Columbia, Vinyl LP)"
//   eBay catalog style  "Kind of Blue [Blue Vinyl] by Davis, Miles (Record, 2019)"
// Brackets and parentheses are dropped first. The eBay "by" split only runs
// when the title ends in a parenthetical, so a real title like "Stand By Me"
// is never cut in half.
function titleParts(result) {
  let raw = String(result.title || '');
  const endsInParen = /\)\s*$/.test(raw);
  raw = raw.replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();

  let artist = '';
  let name = raw;
  const dash = raw.match(/^(.*?)\s+-\s+(.+)$/);
  if (dash) {
    artist = dash[1];
    name = dash[2];
  } else if (/^-\s+/.test(raw)) {
    name = raw.replace(/^-\s+/, '');
  } else if (result.source === 'turntablelab') {
    const colon = raw.match(/^(.+?):\s+(.+)$/);
    if (colon) { artist = colon[1]; name = colon[2]; }
  } else if (endsInParen) {
    const by = raw.match(/^(.+)\s+by\s+(.+)$/i);
    if (by) { name = by[1]; artist = by[2]; }
  }

  return {
    artist: normalizeText(artist),
    name: stripTrailingNoise(normalizeText(name)),
    full: stripTrailingNoise(normalizeText(raw.replace(/\s+-\s+/g, ' ').replace(/:\s+/g, ' '))),
  };
}

function relevanceTier(result, q, qTokens) {
  const { artist, name, full } = titleParts(result);

  const artistPlusTitle = artist ? [`${artist} ${name}`, `${name} ${artist}`] : [];
  if (name === q || full === q || artistPlusTitle.includes(q)) return 0;

  const padded = ` ${full} `;
  const at = padded.indexOf(` ${q} `);
  if (at !== -1) {
    const prefix = padded.slice(0, at).trim();
    if (prefix && endsWithKnownArtist(prefix)) return 0;
    if (!prefix || name.startsWith(`${q} `)) return 1;
    return 2;
  }

  const have = new Set(`${full} ${artist}`.split(' '));
  const hits = qTokens.filter(t => have.has(t)).length;
  if (hits === qTokens.length) return 3;
  if (hits >= 2 && hits * 2 >= qTokens.length) return 4;
  return 5;
}

/**
 * Relevance first, then price inside each relevance tier.
 * Returns a NEW array. Does not mutate the input.
 */
function rankByRelevance(list, query) {
  const q = normalizeText(query);
  if (!RELEVANCE_RANKING || !q) return rankResults(list);

  const qTokens = q.split(' ');
  const tiers = [[], [], [], [], [], []];
  for (const r of list) tiers[relevanceTier(r, q, qTokens)].push(r);

  const out = [];
  for (const tier of tiers) {
    if (tier.length) out.push(...rankResults(tier));
  }
  return out;
}

/**
 * Added 2026-11-30, alongside the "Sold Out" badge above. A sold-out
 * Turntable Lab listing (result.available === false) can still be an exact,
 * tier-0 relevance match, which would otherwise seat it ahead of other,
 * actually-buyable results. The badge alone would let someone miss it and
 * click through to a dead end anyway, so this pushes every sold-out result
 * to the end of the FULL list, after every in-stock result regardless of
 * relevance tier or price.
 *
 * A plain stable sort on "is this sold out" (0 or 1) does the job in one
 * pass: Array.prototype.sort has been spec-guaranteed stable since ES2019,
 * so every result keeps its existing relevance/price order relative to
 * every other result on the same side of that split. Nothing is hidden,
 * only reordered, and only sources that set `available` (currently just
 * Turntable Lab) are affected; every other source's results have
 * `available === undefined`, which sorts as "not sold out".
 *
 * Returns a NEW array. Does not mutate the input.
 */
function sortSoldOutLast(list) {
  return list
    .slice()
    .sort((a, b) => (a.available === false ? 1 : 0) - (b.available === false ? 1 : 0));
}

// ── Duplicate listings ────────────────────────────────────────
// The CDandLP feed returned the same listing twice for "Kind of Blue" (two
// identical "Third Kind Of Blue" cards, 2026-10-29). Two cards with the same
// source and id are always the same thing. For CDandLP, the same title at the
// same price is also treated as the same listing, since the card shows nothing
// that would tell the two apart. eBay and Turntable Lab are left alone: two
// sellers can list the same record at the same price and both are real.
function dedupeResults(list) {
  const seen = new Set();
  return list.filter(r => {
    const keys = [`id|${r.source}|${r.id}`];
    if (r.source === 'cdandlp') {
      keys.push(`tp|${normalizeText(r.title)}|${r.lowest_price}|${r.currency || ''}`);
    }
    if (keys.some(k => seen.has(k))) return false;
    keys.forEach(k => seen.add(k));
    return true;
  });
}

// ── Thumbnails ────────────────────────────────────────────────
// eBay sometimes returns no image at all, or its generic "no photo" picture
// (04040_0.jpg). Both end up as the placeholder card below instead of a blank
// grey box. Takes the first usable candidate and forces https.
const NO_IMAGE_URL = /04040_0\.jpg|no[-_]?image|image[-_]?not[-_]?available|spacer\.gif/i;

function cleanThumb(...candidates) {
  for (const c of candidates) {
    if (typeof c !== 'string') continue;
    const url = c.trim().replace(/^http:\/\//i, 'https://');
    if (url && !NO_IMAGE_URL.test(url)) return url;
  }
  return null;
}

// ── GA4 tracking ──────────────────────────────────────────────
// All tracking now lives in src/utils/analytics.js. The store_click
// event name and its original parameters (store_name, store_url,
// item_title, click_source) are unchanged, so existing GA4 reports keep
// working. Price, condition, result position, marketplace, and an
// affiliate-params-present flag are added on top.

// ── Partner store card ────────────────────────────────────────
// Sized to sit in the same grid as RecordCard. Description text is solid
// white (var(--text-primary)), not muted. Links to the shop's own site when
// it has one, otherwise its Discogs seller page. Clicks report as
// click_source 'search_partner_card', separate from marketplace clicks.
function PartnerCard({ store, searchTerm }) {
  const href = store.siteUrl || store.url;
  // The button says where it actually goes. Discogs does not filter a
  // seller's inventory by keyword from a URL (tested 2026-10-29), so a
  // Discogs-only shop cannot be sent to "the record you searched". Label it
  // honestly instead of implying a search.
  const buttonLabel = /discogs\.com/i.test(href)
    ? 'Browse their Discogs shop →'
    : /instagram\.com/i.test(href)
    ? 'Follow on Instagram →'
    : 'Visit shop →';
  return (
    <div className="store-card" style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: 20, borderRadius: 16,
      background: 'var(--bg-card)',
      border: '1px solid rgba(245,158,11,0.35)',
    }}>
      <p style={{
        color: 'var(--amber)', fontSize: 10, fontFamily: 'var(--font-mono)',
        letterSpacing: 2, margin: '0 0 10px',
      }}>
        STORES WE DIG
      </p>
      <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{store.name}</div>
      <div style={{ fontSize: 11, color: 'var(--amber)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
        {store.type} · {store.location}
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.6, margin: '12px 0 16px' }}>
        {store.desc}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackStoreClick({
          storeName: store.name,
          storeUrl: href,
          clickSource: CLICK_SOURCES.SEARCH_PARTNER_CARD,
          searchTerm,
          notify: `${store.name} (search partner card)`,
        })}
        style={{
          alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6,
          fontSize: 12, fontWeight: 700, color: '#0a0a0f', textDecoration: 'none',
          padding: '8px 14px', borderRadius: 8, background: 'var(--amber)',
        }}
      >
        {buttonLabel}
      </a>
    </div>
  );
}

function RecordCard({ result, onWishlist, wishlisted, onResultClick, priority, position, searchTerm }) {
  const thumb = cleanThumb(result.cover_image, result.thumb, result.picture);
  const [imgError, setImgError] = useState(false);
  const meta = SOURCE_META[result.source] || SOURCE_META.cdandlp;

  const handleWishlist = useCallback(() => {
    onWishlist(result);
  }, [result, onWishlist]);

  return (
    <div className="record-card" style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 16, overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ position: 'relative', width: '100%', paddingBottom: '100%', background: 'var(--bg-surface)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          {thumb && !imgError ? (
            <img
              src={thumb}
              alt={result.title}
              onError={() => setImgError(true)}
              width="220"
              height="220"
              loading={priority ? 'eager' : 'lazy'}
              fetchpriority={priority ? 'high' : 'low'}
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div
              role="img"
              aria-label="No cover image available"
              style={{
                width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 10,
                background: 'linear-gradient(135deg, #16161f, #1c1c28)',
              }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: '#222', border: '3px solid #333',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--amber)' }} />
              </div>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: 1.5, color: '#fff' }}>
                NO PHOTO
              </span>
            </div>
          )}
        </div>

        <div style={{
          position: 'absolute', top: 10, left: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4,
        }}>
          <div style={{
            padding: '3px 10px', borderRadius: 100, fontSize: 10, fontWeight: 600,
            fontFamily: 'var(--font-mono)', letterSpacing: 0.5,
            background: meta.bg,
            color: meta.fg,
          }}>
            {meta.label}
          </div>
          {/* Added 2026-11-30 alongside functions/api/search-turntablelab.js
              passing through Shopify's `available` flag. Sold-out Turntable
              Lab listings are included on purpose (so the column isn't empty
              when something's out of stock) but previously looked identical
              to a buyable one: same price, same working "View Deals" button,
              no way to tell before clicking through to a dead end. This
              badge, plus sorting these results toward the end of the page
              (see sortSoldOutLast below), lets someone see it, skip past it,
              and come back later to check if it's back in stock. */}
          {result.available === false && (
            <div style={{
              padding: '3px 10px', borderRadius: 100, fontSize: 10, fontWeight: 600,
              fontFamily: 'var(--font-mono)', letterSpacing: 0.5,
              background: 'rgba(0,0,0,0.75)',
              color: '#fff',
              border: '1px solid rgba(239,68,68,0.6)',
            }}>
              SOLD OUT
            </div>
          )}
        </div>

        {/* Labeled Save pill (2026-12-02). Was a bare 32px heart that most
            visitors never read as "add to wishlist". */}
        <button onClick={handleWishlist}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? 'Remove from your wishlist' : 'Save to your wishlist'}
          style={{
          position: 'absolute', top: 10, right: 10,
          height: 32, padding: '0 12px', borderRadius: 999, display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: 6,
          background: wishlisted ? 'rgba(230,57,70,0.95)' : 'rgba(0,0,0,0.75)',
          border: '1px solid rgba(255,255,255,0.25)',
          color: '#fff', fontSize: 12, fontWeight: 600,
          transition: 'all 0.2s',
        }}>
          <Heart size={14} fill={wishlisted ? 'white' : 'none'} color="white" />
          {wishlisted ? 'Saved' : 'Save'}
        </button>
      </div>

      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {/* Year and country row only renders when there is something to show.
            It used to print a lone dash for results with neither (2026-10-09). */}
        {(result.year || result.country) && (
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            {[result.year, result.country].filter(Boolean).join(' · ')}
          </div>
        )}
        <h3 style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, flex: 1 }}>
          {result.title}
        </h3>
        {result.label && result.label[0] && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {result.label[0]}
          </div>
        )}
        {result.format && result.format.length > 0 && (
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
            {result.format.slice(0, 4).join(' · ')}
          </div>
        )}
        {result.genre && result.genre.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
            {result.genre.slice(0, 2).map(g => (
              <span key={g} style={{
                padding: '2px 8px', borderRadius: 100, fontSize: 10,
                background: 'var(--bg-surface)', border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}>{g}</span>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          {result.lowest_price ? (
            <div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>from </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--amber)', fontFamily: 'var(--font-mono)' }}>
                {/* Pass the currency through. Without it CDandLP's EUR
                    prices rendered with a dollar sign. */}
                {formatPrice(result.lowest_price, result.currency || 'USD')}
              </span>
              {result.lowest_condition && (
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>
                  ({result.lowest_condition})
                </span>
              )}
            </div>
          ) : (
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Price varies</span>
          )}
        </div>
        {(() => {
          // Compute the outbound URL once so href and the GA4 event always match.
          // URL construction is byte-identical to the previous inline version.
          const dealUrl =
            result.source === 'discogs'
              ? (() => {
                  const isMaster = (result.uri || '').includes('/master/');
                  // Releases: use path-based URL (/sell/release/{id}) — routes correctly in Discogs mobile app.
                  // Masters: keep query param format (/sell/list?master_id={id}) — spans all pressings of a master.
                  return isMaster
                    ? `https://www.discogs.com/sell/list?master_id=${result.id}&sort=price&sort_order=asc&ev=mr`
                    : `https://www.discogs.com/sell/release/${result.id}?sort=price&sort_order=asc&ev=mr`;
                })()
              : result.source === 'ebay'
              ? (result.url ? result.url + (result.url.includes("?") ? "&" : "?") + "mkevt=1&mkcid=1&mkrid=711-53200-19255-0&campid=5339145834&toolid=10001&customid=ditsc" : "https://www.ebay.com/itm/" + result.id)
              : result.source === 'cdandlp'
              ? (result.url ? result.url + (result.url.includes("?") ? "&" : "?") + "lng=2&affilie=digginginthesalescrates&utm_source=digginginthesalescrates.com&utm_medium=link&utm_campaign=affiliation" : result.url || '#')
              : result.source === 'turntablelab'
              // Already carries aff=56122 from the Pages Function. Appending
              // anything here would double the param, so use it as-is.
              ? (result.url || '#')
              : result.url || '#';
          const storeName = meta.store;
          return (
            <a
              href={dealUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="view-deals-btn"
              onClick={() => {
                onResultClick();
                trackStoreClick({
                  storeName,
                  storeUrl: dealUrl,
                  clickSource: CLICK_SOURCES.SEARCH_RESULTS,
                  itemTitle: result.title,
                  itemPrice: result.lowest_price,
                  itemCondition: result.lowest_condition,
                  itemId: result.id,
                  position,
                  searchTerm,
                  notify: `${storeName}: ${result.title} (search)`,
                });
                // Fired alongside store_click so GA4's built-in item
                // reports populate. store_click stays the canonical count.
                trackSelectItem({
                  itemId: result.id,
                  itemTitle: result.title,
                  itemPrice: result.lowest_price,
                  marketplace: marketplaceFromUrl(dealUrl),
                  searchTerm,
                  position,
                  listName: 'search_results',
                });
              }}
            >
              <ShoppingCart size={13} /> View Deals
            </a>
          );
        })()}
      </div>

      {/* AFFILIATE DISCLOSURE, per card.
          Rendered only when src/config/partners.js says this source actually
          earns a commission, so the badge can never claim one that does not
          exist. Discogs is unmonetized and gets nothing here, deliberately.
          Sits directly under the View Deals button because the FTC requires
          disclosure close to the link, not only in the footer. */}
      {isMonetized(result.source) && (
        <div style={{
          padding: '0 16px 12px',
          display: 'flex', justifyContent: 'flex-end',
        }}>
          <AffiliateBadge />
        </div>
      )}
    </div>
  );
}

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';

  const [inputVal, setInputVal] = useState(query);
  const [allResults, setAllResults] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wishlist') || '[]'); } catch { return []; }
  });
  // "Saved to your wishlist" confirmation after each add (2026-12-02).
  const [savedToast, setSavedToast] = useState(false);
  useEffect(() => {
    if (!savedToast) return undefined;
    const t = setTimeout(() => setSavedToast(false), 4000);
    return () => clearTimeout(t);
  }, [savedToast]);

  // FIX: Split source into two pieces.
  // activeSource drives the UI immediately (button highlight, no delay).
  // deferredSource drives the actual fetch — React defers it until after paint.
  const [activeSource, setActiveSource] = useState('all');
  const [searchSuggestion, setSearchSuggestion] = useState(null);
  // True when Discogs refused this search (usually a 429 rate limit).
  // Drives the "Discogs is busy" notice so a missing Discogs column is
  // never mistaken for "Discogs has nothing".
  const [discogsDown, setDiscogsDown] = useState(false);
  const lastSearchedRef = useRef('');
  // Last page we actually fetched. Lets the page effect tell a real Next/Prev
  // click from the reset to page 1 that a brand-new search does.
  const prevPageRef = useRef(1);

  // Live "as you type" suggestions, shared with the homepage search box
  // via useSearchTypeahead. Separate from searchSuggestion above, which
  // only appears AFTER a zero-result search comes back.
  const typeahead = useSearchTypeahead(inputVal);

  // The partner store shown in the grid slot. Picked once per search term,
  // so it does not change when the visitor switches filter tabs, wishlists
  // a record, or the page re-renders for any other reason.
  const partnerStore = useMemo(() => pickPartnerStore(), [query]);

  const toTitleCase = (str) =>
    str.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const displayQuery = query ? toTitleCase(query) : '';

  useSEO({
    title: displayQuery
      ? `"${displayQuery}" Vinyl Records | Digging in the Sales Crates`
      : 'Search Vinyl Records | Digging in the Sales Crates',
    description: displayQuery
      ? `Compare prices for "${displayQuery}" vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Find the lowest price in seconds.`
      : 'Search and compare vinyl record prices across Discogs, eBay, CDandLP, and Turntable Lab. Find rare hip-hop, jazz, and classic rock LPs at the lowest price.',
  });

  useEffect(() => {
    const savedScroll = sessionStorage.getItem('searchScrollPos');
    if (savedScroll) {
      sessionStorage.removeItem('searchScrollPos');
      requestAnimationFrame(() => {
        window.scrollTo(0, parseInt(savedScroll));
      });
    }
  }, []);

  const handleResultClick = () => {
    sessionStorage.setItem('searchScrollPos', window.scrollY.toString());
  };

  const handleTypeaheadSelect = (canonicalForm) => {
    setInputVal(canonicalForm);
    typeahead.close();
    navigate(`/search?q=${encodeURIComponent(canonicalForm)}`);
  };

  const handleSearchKeyDown = (e) => {
    const selected = typeahead.handleKeyDown(e);
    if (selected) handleTypeaheadSelect(selected);
  };

  // FIX: doSearch no longer depends on source at all.
  // It receives source as a parameter so useCallback stays stable.
  const doSearch = useCallback(async (q, pg, src) => {
    if (!q) return;
    setLoading(true);
    setError(null);
    setDiscogsDown(false);

    // Per-source counts and wall-clock latency, reported on
    // view_search_results so you can see which marketplace is actually
    // carrying each query and how slow the aggregate search feels.
    const startedAt = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    const counts = { discogs: 0, ebay: 0, cdandlp: 0, turntablelab: 0 };

    // Only Discogs paginates. eBay, CDandLP and Turntable Lab are one-shot
    // queries with no page parameter, so asking for them again on page 2 just
    // repeated the same records. Pages 2 and up are Discogs only.
    const firstPage = pg === 1;

    try {
      const combined = [];

      // ── Fetch every source at once (2026-11-30) ──
      // These four calls used to run one after another, each waiting for the
      // previous one to finish, so a search took Discogs + eBay + CDandLP +
      // Turntable Lab added together before anything rendered. Now they all
      // start together and the wait is only as long as the slowest one.
      //
      // Results are still processed and pushed into `combined` in the same
      // fixed order as before (Discogs, eBay, CDandLP, Turntable Lab), not in
      // the order the responses happen to arrive. That matters: dedupeResults
      // keeps the first copy it sees, and rankResults keeps arrival order for
      // unpriced results. Ranking output is identical to the old code.
      //
      // allSettled, not all: one source failing never cancels the others.
      // `run` wraps each call so even a synchronous throw becomes a rejection
      // that allSettled can catch. Each block below unwraps its result inside
      // the same try/catch it always had, so error handling and api_error
      // tracking are unchanged, with one improvement: if searchDiscogs ever
      // throws (it is written not to), that now shows the "Discogs is busy"
      // notice instead of failing the whole search.
      //
      // GA4 NOTE: latency_ms on view_search_results will drop after this
      // ships, because it measures wall-clock time for the whole search.
      // Compare latency only from 2026-11-30 forward, not against older weeks.
      const wantDiscogs = src === 'all' || src === 'discogs';
      const wantEbay = firstPage && (src === 'all' || src === 'ebay');
      const wantCDandLP = firstPage && (src === 'all' || src === 'cdandlp');
      const wantTTL = firstPage && (src === 'all' || src === 'turntablelab');

      const run = (want, fn) => (want ? Promise.resolve().then(fn) : Promise.resolve(null));
      const unwrap = (settled) => {
        if (settled.status === 'rejected') throw settled.reason;
        return settled.value;
      };

      const [discogsRes, ebayRes, cdRes, ttlRes] = await Promise.allSettled([
        run(wantDiscogs, () => searchDiscogs(q, pg, RESULTS_PER_PAGE)),
        run(wantEbay, () => searchEbay(q)),
        run(wantCDandLP, () => searchCDandLP(q)),
        run(wantTTL, () => searchTurntableLab(q)),
      ]);

      if (wantDiscogs && discogsRes.status === 'rejected') {
        const msg = discogsRes.reason?.message || 'network';
        setDiscogsDown(true);
        trackApiError('discogs', msg.match(/\d{3}/)?.[0] || 'network', `Discogs search failed: ${msg}`);
        setTotalPages(1);
      } else if (wantDiscogs) {
        const data = discogsRes.value || {};
        const items = (data.results || []).map(r => ({ ...r, source: 'discogs' }));
        // searchDiscogs never throws. On failure it returns an empty list
        // plus `error` (the HTTP status, or 'network'). Since 2026-10-03
        // that failure is shown to the visitor and logged as api_error,
        // instead of silently looking like "Discogs has no results".
        // The server function already retries a 429 once and falls back to
        // a saved copy when it has one, so reaching this branch means
        // Discogs refused AND there was nothing saved for this search.
        if (data.error) {
          setDiscogsDown(true);
          trackApiError('discogs', String(data.error), `Discogs search failed: ${data.error}`);
        }
        counts.discogs = items.length;
        combined.push(...items);
        // Always set, so a search where Discogs returns no pagination cannot
        // leave the previous search's page count on screen.
        setTotalPages(Math.min(MAX_PAGES, Math.max(1, Number(data.pagination && data.pagination.pages) || 1)));
      }

      if (wantEbay) {
        try {
          const ebayData = unwrap(ebayRes);
          const items = ebayData?.findItemsByKeywordsResponse?.[0]?.searchResult?.[0]?.item || [];
          const mapped = items.map(item => ({
            id: item.itemId?.[0],
            title: item.title?.[0],
            // Some listings come back without galleryURL. Try the larger
            // picture fields first; the card shows a placeholder if none exist.
            thumb: item.pictureURLLarge?.[0] || item.galleryPlusPictureURL?.[0] || item.galleryURL?.[0],
            lowest_price: parseFloat(item.sellingStatus?.[0]?.currentPrice?.[0]?.__value__ || 0),
            source: 'ebay',
            url: item.viewItemURL?.[0],
          }));
          counts.ebay = mapped.length;
          combined.push(...mapped);
        } catch (ebayErr) {
          console.warn('eBay search failed, showing Discogs only:', ebayErr);
          trackApiError('ebay', ebayErr?.message?.match(/\d{3}/)?.[0], ebayErr?.message);
        }
      }

      if (wantCDandLP) {
        try {
          const cdData = unwrap(cdRes);
          const rawItems = cdData?.information?.items || {};
          const items = Object.values(rawItems);

          const mapped = items.map(item => ({
            id: `cdandlp-${item.shop_url || Math.random()}`,
            title: `${(item.artist || '').trim()} ${item.title ? '- ' + item.title : ''}`.trim(),
            thumb: (item.img_url_1 || item.img_url_2 || item.picture || null)?.replace(/^http:/, 'https:') ?? null,
            lowest_price: parseFloat(item.price || item.price_before_discount || 0),
            source: 'cdandlp',
            url: item.shop_url || 'https://www.cdandlp.com',
            currency: item.currency || 'EUR',
          }));
          counts.cdandlp = mapped.length;
          combined.push(...mapped);
          if (src === 'cdandlp') {
            const nbItems = cdData?.information?.nb_items || 0;
            setTotalPages(Math.ceil(nbItems / 10) || 1);
          }
        } catch (cdErr) {
          console.warn('CDandLP search failed:', cdErr);
          trackApiError('cdandlp', cdErr?.message?.match(/\d{3}/)?.[0], cdErr?.message);
        }
      }

      if (wantTTL) {
        try {
          const ttlData = unwrap(ttlRes);
          // The Pages Function already returns the RecordCard shape
          // (cover_image, lowest_price, format[], genre[], affiliate url),
          // so unlike the other sources there is nothing to map here.
          // `source: 'turntablelab'` is set server-side; re-asserting it
          // keeps the filter tabs working even if that ever changes.
          const mapped = (ttlData?.results || []).map(r => ({ ...r, source: 'turntablelab' }));
          counts.turntablelab = mapped.length;
          combined.push(...mapped);
          // Turntable Lab intentionally does NOT drive setTotalPages.
          // Shopify's suggest endpoint has no page count, and letting it
          // touch pagination would fight Discogs for control of it.
        } catch (ttlErr) {
          console.warn('Turntable Lab search failed:', ttlErr);
          trackApiError('turntablelab', ttlErr?.message?.match(/\d{3}/)?.[0], ttlErr?.message);
        }
      }

      // Drop duplicate listings, then rank once, here, so both the full list
      // and every filtered view inherit the order. The activeSource effect
      // below only filters, it never reorders.
      //
      // Ranking is relevance tier first, then price inside each tier (see
      // "Relevance tiers" above). Inside a tier it is still rankResults, which
      // sorts cheapest first and weaves unpriced results through. See the
      // comment block above UNPRICED_CADENCE for why.
      const deduped = dedupeResults(combined);
      // sortSoldOutLast runs after relevance+price ranking, not inside it,
      // so sold-out results keep their relative order among themselves and
      // in-stock results keep theirs, with only the sold-out/in-stock split
      // reordered. See its comment above for why.
      const ranked = sortSoldOutLast(rankByRelevance(deduped, q));

      setAllResults(ranked);
      setResults(ranked);

      // Fuzzy match when all sources return zero results
      if (combined.length === 0) {
        const suggestion = fuzzyMatchArtist(q, artistDictionary.artists, 70);
        setSearchSuggestion(suggestion);
      } else {
        setSearchSuggestion(null);
      }

      // Fire view_search_results HERE rather than in the query effect, so
      // it can carry the real result counts and latency. 'search' still
      // fires synchronously in the effect below and remains the canonical
      // search-volume metric — report on that, not on this event.
      const latencyMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;
      if (src === 'all') {
        trackViewSearchResults({
          searchTerm: q,
          resultCount: deduped.length,
          discogs: counts.discogs,
          ebay: counts.ebay,
          cdandlp: counts.cdandlp,
          // NOTE: analytics.js must forward this as `results_turntablelab`,
          // and that parameter needs registering as a GA4 custom metric
          // alongside results_discogs / results_ebay / results_cdandlp.
          // Until then the value is collected but invisible in GA4 reports.
          turntablelab: counts.turntablelab,
          latencyMs,
        });
        // The single most actionable event on the site: records people
        // wanted and the aggregator could not deliver.
        if (combined.length === 0) trackNoResults(q, latencyMs);
      }
    } catch (err) {
      setError(err.message);
      trackApiError('search_aggregate', err?.message?.match(/\d{3}/)?.[0], err?.message);
    } finally {
      setLoading(false);
    }
  }, []); // stable — no source dependency

  // Fires on new search query — only when query actually changes
  useEffect(() => {
    if (!query || query === lastSearchedRef.current) return;
    lastSearchedRef.current = query;
    setInputVal(query);
    // A new search fetches page 1 itself just below. Mark page 1 as already
    // fetched so the page effect does not fetch it a second time.
    prevPageRef.current = 1;
    setPage(1);
    setActiveSource('all');
    // Track search term in GA4 — feeds into artist page + blog recommendations.
    // 'search' is the canonical search-volume event: it fires exactly once per
    // search on every entry path (cold load of /search?q=, in-app re-search,
    // trending chip). Report on THIS event, not view_search_results.
    //
    // view_search_results is NO LONGER fired here. It now fires inside
    // doSearch once results resolve, so it can carry result_count,
    // per-source counts, and search latency. That is a deliberate change:
    // 'search' remains the synchronous, never-missed volume metric, while
    // view_search_results becomes the richer "results actually rendered"
    // event. A visitor who leaves before results load correctly produces
    // a 'search' with no 'view_search_results'.
    //
    // REQUIRES: Enhanced Measurement -> "Site search" must stay OFF in the GA4
    // data stream (Admin -> Data streams -> DITSC Website -> Enhanced
    // measurement). Because /search uses ?q=, a default site-search parameter,
    // leaving it ON makes GA4 fire its OWN view_search_results on top of ours.
    // Verified 2026-08-10 via live /g/collect capture: a cold load of
    // /search/?q=nas produced TWO view_search_results hits (one without _ee=1
    // from Enhanced Measurement, one with _ee=1 from our own call), while an
    // in-app SPA search produced only one — so the inflation varied with
    // traffic mix and corrupted search-volume trending.
    // Do not re-enable Site search.
    trackSearch(query, 'search_page');
    doSearch(query, 1, 'all');
  }, [query]);

  // Filter already-loaded results client-side when tab changes — no re-fetch
  useEffect(() => {
    if (activeSource === 'all') {
      setResults(allResults);
    } else {
      setResults(allResults.filter(r => r.source === activeSource));
    }
  }, [activeSource, allResults]);

  // Pagination — only fires when the visitor changes page.
  // Uses a ref to detect real page changes vs resets triggered by new searches.
  // This used to skip page 1, so pressing Prev back to page 1 left page 2's
  // records on screen under a "1 / N" counter. Going back to page 1 now
  // refetches it, but is not reported as a pagination click.
  useEffect(() => {
    if (query && page !== prevPageRef.current) {
      prevPageRef.current = page;
      if (page > 1) trackPagination(page, query);
      doSearch(query, page, 'all');
    } else {
      prevPageRef.current = page;
    }
  }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    typeahead.close();
    if (inputVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(inputVal.trim())}`);
    }
  };

  const toggleWishlist = useCallback((item) => {
    setWishlist(prev => {
      const exists = prev.find(w => w.id === item.id && w.source === item.source);
      const next = exists ? prev.filter(w => !(w.id === item.id && w.source === item.source)) : [...prev, item];
      localStorage.setItem('wishlist', JSON.stringify(next));
      // Wishlist adds are the strongest intent signal short of an
      // outbound click, and were previously untracked entirely.
      if (exists) {
        trackWishlistRemove({ itemTitle: item.title, marketplace: item.source });
      } else {
        setSavedToast(Date.now());
        trackWishlistAdd({
          itemTitle: item.title,
          itemPrice: item.lowest_price,
          marketplace: item.source,
          searchTerm: query,
        });
      }
      return next;
    });
  }, [query]);

  const isWishlisted = (item) => wishlist.some(w => w.id === item.id && w.source === item.source);

  // Grid contents: the ranked records, with the partner card spliced into a
  // fixed slot afterward. `position` on each record stays its rank among real
  // results, so the card never shifts result_position in GA4.
  const gridItems = results.map((r, index) => (
    <RecordCard
      key={`${r.source}-${r.id}`}
      result={r}
      onWishlist={toggleWishlist}
      wishlisted={isWishlisted(r)}
      onResultClick={handleResultClick}
      priority={index < EAGER_IMAGE_COUNT}
      position={index + 1}
      searchTerm={query}
    />
  ));
  if (partnerStore && gridItems.length > 0) {
    gridItems.splice(
      Math.min(PARTNER_CARD_INDEX, gridItems.length),
      0,
      <PartnerCard key="partner-card" store={partnerStore} searchTerm={query} />
    );
  }

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 16px', width: '100%', boxSizing: 'border-box', overflowX: 'hidden' }}>

      <form onSubmit={handleSearch} style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 0, maxWidth: 640, flex: '1 1 320px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none', zIndex: 1 }} />
            <input
              type="text" value={inputVal} onChange={e => setInputVal(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              onFocus={typeahead.openIfHasSuggestions}
              onBlur={typeahead.close}
              placeholder="Search records..."
              className="search-input"
              autoComplete="off"
              style={{
                width: '100%', padding: '14px 14px 14px 42px',
                background: 'var(--bg-card)', border: '1px solid var(--border)', borderRight: 'none',
                borderRadius: '10px 0 0 10px', color: 'var(--text-primary)', fontSize: 15, outline: 'none',
              }}
            />
            {typeahead.isOpen && (
              <SearchTypeahead
                suggestions={typeahead.suggestions}
                activeIndex={typeahead.activeIndex}
                onSelect={handleTypeaheadSelect}
                onHover={typeahead.setActiveIndex}
              />
            )}
          </div>
          <button type="submit" style={{
            padding: '14px 24px', background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            borderRadius: '0 10px 10px 0', color: '#000', fontWeight: 700, fontSize: 14,
          }}>
            DIG
          </button>
        </div>
        {/* Wishlist counter (2026-12-02). Wishlist left the header nav for
            Merch, so its way in now lives where people save records. */}
        <Link to={withSlash('/wishlist')}
          onClick={() => trackNavClick('Wishlist', '/wishlist', 'search_header')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 18px', borderRadius: 10, fontSize: 14, fontWeight: 600,
            color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap',
            background: 'var(--bg-card)',
            border: wishlist.length ? '1px solid rgba(230,57,70,0.6)' : '1px solid var(--border)',
          }}>
          <Heart size={16} color="#e63946" fill={wishlist.length ? '#e63946' : 'none'} aria-hidden="true" />
          Wishlist ({wishlist.length})
        </Link>
      </form>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <Filter size={14} color="var(--text-muted)" />
        {SOURCES.map(s => (
          <button key={s} onClick={() => {
              setActiveSource(s);
              // Which marketplace visitors actually trust enough to
              // filter down to. Fired on the click, not in the effect,
              // so a programmatic reset to 'all' on a new search
              // doesn't register as a deliberate filter choice.
              trackFilterChange(
                s,
                query,
                s === 'all' ? allResults.length : allResults.filter(r => r.source === s).length
              );
              // Pages 2 and up only carry Discogs releases, so a store tab
              // there would be empty. Go back to page 1, which has every
              // store; the page effect refetches it.
              if (page > 1 && s !== 'all' && s !== 'discogs') setPage(1);
            }}
            className={`filter-btn${activeSource === s ? ' filter-btn-active' : ''}`}>
            {SOURCE_TAB_LABEL[s]}
          </button>
        ))}
        {query && (
          <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 8 }}>
            {loading
              ? 'Searching...'
              : page > 1
              ? `Page ${page}: ${results.length} more Discogs releases for "${query}"`
              : `${results.length} results for "${query}"`}
          </span>
        )}
      </div>

      {/* Discogs refused this search (usually its rate limit). Shown on the
          All and Discogs tabs only. White text on purpose, not muted. */}
      {!loading && discogsDown && query && (activeSource === 'all' || activeSource === 'discogs') && (
        <div role="status" style={{
          display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
          padding: '12px 16px', marginBottom: 20, borderRadius: 10,
          border: '1px solid rgba(245,158,11,0.5)', background: 'rgba(245,158,11,0.08)',
          color: '#fff', fontSize: 14, lineHeight: 1.5,
        }}>
          <AlertCircle size={18} color="var(--amber)" style={{ flexShrink: 0 }} />
          <span style={{ flex: 1, minWidth: 200 }}>
            Discogs is busy right now, so its records are missing from these results. Everything else is live.
          </span>
          <button
            type="button"
            onClick={() => doSearch(query, page, 'all')}
            style={{
              padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: 'var(--amber)', color: '#000', border: 'none', cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      )}

      {loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', gap: 20 }}>
          {Array(RESULTS_PER_PAGE).fill(0).map((_, i) => (
            <div key={i} style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="skeleton" style={{ aspectRatio: '1' }} />
              <div style={{ padding: 16 }}>
                <div className="skeleton" style={{ height: 12, marginBottom: 8, width: '60%' }} />
                <div className="skeleton" style={{ height: 16, marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 14, width: '40%' }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && results.length > 0 && (
        <>
        {/* Names the marketplaces on this page that actually pay a
            commission. Generated from partners.js, so it stays true when a
            program is added or dropped. Placed above the grid, before the
            first link, not after it. */}
        <AffiliateDisclosure variant="compact" surface="search" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', gap: 20 }}>
          {gridItems}
        </div>
        </>
      )}

      {!loading && !error && results.length === 0 && query && (
        <>
          {searchSuggestion && (
            <SearchSuggestion
              suggestion={searchSuggestion}
              onSuggestionClick={(suggestedName) => {
                setInputVal(suggestedName);
                doSearch(suggestedName, 1, 'all');
                // Optional: Track suggestion click in GA4
                // trackSearchSuggestionClick(query, suggestedName, searchSuggestion.similarity);
              }}
            />
          )}
          <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🕳️</div>
            <div style={{ fontSize: 18, marginBottom: 8, color: 'var(--text-secondary)' }}>No results found</div>
            <div style={{ fontSize: 14 }}>Try a different search term or check your API configuration.</div>
          </div>
        </>
      )}

      {/* Only Discogs paginates, so the control is hidden on the eBay, CDandLP
          and Turntable Lab tabs, where it would page through nothing. */}
      {!loading && totalPages > 1 && (activeSource === 'all' || activeSource === 'discogs') && (
        <div style={{ marginTop: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{
            padding: '8px 16px', borderRadius: 8, background: 'var(--bg-card)',
            border: '1px solid var(--border)', color: page === 1 ? 'var(--text-muted)' : 'var(--text-primary)',
            display: 'flex', alignItems: 'center', gap: 4, fontSize: 13,
          }}>
            <ChevronLeft size={15} /> Prev
          </button>
          <span style={{ color: 'var(--text-secondary)', fontSize: 13, fontFamily: 'var(--font-mono)', padding: '0 8px' }}>
            {page} / {totalPages}
          </span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{
            padding: '8px 16px', borderRadius: 8, background: 'var(--bg-card)',
            border: '1px solid var(--border)', color: page === totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
            display: 'flex', alignItems: 'center', gap: 4, fontSize: 13,
          }}>
            Next <ChevronRight size={15} />
          </button>
        </div>
        <p style={{ textAlign: 'center', color: '#fff', fontSize: 12, margin: '10px 0 0' }}>
          Page 1 covers every store. Pages 2 and up list more Discogs releases.
        </p>
        </div>
      )}

      {savedToast && (
        <div role="status" style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          zIndex: 200, display: 'flex', alignItems: 'center', gap: 14,
          padding: '12px 18px', borderRadius: 12, maxWidth: 'calc(100% - 32px)',
          background: '#16161d', border: '1px solid var(--amber)',
          color: '#fff', fontSize: 14,
        }}>
          <Heart size={16} color="#e63946" fill="#e63946" aria-hidden="true" />
          <span>Saved to your wishlist.</span>
          <Link to={withSlash('/wishlist')}
            onClick={() => trackNavClick('Wishlist', '/wishlist', 'search_toast')}
            style={{ color: 'var(--amber)', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>
            View it
          </Link>
        </div>
      )}

      {/* Live API Sources */}
      <div style={{ marginTop: 64, borderTop: '1px solid var(--border)', paddingTop: 48 }}>
        <h2 style={{ fontSize: 13, fontFamily: 'var(--font-mono)', letterSpacing: 2, color: 'var(--amber)', marginBottom: 8 }}>
          LIVE API SOURCES
        </h2>
        <p style={{ color: 'var(--text-primary)', fontSize: 13, marginBottom: 24 }}>
          Every search queries these marketplaces in real-time simultaneously.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {[
            { name: 'Discogs', url: 'https://discogs.com/sell/list', desc: 'The definitive used vinyl marketplace. Millions of listings, condition graded, worldwide sellers.', tag: 'Live API' },
            { name: 'eBay', url: 'https://rover.ebay.com/rover/1/711-53200-19255-0/1?mpre=https%3A%2F%2Fwww.ebay.com%2Fb%2FVinyl-Records%2F306%2Fbn_1852757&campid=5339145834&mkcid=1&mkevt=1&toolid=10001&customid=ditsc', desc: 'Auctions and fixed-price listings. Best for sealed copies, graded records, and quick finds.', tag: 'Live API' },
            { name: 'CDandLP', url: 'https://www.cdandlp.com/?affilie=digginginthesalescrates&lng=2&utm_source=digginginthesalescrates.com&utm_medium=link&utm_campaign=affiliation', desc: 'European-heavy used marketplace with millions of vinyl listings. Great for international pressings and pricing.', tag: 'Live API' },
            // All-genre framing is deliberate: Andrew at Turntable Lab asked
            // specifically not to be positioned as a hip-hop-only store.
            { name: 'Turntable Lab', url: 'https://www.turntablelab.com/?aff=56122', desc: 'New pressings, reissues, and exclusives across every genre, plus turntables and gear. Stereo and records since 1999.', tag: 'Live API' },
          ].map(({ name, url, desc, tag }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="api-source-card"
              onClick={() => trackStoreClick({
                storeName: name,
                storeUrl: url,
                clickSource: CLICK_SOURCES.SEARCH_SOURCE_CARD,
                searchTerm: query,
                notify: `${name} (search page source card)`,
              })}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</h3>
                <span style={{
                  padding: '3px 10px', borderRadius: 100, fontSize: 10,
                  background: 'var(--amber-glow)', border: '1px solid rgba(245,158,11,0.4)',
                  color: 'var(--amber)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
                }}>{tag}</span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: 13, lineHeight: 1.6 }}>{desc}</p>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--amber)' }}>Visit store →</div>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
