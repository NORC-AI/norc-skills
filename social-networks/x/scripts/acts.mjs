// The two gestures made on X in a browser: publishing a post of the account's own, and answering someone who
// wrote to it. Each is made the way a person makes it — the pointer goes to the box, the text is typed key by key,
// read again on the page, and only then is the button pressed — and each is proved another way afterwards.
//
// There is no like, repost, quote, follow or direct message here, and none is to be added: X forbids automating
// them, and removed them from its own API in 2026.
//
// A gesture answers { code, … }. `needs_hand`: a control was not found for sure, or the page did not behave as
// expected — nothing was published. `uncertain`: the button was pressed and the result could not be proved.
import { click, clearField, pause, press, rand, sleep, type } from '../../lib/human.mjs';
import { profileUrl, readPosts, readThread, trouble } from './page.mjs';

const flat = s => String(s ?? '').replace(/\s+/g, ' ').trim();

// ── What the gestures look for on a page (plain functions of that page: test/live-check.mjs can print them) ──

/** The composer that is open: the one in the dialog when there is one, else the one in the page's main column. */
const composer = () => {
  const h = __h;
  const dialog = h.all(document, '[role="dialog"]').filter(h.visible).find(d => d.querySelector('[data-testid="tweetTextarea_0"]')) || null;
  const scope = dialog || document.querySelector('[data-testid="primaryColumn"]');
  const box = scope ? h.first(scope, '[data-testid="tweetTextarea_0"]') : null;
  return box && box.getAttribute('contenteditable') === 'true' ? box : null;
};
/** The button that publishes what the open composer holds: "Post" in the dialog, its inline twin in the page. */
const publishButton = () => {
  const h = __h;
  const dialog = h.all(document, '[role="dialog"]').filter(h.visible).find(d => d.querySelector('[data-testid="tweetTextarea_0"]')) || null;
  return dialog ? h.first(dialog, 'button[data-testid="tweetButton"]') : h.first(document.querySelector('[data-testid="primaryColumn"]') || document, 'button[data-testid="tweetButtonInline"]');
};
const composerClose = () => {
  const h = __h;
  const dialog = h.all(document, '[role="dialog"]').filter(h.visible).find(d => d.querySelector('[data-testid="tweetTextarea_0"]')) || null;
  return dialog ? h.first(dialog, '[data-testid="app-bar-close"]') : null;
};
/** "Save this as a draft?" — asked when a composer that holds text is closed. Its second button throws the text away. */
const discardButton = () => { const s = document.querySelector('[data-testid="confirmationSheetDialog"]'); return s ? __h.first(s, '[data-testid="confirmationSheetCancel"]') : null; };
const hasFocus = function () { let a = __h.active(); for (; a; a = a.parentNode || a.host) if (a === this) return true; return false; };
const usable = function () { return !this.disabled && this.getAttribute('aria-disabled') !== 'true'; };
const textOf = function () { return (this.innerText || '').replace(/​/g, ''); };

export const FINDERS = { composer, publishButton, composerClose, discardButton, hasFocus };

/** Leave nothing behind: empty the composer, close it, and refuse to keep a draft. */
async function abandon(tab, box) {
  try {
    if (box && flat(await tab.call(box, textOf))) {
      if (!(await tab.call(box, hasFocus))) await click(tab, box);
      await clearField(tab);
    }
    const close = await tab.pick(composerClose);
    if (close) { await click(tab, close); await pause(400, 1100); }
    const discard = await tab.pick(discardButton);
    if (discard) await click(tab, discard);
  } catch { /* the tab is closed by the caller anyway */ }
}

/** Type `text` in the composer that is open and check, on the page, that it holds exactly that. */
async function write(tab, box, text, speed) {
  if (!(await click(tab, box)).ok) return { code: 'needs_hand', why: 'could not reach the text box' };
  if (!(await tab.call(box, hasFocus))) { await tab.call(box, function () { this.focus(); }); await pause(200, 500); }
  if (!(await tab.call(box, hasFocus))) return { code: 'needs_hand', why: 'the text box did not take the keyboard: nothing was typed' };
  if (flat(await tab.call(box, textOf))) await clearField(tab); // an unsent text left there by somebody
  await type(tab, text, { speed });
  const typed = flat(await tab.call(box, textOf));
  if (typed !== flat(text)) return { code: 'needs_hand', why: 'the text in the box is not the text asked for: nothing was published', typed: typed.slice(0, 80) };
  return null;
}

/** The button, once the page has made it usable (a link's card takes two or three seconds to come). Null when it stays off. */
async function ready(tab) {
  const button = await tab.pick(publishButton);
  if (!button) return null;
  for (let i = 0; i < 12; i++) { if (await tab.call(button, usable)) return button; await sleep(500); }
  return null;
}

/**
 * Publish a post. The composer's own page must be open (`COMPOSE_URL`). `self`: the signed-in account's handle.
 * Codes: done · uncertain · needs_hand · too_long (the page's own counter refuses the text) · stop (a lock appeared).
 */
export async function publish(tab, text, { self, speed = null, dryRun = false } = {}) {
  const box = await tab.pickWait(composer, { timeoutMs: 9000 });
  if (!box) return { code: 'needs_hand', why: 'the composer did not open' };
  const button = await tab.pick(publishButton);
  if (!button) return { code: 'needs_hand', why: 'no "post" button could be told for sure in the composer' };
  if (dryRun) {
    // Nothing is typed in a rehearsal: an unsent text is something X keeps and asks about.
    const label = flat(await tab.call(button, function () { return __h.label(this); }));
    const close = await tab.pick(composerClose);
    if (close) await click(tab, close);
    return { code: 'rehearsed', would_press: label || 'the composer\'s own "post" button', off_until_text: !(await tab.call(button, usable).catch(() => false)) };
  }
  const wrong = await write(tab, box, text, speed);
  if (wrong) { await abandon(tab, box); return wrong; }
  await pause(900, 2600); // reading it once before publishing
  const go = await ready(tab);
  if (!go) { await abandon(tab, box); return { code: 'too_long', why: 'the "post" button stays off with this text in the box (too long for this account, or X refuses it): nothing was published' }; }
  if (!(await click(tab, go)).ok) { await abandon(tab, box); return { code: 'needs_hand', why: 'could not press "post": nothing was published' }; }

  // What X answered, before believing anything: the composer closes when the post left.
  const closed = await tab.waitFor(`!(${composer})() || !(${composer})().innerText.trim()`, { timeoutMs: 12_000 });
  const t = await trouble(tab);
  if (t && t.kind !== 'not_loaded') return { code: 'stop', trouble: t, note: 'the button was pressed before this page appeared: count the post as uncertain' };
  if (!closed) { await abandon(tab, box); return { code: 'uncertain', why: '"post" was pressed and the composer still holds the text: X may have refused it (a duplicate, a limit)' }; }
  // Proof: the account's own page shows it.
  if (!self) return { code: 'uncertain', why: '"post" was pressed; the account\'s own page could not be found to prove it' };
  await sleep(rand(2200, 4200));
  await tab.goto(profileUrl(self));
  const t2 = await trouble(tab);
  if (t2) return t2.kind === 'not_loaded' ? { code: 'uncertain', why: '"post" was pressed; the account\'s page did not load to prove it' } : { code: 'stop', trouble: t2, note: 'the post was published before this page appeared' };
  const start = flat(text).slice(0, 40);
  const shown = await tab.waitFor((self, start) => [...document.querySelectorAll('article[data-testid="tweet"]')].some(a => {
    const who = [...a.querySelectorAll('[data-testid="User-Name"] a[href]')].some(x => new URL(x.href, location.href).pathname.toLowerCase() === `/${self}`);
    return who && (a.querySelector('[data-testid="tweetText"]')?.innerText || '').replace(/\s+/g, ' ').trim().startsWith(start);
  }), { timeoutMs: 10_000, args: [self, start] });
  if (!shown) return { code: 'uncertain', why: '"post" was pressed and the account\'s page does not show the post yet' };
  const mine = (await readPosts(tab, 6))?.posts?.find(p => p.handle === self && flat(p.text).startsWith(start));
  return { code: 'done', proof: 'the account\'s own page shows the post', ...(mine?.id ? { id: mine.id } : {}) };
}

/**
 * Answer the post whose own page is open. Only a post that is addressed to this account is answered: it names the
 * account, or it is the account's own (a thread goes on). Codes: done · uncertain · needs_hand · not_addressed ·
 * too_long · stop.
 */
export async function reply(tab, text, { self, speed = null, dryRun = false } = {}) {
  const thread = await readThread(tab, 40);
  if (!thread?.found || !thread.post?.handle) return { code: 'needs_hand', why: 'this does not look like a post\'s own page' };
  const target = thread.post;
  if (!self) return { code: 'needs_hand', why: 'could not tell which account the browser is signed in to: nothing was typed' };
  // Written to the account: it names it, it is the account's own (a thread goes on), or it answers one of the
  // account's posts — on a post's own page X shows what it answers just above it, and no "replying to" line.
  const parent = thread.before[thread.before.length - 1] ?? null;
  const addressed = target.handle === self || target.names.includes(self) || parent?.handle === self;
  if (!addressed) return { code: 'not_addressed', target, why: 'this post does not name the account, does not answer it and is not its own' };
  if (thread.replies.some(r => r.handle === self) && target.handle !== self) return { code: 'already', target, why: 'the account already answered under this post' };

  const box = await tab.pickWait(composer, { timeoutMs: 9000 });
  if (!box) return { code: 'needs_hand', why: 'no reply box on this post (its author may have limited who can reply)', target };
  const button = await tab.pick(publishButton);
  if (!button) return { code: 'needs_hand', why: 'no "reply" button could be told for sure', target };
  if (dryRun) {
    const label = flat(await tab.call(button, function () { return __h.label(this); }));
    return { code: 'rehearsed', would_press: label || 'the reply box\'s own button', target };
  }
  const wrong = await write(tab, box, text, speed);
  if (wrong) { await abandon(tab, box); return { ...wrong, target }; }
  await pause(900, 2600);
  const go = await ready(tab);
  if (!go) { await abandon(tab, box); return { code: 'too_long', why: 'the "reply" button stays off with this text in the box: nothing was published', target }; }
  if (!(await click(tab, go)).ok) { await abandon(tab, box); return { code: 'needs_hand', why: 'could not press "reply": nothing was published', target }; }

  const start = flat(text).slice(0, 40);
  const under = (self, start) => [...document.querySelectorAll('article[data-testid="tweet"]')].some(a => a.getAttribute('tabindex') !== '-1'
    && [...a.querySelectorAll('[data-testid="User-Name"] a[href]')].some(x => new URL(x.href, location.href).pathname.toLowerCase() === `/${self}`)
    && (a.querySelector('[data-testid="tweetText"]')?.innerText || '').replace(/\s+/g, ' ').trim().startsWith(start));
  let shown = await tab.waitFor(under, { timeoutMs: 10_000, args: [self, start] });
  const t = await trouble(tab);
  if (t && t.kind !== 'not_loaded') return { code: 'stop', trouble: t, note: 'the button was pressed before this page appeared: count the reply as uncertain', target };
  if (!shown) {
    // Look again once, the way a person does: the same page, reloaded.
    await sleep(rand(2500, 4500));
    await tab.goto(await tab.url());
    shown = await tab.waitFor(under, { timeoutMs: 9000, args: [self, start] });
  }
  return shown ? { code: 'done', proof: 'the reply is under the post', target } : { code: 'uncertain', why: '"reply" was pressed and the reply is not visible under the post yet', target };
}

/** Close whatever a rehearsal or a refusal left open (the Escape key closes X's sheets). */
export const tidy = tab => press(tab, 'Escape').catch(() => {});
