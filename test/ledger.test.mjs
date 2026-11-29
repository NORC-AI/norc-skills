// The limits, checked without a browser: `node --test test/`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DAY, KINDS, MODES, RULES, TOTAL, blank, budget, ceiling, configure, gate, hold, local, modeOf, persona, record, status, warn, window } from '../social-networks/lib/ledger.mjs';

const at = iso => Date.parse(iso);
const MON_10 = at('2026-11-30T09:00:00Z'); // Monday 10:00 in Paris
const fresh = (seed = 's1', now = MON_10) => ({ ...blank(now, seed), tz: 'Europe/Paris' });
/** An account that has been at it for a month: the ramp is behind it. */
const seasoned = (seed = 's1', now = MON_10) => ({ ...fresh(seed, now - 40 * DAY), rampFrom: now - 40 * DAY, since: now - 40 * DAY });
/** A seed whose day is an ordinary one for invitations (not a light day, not a day without). */
const ordinary = (now = MON_10) => { for (let i = 0; i < 500; i++) { const s = seasoned(`seed${i}`, now); const b = budget(s, 'invite', now); if (!b.light && b.day >= 9 && gate(s, 'visit', now).ok) return s; } throw new Error('no ordinary day found'); };

test('the account\'s own clock decides: working days, and hours that move a little every day', () => {
  const s = fresh();
  assert.deepEqual(local(MON_10, 'Europe/Paris'), { date: '2026-11-30', dow: 1, hour: 10 });
  assert.equal(gate(s, 'visit', at('2026-11-29T10:00:00Z')).code, 'day_off'); // a Sunday
  assert.equal(gate(s, 'visit', at('2026-11-30T03:00:00Z')).code, 'outside_hours'); // 4:00 in Paris
  assert.equal(gate(s, 'visit', at('2026-11-30T19:30:00Z')).code, 'outside_hours'); // 20:30 in Paris
  const windows = new Set();
  for (let d = 1; d <= 20; d++) { const w = window(s, `2026-12-${String(d).padStart(2, '0')}`); assert.ok(w.from >= 8.5 && w.from <= 9.5 && w.to <= 18.5 && w.to >= 17.3); windows.add(`${w.from.toFixed(2)}-${w.to.toFixed(2)}`); }
  assert.ok(windows.size >= 18, 'no two days open and close at the same minute');
  // The same day asked twice gives the same window and the same budget: asking again is not drawing again.
  assert.deepEqual(window(s, '2026-12-01'), window(s, '2026-12-01'));
  assert.deepEqual(budget(s, 'invite', MON_10), budget(s, 'invite', MON_10 + 3_600_000));
});

test('a new account starts low and climbs; nothing passes the ceilings', () => {
  const s = fresh();
  assert.equal(ceiling(s, 'invite', MON_10).day, 5);
  assert.equal(ceiling(s, 'search', MON_10).day, 2);
  assert.equal(ceiling(s, 'invite', MON_10 + 2 * DAY).day, 9); // third working day
  assert.equal(ceiling(s, 'invite', MON_10 + 30 * DAY).day, RULES.invite.base.day);
  for (let i = 0; i < 300; i++) {
    const t = MON_10 + i * DAY, x = seasoned(`k${i}`, t);
    for (const kind of KINDS) { const b = budget(x, kind, t); assert.ok(b.day <= RULES[kind].base.day && b.week <= RULES[kind].base.week && b.day >= 0); }
  }
});

test('days do not look alike: budgets move, some days are light, some have no invitation', () => {
  const s = seasoned();
  const days = [];
  for (let i = 0; i < 400; i++) { const t = MON_10 + i * DAY; days.push(budget(s, 'invite', t)); }
  const values = new Set(days.map(d => d.day));
  assert.ok(values.size >= 8, `invitation budgets take many values (${[...values].sort((a, b) => a - b)})`);
  const light = days.filter(d => d.light).length / days.length, none = days.filter(d => d.day === 0).length / days.length;
  assert.ok(light > 0.08 && light < 0.24, `about one day in seven is light (${light})`);
  assert.ok(none > 0.04 && none < 0.18, `about one day in ten has no invitation (${none})`);
});

test('a gesture is followed by a wait that is never the same, a sitting ends, a break follows', () => {
  const s = ordinary();
  let now = MON_10;
  const waits = [];
  let made = 0;
  for (let i = 0; i < 40; i++) {
    const g = gate(s, 'invite', now, `p${i}`);
    if (!g.ok) { assert.ok(['sitting_cap', 'break'].includes(g.code), g.code); break; }
    record(s, 'invite', now, { id: `p${i}` });
    made++;
    const soon = gate(s, 'invite', now + 1000, `p${i + 100}`);
    if (soon.code === 'too_soon') { waits.push(soon.wait_s); assert.ok(soon.wait_s >= 49 && soon.wait_s <= 240); now += soon.wait_s * 1000 + 1000; } else { assert.ok(['sitting_cap', 'break'].includes(soon.code), soon.code); break; }
  }
  assert.ok(made >= RULES.invite.sitting[0] && made <= RULES.invite.sitting[1], `one sitting sends ${made}`);
  assert.ok(new Set(waits).size >= Math.min(3, waits.length), 'waits differ');
  // The same person is never invited twice, even months later.
  assert.equal(gate(s, 'invite', now + 100 * DAY, 'p0').code, 'already');
});

test('all kinds together: a sitting has an end, then a real break before the next', () => {
  const s = ordinary();
  let now = MON_10, n = 0;
  for (let i = 0; i < 60; i++) {
    const kind = ['visit', 'like', 'visit', 'search'][i % 4];
    const g = gate(s, kind, now);
    if (g.code === 'too_soon') { now += g.wait_s * 1000 + 500; continue; }
    if (g.code === 'sitting_cap') continue; // this kind is done for the sitting, others may go on
    if (!g.ok) { assert.equal(g.code, 'break'); break; }
    record(s, kind, now); n++; now += 30_000;
  }
  assert.ok(n >= 6 && n <= 14, `a sitting is ${n} gestures`);
  const g = gate(s, 'visit', now);
  assert.equal(g.code, 'break');
  assert.ok(g.wait_s >= 49 * 60 && g.wait_s <= 150 * 60, `the break is ${Math.round(g.wait_s / 60)} min`);
  assert.equal(status(s, now).next_sitting_not_before !== null, true);
});

test('the day and the week have an end', () => {
  const s = ordinary();
  const b = budget(s, 'invite', MON_10);
  for (let i = 0; i < b.day; i++) s.actions.push({ t: MON_10 - 3_600_000 + i * 60_000, k: 'invite', id: `d${i}` });
  assert.equal(gate(s, 'invite', MON_10).code, 'day_cap');
  assert.equal(gate(s, 'visit', MON_10).ok, true, 'another kind still goes');
  const w = ordinary();
  for (let i = 0; i < 80; i++) w.actions.push({ t: MON_10 - (1 + (i % 6)) * DAY, k: 'invite', id: `w${i}` });
  assert.equal(gate(w, 'invite', MON_10).code, 'week_cap');
  assert.equal(gate(w, 'invite', MON_10 + 6 * DAY + 3_600_000).code !== 'week_cap', true, 'the week rolls');
  const t = ordinary();
  for (let i = 0; i < TOTAL.base; i++) t.actions.push({ t: MON_10 - 3_000_000 + i * 1000, k: 'like' });
  assert.equal(gate(t, 'visit', MON_10).code, 'total_cap');
});

test('a warning means rest, longer each time, then a slow ramp', () => {
  const s = ordinary();
  assert.deepEqual(warn(s, MON_10, 'LinkedIn: unusual activity'), { days: 7, until: MON_10 + 7 * DAY });
  for (const kind of KINDS) assert.equal(gate(s, kind, MON_10 + 3 * DAY).code, 'rest');
  assert.equal(status(s, MON_10 + DAY).resting.until, '2026-12-07');
  const back = MON_10 + 7 * DAY + 60_000;
  assert.notEqual(gate(s, 'visit', back).code, 'rest');
  assert.equal(ceiling(s, 'invite', back).day, 3);
  assert.equal(ceiling(s, 'search', back).day, 1);
  assert.equal(ceiling(s, 'invite', back + 4 * DAY).day, 7);
  assert.equal(warn(s, back, 'again').days, 14);
  assert.equal(warn(s, back + DAY, 'and again').days, 30);
});

test('a person sets the budgets, inside the ceilings; what is refused is said', () => {
  const s = seasoned();
  const said = configure(s, { invite_day: 60, invite_week: 90, message_day: 5, hours: '9:00-17:30', days: 'mon,tue,thu', tz: 'America/New_York', total: 500 });
  assert.equal(s.caps.invite.day, 20);
  assert.equal(s.caps.invite.week, 90);
  assert.equal(s.caps.message.day, 5);
  assert.equal(s.caps.total, TOTAL.hard);
  assert.deepEqual(s.hours, [9, 17.5]);
  assert.deepEqual(s.days, [1, 2, 4]);
  assert.equal(s.tz, 'America/New_York');
  assert.equal(said.length, 2);
  assert.match(said[0], /20 kept/);
  assert.deepEqual(configure(s, { hours: '2:00-23:00', tz: 'Mars/Olympus' }).length, 2);
  assert.deepEqual(s.hours, [9, 17.5]);
});

test('now and then a working day goes by with nothing at all', () => {
  const s = seasoned('rhythm');
  let off = 0, days = 0;
  for (let i = 0; i < 700; i++) { const t = MON_10 + i * DAY; if (![1, 2, 3, 4, 5].includes(local(t, s.tz).dow)) continue; days++; if (gate(s, 'visit', t).code === 'day_off') off++; }
  assert.ok(off / days > 0.03 && off / days < 0.1, `about one working day in sixteen (${off} of ${days})`);
});

test('the network refuses one kind of gesture: that kind waits, the rest goes on', () => {
  const s = ordinary();
  hold(s, 'invite', MON_10, 7, 'You have reached the weekly invitation limit');
  assert.equal(gate(s, 'invite', MON_10 + DAY).code, 'hold');
  assert.notEqual(gate(s, 'visit', MON_10 + 1000).code, 'hold');
  assert.notEqual(gate(s, 'invite', MON_10 + 7 * DAY + 60_000).code, 'hold');
  assert.equal(status(s, MON_10).warnings[0].only, 'invite');
});

test('who does what: looking and inviting are the agent\'s, words that carry a name are the person\'s — until they say otherwise', () => {
  const s = seasoned();
  assert.deepEqual([modeOf(s, 'invite'), modeOf(s, 'like'), modeOf(s, 'message'), modeOf(s, 'comment'), modeOf(s, 'post')], ['agent', 'agent', 'hand', 'hand', 'hand']);
  assert.deepEqual(configure(s, { message: 'ask', invite: 'hand' }), []);
  assert.deepEqual([modeOf(s, 'message'), modeOf(s, 'invite'), modeOf(s, 'comment')], ['ask', 'hand', MODES.comment]);
  assert.equal(configure(s, { post: 'robot' }).length, 1);
  assert.equal(status(s, MON_10).who_does_what.message, 'ask');
});

test('an account has one hand: it types at its own speed, the same every time', () => {
  const a = persona(seasoned('one')), b = persona(seasoned('two'));
  assert.deepEqual(a, persona(seasoned('one')));
  assert.ok(a.typing >= 195 && a.typing <= 300 && b.typing >= 195 && b.typing <= 300);
  assert.notEqual(a.typing, b.typing);
});

test('what is done by hand counts like the rest', () => {
  const s = ordinary();
  record(s, 'invite', MON_10, { id: 'jane-doe', by: 'hand' });
  assert.equal(s.actions[0].by, 'hand');
  assert.equal(status(s, MON_10 + 1000).kinds.invite.today, 1);
  assert.equal(gate(s, 'invite', MON_10 + DAY, 'jane-doe').code, 'already');
});
