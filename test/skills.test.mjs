// The written parts and the programs say the same thing: `node --test test/`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KINDS, MODES, NETWORKS, RULES, TOTAL } from '../social-networks/lib/ledger.mjs';

const ROOT = fileURLToPath(new URL('../social-networks/', import.meta.url));
const walk = dir => readdirSync(dir).flatMap(n => { const p = path.join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(ROOT);
const skills = files.filter(f => path.basename(f) === 'SKILL.md');
const read = f => readFileSync(f, 'utf8');
const rel = f => path.relative(ROOT, f);

test('every part has a name and says when to use it', () => {
  assert.ok(skills.length >= 24, `${skills.length} parts`);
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
  for (const part of ['linkedin', 'linkedin/safety', 'linkedin/prospecting', 'linkedin/invitations', 'linkedin/messages', 'linkedin/posts', 'linkedin/engagement', 'reading-what-others-wrote', 'writing-like-a-person',
    'one-idea-several-networks', 'x', 'x/safety', 'x/posts', 'x/engagement', 'instagram', 'instagram/content', 'instagram/community', 'tiktok', 'tiktok/videos', 'tiktok/community', 'youtube', 'youtube/videos', 'youtube/community']) {
    assert.ok(existsSync(path.join(ROOT, part, 'SKILL.md')), `${part}/SKILL.md`);
  }
});

test('the entry sends to every network, and says which door each one has', () => {
  const entry = read(path.join(ROOT, 'SKILL.md'));
  for (const net of ['linkedin', 'x', 'instagram', 'tiktok', 'youtube']) assert.ok(entry.includes(`\`${net}/SKILL.md\``), `the entry sends to ${net}/SKILL.md`);
  assert.doesNotMatch(entry, /not written yet/);
  // Where a network has an official tool, no part tells the agent to drive its site.
  for (const net of ['instagram', 'tiktok', 'youtube']) assert.ok(!existsSync(path.join(ROOT, net, 'scripts')), `${net} has no program: its door is an official tool or the person's own hand`);
  assert.match(read(path.join(ROOT, 'instagram/SKILL.md')), /norc_propose \{kind: "access", service: "Instagram"/);
  assert.match(read(path.join(ROOT, 'tiktok/SKILL.md')), /norc_propose \{kind: "access", service: "TikTok"/);
  assert.match(read(path.join(ROOT, 'x/SKILL.md')), /norc_propose \{kind: "access", service: "X", browser: true/);
});

test('the limits written for the agent are the limits the program counts', () => {
  const safety = read(path.join(ROOT, 'linkedin/safety/SKILL.md'));
  const row = label => { const m = new RegExp(`^\\| ${label}[^|]*\\| (\\d+) \\| ([\\d—]+) \\| (\\d+)(?: · (\\d+))? \\|`, 'm').exec(safety); assert.ok(m, `a row "${label}" in the table`); return m.slice(1).map(x => (x === undefined || x === '—' ? null : Number(x))); };
  const rows = { invite: 'Invitation', visit: 'Profile opened', search: 'Search', read: 'Other page read', message: 'Message', like: 'Reaction', comment: 'Comment', withdraw: 'Invitation withdrawn' };
  for (const [kind, label] of Object.entries(rows)) {
    assert.deepEqual(row(label), [RULES[kind].base.day, RULES[kind].base.week, RULES[kind].hard.day, RULES[kind].hard.week], `${label}: day, week, ceilings`);
  }
  assert.deepEqual(row('Everything together').filter(x => x !== null), [TOTAL.base, TOTAL.hard]);

  // X: its own table, its own rules — and the waits, which matter more there than anywhere.
  const xs = read(path.join(ROOT, 'x/safety/SKILL.md'));
  const X = NETWORKS.x;
  const xrow = label => { const m = new RegExp(`^\\| ${label}[^|]*\\| (\\d+) \\| ([\\d—]+) \\| (\\d+)(?: · (\\d+))? \\| ([^|]+) \\|`, 'm').exec(xs); assert.ok(m, `a row "${label}" in X's table`); return m; };
  const span = ([a, b]) => { const f = s => (s % 3600 === 0 ? `${s / 3600} h` : s % 60 === 0 && s >= 60 ? `${s / 60} min` : `${s} s`); const [x, y] = [f(a), f(b)]; const [ux, uy] = [x.split(' ')[1], y.split(' ')[1]]; return ux === uy ? `${x.split(' ')[0]} – ${y}` : `${x} – ${y}`; };
  for (const [kind, label] of Object.entries({ post: 'Post', reply: 'Reply', visit: 'Profile opened', read: 'Other page read', search: 'Search' })) {
    const m = xrow(label);
    assert.deepEqual([m[1], m[2], m[3], m[4]].map(Number), [X.rules[kind].base.day, X.rules[kind].base.week, X.rules[kind].hard.day, X.rules[kind].hard.week], `X ${label}: day, week, ceilings`);
    assert.equal(m[5].trim(), span(X.rules[kind].gap), `X ${label}: the wait after one`);
  }
  const all = xrow('Everything together');
  assert.deepEqual([Number(all[1]), Number(all[3])], [X.total.base, X.total.hard]);
  assert.deepEqual(Object.keys(X.rules).sort(), ['post', 'read', 'reply', 'search', 'visit'], 'X has no like, repost, follow or message to count: none is made');
});

test('the ceiling NORC keeps is the one the skill tells the agent about', () => {
  // NORC's runner (worker/src/browser-sites.ts SITE_CEILINGS): 30 pages in 5 minutes, 90 in an hour, 300 in a day.
  // The skill's fullest day must stay under it: an invitation is three pages at most, the rest one.
  const safety = read(path.join(ROOT, 'linkedin/safety/SKILL.md'));
  assert.match(safety, /Past 30 pages in five minutes, 90 in\s+an hour or 300 in a day/);
  const fullest = RULES.invite.hard.day * 3 + (TOTAL.hard - RULES.invite.hard.day);
  assert.ok(fullest <= 300, `the fullest day the program allows is ${fullest} pages`);
  // The same ceiling on X: a post is the composer then the account's page, a reply its post read twice at most.
  const xs = read(path.join(ROOT, 'x/safety/SKILL.md'));
  assert.match(xs, /Past 30 pages in five minutes, 90 in an hour or 300 in\s+a day/);
  const X = NETWORKS.x;
  assert.ok(X.total.hard + X.rules.post.hard.day + X.rules.reply.hard.day <= 300);
});

test('who does what by default is what the skills tell the owner', () => {
  assert.deepEqual([MODES.invite, MODES.withdraw, MODES.like, MODES.visit, MODES.search], ['agent', 'agent', 'agent', 'agent', 'agent']);
  assert.deepEqual([MODES.message, MODES.comment, MODES.post], ['hand', 'hand', 'hand']);
  const entry = read(path.join(ROOT, 'SKILL.md'));
  assert.match(entry, /Invitations to connect, withdrawing old ones \| Comments/);
  assert.match(entry, /Never present it as a rule they must follow, and never skip\s+telling them/);
  for (const part of ['messages', 'posts', 'engagement']) assert.match(read(path.join(ROOT, 'linkedin', part, 'SKILL.md')), /By default you write, the owner (sends|publishes|posts)/, `${part}: says who sends, and that it is a default`);
  // On X the program publishes nothing unless the owner decided so; everywhere, words that carry their name are theirs by default.
  assert.deepEqual(NETWORKS.x.modes, { post: 'hand', reply: 'hand', visit: 'agent', read: 'agent', search: 'agent' });
  for (const part of ['x/posts', 'x/engagement', 'instagram/content', 'instagram/community', 'tiktok/videos', 'tiktok/community', 'youtube/community']) {
    const text = read(path.join(ROOT, part, 'SKILL.md'));
    assert.match(text, /By default you write, the owner posts/, `${part}: says who publishes`);
    assert.match(text, /their choice/, `${part}: and that it is a default, not a rule`);
  }
});

test('every answer the program can give is explained to the agent', () => {
  const li = read(path.join(ROOT, 'linkedin/scripts/li.mjs')), acts = read(path.join(ROOT, 'linkedin/scripts/acts.mjs')), ledger = read(path.join(ROOT, 'lib/ledger.mjs'));
  const docs = ['linkedin/SKILL.md', 'linkedin/invitations/SKILL.md', 'linkedin/messages/SKILL.md', 'linkedin/engagement/SKILL.md', 'linkedin/safety/SKILL.md'].map(f => read(path.join(ROOT, f))).join('\n');
  const codes = new Set([...`${li}\n${acts}\n${ledger}`.matchAll(/code: '([a-z_]+)'/g)].map(m => m[1]).concat([...li.matchAll(/refuse\('([a-z_]+)'/g)].map(m => m[1])));
  // Said in the answer's own words, with nothing for the agent to look up.
  const selfExplained = new Set(['unknown', 'error', 'interrupted', 'no_browser', 'no_notes', 'tell_first', 'note_too_long', 'too_long', 'not_found', 'nothing_to_withdraw', 'not_listed', 'self', 'refused', 'stop', 'already', 'not_connected']);
  for (const code of codes) assert.ok(selfExplained.has(code) || docs.includes(`\`${code}\``), `the code "${code}" is not explained in a SKILL.md`);
  for (const kind of KINDS) assert.ok(RULES[kind].hard.day >= RULES[kind].base.day && RULES[kind].hard.week >= RULES[kind].base.week, `${kind}: the ceiling is above the default`);

  const xm = read(path.join(ROOT, 'x/scripts/x.mjs')), xa = read(path.join(ROOT, 'x/scripts/acts.mjs'));
  const xdocs = ['x/SKILL.md', 'x/safety/SKILL.md', 'x/posts/SKILL.md', 'x/engagement/SKILL.md'].map(f => read(path.join(ROOT, f))).join('\n');
  const xcodes = new Set([...`${xm}\n${xa}\n${ledger}`.matchAll(/code: '([a-z_]+)'/g)].map(m => m[1]).concat([...xm.matchAll(/refuse\('([a-z_]+)'/g)].map(m => m[1])));
  const xSelf = new Set(['unknown', 'error', 'interrupted', 'no_browser', 'no_notes', 'tell_first', 'too_long', 'not_found', 'stop', 'already', 'done']);
  for (const code of xcodes) assert.ok(xSelf.has(code) || xdocs.includes(`\`${code}\``), `X: the code "${code}" is not explained in a SKILL.md`);
  for (const [kind, r] of Object.entries(NETWORKS.x.rules)) assert.ok(r.hard.day >= r.base.day && r.hard.week >= r.base.week, `X ${kind}: the ceiling is above the default`);
  // Every command the parts name exists, and the gestures X forbids have none.
  const named = new Set([...xdocs.matchAll(/x\.mjs ([a-z]+)/g)].map(m => m[1]));
  for (const c of named) assert.match(xm, new RegExp(`\\n  async ${c}\\(\\)`), `x.mjs has no command "${c}" that a part names`);
  for (const c of ['like', 'repost', 'retweet', 'follow', 'unfollow', 'quote', 'message', 'dm']) assert.doesNotMatch(xm, new RegExp(`\\n  async ${c}\\(\\)`), `x.mjs must have no "${c}" command`);
  assert.doesNotMatch(xa, /data-testid="(like|unlike|retweet|retweetConfirm|repostConfirm)"|-follow"\]'\)\.click|dmComposer/, 'the X gestures press no like, repost, follow or message control');
});

test('the programs use Node\'s builtins only, and go nowhere but the network they are for', () => {
  for (const f of files.filter(f => f.endsWith('.mjs'))) {
    const src = read(f);
    for (const m of src.matchAll(/^import .* from '([^']+)';$/gm)) assert.ok(m[1].startsWith('node:') || m[1].startsWith('.'), `${rel(f)} imports ${m[1]}`);
    const mine = rel(f).startsWith('x/') ? ['x.com'] : rel(f).startsWith('linkedin/') ? ['www.linkedin.com'] : [];
    for (const m of src.matchAll(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) assert.ok(mine.includes(m[1].toLowerCase()), `${rel(f)} names the address ${m[1]}`);
    assert.doesNotMatch(src, /voyager|li_at|JSESSIONID|auth_token|ct0|\/i\/api\/|graphql|x-client-transaction|Network\.getAllCookies|Network\.getCookies|Storage\.getCookies/, `${rel(f)}: no internal address of the network, no cookie`);
  }
});
