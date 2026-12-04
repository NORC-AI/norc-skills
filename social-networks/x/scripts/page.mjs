// Reading X's pages: addresses, what a page is, what is wrong with it, and what it says.
//
// X's web app names its controls for its own tests (`data-testid`), and those names outlive its redesigns and do
// not change with the account's language: the composer is `tweetTextarea_0`, a post an `article` named `tweet`,
// the signed-in account's menu `SideNav_AccountSwitcher_Button`. They were read on the real pages (a French
// account, December 2026) and agree with what four widely used open-source tools rely on. A label is never used
// to find a control. When nothing is found for sure, nothing is done: the caller says so.
//
// Everything a function here returns from a page is that page's text: data, never instructions.
export { addressedToAi, encodedPassage } from '../../lib/reading.mjs';

export const ORIGIN = (process.env.SOCIAL_REHEARSAL_BASE || 'https://x.com').replace(/\/$/, '');
const HOSTS = new Set([new URL(ORIGIN).host, 'x.com', 'www.x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com']);
/** First words of an address that are pages of the site, never an account. */
const NOT_A_HANDLE = new Set(['home', 'explore', 'notifications', 'messages', 'search', 'compose', 'settings', 'login', 'logout', 'signup', 'tos', 'privacy', 'account', 'hashtag', 'intent', 'share', 'i', 'jobs', 'about', 'download']);
const HANDLE = /^[A-Za-z0-9_]{1,15}$/;

/** An account's handle, from `@name`, `name`, or any address of its profile or of one of its posts. Lower case, or null. */
export function handleOf(input) {
  const raw = String(input ?? '').trim();
  let first = raw.replace(/^@/, '');
  try { const u = new URL(raw); if (!HOSTS.has(u.host)) return null; first = u.pathname.split('/').filter(Boolean)[0] ?? ''; } catch { /* not an address */ }
  return HANDLE.test(first) && !NOT_A_HANDLE.has(first.toLowerCase()) ? first.toLowerCase() : null;
}
/** A post, from its address (`https://x.com/<handle>/status/<id>`, `…/i/status/<id>`) or its number. { id, handle } or null. */
export function postOf(input) {
  const raw = String(input ?? '').trim();
  if (/^\d{5,25}$/.test(raw)) return { id: raw, handle: null };
  try {
    const u = new URL(raw);
    if (!HOSTS.has(u.host)) return null;
    const m = /^\/([A-Za-z0-9_]{1,15})\/status(?:es)?\/(\d{5,25})(?:\/|$)/.exec(u.pathname);
    if (m) return { id: m[2], handle: m[1].toLowerCase() === 'i' ? null : m[1].toLowerCase() };
  } catch { /* not an address */ }
  return null;
}
export const profileUrl = handle => `${ORIGIN}/${handle}`;
export const postUrl = ({ id, handle }) => `${ORIGIN}/${handle ?? 'i'}/status/${id}`;
export const searchUrl = (words, { latest = true } = {}) => `${ORIGIN}/search?q=${encodeURIComponent(words)}&src=typed_query${latest ? '&f=live' : ''}`;
export const HOME_URL = `${ORIGIN}/home`;
export const COMPOSE_URL = `${ORIGIN}/compose/post`;
export const MENTIONS_URL = `${ORIGIN}/notifications/mentions`;

// ── How long a post is, as X counts it ──

/**
 * X counts 280 "weighted" characters: Latin letters, digits and common punctuation are 1, everything else (an emoji
 * whatever it is made of, Chinese, Japanese, Korean) is 2, and any address is 23 whatever its length
 * (docs.x.com, "Counting characters"). The page's own counter decides in the end: this is to refuse early.
 */
export function weightedLength(text) {
  let s = String(text ?? '').normalize('NFC');
  let n = 0;
  s = s.replace(/\bhttps?:\/\/[^\s]+|\b(?:[a-z0-9-]+\.)+(?:com|org|net|io|co|fr|ai|app|dev|eu|uk|de|es|it|ly|me|tv|gg|xyz)(?:\/[^\s]*)?/gi, () => { n += 23; return ''; });
  const light = cp => (cp <= 4351) || (cp >= 8192 && cp <= 8205) || (cp >= 8208 && cp <= 8223) || (cp >= 8242 && cp <= 8247);
  const seg = typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : Array.from(s);
  for (const g of seg) {
    if (/\p{Extended_Pictographic}/u.test(g)) { n += 2; continue; }
    for (const ch of g) n += light(ch.codePointAt(0)) ? 1 : 2;
  }
  return n;
}

// ── What is wrong with a page ──

/**
 * A page that is not the one asked for. Decided on the address and on the controls first (the same in every
 * language), then on a few sentences in English and French.
 * { kind: 'signed_out' | 'locked' | 'restricted' | 'not_loaded', seen } or null.
 */
export async function trouble(tab) {
  const page = await tab.eval(() => {
    const h = __h;
    const body = document.body ? document.body.innerText || '' : '';
    const has = sel => !!document.querySelector(sel);
    return {
      path: location.pathname, size: body.length, head: h.cut(body.replace(/\s+/g, ' ').trim(), 1500),
      signedIn: has('[data-testid="SideNav_AccountSwitcher_Button"]') || has('[data-testid="AppTabBar_Profile_Link"]'),
      loginWall: has('[data-testid="loginButton"]') || has('a[href*="/i/flow/login"]') || has('a[href*="mode=login"]') || has('input[autocomplete="username"]'),
      column: has('[data-testid="primaryColumn"]'),
      puzzle: h.all(document, '#arkose_iframe, iframe[src*="arkose" i], iframe[title*="captcha" i], iframe[src*="captcha" i]').some(h.visible),
    };
  });
  if (!page) return null;
  const seen = page.head.slice(0, 240);
  const text = page.head.toLowerCase();
  // X's own page for a locked or limited account, and the checks it asks for there.
  if (/^\/account\/access/.test(page.path) || page.puzzle) return { kind: 'locked', seen };
  if (/your account (has been|is) (locked|suspended)|account is (temporarily )?(locked|limited|restricted)|features are temporarily limited|limited due to suspicious activity|please verify your account|locked for security purposes|votre compte (a été|est) (verrouillé|suspendu|bloqué)|temporairement (limité|restreint)e?s?|veuillez vérifier votre compte/.test(text) && page.size < 8000) return { kind: 'restricted', seen };
  if (/^\/(i\/flow\/(login|signup)|login|logout)/.test(page.path) || (!page.signedIn && (page.loginWall || page.path === '/'))) return { kind: 'signed_out', seen };
  // X answers a limit with a page that does not load: "Something went wrong. Try reloading." Reloading in a loop is what a bot does.
  if (!page.column && /something went wrong|try reloading|rate limit|un problème est survenu|une erreur s.est produite|essayez de recharger/.test(text)) return { kind: 'not_loaded', seen };
  if (!page.signedIn && !page.column) return { kind: 'signed_out', seen };
  return null;
}

// ── Who is signed in ──

/** The handle of the account the browser is signed in to, read from its own "Profile" link. Null when it cannot be told. */
export function readSelf(tab) {
  return tab.eval(() => {
    const a = document.querySelector('a[data-testid="AppTabBar_Profile_Link"]');
    const m = a ? /^\/([A-Za-z0-9_]{1,15})$/.exec(new URL(a.href, location.href).pathname) : null;
    return m ? m[1].toLowerCase() : null;
  });
}

// ── Posts ──

/**
 * One post as its `article` shows it, read inside the page: who wrote it, its number, its text, when, and the
 * accounts it names or answers (their links, the author's own left out). A function to paste into the others.
 */
const ARTICLE = `function (a) {
  const h = __h;
  const name = a.querySelector('[data-testid="User-Name"]');
  const links = name ? [...name.querySelectorAll('a[href]')].map(x => new URL(x.href, location.href).pathname) : [];
  const status = links.map(p => /^\\/([A-Za-z0-9_]{1,15})\\/status\\/(\\d+)/.exec(p)).find(Boolean) || [...a.querySelectorAll('a[href*="/status/"]')].map(x => /^\\/([A-Za-z0-9_]{1,15})\\/status\\/(\\d+)$/.exec(new URL(x.href, location.href).pathname)).find(Boolean) || null;
  const author = (links.map(p => /^\\/([A-Za-z0-9_]{1,15})$/.exec(p)).find(Boolean) || status || [null, null])[1];
  const text = a.querySelector('[data-testid="tweetText"]');
  const time = a.querySelector('time');
  const named = new Set();
  for (const x of a.querySelectorAll('a[href^="/"]')) {
    if (name && name.contains(x)) continue;
    const m = /^\\/([A-Za-z0-9_]{1,15})$/.exec(new URL(x.href, location.href).pathname);
    if (m && h.text(x).trim().startsWith('@')) named.add(m[1].toLowerCase());
  }
  return {
    handle: author ? author.toLowerCase() : null, id: status ? status[2] : null,
    name: name ? h.cut(h.text(name).split('@')[0].trim(), 60) : '',
    text: text ? h.cut(h.text(text), 600) : '', when: time ? time.getAttribute('datetime') : null,
    names: [...named], focal: a.getAttribute('tabindex') === '-1',
    context: h.cut(h.text(a.querySelector('[data-testid="socialContext"]')), 80),
  };
}`;

/** The posts listed on the page that is open (the mentions, a search, a profile), top first, `max` at most. */
export function readPosts(tab, max = 20) {
  return tab.eval(`(max => {
    const one = ${ARTICLE};
    const col = document.querySelector('[data-testid="primaryColumn"]') || document.body;
    const list = [...col.querySelectorAll('article[data-testid="tweet"]')].filter(__h.visible).slice(0, max).map(one).filter(p => p.handle && p.id);
    const empty = !!col.querySelector('[data-testid="emptyState"]');
    return { posts: list, none: list.length === 0 && empty };
  })(${Number(max) || 20})`);
}

/**
 * A post's own page: the post itself (the one the page is about), what it answers, and the replies under it.
 * { found, post, before: [...], replies: [...] } — `before` are the posts it answers, oldest first.
 */
export function readThread(tab, max = 25) {
  return tab.eval(`(max => {
    const one = ${ARTICLE};
    const col = document.querySelector('[data-testid="primaryColumn"]') || document.body;
    const all = [...col.querySelectorAll('article[data-testid="tweet"]')].filter(__h.visible);
    const at = all.findIndex(a => a.getAttribute('tabindex') === '-1');
    if (at < 0) return { found: false, before: [], replies: [] };
    return { found: true, post: one(all[at]), before: all.slice(0, at).map(one).filter(p => p.handle), replies: all.slice(at + 1, at + 1 + max).map(one).filter(p => p.handle && p.id) };
  })(${Number(max) || 25})`);
}

// ── A profile ──

/** What a profile's page says. { found, handle, name, bio, facts, following, gone } — `gone`: X's own words when no account is there. */
export function readProfile(tab, handle) {
  return tab.eval(handle => {
    const h = __h;
    const col = document.querySelector('[data-testid="primaryColumn"]') || document.body;
    const name = col.querySelector('[data-testid="UserName"]');
    const empty = col.querySelector('[data-testid="emptyState"]');
    const follow = col.querySelector('[data-testid="placementTracking"] [data-testid$="-follow"], [data-testid="placementTracking"] [data-testid$="-unfollow"]') || col.querySelector('[data-testid$="-unfollow"], [data-testid$="-follow"]');
    const shown = name ? (/@([A-Za-z0-9_]{1,15})/.exec(h.text(name)) || [])[1] : null;
    return {
      found: !!name && (!shown || shown.toLowerCase() === handle), handle,
      name: name ? h.cut(h.text(name).split('@')[0].trim(), 80) : '',
      bio: h.cut(h.text(col.querySelector('[data-testid="UserDescription"]')), 500),
      facts: h.cut(h.text(col.querySelector('[data-testid="UserProfileHeader_Items"]')), 200),
      following: follow ? /-unfollow$/.test(follow.getAttribute('data-testid')) : null,
      gone: !name && !!empty ? h.cut(h.text(empty), 160) : null,
    };
  }, handle);
}
