// Prospecting and search, two skills adapted from o11's Ostack: the parts are there, reach each other, and speak NORC — `node --test test/`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const walk = dir => readdirSync(dir).flatMap(n => { const p = path.join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const read = f => readFileSync(f, 'utf8');

// Each skill and the parts its entry sends to. A new part is added here when it is written.
const SKILLS = {
  prospecting: ['getting-started', 'tools', 'target', 'finding', 'qualifying', 'first-messages', 'sending', 'replies', 'report'],
  seo: ['getting-started', 'tools', 'audit', 'ai-answers', 'topics', 'writing', 'refresh', 'tracking'],
};

// The tools a NORC agent has (server/src/lib/contract/spec.ts in NORC). A skill never names another.
const NORC_TOOLS = new Set(['norc_retrieve', 'norc_task_context', 'norc_notebook', 'norc_get_doc', 'norc_list_agents', 'norc_permissions',
  'norc_effectors', 'norc_secrets', 'norc_check', 'norc_mail_search', 'norc_mail_read', 'norc_calendar_events', 'norc_dossier', 'norc_assets',
  'norc_packs', 'norc_ask', 'norc_comment', 'norc_status', 'norc_account', 'norc_complete', 'norc_artifact', 'norc_request', 'norc_propose',
  'norc_post', 'norc_effect', 'norc_secret_request', 'norc_study', 'norc_playbook', 'norc_learn', 'norc_skill', 'norc_webpage',
  'norc_secret_request_status']);

const names = new Set();
for (const [NAME, PARTS] of Object.entries(SKILLS)) {
  const ROOT = fileURLToPath(new URL(`../${NAME}/`, import.meta.url));
  const skills = walk(ROOT).filter(f => path.basename(f) === 'SKILL.md');
  const rel = f => `${NAME}/${path.relative(ROOT, f)}`;

  test(`${NAME}: every part has a name of its own and says when to use it`, () => {
    assert.match(read(path.join(ROOT, 'SKILL.md')), new RegExp(`^name: ${NAME}$`, 'm'), 'the entry is named after its folder');
    for (const f of skills) {
      const m = /^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/.exec(read(f));
      assert.ok(m, `${rel(f)}: front matter with name and description`);
      assert.ok(!names.has(m[1]), `${rel(f)}: the name ${m[1]} is used twice`);
      names.add(m[1]);
      assert.ok(m[1] === NAME || m[1].startsWith(`${NAME}-`), `${rel(f)}: a part's name starts with its skill's`);
      assert.ok(m[2].length >= 80 && m[2].length <= 600, `${rel(f)}: a description an agent can choose from (${m[2].length} characters)`);
      assert.match(m[2], /\b(Use|Read|Start)\b/, `${rel(f)}: says when to use it`);
    }
  });

  test(`${NAME}: every part is there, the entry sends to each, and every file a part sends to is there`, () => {
    const entry = read(path.join(ROOT, 'SKILL.md'));
    for (const part of PARTS) {
      assert.ok(existsSync(path.join(ROOT, part, 'SKILL.md')), `${NAME}/${part}/SKILL.md`);
      assert.ok(entry.includes(`\`${part}/SKILL.md\``), `the entry sends to ${part}/SKILL.md`);
    }
    for (const f of skills) {
      for (const m of read(f).matchAll(/`((?:\.\.\/)*[a-z-]+(?:\/[a-z-]+)*\/SKILL\.md)`/g)) {
        const found = existsSync(path.resolve(path.dirname(f), m[1])) || existsSync(path.resolve(ROOT, m[1]));
        assert.ok(found, `${rel(f)} sends to ${m[1]}, which is not there`);
      }
    }
  });

  test(`${NAME}: it speaks NORC — no command, wallet or tool of the skill it was adapted from`, () => {
    for (const f of skills) {
      const text = read(f);
      assert.doesNotMatch(text, /\bo11\b|ostack|\/goal\b|wallet|sandbox/i, `${rel(f)}: names o11, its commands, its wallet or its sandbox`);
      for (const m of text.matchAll(/\bnorc_[a-z_]+/g)) assert.ok(NORC_TOOLS.has(m[0]), `${rel(f)}: ${m[0]} is not a NORC tool`);
      for (const m of text.matchAll(/about: "([a-z0-9-]+)"/g)) assert.equal(m[1], NAME, `${rel(f)}: a notebook line is "about" this skill by its name`);
    }
  });

  test(`${NAME}: o11's licence travels with the skill`, () => {
    const notice = read(path.join(ROOT, 'NOTICE.md'));
    assert.match(notice, /Copyright \(c\) 2026 o11/);
    assert.match(notice, /The above copyright notice and this permission notice shall be included/);
  });

  test(`${NAME}: a tool is a suggestion — the rule that says when is there, and nothing tells the agent to sign anyone up`, () => {
    const tools = read(path.join(ROOT, 'tools/SKILL.md'));
    assert.match(tools, /norc_propose \{kind: "access"/, 'a tool they use is asked for with an access card');
    assert.match(tools, /One suggestion at a time/);
    assert.match(tools, /A no is kept/);
    for (const f of skills) {
      for (const line of read(f).split('\n').filter(l => /\b(sign (them|the person) up|start a trial|create (an|their) account)\b/i.test(l))) {
        assert.match(line, /\bnever\b/i, `${rel(f)}: signing someone up is only ever forbidden — "${line.trim()}"`);
      }
    }
  });
}

test('o11\'s own text is kept as it was, outside the skills', () => {
  const sources = fileURLToPath(new URL('../docs/sources/ostack/', import.meta.url));
  for (const f of ['LICENSE', 'gtm/kit.md', 'seo/kit.md', 'skills/ostack-setup/SKILL.md']) assert.ok(existsSync(path.join(sources, f)), `docs/sources/ostack/${f}`);
});

// The owner's answers of 21 December 2026.
test('prospecting never leaves from the agent\'s own address in NORC', () => {
  const ROOT = fileURLToPath(new URL('../prospecting/', import.meta.url));
  for (const f of walk(ROOT).filter(f => f.endsWith('.md'))) {
    for (const line of read(f).split('\n').filter(l => /(?<![a-z])mail\.send/.test(l))) {
      assert.match(line, /\b[Nn]ever\b/, `${path.relative(ROOT, f)}: mail.send is only ever named to forbid it — "${line.trim()}"`);
    }
  }
});

test('no company is started before the business says how many people per company', () => {
  const entry = read(fileURLToPath(new URL('../prospecting/SKILL.md', import.meta.url)));
  assert.match(entry, /asked before the first company is started/);
  assert.match(entry, /only a person changes a number/);
});

test('search keeps its files in one seo/ folder that the site never publishes', () => {
  const ROOT = fileURLToPath(new URL('../seo/', import.meta.url));
  for (const f of walk(ROOT).filter(f => f.endsWith('.md'))) assert.doesNotMatch(read(f), /seo-(plan|intent|proof|data)\b/, `${path.relative(ROOT, f)}: an old file name`);
  assert.match(read(path.join(ROOT, 'SKILL.md')), /The `seo\/` folder is never published/);
});

test('AI answers are asked with what the business already has, in a blank session, never in its own app', () => {
  const text = read(fileURLToPath(new URL('../seo/ai-answers/SKILL.md', import.meta.url)));
  assert.match(text, /ask once whether they want this check every week/);
  assert.match(text, /a blank session/);
  assert.match(text, /Never ask a teammate/);
  assert.match(text, /Never drive a person's ChatGPT, Gemini or Perplexity account in a browser/);
  assert.match(text, /recommending that they allow them/);
});
