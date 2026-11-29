// The gestures themselves, one at a time: invite, withdraw an invitation, react, comment, send a message.
//
// Each one follows the same four steps:
//   1. find the control for sure (page.mjs explains how) — if not, stop and say what was seen;
//   2. make the gesture as a person does (lib/human.mjs);
//   3. prove it another way than "the dialog closed" (the profile read again, the list of invitations sent,
//      the text in the thread) — a closing dialog once hid an invitation LinkedIn never received;
//   4. never try an uncertain gesture a second time: it is written down as uncertain and left to a person.
//
// Every function returns { code, … }. `done` is the only code after which the gesture counts as made for sure.
//
// A rehearsal (`dryRun`) goes through the same steps on the real page and stops before the press that cannot be
// taken back: it says which control it would press and sends nothing. It never types where somebody else would
// see it (a conversation shows "is typing"); the note of an invitation is typed, nobody sees that.
import { clearField, click, pause, press, sleep, type, rand } from '../../lib/human.mjs';
import { SENT_URL, profileUrl, readPeople, readProfile, trouble } from './page.mjs';

const flat = s => String(s ?? '').replace(/\s+/g, ' ').trim();

// ── Invitation ──

/** The invitation link for this very person. A profile shows it more than once (a bar at the top of the window, the card, a hidden copy) and carries other people's too: the one inside the page's main part first. */
const findInvite = slug => {
  const h = __h, main = h.main();
  const mine = h.all(document, 'a[href*="/preload/custom-invite/"]').filter(h.visible).filter(a => { try { return new URL(a.href).searchParams.get('vanityName')?.toLowerCase() === slug; } catch { return false; } });
  return mine.find(a => main.contains(a) || !!a.closest('[role="menu"]')) || mine[0] || null;
};

/** The menus of the profile's top card ("More"): the invitation of a profile that offers "Follow" first can be in there. */
const moreButtons = () => {
  const h = __h, { card } = h.topCard();
  return h.all(card, 'button[aria-expanded], [role="button"][aria-haspopup], button[aria-haspopup]').filter(b => h.visible(b) && b.getBoundingClientRect().height >= 24 && b.getAttribute('aria-expanded') !== 'true');
};

const dialogFacts = () => {
  const h = __h, d = h.dialog();
  if (!d) return null;
  const text = h.text(d).toLowerCase();
  const buttons = h.all(d, 'button').filter(h.visible);
  const closes = b => /close|dismiss|fermer|ignorer/i.test(h.label(b)) && /close/.test(h.icons(b) + ' ' + h.label(b).toLowerCase());
  return {
    limit: !!d.querySelector('[class*="ip-fuse-limit-alert"]') || /invitation limit|weekly limit|too many invitations|limite (hebdomadaire )?(d.|des )invitations|trop d.invitations/.test(text),
    email: !!h.first(d, 'input[type="email"]') || /enter their email|email address to connect|adresse e-mail (de|pour)/.test(text),
    textarea: !!h.first(d, 'textarea'),
    premium: !!d.querySelector('a[href*="/premium/"]'),
    buttons: buttons.filter(b => !closes(b)).map(b => h.cut(h.label(b), 40)),
    text: h.cut(h.text(d), 240),
  };
};
/** The dialog's main action: the design system marks it, in every language. Else the one labelled "Send…". */
const dialogPrimary = () => {
  const h = __h, d = h.dialog();
  if (!d) return null;
  const byClass = h.all(d, 'button.artdeco-button--primary').filter(h.visible);
  if (byClass.length) return byClass[byClass.length - 1];
  return h.all(d, 'button, [role="button"]').filter(h.visible).find(b => /^(send|envoyer)( now| maintenant| without a note| sans note| (an |the |une |l.)?invitation)?$/i.test(h.label(b)) || /send (an |the )?(invitation|without a note|now)|envoyer (sans note|(une |l.)?invitation|maintenant)/i.test(h.label(b))) || null;
};
const dialogAddNote = () => {
  const h = __h, d = h.dialog();
  if (!d) return null;
  const all = h.all(d, 'button, [role="button"]').filter(h.visible);
  return all.find(b => /add a note|ajouter une note/i.test(h.label(b))) || all.find(b => /artdeco-button--secondary/.test(String(b.className)) && !/close|dismiss|fermer/i.test(h.label(b) + h.icons(b))) || null;
};

async function enabled(tab, pickFn, ms = 8000) {
  const end = Date.now() + ms;
  for (;;) {
    const handle = await tab.pick(pickFn);
    if (handle && await tab.call(handle, function () { return !this.disabled && this.getAttribute('aria-disabled') !== 'true'; })) return handle;
    if (Date.now() >= end) return null;
    await sleep(350);
  }
}

/**
 * Invite the person whose profile is open. `note`: the words to add (200 characters, 300 on a paid account), or none.
 * Codes: done · uncertain · cannot_invite (no invitation offered here) · pending · connected · self · weekly_limit ·
 * needs_email · note_quota · needs_hand · stop (a warning from the network: see `trouble`).
 */
export async function invite(tab, slug, { note = null, speed = null, dryRun = false } = {}) {
  const before = await readProfile(tab, slug);
  if (!before?.found) return { code: 'needs_hand', why: 'this does not look like a profile page', seen: before };
  if (['self', 'pending', 'connected'].includes(before.state)) return { code: before.state, profile: before };

  let link = await tab.pick(findInvite, slug);
  let menu = false;
  if (!link) {
    const n = await tab.eval(`(${moreButtons})().length`);
    for (let i = 0; i < Math.min(n, 3) && !link; i++) {
      const button = await tab.pick(`(${moreButtons})()[${i}] || null`);
      if (!button) break;
      const c = await click(tab, button);
      if (!c.ok) continue;
      link = await tab.pickWait(findInvite, { timeoutMs: 2500, args: [slug] });
      if (link) menu = true;
      else { await press(tab, 'Escape'); await pause(300, 900); }
    }
  }
  if (!link) return { code: 'cannot_invite', profile: before, why: 'the page offers no invitation for this person (they may accept followers only, or invitations from people who know their e-mail)' };

  const href = await tab.call(link, function () { return this.href; });
  await pause(300, 1100);
  const pressed = await click(tab, link);
  let dialog = pressed.ok ? await tab.pickWait(() => __h.dialog(), { timeoutMs: 7000 }) : null;
  if (!dialog) {
    // The link's own address opens the same dialog on a page of its own.
    if (menu) { await press(tab, 'Escape'); await pause(200, 600); }
    await tab.goto(href);
    const t = await trouble(tab);
    if (t) return { code: 'stop', trouble: t };
    dialog = await tab.pickWait(() => __h.dialog(), { timeoutMs: 9000 });
  }
  if (!dialog) return { code: 'needs_hand', why: 'the invitation dialog did not open' };

  let facts = await tab.eval(dialogFacts);
  if (facts?.limit) { await press(tab, 'Escape'); return { code: 'weekly_limit', seen: facts.text }; }
  if (facts?.email) { await press(tab, 'Escape'); return { code: 'needs_email', why: 'this person only takes invitations from people who know their e-mail address' }; }

  if (note) {
    if (!facts?.textarea) {
      const add = await tab.pick(dialogAddNote);
      if (!add) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'no "add a note" in the dialog', seen: facts }; }
      await pause(400, 1300);
      if (!(await click(tab, add)).ok) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'could not press "add a note"' }; }
      const area = await tab.pickWait(() => { const d = __h.dialog(); return d ? __h.first(d, 'textarea') : null; }, { timeoutMs: 5000 });
      if (!area) {
        facts = await tab.eval(dialogFacts);
        await press(tab, 'Escape');
        // No box to write in and an offer to pay: the month's notes of a free account are used.
        return facts?.premium ? { code: 'note_quota', why: 'the account has no personalised invitation left this month (a free account has about three)' } : { code: 'needs_hand', why: 'the note box did not open', seen: facts };
      }
    }
    const area = await tab.pick(() => { const d = __h.dialog(); return d ? __h.first(d, 'textarea') : null; });
    if (!area || !(await click(tab, area)).ok) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'could not reach the note box' }; }
    if (flat(await tab.call(area, function () { return this.value; }))) await clearField(tab);
    await type(tab, note, { speed });
    const typed = flat(await tab.call(area, function () { return this.value; }));
    if (typed !== flat(note)) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'the note in the box is not the note asked for: nothing was sent', typed: typed.slice(0, 80) }; }
    await pause(600, 2200); // reading it once before sending
  }

  const send = await enabled(tab, dialogPrimary);
  if (!send) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'no send button could be told for sure in the dialog: nothing was sent', seen: await tab.eval(dialogFacts) }; }
  if (dryRun) {
    const label = await tab.call(send, function () { return __h.label(this); });
    await press(tab, 'Escape');
    return { code: 'rehearsed', would_press: label, via_menu: menu, profile: before };
  }
  await pause(400, 1500);
  if (!(await click(tab, send)).ok) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'could not press send: nothing was sent' }; }

  // What the network answered, before believing anything.
  await sleep(rand(1800, 3200));
  facts = await tab.eval(dialogFacts);
  if (facts?.limit) { await press(tab, 'Escape'); return { code: 'weekly_limit', seen: facts.text }; }
  const toast = await tab.eval(() => { const t = __h.first(document, '[data-test-artdeco-toast-item-type="error"]'); return t ? __h.cut(__h.text(t), 200) : null; });
  if (toast) return { code: 'refused', seen: toast };
  // An offer to pay where the dialog was: the month's notes are used and nothing left — or the invitation left and
  // the network advertises after it. The proof below tells which.
  const paywall = !!(facts?.premium && note);
  if (paywall) { await press(tab, 'Escape'); await pause(300, 900); }

  // Proof: the profile, read again, no longer offers the invitation — or the list of invitations sent names them.
  await sleep(rand(2600, 4200));
  await tab.goto(profileUrl(slug));
  const t = await trouble(tab);
  if (t) return { code: 'stop', trouble: t, note: 'the invitation was pressed before this page appeared: count it as uncertain' };
  const after = await readProfile(tab, slug);
  if (after?.state === 'pending') return { code: 'done', proof: 'the profile now shows the invitation as pending', profile: before };
  await pause(1500, 3500);
  await tab.goto(SENT_URL);
  const list = await readPeople(tab, 40);
  if (list?.people?.some(p => p.slug === slug)) return { code: 'done', proof: 'the list of invitations sent names this person', profile: before };
  if (paywall) return { code: 'note_quota', why: 'the network asked for a paid account instead of sending the note, and no invitation is listed as sent' };
  return { code: 'uncertain', why: 'send was pressed, and neither the profile nor the list of invitations sent shows it yet', profile: before };
}

// ── Withdrawing an invitation ──

/** On the list of invitations sent: withdraw the one sent to `slug`. Codes: done · not_listed · needs_hand · uncertain. */
export async function withdraw(tab, slug, { dryRun = false } = {}) {
  const card = slug => {
    const h = __h;
    const a = h.all(h.main(), 'a[href*="/in/"]').filter(h.visible).find(x => { try { return decodeURIComponent((/\/in\/([^/?#]+)/.exec(x.getAttribute('href') || '') || [])[1] || '').toLowerCase() === slug; } catch { return false; } });
    return a ? a.closest('[role="listitem"], li') : null;
  };
  const item = await tab.pick(card, slug);
  if (!item) return { code: 'not_listed' };
  // On the 2026 page the control is a link (« Retirer l’invitation envoyée à … »); it was a button before.
  const button = await tab.pickFrom(item, function () {
    const h = __h, all = h.controls(this).filter(h.enabled);
    const buttons = all.filter(b => b.tagName === 'BUTTON');
    return all.find(b => /\b(withdraw|retirer)\b/i.test(h.label(b))) || (buttons.length === 1 ? buttons[0] : null);
  });
  if (!button) return { code: 'needs_hand', why: 'no "withdraw" button could be told for sure on this invitation' };
  // A rehearsal stops here: whether the network asks to confirm is only known by pressing.
  if (dryRun) return { code: 'rehearsed', would_press: await tab.call(button, function () { return __h.label(this); }) };
  if (!(await click(tab, button)).ok) return { code: 'needs_hand', why: 'could not press "withdraw"' };
  const confirm = await tab.pickWait(() => {
    const h = __h, d = h.dialog();
    if (!d) return null;
    const all = h.controls(d).filter(h.enabled);
    return all.find(b => /^(withdraw|retirer)\b/i.test(h.label(b))) || all.filter(b => /artdeco-button--primary/.test(String(b.className))).pop() || null;
  }, { timeoutMs: 6000 });
  if (confirm) {
    await pause(500, 1600);
    if (!(await click(tab, confirm)).ok) { await press(tab, 'Escape'); return { code: 'needs_hand', why: 'could not confirm the withdrawal' }; }
  }
  const gone = await tab.waitFor(`!(${card})(${JSON.stringify(slug)})`, { timeoutMs: 7000 });
  return gone ? { code: 'done', proof: 'the invitation is no longer in the list' } : { code: 'uncertain', why: 'the invitation is still listed' };
}

// ── A reaction ──

/**
 * The post's own "like" control, and whether this account already reacted (null when the page does not say for sure).
 * Since 2026 the control says its state in words — "Reaction button state: no reaction", « État du bouton de
 * réaction : aucune réaction » — and draws an outline thumb while there is none. Older pages say "React Like" /
 * "Unreact Like", or carry aria-pressed. Only positive signs count: a guess here once removed a like.
 */
const likeControl = () => {
  const h = __h, main = h.main();
  const inComment = el => !!el.closest('article.comments-comment-item, article[class*="comments-comment-entity"], [componentkey^="replaceableComment_"], [data-view-name="comment-container"], [class*="comments-comment"]');
  const STATE = /^(?:reaction button state|état du bouton de réaction)\s*:\s*(.*)$/i;
  const found = h.all(main, 'button, [role="button"]').filter(el => h.visible(el) && !inComment(el)).map(el => {
    const label = h.label(el), icons = h.icons(el), pressed = el.getAttribute('aria-pressed'), said = STATE.exec(label);
    const is = !!said || /react-button__trigger/.test(String(el.className)) || /thumbs-up/.test(icons) || /^(react like|unreact like)\b/i.test(label) || (pressed !== null && /\b(like|j.aime)\b/i.test(label));
    const none = said ? /^(no reaction|aucune réaction)$/i.test(said[1].trim()) : null;
    const reacted = none === false || pressed === 'true' || /^unreact/i.test(label) ? true : none === true || pressed === 'false' || /thumbs-up-outline/.test(icons) || /^react like\b/i.test(label) ? false : null;
    return { el, is, reacted, top: el.getBoundingClientRect().top };
  }).filter(c => c.is).sort((a, b) => a.top - b.top);
  return found[0] || null;
};

/** React "like" to the post that is open. Codes: done · already · needs_hand · uncertain. */
export async function like(tab, { dryRun = false } = {}) {
  const state = await tab.eval(`(() => { const c = (${likeControl})(); return c ? { reacted: c.reacted } : null; })()`);
  if (!state) return { code: 'needs_hand', why: 'no "like" control could be told for sure on this page' };
  if (state.reacted === true) return { code: 'already' };
  if (state.reacted === null) return { code: 'needs_hand', why: 'the page does not say whether this account already reacted: pressing could remove a reaction' };
  const button = await tab.pick(`(() => { const c = (${likeControl})(); return c ? c.el : null; })()`);
  if (button && dryRun) return { code: 'rehearsed', would_press: await tab.call(button, function () { return __h.label(this); }) };
  if (!button || !(await click(tab, button, { hover: [200, 900] })).ok) return { code: 'needs_hand', why: 'could not press "like"' };
  const ok = await tab.waitFor(`(() => { const c = (${likeControl})(); return !!c && c.reacted === true; })()`, { timeoutMs: 5000 });
  return ok ? { code: 'done', proof: 'the control now shows the reaction' } : { code: 'uncertain', why: 'the control did not change after the press' };
}

// ── A comment ──

const commentEditor = () => {
  const h = __h;
  return h.all(h.main(), '[role="textbox"][contenteditable="true"], .ql-editor[contenteditable="true"]').filter(el => h.visible(el) && !el.closest('[class*="msg-"]'))[0] || null;
};
const hasFocus = function () { let a = __h.active(); for (; a; a = a.parentNode || a.host) if (a === this) return true; return false; };

/**
 * Publish `text` as a comment under the post that is open. Codes: done · needs_hand · uncertain.
 * The comment box sits right under the Like / Comment / Repost bar, and a press that lands on the bar reposts:
 * the box is pressed once, after checking what is under the pointer, and never pressed blind a second time.
 */
export async function comment(tab, text, { speed = null, dryRun = false } = {}) {
  let editor = await tab.pick(commentEditor);
  if (!editor) {
    const open = await tab.pick(() => {
      const h = __h, inComment = el => !!el.closest('[class*="comments-comment"], [componentkey^="replaceableComment_"]');
      return h.controls(h.main()).filter(c => !inComment(c)).find(c => /^(comment|commenter)$/i.test(h.label(c)) || /comment-(small|medium|feed)/.test(h.icons(c))) || null;
    });
    if (!open || !(await click(tab, open)).ok) return { code: 'needs_hand', why: 'no comment box and no "comment" button on this page' };
    editor = await tab.pickWait(commentEditor, { timeoutMs: 6000 });
  }
  if (!editor) return { code: 'needs_hand', why: 'the comment box did not open' };
  if (dryRun) return { code: 'rehearsed', would_type_in: await tab.call(editor, function () { return this.getAttribute('aria-label') || 'the comment box'; }), note: 'the button that publishes only appears once there is text: it was not looked for' };
  await pause(700, 1800); // the box mounts in two steps: a press too early loses the keyboard
  if (!(await click(tab, editor)).ok) return { code: 'needs_hand', why: 'could not reach the comment box' };
  await pause(300, 900);
  if (!(await tab.call(editor, hasFocus))) { await tab.call(editor, function () { this.focus(); }); await pause(200, 600); }
  if (!(await tab.call(editor, hasFocus))) return { code: 'needs_hand', why: 'the comment box did not take the keyboard: nothing was typed' };
  if (flat(await tab.call(editor, function () { return __h.text(this); }))) await clearField(tab);
  await type(tab, text, { speed });
  const typed = flat(await tab.call(editor, function () { return __h.text(this); }));
  if (typed !== flat(text)) return { code: 'needs_hand', why: 'the text in the box is not the text asked for: nothing was published (empty the box by hand)', typed: typed.slice(0, 80) };
  // The button that publishes this box: after it in the page, near it — never one of the bar above, never one of
  // the box's own tools (emoji, GIF, photo). A <button> with no type reads as type "submit" from script: only a
  // label that says "comment", a class that says "submit", or a type written in the page counts.
  const submit = await tab.pickFrom(editor, function () {
    const h = __h;
    const tool = b => /repost|republier|share|partager|send|envoyer|like|j.aime|emoji|[ée]motic|gif|image|photo|mention|vid[ée]o/i.test(h.label(b) + ' ' + h.icons(b));
    for (let up = this.parentElement, n = 0; up && n < 8; up = up.parentElement, n++) {
      const after = h.all(up, 'button').filter(b => h.visible(b) && (this.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) && !tool(b));
      const hit = after.find(b => /^(comment|commenter|post|publier|reply|répondre)$/i.test(h.label(b))) || after.find(b => /submit-button/.test(String(b.className))) || after.find(b => b.getAttribute('type') === 'submit' && h.text(b).length > 1);
      if (hit) return hit;
    }
    return null;
  });
  if (!submit) return { code: 'needs_hand', why: 'no button that publishes this comment could be told for sure: nothing was published (the text is in the box)' };
  await pause(900, 2600);
  if (!(await tab.call(submit, function () { return __h.enabled(this); }))) return { code: 'needs_hand', why: 'the publish button is not active: nothing was published' };
  if (!(await click(tab, submit)).ok) return { code: 'needs_hand', why: 'could not press publish: nothing was published' };
  const start = flat(text).slice(0, 40);
  const shown = await tab.waitFor(start => {
    const h = __h;
    return h.all(h.main(), 'article, [componentkey^="replaceableComment_"], [class*="comments-comment"]').some(c => h.visible(c) && !c.querySelector('[contenteditable="true"]') && h.text(c).includes(start));
  }, { timeoutMs: 9000, args: [start] });
  return shown ? { code: 'done', proof: 'the comment is in the thread' } : { code: 'uncertain', why: 'publish was pressed and the comment is not visible in the thread yet' };
}

// ── A message ──

const composers = () => {
  const h = __h;
  return h.all(document, '.msg-form__contenteditable, [class*="msg-form"] [contenteditable="true"], [class*="msg-"] div[role="textbox"][contenteditable="true"]').filter(h.onScreen);
};
/**
 * The conversation around a message box, through shadow roots: the whole of it, with its header (who it is with)
 * and its close button. On the real page the box sits in an inner part whose class starts the same way and holds
 * neither, so the outermost match is the one.
 */
const conversation = function () {
  let el = this, found = null;
  for (let n = 0; el && n < 40; n++) {
    if (el.matches && el.matches('[class*="msg-overlay-conversation-bubble"], [class*="msg-convo-wrapper"], [class*="msg-thread"], [class*="scaffold-layout__detail"]')) found = el;
    el = el.parentElement || (el.getRootNode && el.getRootNode().host) || null;
  }
  return found;
};
/** Who a conversation is with: its header says it. What people wrote in it names many others, so that comes last. */
const conversationWith = function () {
  const h = __h, head = h.all(this, 'header, [class*="conversation-bubble-header"], [class*="msg-title-bar"], [class*="msg-entity-lockup"]').filter(h.visible)[0];
  return head ? h.text(head).slice(0, 300) : h.text(this).slice(0, 600);
};

/**
 * Send `text` to the person whose profile is open — a connection only. Codes: done · not_connected · needs_hand ·
 * enter_sends (the account sends on Enter and shows no send button: a person changes that setting) · uncertain.
 */
export async function message(tab, slug, text, { speed = null, dryRun = false } = {}) {
  const who = await readProfile(tab, slug);
  if (!who?.found) return { code: 'needs_hand', why: 'this does not look like a profile page' };
  if (who.degree !== '1' || !who.can_message) return { code: 'not_connected', profile: who, why: 'not a connection of this account: a message here would be a paid one, or an invitation' };

  // Other conversations left open on screen have their own boxes: close them, or a text lands in the wrong one.
  for (let i = 0; i < 4; i++) {
    const close = await tab.pick(() => {
      const h = __h;
      const bubble = h.all(document, '[class*="msg-overlay-conversation-bubble"]').filter(h.visible)[0];
      return bubble ? h.all(bubble, 'button').filter(h.visible).find(b => /close/.test(h.icons(b)) || /^(close|fermer)/i.test(h.label(b))) || null : null;
    });
    if (!close) break;
    await click(tab, close);
    await pause(300, 900);
  }
  if (await tab.eval(`(${composers})().length`)) return { code: 'needs_hand', why: 'another conversation is open on screen and could not be closed' };

  const open = await tab.pick(() => {
    const h = __h, { card } = h.topCard();
    return h.all(card, 'a[href*="/messaging/compose/"]').filter(h.visible).find(a => !/[?&]body=/.test(a.href)) || null;
  });
  if (!open || !(await click(tab, open)).ok) return { code: 'needs_hand', why: 'could not press "message" on the profile' };
  const got = await tab.waitFor(`(${composers})().length`, { timeoutMs: 9000 });
  if (!got) {
    const upsell = await tab.eval(() => { const d = __h.dialog(); return !!(d && d.querySelector('a[href*="/premium/"]')); });
    if (upsell) await press(tab, 'Escape');
    return upsell ? { code: 'not_connected', why: 'the network offers a paid message: not a connection' } : { code: 'needs_hand', why: 'the message box did not open' };
  }
  if ((await tab.eval(`(${composers})().length`)) !== 1) return { code: 'needs_hand', why: 'more than one message box on screen: nothing was typed' };
  const editor = await tab.pick(`(${composers})()[0]`);
  const thread = await tab.pickFrom(editor, conversation);
  const first = flat(who.name).split(' ')[0]?.toLowerCase();
  const names = thread ? flat(await tab.call(thread, conversationWith)).toLowerCase() : '';
  if (!first || !names.includes(first)) return { code: 'needs_hand', why: 'could not check that the open conversation is with this person: nothing was typed' };

  if (dryRun) {
    // Nothing is typed in a conversation, even to erase it: the other person would see somebody typing.
    const has = await tab.pickFrom(editor, function () { const f = this.closest('form'); return f ? __h.all(f, 'button[class*="msg-form__send-button"], button[type="submit"]').filter(__h.visible)[0] || null : null; });
    const label = has ? await tab.call(has, function () { return __h.label(this); }) : null;
    const close = thread ? await tab.pickFrom(thread, function () { return __h.all(this, 'button').filter(__h.visible).find(b => /close/.test(__h.icons(b)) || /^(close|fermer)/i.test(__h.label(b))) || null; }) : null;
    if (close) await click(tab, close);
    return has ? { code: 'rehearsed', would_press: label, conversation_with: who.name } : { code: 'enter_sends', why: 'this account sends on the Enter key and shows no send button' };
  }
  await pause(500, 1400);
  if (!(await click(tab, editor)).ok) return { code: 'needs_hand', why: 'could not reach the message box' };
  if (!(await tab.call(editor, hasFocus))) { await tab.call(editor, function () { this.focus(); }); await pause(200, 500); }
  if (!(await tab.call(editor, hasFocus))) return { code: 'needs_hand', why: 'the message box did not take the keyboard: nothing was typed' };
  // The network sometimes writes a greeting in the box by itself.
  if (flat(await tab.call(editor, function () { return __h.text(this); }))) await clearField(tab);
  await type(tab, text, { speed });
  const typed = flat(await tab.call(editor, function () { return __h.text(this); }));
  if (typed !== flat(text)) return { code: 'needs_hand', why: 'the text in the box is not the text asked for: nothing was sent (empty the box by hand)', typed: typed.slice(0, 80) };
  const send = await tab.pickFrom(editor, function () {
    const h = __h;
    let scope = this.closest('form');
    if (!scope) { let el = this; for (let n = 0; el && n < 8; n++) { el = el.parentElement || (el.getRootNode && el.getRootNode().host) || null; if (el && h.all(el, 'button[type="submit"], button[class*="send-button"]').length) { scope = el; break; } } }
    return scope ? h.all(scope, 'button[class*="msg-form__send-button"], button[type="submit"]').filter(b => h.visible(b))[0] || null : null;
  });
  if (!send) return { code: 'enter_sends', why: 'this account sends on the Enter key and shows no send button; nothing was sent, the text is in the box' };
  await pause(900, 2600);
  if (!(await tab.call(send, function () { return __h.enabled(this); }))) return { code: 'needs_hand', why: 'the send button is not active: nothing was sent' };
  if (!(await click(tab, send)).ok) return { code: 'needs_hand', why: 'could not press send: nothing was sent' };
  const start = flat(text).slice(0, 40);
  await sleep(rand(1200, 2400));
  const emptied = !flat(await tab.call(editor, function () { return __h.text(this); }).catch(() => ''));
  const shown = thread ? await tab.call(thread, function (s) { return __h.text(this).includes(s); }, start).catch(() => false) : false;
  return emptied && shown ? { code: 'done', proof: 'the message is in the conversation' } : { code: 'uncertain', why: 'send was pressed and the message is not visible in the conversation yet' };
}

/**
 * What the gestures look for on a page, as plain functions of that page: so they can be tried, read-only, on the
 * real site in any signed-in browser before a gesture is trusted (test/live-check.mjs prints them ready to paste).
 */
export const FINDERS = { findInvite, moreButtons, dialogFacts, dialogPrimary, dialogAddNote, likeControl, commentEditor, composers, conversation, conversationWith, hasFocus };
