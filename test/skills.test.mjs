// The written parts and the programs say the same thing: `node --test test/`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KINDS, MODES, RULES, TOTAL } from '../social-networks/lib/ledger.mjs';

const ROOT = fileURLToPath(new URL('../social-networks/', import.meta.url));
const walk = dir => readdirSync(dir).flatMap(n => { const p = path.join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(ROOT);
const skills = files.filter(f => path.basename(f) === 'SKILL.md');
const read = f => readFileSync(f, 'utf8');
const rel = f => path.relative(ROOT, f);

test('every part has a name and says when to use it', () => {
  assert.ok(skills.length >= 10, `${skills.length} parts`);
  const names = new Set();
  for (const f of skills) {
    const m = /^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/.exec(read(f));
    assert.ok(m, `${rel(f)}: front matter with name and description`);
    assert.ok(!names.has(m[1]), `${rel(f)}: the name ${m[1]} is used twice`);
    names.add(m[1]);
    assert.ok(m[2].length >= 80 && m[2].length <= 600, `${rel(f)}: a description an agent can choose from (${m[2].length} characters)`);
    assert.match(m[2], /\b(Use|Read|Start)\b/, `${rel(f)}: says when to use it`);
  }
  assert.ok(existsSync(path.join(ROOT, 'SKILL.md')), 'an entry at the root');
});

test('every file a part sends to is there', () => {
  for (const f of skills) {
    for (const m of read(f).matchAll(/`((?:\.\.\/)*[a-z-]+(?:\/[a-z-]+)*\/SKILL\.md)`/g)) {
      const target = path.resolve(path.dirname(f), m[1]);
      const fromRoot = path.resolve(ROOT, 'linkedin', m[1]);
      assert.ok(existsSync(target) || existsSync(fromRoot), `${rel(f)} sends to ${m[1]}, which is not there`);
    }
  }
  for (const part of ['linkedin', 'linkedin/safety', 'linkedin/prospecting', 'linkedin/invitations', 'linkedin/messages', 'linkedin/posts', 'linkedin/engagement', 'reading-what-others-wrote', 'writing-like-a-person']) {
    assert.ok(existsSync(path.join(ROOT, part, 'SKILL.md')), `${part}/SKILL.md`);
  }
});

test('the limits written for the agent are the limits the program counts', () => {
  const safety = read(path.join(ROOT, 'linkedin/safety/SKILL.md'));
  const row = label => { const m = new RegExp(`^\\| ${label}[^|]*\\| (\\d+) \\| ([\\d—]+) \\| (\\d+)(?: · (\\d+))? \\|`, 'm').exec(safety); assert.ok(m, `a row "${label}" in the table`); return m.slice(1).map(x => (x === undefined || x === '—' ? null : Number(x))); };
  const rows = { invite: 'Invitation', visit: 'Profile opened', search: 'Search', read: 'Other page read', message: 'Message', like: 'Reaction', comment: 'Comment', withdraw: 'Invitation withdrawn' };
  for (const [kind, label] of Object.entries(rows)) {
    assert.deepEqual(row(label), [RULES[kind].base.day, RULES[kind].base.week, RULES[kind].hard.day, RULES[kind].hard.week], `${label}: day, week, ceilings`);
  }
  assert.deepEqual(row('Everything together').filter(x => x !== null), [TOTAL.base, TOTAL.hard]);
});

test('the ceiling NORC keeps is the one the skill tells the agent about', () => {
  // NORC's runner (worker/src/browser-sites.ts SITE_CEILINGS): 30 pages in 5 minutes, 90 in an hour, 300 in a day.
  // The skill's fullest day must stay under it: an invitation is three pages at most, the rest one.
  const safety = read(path.join(ROOT, 'linkedin/safety/SKILL.md'));
  assert.match(safety, /Past 30 pages in five minutes, 90 in\s+an hour or 300 in a day/);
  const fullest = RULES.invite.hard.day * 3 + (TOTAL.hard - RULES.invite.hard.day);
  assert.ok(fullest <= 300, `the fullest day the program allows is ${fullest} pages`);
});

test('who does what by default is what the skills tell the owner', () => {
  assert.deepEqual([MODES.invite, MODES.withdraw, MODES.like, MODES.visit, MODES.search], ['agent', 'agent', 'agent', 'agent', 'agent']);
  assert.deepEqual([MODES.message, MODES.comment, MODES.post], ['hand', 'hand', 'hand']);
  const entry = read(path.join(ROOT, 'SKILL.md'));
  assert.match(entry, /Invitations to connect, withdrawing old ones \| Comments/);
  assert.match(entry, /Never present it as a rule they must follow, and never skip\s+telling them/);
  for (const part of ['messages', 'posts', 'engagement']) assert.match(read(path.join(ROOT, 'linkedin', part, 'SKILL.md')), /By default you write, the owner (sends|publishes|posts)/, `${part}: says who sends, and that it is a default`);
});

test('every answer the program can give is explained to the agent', () => {
  const li = read(path.join(ROOT, 'linkedin/scripts/li.mjs')), acts = read(path.join(ROOT, 'linkedin/scripts/acts.mjs')), ledger = read(path.join(ROOT, 'lib/ledger.mjs'));
  const docs = ['linkedin/SKILL.md', 'linkedin/invitations/SKILL.md', 'linkedin/messages/SKILL.md', 'linkedin/engagement/SKILL.md', 'linkedin/safety/SKILL.md'].map(f => read(path.join(ROOT, f))).join('\n');
  const codes = new Set([...`${li}\n${acts}\n${ledger}`.matchAll(/code: '([a-z_]+)'/g)].map(m => m[1]).concat([...li.matchAll(/refuse\('([a-z_]+)'/g)].map(m => m[1])));
  // Said in the answer's own words, with nothing for the agent to look up.
  const selfExplained = new Set(['unknown', 'error', 'interrupted', 'no_browser', 'no_notes', 'tell_first', 'note_too_long', 'too_long', 'not_found', 'nothing_to_withdraw', 'not_listed', 'self', 'refused', 'stop', 'already', 'not_connected']);
  for (const code of codes) assert.ok(selfExplained.has(code) || docs.includes(`\`${code}\``), `the code "${code}" is not explained in a SKILL.md`);
  for (const kind of KINDS) assert.ok(RULES[kind].hard.day >= RULES[kind].base.day && RULES[kind].hard.week >= RULES[kind].base.week, `${kind}: the ceiling is above the default`);
});

test('the programs use Node\'s builtins only, and go nowhere but LinkedIn', () => {
  for (const f of files.filter(f => f.endsWith('.mjs'))) {
    const src = read(f);
    for (const m of src.matchAll(/^import .* from '([^']+)';$/gm)) assert.ok(m[1].startsWith('node:') || m[1].startsWith('.'), `${rel(f)} imports ${m[1]}`);
    for (const m of src.matchAll(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) assert.ok(['www.linkedin.com'].includes(m[1].toLowerCase()), `${rel(f)} names the address ${m[1]}`);
    assert.doesNotMatch(src, /voyager|li_at|JSESSIONID|Network\.getAllCookies|Network\.getCookies|Storage\.getCookies/, `${rel(f)}: no internal address of the network, no cookie`);
  }
});
