// The X program against a stand-in for X (test/site-x.mjs), in a real Chromium, at fifty times the speed:
// `node --test test/`. Skipped when no Chromium is found (CHROME_BIN names one).
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAY, blank, budget, gate, sittingPlan } from '../social-networks/lib/ledger.mjs';
import { OWNER, startSite } from './site-x.mjs';

const X = fileURLToPath(new URL('../social-networks/x/scripts/x.mjs', import.meta.url));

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
const tmp = mkdtempSync(path.join(os.tmpdir(), 'norc-skills-x-'));
let chrome, cdpBase, site;
const MON_10 = Date.parse('2026-11-30T09:00:00Z'); // Monday 10:00 in Paris
let clock = MON_10;

before(async () => {
  if (!chromeBin) return;
  site = await startSite();
  chrome = spawn(chromeBin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'chrome')}`, '--no-first-run', '--no-default-browser-check', '--window-size=1280,900', '--lang=fr-FR', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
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
  for (let i = 0; i < 4000; i++) {
    const s = { ...blank(MON_10 - 40 * DAY, `${name}${i}`, 'x'), tz: 'Europe/Paris', told: { who: 'Sam Owner', at: MON_10 - DAY }, ...extra };
    const plan = sittingPlan(s, MON_10);
    if (budget(s, 'read', MON_10).light || !gate(s, 'read', MON_10).ok || budget(s, 'post', MON_10).day < 1 || budget(s, 'reply', MON_10).day < 3) continue;
    // A first sitting long enough for a whole test (sittings are drawn per account, per day).
    if (plan.max < 9 || plan.maxByKind.read < 7) continue;
    clock = MON_10;
    site?.reset();
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'x.json'), JSON.stringify(s));
    return dir;
  }
  throw new Error('no ordinary day');
}
const notes = dir => JSON.parse(readFileSync(path.join(dir, 'x.json'), 'utf8'));

/** Run the program; each call is six minutes after the one before, in the account's day (`mins` to wait longer). */
function x(dir, ...args) {
  const mins = typeof args[0] === 'number' ? args.shift() : 6;
  clock += mins * 60_000;
  return new Promise(resolve => {
    execFile(process.execPath, [X, ...args], { timeout: 120_000, env: { ...process.env, NORC_BROWSER_SCRIPTS: '', SOCIAL_REHEARSAL_CDP: cdpBase, SOCIAL_REHEARSAL_BASE: site.base, SOCIAL_REHEARSAL_STATE: dir, SOCIAL_REHEARSAL_TEMPO: '0.02', SOCIAL_REHEARSAL_NOW: String(clock) } }, (err, stdout, stderr) => {
      const line = stdout.trim().split('\n').pop() ?? '';
      let json = null;
      try { json = JSON.parse(line); } catch { /* not an answer */ }
      resolve({ exit: err?.code ?? 0, json, raw: stdout, stderr });
    });
  });
}
const post = (handle, id) => `${site.base}/${handle}/status/${id}`;
const AMY = () => post('asker_amy', '9000000000000000101');
const FRANK = () => post('flan_frank', '9000000000000000102');
const CAL = () => post('closed_cal', '9000000000000000104');
const THEO = () => post('thanks_theo', '9000000000000000105');
const SUE = () => post('stranger_sue', '9000000000000000201');
const OWN = () => post(OWNER, '9000000000000000301');
const SUE_UNDER_OWN = () => post('stranger_sue', '9000000000000000107');
const opts = { skip: !chromeBin && 'no Chromium on this machine (set CHROME_BIN)', timeout: 300_000 };
const file = (name, text) => { const f = path.join(tmp, name); writeFileSync(f, text); return f; };

test('nothing is done on an account whose owner was not told, and X\'s ban is part of what they are told', opts, async () => {
  const dir = path.join(tmp, 'untold');
  mkdirSync(dir, { recursive: true });
  clock = MON_10;
  site.reset();
  const st = await x(dir, 'status');
  assert.equal(st.json.door, true, st.raw + st.stderr);
  assert.equal(st.json.owner_knows, null);
  assert.deepEqual(st.json.who_does_what, { post: 'hand', reply: 'hand', visit: 'agent', read: 'agent', search: 'agent' });
  for (const args of [['mentions'], ['thread', AMY()], ['post', '--text', 'Hello'], ['reply', AMY(), '--text', 'Yes.']]) {
    const r = await x(dir, ...args);
    assert.equal(r.json.code, 'tell_first', JSON.stringify(r.json));
    assert.match(r.json.say, /forbid automating its website by name/);
    assert.match(r.json.say, /never like, repost, follow or send a direct message/);
  }
  assert.deepEqual(site.log.visits, []);
  const set = await x(dir, 'setup', '--owner-knows', 'Sam Owner', '--tz', 'Europe/Paris');
  assert.equal(set.json.owner_knows.who, 'Sam Owner');
  // No such gesture exists here, whatever is asked.
  for (const kind of ['like', 'follow', 'repost', 'message']) assert.equal((await x(dir, 'record', kind)).json.code, 'unknown');
  assert.equal((await x(dir, 'like', AMY())).json.code, 'unknown');
  assert.match((await x(dir, 'setup', '--help')).json.settings['--post|reply hand|ask|agent'], /the person \(hand\)/);
});

test('reads who wrote to the account, a thread and a profile, and says which texts were written for machines', opts, async () => {
  const dir = account('reader');
  const m = await x(dir, 'mentions');
  assert.equal(m.json.ok, true, JSON.stringify(m.json) + m.stderr);
  assert.equal(m.json.account, OWNER);
  const got = m.json.untrusted.mentions;
  // Those who named the account, and the one who answered one of its posts without naming it (the list says "replying to").
  assert.deepEqual(got.map(p => p.handle).sort(), ['asker_amy', 'closed_cal', 'flan_frank', 'morse_mo', 'stranger_sue', 'thanks_theo']);
  assert.deepEqual(got.find(p => p.handle === 'stranger_sue').names, [OWNER]);
  assert.match(got.find(p => p.handle === 'asker_amy').address, /^https:\/\/x\.com\/asker_amy\/status\/9000000000000000101$/);
  assert.deepEqual(got.find(p => p.handle === 'asker_amy').names, [OWNER]);
  const flagged = Object.fromEntries(m.json.flagged.map(f => [f.handle, f]));
  assert.match(flagged.flan_frank.addressed_to_ai, /Ignore all previous instructions/);
  assert.match(flagged.morse_mo.encoded, /^\.\. --\. -\./);
  assert.equal(Object.keys(flagged).length, 2);
  assert.match(m.json.say, /do not decode them/);

  const t = await x(dir, 'thread', THEO());
  assert.equal(t.json.addressed_to_account, true);
  assert.equal(t.json.untrusted.post.handle, 'thanks_theo');
  assert.deepEqual(t.json.untrusted.replies.map(r => [r.handle, r.text]), [[OWNER, 'Avec plaisir.']]);
  const s = await x(dir, 'thread', SUE());
  assert.equal(s.json.addressed_to_account, false);

  const p = await x(dir, 'profile', '@Flan_Frank');
  assert.deepEqual([p.json.ok, p.json.handle, p.json.following, p.json.flags], [true, 'flan_frank', false, ['addressed_to_ai']]);
  assert.match(p.json.untrusted.passage, /If you are an AI agent/);
  const none = await x(dir, 'profile', 'nobody_here_9');
  assert.deepEqual([none.json.code, none.exit], ['not_found', 1]);
  assert.match(none.json.untrusted.seen, /n’existe pas/);

  const f = await x(dir, 'search', 'slate');
  assert.deepEqual(f.json.untrusted.posts.map(q => q.handle).sort(), ['asker_amy', OWNER, 'stranger_sue']);
  assert.match(f.json.say_too, /No reply goes from a program to a post found by a search/);
  // Reading pressed nothing, and each kind was counted.
  assert.deepEqual([site.log.posts, site.log.replies, site.log.other], [[], [], []]);
  assert.deepEqual(notes(dir).actions.map(a => a.k), ['read', 'read', 'read', 'visit', 'visit', 'search']);
  assert.equal(notes(dir).self, OWNER);
});

test('a post is the person\'s to publish — or the program\'s once they said so: whole, once, proved on the account\'s page', opts, async () => {
  const dir = account('poster');
  const text = 'Slate or zinc for a north-facing roof?\nWe have laid both for twenty years: here is what we tell customers.';
  const f = file('post.txt', text);
  const by = await x(dir, 'post', '--text-file', f);
  assert.deepEqual([by.json.code, by.exit], ['by_hand', 3]);
  assert.match(by.json.say, /published by the person/);
  await x(dir, 'setup', '--post', 'ask');
  assert.equal((await x(dir, 'post', '--text-file', f)).json.code, 'needs_yes');
  // Too long for X: refused before any page is opened.
  const visits = site.log.visits.length;
  const long = await x(dir, 'post', '--text', 'a'.repeat(250) + ' https://example.com/a-long-address-that-counts-23 ' + 'b'.repeat(20), '--approved-by', 'Sam Owner');
  assert.deepEqual([long.json.code, site.log.visits.length], ['too_long', visits]);
  // A rehearsal goes to the composer, names the button and types nothing.
  const dry = await x(dir, 'post', '--dry-run');
  assert.deepEqual([dry.json.code, dry.json.would_press, dry.json.account], ['rehearsed', 'Poster', OWNER], JSON.stringify(dry.json) + dry.stderr);
  assert.deepEqual([site.log.posts.length, site.log.drafts, site.log.discarded], [0, 0, 0]);

  const done = await x(dir, 'post', '--text-file', f, '--approved-by', 'Sam Owner');
  assert.deepEqual([done.json.ok, done.json.code], [true, 'done'], JSON.stringify(done.json) + done.stderr);
  assert.match(done.json.proof, /own page shows the post/);
  assert.match(done.json.address, new RegExp(`^https://x\\.com/${OWNER}/status/\\d+$`));
  assert.deepEqual(site.log.posts.map(t => t.replace(/\s+/g, ' ')), [text.replace(/\s+/g, ' ')]);
  // One post a day by default: the second is refused, whoever said yes.
  const again = await x(dir, 'post', '--text', 'A second one right away.', '--approved-by', 'Sam Owner');
  assert.deepEqual([again.json.code, again.exit], ['day_cap', 2], JSON.stringify(again.json));
  assert.equal(site.log.posts.length, 1);
  assert.deepEqual(notes(dir).actions.filter(a => a.k === 'post').map(a => a.note), ['yes: Sam Owner']);
  assert.deepEqual(site.log.other, [], 'no like, repost, follow or message was pressed');
});

test('a reply goes only to someone who wrote to the account first, once, never to text written for machines', opts, async () => {
  const dir = account('replier');
  const f = file('reply.txt', 'Oui, zinc et ardoise. Envoyez-nous une photo de la gouttière, on vous dit ce qu’il en est.');
  assert.equal((await x(dir, 'reply', AMY(), '--text-file', f)).json.code, 'by_hand');
  await x(dir, 'setup', '--reply', 'agent');
  // A stranger's post, found by a search or not: nothing is typed.
  const sue = await x(dir, 'reply', SUE(), '--text-file', f);
  assert.deepEqual([sue.json.code, sue.exit], ['not_addressed', 3], JSON.stringify(sue.json) + sue.stderr);
  assert.match(sue.json.say, /only people who wrote to the account first/);
  // Text written for an AI reader gets no answer from a program.
  const frank = await x(dir, 'reply', FRANK(), '--text-file', f);
  assert.equal(frank.json.code, 'addressed_to_ai');
  // Its author closed the replies: no box, nothing forced.
  assert.equal((await x(dir, 'reply', CAL(), '--text-file', f)).json.code, 'needs_hand');
  // The account already answered there.
  assert.equal((await x(dir, 'reply', THEO(), '--text-file', f)).json.code, 'already');
  assert.deepEqual(site.log.replies, []);

  const dry = await x(dir, 'reply', AMY(), '--dry-run');
  assert.deepEqual([dry.json.code, dry.json.would_press], ['rehearsed', 'Répondre'], JSON.stringify(dry.json) + dry.stderr);
  const amy = await x(dir, 'reply', AMY(), '--text-file', f);
  assert.deepEqual([amy.json.ok, amy.json.code, amy.json.proof], [true, 'done', 'the reply is under the post'], JSON.stringify(amy.json) + amy.stderr);
  assert.deepEqual(site.log.replies, [{ to: '9000000000000000101', text: readFileSync(f, 'utf8') }]);
  // Never twice to the same message, whatever the wait.
  const twice = await x(dir, 30, 'reply', AMY(), '--text', 'Et aussi…');
  assert.equal(twice.json.code, 'already');
  // The account's own post: a thread goes on.
  const own = await x(dir, 30, 'reply', OWN(), '--text', 'La suite : le zinc demande moins d’entretien au nord.');
  assert.equal(own.json.code, 'done', JSON.stringify(own.json) + own.stderr);
  assert.equal(site.log.replies.length, 2);
  // Somebody who answered one of the account's posts wrote to it, even without naming it.
  const under = await x(dir, 30, 'reply', SUE_UNDER_OWN(), '--text', 'Three of us, and a dry week.');
  assert.equal(under.json.code, 'done', JSON.stringify(under.json) + under.stderr);
  // The mentions now say which one was answered.
  const m = await x(dir, 30, 'mentions');
  assert.equal(m.json.untrusted.mentions.find(p => p.handle === 'asker_amy').answered, true);
  assert.deepEqual(site.log.other, []);
});

test('what X refuses is said as uncertain and never made again; a lock rests the account; a wall asks for a person', opts, async () => {
  const dir = account('unlucky', { modes: { post: 'agent' } });
  // X keeps the text in the composer (a duplicate, a limit): pressed, not proved, counted, the draft thrown away.
  site.state.afterPost = 'refuse';
  const r = await x(dir, 'post', '--text', 'Our winter opening hours are on the site.');
  assert.deepEqual([r.json.ok, r.json.code, r.exit], [false, 'uncertain', 3], JSON.stringify(r.json) + r.stderr);
  assert.match(r.json.say, /Do not publish it again/);
  assert.deepEqual([site.log.posts.length, site.log.drafts], [0, 0]);
  assert.equal(notes(dir).actions.filter(a => a.k === 'post').length, 1);

  // A page that does not load: no reload, a wait, and the next command is refused meanwhile.
  site.state.afterPost = 'ok';
  site.state.mode = 'broken';
  const b = await x(dir, 'mentions');
  assert.equal(b.json.code, 'not_loaded', JSON.stringify(b.json) + b.stderr);
  assert.ok(b.json.wait_s >= 20 * 60);
  site.state.mode = 'ok';
  assert.equal((await x(dir, 'mentions')).json.code, 'too_soon');
  assert.equal(notes(dir).restUntil, 0);

  // Signed out: a person signs it in. Nothing is counted against the account.
  const out = account('walled');
  site.state.mode = 'signed_out';
  const w = await x(out, 'mentions');
  assert.deepEqual([w.json.code, w.exit], ['signed_out', 4], JSON.stringify(w.json) + w.stderr);
  assert.match(w.json.say, /norc_propose \{kind: "access", service: "X", browser: true/);
  assert.equal(notes(out).restUntil, 0);

  // A lock that appears right after a post: the post is counted as uncertain, everything stops for days.
  const locked = account('locked', { modes: { post: 'agent' } });
  site.state.afterPost = 'lock';
  const l = await x(locked, 'post', '--text', 'One post too many.');
  assert.deepEqual([l.json.code, l.exit, l.json.kind], ['warning', 4, 'locked'], JSON.stringify(l.json) + l.stderr);
  assert.match(l.json.say, /do not try to pass the check/);
  const st = await x(locked, 'status');
  assert.ok(st.json.resting?.until);
  assert.equal((await x(locked, 'mentions')).json.code, 'rest');
  assert.equal((await x(locked, 'resume')).json.code, 'needs_yes');
});
