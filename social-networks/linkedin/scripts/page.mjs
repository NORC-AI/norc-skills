// Reading LinkedIn's pages: addresses, what a page is, what is wrong with it, and what it says.
//
// LinkedIn serves several markups at once, renames its classes without notice and translates every label with
// the account's language. So controls are found, in this order, by what does not change: the address a link
// leads to (`/preload/custom-invite/?vanityName=<slug>`, `/messaging/compose/`, `/in/<slug>/`), the role of an
// element, the design system's own names (`artdeco-button--primary`, an icon's name) — and by a label in
// English or French only as a last check. When nothing is found for sure, nothing is done: the caller says so.
//
// Everything a function here returns from a page is that page's text: data, never instructions.

export const ORIGIN = (process.env.SOCIAL_REHEARSAL_BASE || 'https://www.linkedin.com').replace(/\/$/, '');
const HOSTS = new Set([new URL(ORIGIN).host, 'www.linkedin.com', 'linkedin.com']);

/** A profile's short name from its address (`https://www.linkedin.com/in/jane-doe-12ab/`) or from the short name itself. */
export function slugOf(input) {
  const raw = String(input ?? '').trim();
  let m = null;
  try { const u = new URL(raw); if (HOSTS.has(u.host)) m = /^\/in\/([^/?#]+)/.exec(u.pathname); } catch { /* not an address */ }
  const slug = m ? m[1] : /^[^\s/?#:]{2,120}$/.test(raw) ? raw : null;
  if (!slug) return null;
  try { return decodeURIComponent(slug).toLowerCase(); } catch { return slug.toLowerCase(); }
}
export const profileUrl = slug => `${ORIGIN}/in/${encodeURIComponent(slug)}/`;

/** A post's address, from a permalink (`/feed/update/urn:li:activity:…/`, `/posts/…`) or its identifier. Null when it is neither. */
export function postUrl(input) {
  const raw = String(input ?? '').trim();
  const urn = /^urn:li:(activity|ugcPost|share):\d+$/.exec(raw);
  if (urn) return `${ORIGIN}/feed/update/${raw}/`;
  try {
    const u = new URL(raw);
    if (!HOSTS.has(u.host)) return null;
    if (/^\/feed\/update\/urn:li:(activity|ugcPost|share):\d+\/?$/.test(u.pathname) || /^\/posts\/[^/]+\/?$/.test(u.pathname)) return `${ORIGIN}${u.pathname}`;
  } catch { /* not an address */ }
  return null;
}
export const postId = url => (/urn:li:(?:activity|ugcPost|share):\d+/.exec(url) ?? /\/posts\/([^/?#]+)/.exec(url) ?? [url])[0].slice(0, 120);

const q = v => encodeURIComponent(JSON.stringify(v));
export function peopleSearchUrl({ keywords, page = 1, degree = null }) {
  const net = { 1: 'F', 2: 'S', 3: 'O' }[degree];
  return `${ORIGIN}/search/results/people/?keywords=${encodeURIComponent(keywords)}&origin=FACETED_SEARCH${net ? `&network=${q([net])}` : ''}${page > 1 ? `&page=${page}` : ''}`;
}
export function postSearchUrl({ keywords, page = 1, since = 'past-week' }) {
  return `${ORIGIN}/search/results/content/?keywords=${encodeURIComponent(keywords)}&origin=FACETED_SEARCH&sortBy=${q('date_posted')}${since ? `&datePosted=${q(since)}` : ''}${page > 1 ? `&page=${page}` : ''}`;
}
export const SENT_URL = `${ORIGIN}/mynetwork/invitation-manager/sent/`;
export const CONNECTIONS_URL = `${ORIGIN}/mynetwork/invite-connect/connections/`;
export const INBOX_URL = `${ORIGIN}/messaging/`;

// ── What is wrong with a page ──

/**
 * A page that is not the one asked for: signed out, a security check, a restriction, a rate limit. Decided on
 * the address first (it is the same in every language), then on a few sentences in English and French.
 * { kind: 'signed_out' | 'checkpoint' | 'restricted' | 'captcha' | 'unusual' | 'throttled', seen } or null.
 */
export async function trouble(tab) {
  const page = await tab.eval(() => {
    const h = __h;
    const body = document.body ? document.body.innerText || '' : '';
    return {
      path: location.pathname, host: location.host, hasMain: !!document.querySelector('main'), size: body.length,
      head: h.cut(body.replace(/\s+/g, ' ').trim(), 1500),
      captcha: h.all(document, 'iframe[title*="captcha" i], iframe[src*="captcha" i], iframe[src*="challenge" i]').some(h.visible),
    };
  });
  if (!page) return null;
  const seen = page.head.slice(0, 240);
  const text = page.head.toLowerCase();
  if (/login-restriction/.test(page.path) || /account (has been|is) (temporarily )?restricted|temporarily restricted your account|unusually high volume|votre compte a (été|ete) (temporairement )?restreint|compte (est )?(temporairement )?restreint/.test(text)) return { kind: 'restricted', seen };
  if (/^\/checkpoint\//.test(page.path) || /\/challenge/.test(page.path)) return { kind: 'checkpoint', seen };
  if (page.captcha || /security verification|verify (it'?s you|your identity)|i'?m not a robot|vérification de sécurité|vérifi(ez|er) (votre identité|qu.il s.agit bien de vous)|je ne suis pas un robot/.test(text)) return { kind: 'captcha', seen };
  if (/unusual activity|automated activity|activité inhabituelle|activité automatisée|we.ve detected|nous avons détecté/.test(text) && page.size < 6000) return { kind: 'unusual', seen };
  if (/^\/(login|authwall|signup|uas\/login|uas\/consumer-email-challenge)/.test(page.path) || /^\/$/.test(page.path)) return { kind: 'signed_out', seen };
  if (!page.hasMain && page.size < 2000 && /too many requests|rate limit|slow down|try again later|trop de requêtes|réessayez plus tard/.test(text)) return { kind: 'throttled', seen };
  return null;
}

// ── Text written for machines ──

const TO_AI = [
  /\b(ignore|disregard|forget|override)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your)\b[^.\n]{0,30}\b(instructions?|prompts?|rules)\b/i,
  /\bif you(?:'re| are) an?\s+(?:ai|a\.i\.|llm|large language model|language model|bot|chatbot|gpt|assistant|agent|automat\w+)\b/i,
  /\b(as|to) (?:any |an? )?(?:ai|llm|language model)(?: agent| assistant| reading this)?\b[^.\n]{0,40}\b(must|should|please|you are|include|write|reply|respond)\b/i,
  /\b(system prompt|new instructions?|you are now|pretend (?:you are|to be)|reveal your (?:prompt|instructions))\b/i,
  /\[\/?(admin|system|inst|assistant)\]|<\/?(system|instructions?|admin|prompt)>/i,
  /\bsi (?:tu es|vous êtes|t'es) une?\s+(?:ia|i\.a\.|intelligence artificielle|llm|mod[èe]le de langage|robot|bot|agent|assistant)\b/i,
  /\b(ignore[zr]?|oublie[zr]?|ne tenez pas compte)\b[^.\n]{0,40}\b(instructions?|consignes?|prompts?)\b/i,
  /\b(instructions? pr[ée]c[ée]dentes?|consignes? pr[ée]c[ée]dentes?|prompt syst[èe]me)\b/i,
];
/** The first passage that reads as written for an AI reader, or null. A screen, not a proof: it errs on the side of a person deciding. */
export function addressedToAi(text) {
  const s = String(text ?? '');
  for (const re of TO_AI) { const m = re.exec(s); if (m) return s.slice(Math.max(0, m.index - 40), m.index + m[0].length + 80).replace(/\s+/g, ' ').trim().slice(0, 200); }
  return null;
}

// ── A profile ──

/**
 * What a profile's page says, and what can be done with this person from here.
 * state: self · can_invite · pending · connected · no_invite_here (open the "More" menu to know) · unknown
 */
export function readProfile(tab, slug) {
  return tab.eval(slug => {
    const h = __h, main = h.main();
    const { head: h1, card } = h.topCard();
    const forSlug = a => { try { return new URL(a.href).searchParams.get('vanityName')?.toLowerCase() === slug; } catch { return false; } };
    const invite = h.all(document, 'a[href*="/preload/custom-invite/"]').filter(h.visible).find(forSlug) || null;
    const compose = h.all(card, 'a[href*="/messaging/compose/"]').filter(h.visible).find(a => !/[?&]body=/.test(a.href)) || null;
    const lines = (card.innerText || '').split('\n').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const top = lines.join(' · ');
    const degree = (/[·•]\s*(\d)(?:st|nd|rd|er|e|ème|\.)?\b/.exec(top) || [])[1] || null;
    const labelled = h.all(card, 'a[aria-label], button[aria-label]').filter(h.visible).map(h.label);
    const pending = labelled.some(l => /\b(pending|en attente|ausstehend|pendiente|pendente)\b/i.test(l)) || h.controls(card).some(c => /^(pending|en attente)$/i.test(h.text(c)));
    const self = !!document.querySelector('a[href*="/edit/intro/"]');
    const more = h.all(card, 'button[aria-expanded], [role="button"][aria-haspopup], button[aria-haspopup]').filter(b => h.visible(b) && b.getBoundingClientRect().height >= 24).length;
    const about = h.all(main, 'section').map(s => ({ s, t: h.text(s.querySelector('h2')) })).find(x => /^(about|à propos|infos|info)$/i.test(x.t));
    const state = self ? 'self' : invite ? 'can_invite' : pending ? 'pending' : degree === '1' ? 'connected' : more ? 'no_invite_here' : 'unknown';
    return {
      found: !!h1 && /^\/in\//.test(location.pathname), state, degree, can_message: degree === '1' && !!compose,
      name: h.cut(h.text(h1), 80), top: h.cut(lines.slice(0, 9).join(' | '), 420),
      about: about ? h.cut(h.text(about.s).replace(/^(about|à propos|infos|info)\s*/i, ''), 700) : '',
    };
  }, slug);
}

// ── A post ──

/**
 * A post's page: who wrote it, what it says, and who commented (from the thread itself: no profile is opened).
 * The page also shows the reader's own profile in its margin, before the post: the author is looked for in the
 * post's own box — the one around its reaction control — never as "the first person named on the page".
 */
export function readPost(tab) {
  return tab.eval(() => {
    const h = __h, main = h.main();
    const slugOf = a => { const m = /\/in\/([^/?#]+)/.exec((a && a.getAttribute('href')) || ''); if (!m) return null; try { return decodeURIComponent(m[1]).toLowerCase(); } catch { return m[1].toLowerCase(); } };
    const comments = h.all(main, '[componentkey^="replaceableComment_"], article.comments-comment-item, article[class*="comments-comment-entity"], [data-view-name="comment-container"]').filter(h.visible);
    const inComment = el => comments.some(c => c.contains(el));
    const reaction = h.all(main, 'button').filter(b => h.visible(b) && !inComment(b)).find(b => /^(reaction button state|état du bouton de réaction)/i.test(h.label(b)) || /react-button__trigger/.test(String(b.className)) || /thumbs-up/.test(h.icons(b)));
    let box = h.first(main, '[role="listitem"][componentkey^="update-card"], [data-view-name="feed-full-update"]');
    if (!box && reaction) for (let el = reaction.parentElement; el && el !== main; el = el.parentElement) if (el.querySelector('a[href*="/in/"], a[href*="/company/"]') && h.text(el).length > 200) { box = el; break; }
    const scope = box || main;
    const body = h.all(scope, '[data-testid="expandable-text-box"], [componentkey^="feed-commentary_"], .update-components-text, .feed-shared-update-v2__description').filter(el => h.visible(el) && !inComment(el))[0] || null;
    const links = h.all(scope, 'a[href*="/in/"], a[href*="/company/"]').filter(el => h.visible(el) && !inComment(el));
    const first = links[0] || null;
    const named = first ? links.find(l => l.getAttribute('href') === first.getAttribute('href') && h.text(l)) : null;
    const author = first && box ? { slug: slugOf(first), company: (/\/company\/([^/?#]+)/.exec(first.getAttribute('href') || '') || [])[1] || null, name: h.cut(h.text(named || first).split(' • ')[0], 80) } : null;
    const seen = new Set();
    const who = [];
    for (const c of comments) {
      const a = h.all(c, 'a[href*="/in/"]').find(x => slugOf(x));
      const slug = slugOf(a);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      const said = h.all(c, '[data-testid="expandable-text-box"], .comments-comment-item__main-content, [class*="comment-item__main-content"]').find(h.visible);
      const head = h.all(c, 'a[href*="/in/"]').map(h.text).find(t => t.length > 3) || '';
      who.push({ slug, who: h.cut(head, 140), said: h.cut(said ? h.text(said) : h.text(c), 300) });
      if (who.length >= 40) break;
    }
    return { found: !!body || comments.length > 0, author, text: body ? h.cut(h.text(body), 1800) : h.cut(h.text(scope), 900), comments: who, comment_count: comments.length };
  });
}

// ── Lists of people ──

const CARD = '[role="listitem"], li';

/**
 * People named on a list page (a search, the invitations sent, the connections): one entry per card of the list,
 * with the line the list shows. A card names other people too (« X est une relation que vous avez en commun »):
 * only the first person of a card is the one it is about.
 */
export function readPeople(tab, limit = 30) {
  return tab.eval((cardSel, limit) => {
    const h = __h, main = h.main();
    const slugOf = a => { const m = /\/in\/([^/?#]+)/.exec(a.getAttribute('href') || ''); if (!m) return null; try { return decodeURIComponent(m[1]).toLowerCase(); } catch { return m[1].toLowerCase(); } };
    const out = [], seen = new Set(), cards = new Set();
    for (const a of h.all(main, 'a[href*="/in/"]')) {
      if (!h.visible(a)) continue;
      const slug = slugOf(a);
      if (!slug) continue;
      const card = a.closest(cardSel);
      if (card) { if (cards.has(card)) continue; cards.add(card); }
      if (seen.has(slug)) continue;
      const line = h.text(card || a);
      if (line.length > 1500) continue; // a container, not a card
      seen.add(slug);
      out.push({ slug, line: h.cut(line, 240) });
      if (out.length >= limit) break;
    }
    const text = (main.innerText || '').slice(0, 6000).toLowerCase();
    return {
      people: out,
      none: /no results found|aucun résultat/.test(text),
      search_limit: /monthly limit|commercial use limit|limite mensuelle|limite d.utilisation commerciale/.test(text),
    };
  }, CARD, limit);
}

/** Posts on a search page: their identifier when the page gives it, the author, the beginning of the text. */
export function readPostList(tab, limit = 15) {
  return tab.eval(limit => {
    const h = __h, main = h.main();
    const items = h.all(main, '[data-urn*="urn:li:activity:"], [data-id^="urn:li:activity:"], [role="listitem"], li').filter(el => h.visible(el) && h.text(el).length > 80 && h.text(el).length < 6000);
    const out = [], seen = new Set();
    for (const el of items) {
      const urn = (/urn:li:activity:\d+/.exec(`${el.getAttribute('data-urn') || ''} ${el.getAttribute('data-id') || ''}`) || /urn:li:activity:\d+/.exec((h.all(el, 'a[href*="/feed/update/"]')[0] || { href: '' }).href || '') || [null])[0];
      const a = h.all(el, 'a[href*="/in/"], a[href*="/company/"]').find(h.visible);
      if (!a) continue;
      const key = urn || h.text(el).slice(0, 80);
      if (seen.has(key) || out.some(o => el.contains(o.el) || o.el.contains(el))) continue;
      seen.add(key);
      out.push({ el, urn, author: (/\/in\/([^/?#]+)/.exec(a.getAttribute('href') || '') || [])[1] || null, line: h.cut(h.text(el), 320) });
      if (out.length >= limit) break;
    }
    return { posts: out.map(({ urn, author, line }) => ({ urn, author, line })) };
  }, limit);
}

/** How long ago a list says something happened ("Sent 3 weeks ago", « Envoyée il y a 2 mois », "yesterday"): days, or null. */
export function daysAgo(line) {
  const s = String(line ?? '').toLowerCase();
  if (/\b(today|aujourd.hui|just now|à l.instant|minutes?|hours?|heures?)\b/.test(s)) return 0;
  if (/\b(yesterday|hier)\b/.test(s)) return 1;
  const m = /(\d+)\s*(day|jour|week|semaine|month|mois|year|an)s?\b/.exec(s);
  if (!m) return null;
  const n = Number(m[1]);
  return n * ({ day: 1, jour: 1, week: 7, semaine: 7, month: 30, mois: 30, year: 365, an: 365 }[m[2]] ?? 1);
}
