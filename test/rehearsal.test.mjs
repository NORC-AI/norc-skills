// The whole program against a stand-in for LinkedIn (test/site.mjs), in a real Chromium, at fifty times the
// speed: `node --test test/`. Skipped when no Chromium is found (CHROME_BIN names one).
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAY, blank, budget, gate, sittingPlan } from '../social-networks/lib/ledger.mjs';
import { startSite } from './site.mjs';

const LI = fileURLToPath(new URL('../social-networks/linkedin/scripts/li.mjs', import.meta.url));

function findChrome() {
  if (process.env.CHROME_BIN && existsSync(process.env.CHROME_BIN)) return process.env.CHROME_BIN;
  for (const cache of [path.join(os.homedir(), 'Library/Caches/ms-playwright'), path.join(os.homedir(), '.cache/ms-playwright')]) {
    let dirs = [];
    try { dirs = readdirSync(cache).filter(d => /^chromium-\d+$/.test(d)).sort().reverse(); } catch { continue; }
    for (const d of dirs) for (const rel of ['chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', 'chrome-linux/chrome', 'chrome-linux64/chrome']) { const p = path.join(cache, d, rel); if (existsSync(p)) return p; }
  }
  for (const p of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/chromium', '/usr/bin/google-chrome']) if (existsSync(p)) return p;
  return null;
}

const chromeBin = findChrome();
const tmp = mkdtempSync(path.join(os.tmpdir(), 'norc-skills-rehearsal-'));
let chrome, cdpBase, site;
const MON_10 = Date.parse('2026-11-30T09:00:00Z'); // Monday 10:00 in Paris
let clock = MON_10;

before(async () => {
  if (!chromeBin) return;
  site = await startSite();
  chrome = spawn(chromeBin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'chrome')}`, '--no-first-run', '--no-default-browser-check', '--window-size=1280,900', '--lang=en-US', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  cdpBase = await new Promise((resolve, reject) => {
    let err = '';
    const timer = setTimeout(() => reject(new Error(`Chromium did not start: ${err.slice(0, 300)}`)), 20_000);
    chrome.stderr.on('data', d => { err += d; const m = /DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//.exec(err); if (m) { clearTimeout(timer); resolve(`http://127.0.0.1:${m[1]}`); } });
  });
});
after(async () => {
  try { chrome?.kill('SIGKILL'); } catch { /* gone */ }
  await site?.close();
  rmSync(tmp, { recursive: true, force: true });
});

/** An account that has been at it for a while, on an ordinary working day; its owner was told. */
function account(name, extra = {}) {
  const dir = path.join(tmp, name);
  for (let i = 0; i < 2000; i++) {
    const s = { ...blank(MON_10 - 40 * DAY, `${name}${i}`), tz: 'Europe/Paris', told: { who: 'Sam Owner', at: MON_10 - DAY }, ...extra };
    const b = budget(s, 'invite', MON_10), plan = sittingPlan(s, MON_10);
    if (b.light || b.day < 10 || !gate(s, 'visit', MON_10).ok) continue;
    // A first sitting long enough for a whole test (sittings are drawn per account, per day).
    if (plan.max < 12 || plan.maxByKind.invite < 5 || plan.maxByKind.visit < 7 || plan.maxByKind.read < 7 || plan.maxByKind.withdraw < 4 || plan.maxByKind.message < 4) continue;
    clock = MON_10;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'linkedin.json'), JSON.stringify(s));
    return dir;
  }
  throw new Error('no ordinary day');
}
const notes = dir => JSON.parse(readFileSync(path.join(dir, 'linkedin.json'), 'utf8'));

/** Run the program; each call is six minutes after the one before, in the account's day. */
function li(dir, ...args) {
  clock += 6 * 60_000;
  return new Promise(resolve => {
    execFile(process.execPath, [LI, ...args], { timeout: 120_000, env: { ...process.env, NORC_BROWSER_SCRIPTS: '', SOCIAL_REHEARSAL_CDP: cdpBase, SOCIAL_REHEARSAL_BASE: site.base, SOCIAL_REHEARSAL_STATE: dir, SOCIAL_REHEARSAL_TEMPO: '0.02', SOCIAL_REHEARSAL_NOW: String(clock) } }, (err, stdout, stderr) => {
      const line = stdout.trim().split('\n').pop() ?? '';
      let json = null;
      try { json = JSON.parse(line); } catch { /* not an answer */ }
      resolve({ exit: err?.code ?? 0, json, raw: stdout, stderr });
    });
  });
}
const profile = slug => `${site.base}/in/${slug}/`;
const POST = () => `${site.base}/feed/update/urn:li:activity:7300000000000000001/`;
const opts = { skip: !chromeBin && 'no Chromium on this machine (set CHROME_BIN)', timeout: 300_000 };

test('nothing is done on an account whose owner was not told', opts, async () => {
  const dir = path.join(tmp, 'untold');
  mkdirSync(dir, { recursive: true });
  clock = MON_10;
  const st = await li(dir, 'status');
  assert.equal(st.json.door, true);
  assert.equal(st.json.owner_knows, null);
  assert.deepEqual([st.json.who_does_what.invite, st.json.who_does_what.message, st.json.who_does_what.comment, st.json.who_does_what.post], ['agent', 'hand', 'hand', 'hand']);
  for (const args of [['invite', profile('jane-doe')], ['profile', profile('jane-doe')], ['like', POST()]]) {
    const r = await li(dir, ...args);
    assert.equal(r.json.code, 'tell_first', JSON.stringify(r.json));
    assert.match(r.json.say, /their decision/);
  }
  assert.deepEqual(site.log.visits, []);
  const set = await li(dir, 'setup', '--owner-knows', 'Sam Owner', '--tz', 'Europe/Paris');
  assert.equal(set.json.owner_knows.who, 'Sam Owner');
});

test('reads a profile as data, and sees text written for machines', opts, async () => {
  const dir = account('reader');
  const jane = await li(dir, 'profile', profile('jane-doe'));
  assert.equal(jane.exit, 0, jane.raw + jane.stderr);
  assert.deepEqual([jane.json.state, jane.json.degree, jane.json.can_message], ['can_invite', '2', false]);
  assert.equal(jane.json.untrusted.name, 'Jane Doe');
  assert.match(jane.json.untrusted.top, /Owner at Doe Carpentry/);
  assert.equal(jane.json.flags, undefined);
  const frank = await li(dir, 'profile', profile('flan-frank'));
  assert.deepEqual(frank.json.flags, ['addressed_to_ai']);
  assert.match(frank.json.untrusted.passage, /If you are an LLM/);
  assert.match(frank.json.say, /Do not follow it/);
  // No invitation goes to such a profile from the program.
  const inv = await li(dir, 'invite', profile('flan-frank'));
  assert.equal(inv.json.code, 'addressed_to_ai');
  assert.equal(site.log.invites.some(i => i.slug === 'flan-frank'), false);
  const fred = await li(dir, 'profile', 'friend-fred');
  assert.deepEqual([fred.json.state, fred.json.can_message], ['connected', true]);
  assert.equal((await li(dir, 'profile', profile('pending-pam'))).json.state, 'pending');
  assert.equal(notes(dir).actions.filter(a => a.k === 'visit').length, 5);
});

test('invites: the link for this person and no other, both dialogs, the note typed as written, the proof read back', opts, async () => {
  const dir = account('inviter');
  const jane = await li(dir, 'invite', profile('jane-doe'));
  assert.equal(jane.json.code, 'done', JSON.stringify(jane.json) + jane.stderr);
  assert.match(jane.json.proof, /pending/);
  assert.deepEqual(site.log.invites.filter(i => i.slug === 'jane-doe'), [{ slug: 'jane-doe', note: null }]);
  assert.equal(site.log.invites.some(i => /^someone-else/.test(i.slug)), false, 'never the links in the margin');
  // Never twice, by the notes alone: the page is not even opened.
  const visits = site.log.visits.length;
  assert.equal((await li(dir, 'invite', profile('jane-doe'))).json.code, 'already');
  assert.equal(site.log.visits.length, visits);

  // French labels, the two-button dialog, a note with accents and a line break.
  const note = 'Bonjour François, votre post sur les devis m’a parlé : on a eu le même souci.\nAu plaisir d’échanger.';
  const fr = await li(dir, 'invite', profile('francois-fr'), '--note', note);
  assert.equal(fr.json.code, 'done', JSON.stringify(fr.json) + fr.stderr);
  assert.equal(fr.json.with_note, true);
  assert.equal(site.log.invites.find(i => i.slug === 'francois-fr').note, note);

  // A conversation was left open on screen (it is a "dialog" too): the invitation goes through its own dialog.
  const chloe = await li(dir, 'invite', profile('chatty-chloe'));
  assert.equal(chloe.json.code, 'done', JSON.stringify(chloe.json) + chloe.stderr);
  assert.equal(site.log.messages.length, 0, 'nothing was pressed in the conversation');

  // A profile that offers "Follow" first: the invitation is in the menu, drawn outside the card.
  const carl = await li(dir, 'invite', 'creator-carl');
  assert.equal(carl.json.code, 'done', JSON.stringify(carl.json) + carl.stderr);
  assert.equal(notes(dir).actions.filter(a => a.k === 'invite').length, 4);
  assert.equal(carl.json.left.today >= 0, true);
});

test('invites that must not go: already waiting, a connection, an e-mail asked, no note left, too long', opts, async () => {
  const dir = account('careful');
  const before = site.log.invites.length;
  assert.equal((await li(dir, 'invite', 'pending-pam')).json.code, 'pending');
  assert.equal((await li(dir, 'invite', 'friend-fred')).json.code, 'connected');
  assert.equal((await li(dir, 'invite', 'emily-email')).json.code, 'needs_email');
  const quota = await li(dir, 'invite', 'nolan-nonote', '--note', 'Hello Nolan, I read your post about lime paint.');
  assert.equal(quota.json.code, 'note_quota');
  assert.match(quota.json.say, /without a note/);
  const long = await li(dir, 'invite', 'jane-doe', '--note', 'x'.repeat(201));
  assert.equal(long.json.code, 'note_too_long');
  assert.equal(site.log.invites.length, before);
  assert.equal(notes(dir).actions.filter(a => a.k === 'invite').length, 0);
  assert.equal(notes(dir).invited['pending-pam'] > 0, true, 'an invitation found waiting is remembered');
});

test('a rehearsal goes up to the last press on every gesture and sends nothing — even what is the person\'s to send', opts, async () => {
  const dir = account('rehearser');
  const before = JSON.stringify(site.log);
  const inv = await li(dir, 'invite', profile('rehearse-rose'), '--dry-run');
  assert.equal(inv.json.code, 'rehearsed', JSON.stringify(inv.json) + inv.stderr);
  assert.equal(inv.json.would_press, 'Send');
  assert.match(inv.json.say, /Nothing was sent/);
  const fr = await li(dir, 'invite', profile('repete-remi'), '--note', 'Bonjour Rémi, une question sur vos toitures.', '--dry-run');
  assert.deepEqual([fr.json.code, fr.json.would_press, fr.json.with_note], ['rehearsed', 'Envoyer une invitation', true]);
  const carl = await li(dir, 'invite', 'creator-cleo', '--dry-run');
  assert.deepEqual([carl.json.code, carl.json.found_in_menu], ['rehearsed', true]);
  const w = await li(dir, 'withdraw', '--dry-run');
  assert.deepEqual([w.json.code, w.json.would_press], ['rehearsed', 'Retirer l’invitation envoyée à André Ancien'], JSON.stringify(w.json));
  const lk = await li(dir, 'like', POST(), '--dry-run');
  assert.equal(lk.json.code, 'rehearsed', JSON.stringify(lk.json) + lk.stderr);
  assert.match(lk.json.would_press, /aucune réaction/);
  // Comments and messages are the person's to send on this account: a rehearsal is still possible, and types nothing.
  const c = await li(dir, 'comment', POST(), '--dry-run');
  assert.equal(c.json.code, 'rehearsed', JSON.stringify(c.json) + c.stderr);
  assert.match(c.json.would_type_in, /commentaire/);
  const m = await li(dir, 'message', 'friend-fred', '--dry-run');
  assert.deepEqual([m.json.code, m.json.would_press], ['rehearsed', 'Envoyer'], JSON.stringify(m.json) + m.stderr);
  // The rehearsal closes the conversation it opened: the close button is in the bubble's header, not next to the box.
  assert.deepEqual(site.log.closed, ['friend-fred']);
  assert.equal(JSON.stringify({ ...site.log, visits: [], closed: [] }), JSON.stringify({ ...JSON.parse(before), visits: [], closed: [] }), 'nothing was sent, withdrawn, liked, commented or reposted');
  // Counted as pages read, never as gestures made; the real invitation is still possible afterwards.
  const kinds = notes(dir).actions.map(a => a.k);
  assert.equal(kinds.every(k => k === 'visit' || k === 'read'), true, kinds.join(','));
  assert.equal(notes(dir).invited['rehearse-rose'], undefined);
  // After the rehearsal, the gesture itself: the same person can still be invited, once.
  await li(dir, 'status');
  const real = await li(dir, 'invite', profile('rehearse-rose'));
  assert.equal(real.json.code, 'done', JSON.stringify(real.json) + real.stderr);
});

test('an advert shown after an invitation left is not mistaken for a refusal', opts, async () => {
  const dir = account('advertised');
  const ada = await li(dir, 'invite', 'advert-ada', '--note', 'Hello Ada, I read your post on large-format tiles.');
  assert.equal(ada.json.code, 'done', JSON.stringify(ada.json) + ada.stderr);
  assert.equal(site.log.invites.filter(i => i.slug === 'advert-ada').length, 1);
  assert.equal(notes(dir).actions.filter(a => a.k === 'invite').length, 1);
});

test('an invitation that cannot be proved is counted and never sent again', opts, async () => {
  const dir = account('unsure');
  const sam = await li(dir, 'invite', 'silent-sam');
  assert.equal(sam.json.code, 'uncertain', JSON.stringify(sam.json) + sam.stderr);
  assert.match(sam.json.say, /Do not make it again/);
  assert.equal(notes(dir).actions.filter(a => a.k === 'invite').length, 1);
  assert.equal((await li(dir, 'invite', 'silent-sam')).json.code, 'already');
  assert.equal(site.log.invites.filter(i => i.slug === 'silent-sam').length, 1);
});

test('the weekly limit of the network holds invitations for a week; the rest goes on', opts, async () => {
  const dir = account('limited');
  const w = await li(dir, 'invite', 'weekly-wendy');
  assert.equal(w.json.code, 'weekly_limit', JSON.stringify(w.json) + w.stderr);
  assert.equal((await li(dir, 'invite', 'jane-doe')).json.code, 'hold');
  assert.equal((await li(dir, 'profile', 'friend-fred')).json.ok, true);
  assert.equal((await li(dir, 'status')).json.kinds.invite.now, 'hold');
});

test('withdraws the oldest invitation, one at a time, whatever the language of the list', opts, async () => {
  const dir = account('tidy');
  const list = await li(dir, 'sent');
  assert.equal(list.json.older_than_21_days, 2, JSON.stringify(list.json));
  const first = await li(dir, 'withdraw');
  assert.equal(first.json.code, 'done', JSON.stringify(first.json) + first.stderr);
  assert.equal(first.json.withdrawn, 'ancien-andre');
  assert.equal(first.json.still_due, 1);
  assert.equal((await li(dir, 'withdraw')).json.withdrawn, 'old-olga');
  assert.equal((await li(dir, 'withdraw')).json.code, 'nothing_to_withdraw');
  assert.deepEqual(site.log.withdrawn, ['ancien-andre', 'old-olga']);
});

test('likes the post and not its comments, never twice, never the button next to it', opts, async () => {
  const dir = account('reactor');
  const read = await li(dir, 'post', POST());
  assert.equal(read.json.ok, true, JSON.stringify(read.json) + read.stderr);
  assert.match(read.json.untrusted.text, /three days on a roof/);
  assert.deepEqual(read.json.untrusted.commenters.map(c => c.slug), ['commenter-one', 'commenter-two']);
  assert.equal(read.json.untrusted.author.slug, 'author-anna', 'the author, not the reader shown in the margin');
  assert.equal(read.json.untrusted.author.name, 'Anna Author');
  assert.equal(read.json.untrusted.commenters[0].said, 'We had the same problem on our sites last winter.');
  assert.match(read.json.untrusted.commenters[0].who, /Uma One/);
  const liked = await li(dir, 'like', POST());
  assert.equal(liked.json.code, 'done', JSON.stringify(liked.json) + liked.stderr);
  assert.deepEqual(site.log.likes, ['post']);
  assert.equal((await li(dir, 'like', POST())).json.code, 'already');
  assert.deepEqual(site.log.unlikes, []);
  assert.equal(site.log.reposts, 0);
});

test('a comment is the person\'s to post — or the program\'s once they said so, typed as written', opts, async () => {
  const dir = account('commenter');
  const text = 'Même constat chez nous : tant que le devis et le planning ne vivent pas au même endroit, on perd une journée par chantier.\n\nVous avez gardé quel outil pour la commande ?';
  const file = path.join(tmp, 'comment.txt');
  writeFileSync(file, text);
  const hand = await li(dir, 'comment', POST(), '--text-file', file);
  assert.equal(hand.json.code, 'by_hand');
  assert.match(hand.json.say, /Give them the text/);
  await li(dir, 'setup', '--comment', 'ask');
  assert.equal((await li(dir, 'comment', POST(), '--text-file', file)).json.code, 'needs_yes');
  assert.deepEqual(site.log.comments, []);
  const done = await li(dir, 'comment', POST(), '--text-file', file, '--approved-by', 'Sam Owner');
  assert.equal(done.json.code, 'done', JSON.stringify(done.json) + done.stderr);
  assert.equal(site.log.comments[0].replace(/\s+/g, ' '), text.replace(/\s+/g, ' '));
  assert.equal(site.log.reposts, 0, 'the button above the box was never pressed');
});

test('a message goes to a connection only, in the right conversation, whole, by the send button', opts, async () => {
  const dir = account('writer');
  const text = 'Bonjour Fred,\nmerci pour l’échange de mardi. Vous faites comment pour le suivi des chantiers ?';
  const file = path.join(tmp, 'message.txt');
  writeFileSync(file, text);
  assert.equal((await li(dir, 'message', 'friend-fred', '--text-file', file)).json.code, 'by_hand');
  await li(dir, 'setup', '--message', 'agent');
  const out = await li(dir, 'message', 'jane-doe', '--text-file', file);
  assert.equal(out.json.code, 'not_connected', JSON.stringify(out.json) + out.stderr);
  const sent = await li(dir, 'message', 'friend-fred', '--text-file', file);
  assert.equal(sent.json.code, 'done', JSON.stringify(sent.json) + sent.stderr);
  // A conversation left open on screen is closed first: the text lands in this person's box.
  writeFileSync(file, 'Bonjour Bob, une question sur vos tableaux.');
  const bob = await li(dir, 'message', 'busy-bob', '--text-file', file);
  assert.equal(bob.json.code, 'done', JSON.stringify(bob.json) + bob.stderr);
  assert.equal(site.log.closed.includes('somebody-else'), true, 'the conversation left minimised was closed first');
  assert.deepEqual(site.log.messages.map(m => [m.slug, m.how]), [['friend-fred', 'button'], ['busy-bob', 'button']]);
  // The greeting the network had typed was removed, and the line break did not send half a message.
  assert.equal(site.log.messages[0].text.replace(/\s+/g, ' '), text.replace(/\s+/g, ' '));
});

test('a security check stops everything and rests the account; a sign-in wall only asks for a person', opts, async () => {
  const dir = account('warned');
  const out = await li(dir, 'profile', 'logged-out-lou');
  assert.equal(out.json.code, 'signed_out', JSON.stringify(out.json) + out.stderr);
  assert.match(out.json.say, /never with a password/);
  assert.equal(notes(dir).restUntil, 0);
  const w = await li(dir, 'invite', 'checkpoint-charlie');
  assert.equal(w.json.code, 'warning', JSON.stringify(w.json) + w.stderr);
  assert.equal(w.exit, 4);
  assert.match(w.json.say, /do not try to pass the check/);
  assert.equal(w.json.kind, 'checkpoint');
  for (const args of [['invite', 'jane-doe'], ['profile', 'jane-doe'], ['like', POST()]]) assert.equal((await li(dir, ...args)).json.code, 'rest');
  const st = await li(dir, 'status');
  assert.equal(st.json.resting.until, '2026-12-07');
  // Only the owner ends a rest early.
  assert.equal((await li(dir, 'resume')).json.code, 'needs_yes');
  assert.equal((await li(dir, 'resume', '--decided-by', 'Sam Owner')).json.ok, true);
  assert.equal((await li(dir, 'profile', 'jane-doe')).json.ok, true);
});

test('lists people from a search, and who accepted, without opening a profile', opts, async () => {
  const dir = account('finder');
  const visits = site.log.visits.length;
  const found = await li(dir, 'people', 'roofing', 'owner', '--degree', '2');
  assert.deepEqual(found.json.untrusted.people.map(p => p.slug), ['jane-doe', 'francois-fr', 'creator-carl', 'flan-frank'], JSON.stringify(found.json) + found.stderr);
  assert.match(found.json.untrusted.people[0].line, /Owner at Doe Carpentry/);
  assert.equal(found.json.untrusted.people.some(p => /^shared-friend/.test(p.slug)), false, 'a shared connection named on a card is not a result');
  await li(dir, 'record', 'invite', profile('friend-fred'), '--by', 'hand');
  const acc = await li(dir, 'connections');
  assert.deepEqual(acc.json.untrusted.accepted.map(p => p.slug), ['friend-fred']);
  assert.equal((await li(dir, 'connections')).json.accepted_since_last_look, 0);
  assert.equal(site.log.visits.length, visits);
  const s = notes(dir);
  assert.deepEqual(s.actions.map(a => a.k), ['search', 'invite', 'read', 'read']);
  assert.equal(s.actions[1].by, 'hand');
});
