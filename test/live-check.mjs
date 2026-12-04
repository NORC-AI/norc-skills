// Prints, for one kind of page, a single JavaScript expression that runs the program's own readers and finders
// on the page that is open — read-only: nothing is pressed, typed or sent. Paste it in the console of a browser
// signed in to the network (or give it to an agent's browser tool) and compare what comes back with the page.
//
//   node test/live-check.mjs profile <slug>      a profile: what is read, the invitation link, the menus
//   node test/live-check.mjs dialog              the dialog that is open (after pressing Connect): what would be pressed
//   node test/live-check.mjs post                a post: author, text, commenters, the reaction control, the comment box
//   node test/live-check.mjs list                a list page (invitations sent, a search, connections)
//   node test/live-check.mjs chat <first name>   the conversation that is open: the box, whether it names that person, the send button
// X (x.com), the same way — what the page holds is counted and shaped, its words are not returned:
//   node test/live-check.mjs x-compose           the composer that is open (x.com/compose/post): the box, the button, the close button
//   node test/live-check.mjs x-thread            a post's own page: the post it is about, the replies, the reply box and its button
//   node test/live-check.mjs x-posts             a list of posts (the mentions, a search, a profile): how many are read, and their shape
//   node test/live-check.mjs x-profile <handle>  a profile: what is read of it
//
// LinkedIn changes its pages and does not show them the same to every account: this is the first thing to run
// when a gesture answers `needs_hand`, and before trusting a change to scripts/page.mjs or scripts/acts.mjs.
import { PRELUDE } from '../social-networks/lib/cdp.mjs';
import * as P from '../social-networks/linkedin/scripts/page.mjs';
import { FINDERS as F } from '../social-networks/linkedin/scripts/acts.mjs';
import * as XP from '../social-networks/x/scripts/page.mjs';
import { FINDERS as XF } from '../social-networks/x/scripts/acts.mjs';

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
  // X. Texts are replaced by their lengths: a check of the reading, not a copy of somebody's page.
  'x-compose': () => `{ signed_in_as_found: !!(${XP.readSelf(fake)}), box: ${el(`(${XF.composer})()`)}, box_is: (b => b ? b.getAttribute('data-testid') + ' ' + b.getAttribute('role') : null)((${XF.composer})()), typed_chars: (b => b ? (b.innerText || '').trim().length : null)((${XF.composer})()), would_press: ${el(`(${XF.publishButton})()`)}, off_while_empty: (b => b ? b.disabled || b.getAttribute('aria-disabled') === 'true' : null)((${XF.publishButton})()), close: ${el(`(${XF.composerClose})()`)}, draft_sheet_open: !!(${XF.discardButton})() }`,
  'x-thread': () => `(r => ({ found: r.found, post: r.post ? { handle_found: !!r.post.handle, id_found: !!r.post.id, text_chars: r.post.text.length, names: r.post.names.length, when: !!r.post.when } : null, before: r.before.length, replies: r.replies.length, replies_with_handle_and_id: r.replies.filter(p => p.handle && p.id).length, reply_box: ${el(`(${XF.composer})()`)}, reply_button: ${el(`(${XF.publishButton})()`)}, reply_button_testid: (b => b ? b.getAttribute('data-testid') : null)((${XF.publishButton})()) }))(${XP.readThread(fake, 25)})`,
  'x-posts': () => `(r => ({ read: r.posts.length, none: r.none, with_text: r.posts.filter(p => p.text).length, with_when: r.posts.filter(p => p.when).length, naming_someone: r.posts.filter(p => p.names.length).length, articles_on_page: document.querySelectorAll('article[data-testid="tweet"]').length }))(${XP.readPosts(fake, 20)})`,
  'x-profile': () => `(p => ({ found: p.found, name_chars: p.name.length, bio_chars: p.bio.length, facts_chars: p.facts.length, following: p.following, gone: p.gone }))(${XP.readProfile(fake, String(arg || '').replace(/^@/, '').toLowerCase())})`,
};
if (!parts[kind] || ((kind === 'profile' || kind === 'chat' || kind === 'x-profile') && !arg)) { console.error('usage: node test/live-check.mjs profile <slug> | dialog | post | list | chat <first name> | x-compose | x-thread | x-posts | x-profile <handle>'); process.exit(2); }
const min = s => s.split('\n').map(l => l.replace(/^\s+/, '').replace(/\s+\/\/ .*$/, '')).filter(l => l && !l.startsWith('//') && !l.startsWith('/**') && !l.startsWith('*')).join('\n');
process.stdout.write(min(`(() => { ${PRELUDE}; return ${parts[kind]()}; })()`) + '\n');
