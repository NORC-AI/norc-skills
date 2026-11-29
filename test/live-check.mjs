// Prints, for one kind of page, a single JavaScript expression that runs the program's own readers and finders
// on the page that is open — read-only: nothing is pressed, typed or sent. Paste it in the console of a browser
// signed in to the network (or give it to an agent's browser tool) and compare what comes back with the page.
//
//   node test/live-check.mjs profile <slug>      a profile: what is read, the invitation link, the menus
//   node test/live-check.mjs dialog              the dialog that is open (after pressing Connect): what would be pressed
//   node test/live-check.mjs post                a post: author, text, commenters, the reaction control, the comment box
//   node test/live-check.mjs list                a list page (invitations sent, a search, connections)
//   node test/live-check.mjs chat <first name>   the conversation that is open: the box, whether it names that person, the send button
//
// LinkedIn changes its pages and does not show them the same to every account: this is the first thing to run
// when a gesture answers `needs_hand`, and before trusting a change to scripts/page.mjs or scripts/acts.mjs.
import { PRELUDE } from '../social-networks/lib/cdp.mjs';
import * as P from '../social-networks/linkedin/scripts/page.mjs';
import { FINDERS as F } from '../social-networks/linkedin/scripts/acts.mjs';

const [kind, arg] = process.argv.slice(2);
const fake = { eval: (fn, ...args) => (typeof fn === 'function' ? `(${fn})(${args.map(a => JSON.stringify(a)).join(',')})` : String(fn)) };
const el = e => `(e => e ? { tag: e.tagName, label: __h.cut(__h.label(e), 70), enabled: __h.enabled(e), on_screen: __h.onScreen(e), in_shadow: e.getRootNode() !== document } : null)(${e})`;
const parts = {
  profile: () => `{ read: ${P.readProfile(fake, arg)}, invitation_link: ${el(`(${F.findInvite})(${JSON.stringify(arg)})`)}, menus: (${F.moreButtons})().map(b => __h.cut(__h.label(b), 30)), dialog_open: !!__h.dialog() }`,
  dialog: () => `{ facts: (${F.dialogFacts})(), would_press: ${el(`(${F.dialogPrimary})()`)}, add_a_note: ${el(`(${F.dialogAddNote})()`)}, note_box: ${el(`(() => { const d = __h.dialog(); return d ? __h.first(d, 'textarea') : null; })()`)} }`,
  post: () => `{ read: ${P.readPost(fake)}, reaction: (() => { const c = (${F.likeControl})(); return c ? { reacted: c.reacted, label: __h.label(c.el), in_main: __h.main().contains(c.el) } : null; })(), comment_box: ${el(`(${F.commentEditor})()`)} }`,
  list: () => `{ read: ${P.readPeople(fake, 12)}, first_card_controls: (() => { const a = __h.all(__h.main(), 'a[href*="/in/"]').find(__h.visible); const card = a && a.closest('[role="listitem"], li'); return card ? __h.controls(card).map(c => c.tagName + ':' + __h.cut(__h.label(c), 60)) : null; })() }`,
  // Nothing a conversation holds comes back: only whether it names the person, and how long the box's text is.
  chat: () => `(() => { const first = ${JSON.stringify(String(arg || '').toLowerCase())}; const boxes = (${F.composers})(); const box = boxes[0] || null; const thread = box ? (${F.conversation}).call(box) : null; const form = box ? box.closest('form') : null; const send = form ? __h.all(form, 'button[class*="msg-form__send-button"], button[type="submit"]').filter(__h.visible)[0] || null : null; return { boxes: boxes.length, box: ${el('box')}, box_is: box ? box.tagName + (box.getAttribute('contenteditable') ? '[contenteditable]' : '') : null, box_has_focus: box ? (${F.hasFocus}).call(box) : null, prefilled_chars: box ? __h.text(box).length : null, conversation_found: !!thread, conversation_names_person: thread && first ? (${F.conversationWith}).call(thread).toLowerCase().includes(first) : null, close: ${el(`thread ? __h.all(thread, 'button').filter(__h.visible).find(b => /close/.test(__h.icons(b)) || /^(close|fermer)/i.test(__h.label(b))) || null : null`)}, in_a_form: !!form, send: ${el('send')}, open_bubbles: __h.all(document, '[class*="msg-overlay-conversation-bubble"]').filter(__h.visible).length }; })()`,
};
if (!parts[kind] || ((kind === 'profile' || kind === 'chat') && !arg)) { console.error('usage: node test/live-check.mjs profile <slug> | dialog | post | list | chat <first name>'); process.exit(2); }
const min = s => s.split('\n').map(l => l.replace(/^\s+/, '').replace(/\s+\/\/ .*$/, '')).filter(l => l && !l.startsWith('//') && !l.startsWith('/**') && !l.startsWith('*')).join('\n');
process.stdout.write(min(`(() => { ${PRELUDE}; return ${parts[kind]()}; })()`) + '\n');
