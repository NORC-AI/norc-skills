// What was done on a network and when — and, from that, what may be done now.
//
// The limits live in code on purpose. A sentence in a skill ("go slowly, like a person") did not hold: on
// 2026-11-24 an agent that had exactly that sentence ran eight searches and opened a thread's commenters one by
// one in about four minutes, and LinkedIn warned the account the same day. A count kept by a program holds.
//
// Three things decide whether a gesture may be made:
//   1. rest      after a warning from the network, nothing is done for days, then little, then more;
//   2. budgets   per kind of gesture, per day and per rolling week — drawn again every day inside a range, so
//                no two days look alike, and one day in a while is nearly empty;
//   3. rhythm    working hours of the account's own time zone, a wait between two gestures that is never the
//                same, a handful of gestures per sitting, a real break between two sittings.
// A person can lower or raise the budgets (`setup`), never above the ceilings below.
import { humanMs, seeded } from './human.mjs';

export const DAY = 86_400_000;
const MIN = 60_000;

/** Per kind: ceilings no setting can pass, what applies by default, the wait after one (seconds), and how many per sitting. */
export const RULES = {
  // An invitation to connect. LinkedIn allows about 100 a rolling week; what the person sends by hand counts too.
  invite:   { hard: { day: 20, week: 100 }, base: { day: 15, week: 80 },  gap: [50, 240],   sitting: [3, 7] },
  withdraw: { hard: { day: 25, week: 100 }, base: { day: 10, week: 40 },  gap: [15, 70],    sitting: [3, 8] },
  // Opening somebody's profile.
  visit:    { hard: { day: 80, week: 350 }, base: { day: 35, week: 160 }, gap: [25, 110],   sitting: [4, 10] },
  // Opening another page of the network: a post and its comments, the invitations sent, the inbox.
  read:     { hard: { day: 150, week: 700 }, base: { day: 60, week: 300 }, gap: [10, 50],   sitting: [5, 12] },
  // A search on the network (people, posts). The quickest way to a warning when repeated.
  search:   { hard: { day: 15, week: 60 },  base: { day: 7, week: 30 },   gap: [70, 300],   sitting: [2, 4] },
  message:  { hard: { day: 40, week: 150 }, base: { day: 20, week: 80 },  gap: [60, 300],   sitting: [3, 8] },
  like:     { hard: { day: 40, week: 150 }, base: { day: 20, week: 80 },  gap: [20, 120],   sitting: [3, 9] },
  comment:  { hard: { day: 15, week: 50 },  base: { day: 6, week: 25 },   gap: [150, 600],  sitting: [1, 3] },
  follow:   { hard: { day: 15, week: 50 },  base: { day: 8, week: 30 },   gap: [30, 150],   sitting: [2, 5] },
  post:     { hard: { day: 2, week: 7 },    base: { day: 1, week: 5 },    gap: [14400, 28800], sitting: [1, 1] },
};
export const KINDS = Object.keys(RULES);
/** Every gesture together, a day — pages read included: what a network notices first is how often it is read. */
export const TOTAL = { hard: 160, base: 100 };
/** Gestures in one sitting, all kinds together; then a break before the next sitting (minutes); sittings a day. */
const SITTING = { size: [6, 14], break: [50, 150], aDay: 4, idle: 15 * MIN };
/** Rest after a warning: the first, the second within 90 days, the third. Then a ramp from almost nothing. */
const REST_DAYS = [7, 14, 30];
/** Kinds a ramp slows down (a new account in these notes, or an account back from rest). */
const RAMPED = { invite: { from: 5, step: 2 }, message: { from: 5, step: 2 }, visit: { from: 12, step: 4 }, search: { from: 2, step: 1 }, like: { from: 6, step: 3 }, comment: { from: 2, step: 1 }, follow: { from: 3, step: 1 } };
const AFTER_REST = { invite: { from: 3, step: 1 }, message: { from: 3, step: 1 }, visit: { from: 5, step: 2 }, search: { from: 1, step: 1 }, like: { from: 3, step: 2 }, comment: { from: 1, step: 1 }, follow: { from: 2, step: 1 } };

export function blank(now, seed = Math.random().toString(36).slice(2), net = 'linkedin') {
  return {
    v: 1, net, seed, since: now, tz: null, hours: [8.5, 18.5], days: [...(NETWORKS[net] ?? NETWORKS.linkedin).days],
    caps: {}, actions: [], invited: {}, next: {}, sitting: null, breakUntil: 0,
    warnings: [], restUntil: 0, rampFrom: now, rampAfterRest: false, hold: {},
    // Who does each kind of gesture (see `MODES`): what the person decided, or the defaults.
    modes: {},
  };
}

/**
 * Who makes a gesture. `agent`: the program, inside the budgets. `ask`: the program, once the person said yes to
 * this very one. `hand`: the person makes it on the network themselves; the agent prepares it and writes it down.
 * Looking and inviting are an agent's work; words that carry the person's name are theirs to send, unless they
 * decide otherwise.
 */
export const MODES = { invite: 'agent', withdraw: 'agent', visit: 'agent', read: 'agent', search: 'agent', like: 'agent', follow: 'agent', message: 'hand', comment: 'hand', post: 'hand' };

/**
 * One entry per network: its gestures and their limits, what a day may hold in all, who does what by default, the
 * slow starts, the days it is worked on, and the kinds never made twice towards the same person or post (`once`).
 * A ledger names its network (`net`); one written before networks had names is LinkedIn's.
 */
export const NETWORKS = {
  linkedin: { rules: RULES, total: TOTAL, modes: MODES, ramped: RAMPED, afterRest: AFTER_REST, days: [1, 2, 3, 4, 5], once: ['invite'], skip: { invite: 0.1 }, light: 'visit' },
  // X, in a browser. Its rules forbid driving its website by name (automation rules, developer guidelines: permanent
  // suspension), it models the timing of an account's actions to find bots, and nobody measured a pace that is safe:
  // these numbers are caution, far under what X publishes for an account (50 posts and 200 replies a day when it
  // is not verified — help page read on 2026-11-10). There is no like, repost, follow or direct message here, and
  // none is to be added: X forbids automating them outright, and they are a person's own gestures.
  x: {
    rules: {
      // A post of the account's own. Several in a row cost reach anyway (X's ranking code decays them).
      post:   { hard: { day: 4, week: 20 },   base: { day: 1, week: 5 },    gap: [2700, 10800], sitting: [1, 1] },
      // A reply, only to someone who wrote to the account first, once per message received.
      reply:  { hard: { day: 12, week: 60 },  base: { day: 5, week: 25 },   gap: [180, 900],    sitting: [1, 3] },
      // Opening somebody's profile.
      visit:  { hard: { day: 40, week: 200 }, base: { day: 20, week: 100 }, gap: [20, 90],      sitting: [3, 8] },
      // Opening another page: the mentions, a post and the replies under it.
      read:   { hard: { day: 80, week: 400 }, base: { day: 40, week: 200 }, gap: [10, 50],      sitting: [5, 12] },
      search: { hard: { day: 12, week: 50 },  base: { day: 5, week: 25 },   gap: [60, 240],     sitting: [1, 3] },
    },
    total: { hard: 120, base: 60 },
    modes: { post: 'hand', reply: 'hand', visit: 'agent', read: 'agent', search: 'agent' },
    ramped: { post: { from: 1, step: 1 }, reply: { from: 2, step: 1 }, visit: { from: 8, step: 3 }, search: { from: 2, step: 1 } },
    afterRest: { post: { from: 1, step: 1 }, reply: { from: 1, step: 1 }, visit: { from: 4, step: 2 }, search: { from: 1, step: 1 } },
    days: [1, 2, 3, 4, 5], once: ['reply'], skip: {}, light: 'read',
  },
};
const of = s => NETWORKS[s?.net] ?? NETWORKS.linkedin;
export const kindsOf = s => Object.keys(of(s).rules);
export const modeOf = (s, kind) => s.modes?.[kind] ?? of(s).modes[kind] ?? 'hand';

/** The account's own hand: how fast it types (ms a key), the same in every sitting. */
export function persona(s) {
  const r = seeded(`${s.seed}|hand`);
  return { typing: Math.round(195 + r() * 105) };
}

// ── Time in the account's own zone ──

export function local(t, tz) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz || undefined, hourCycle: 'h23', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(t)).map(p => [p.type, p.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), hour: Number(parts.hour) + Number(parts.minute) / 60 };
}

const hhmm = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

/** Today's own window inside the working hours: it opens a little later and closes a little earlier, never the same. */
export function window(s, date) {
  const r = seeded(`${s.seed}|${date}|hours`);
  const [from, to] = s.hours;
  const span = Math.max(1, to - from);
  return { from: from + r() * Math.min(0.9, span * 0.1), to: to - r() * Math.min(1, span * 0.12) };
}

// ── Budgets ──

const workdaysSince = (s, from, now) => {
  let n = 0;
  for (let t = from; t <= now && n < 60; t += DAY) if (s.days.includes(local(t, s.tz).dow)) n++;
  return Math.max(0, n - 1);
};

/** What a kind may reach on a full day, after the person's setting and the ramp. */
export function ceiling(s, kind, now) {
  const rule = of(s).rules[kind];
  const set = s.caps?.[kind] ?? {};
  let day = Math.min(rule.hard.day, set.day ?? rule.base.day);
  const week = Math.min(rule.hard.week, set.week ?? rule.base.week);
  const ramp = (s.rampAfterRest ? of(s).afterRest : of(s).ramped)[kind];
  if (ramp) day = Math.min(day, ramp.from + ramp.step * workdaysSince(s, s.rampFrom, now));
  return { day, week };
}

/**
 * Today's budget for a kind: a share of the ceiling drawn for this day and this kind — the same whenever it is
 * asked on that day. About one day in seven is a light one; about one in ten has no invitation at all.
 */
export function budget(s, kind, now) {
  const { date } = local(now, s.tz);
  const top = ceiling(s, kind, now);
  const day = seeded(`${s.seed}|${date}`);
  const light = day() < 0.15;
  const r = seeded(`${s.seed}|${date}|${kind}`);
  let share = light ? 0.15 + r() * 0.25 : 0.55 + r() * 0.45;
  // Some kinds are skipped on a day now and then (LinkedIn: about one day in ten has no invitation at all).
  const skip = of(s).skip?.[kind];
  if (skip && seeded(`${s.seed}|${date}|no${kind}`)() < skip) share = 0;
  return { day: Math.max(share > 0 ? 1 : 0, Math.floor(top.day * share)), week: top.week, light };
}

export const count = (s, kind, since, until = Infinity) => s.actions.filter(a => (kind === null || a.k === kind) && a.t >= since && a.t < until).length;

const startOfDay = (s, now) => {
  // The account's local midnight, found by stepping back: good to the minute, whatever the zone.
  const { hour } = local(now, s.tz);
  return now - Math.round(hour * 3_600_000) - (now % MIN);
};

// ── May this gesture be made now? ──

/**
 * { ok: true } or { ok: false, code, say, wait_s?, until? }.
 * Codes: rest · day_off · outside_hours · week_cap · day_cap · total_cap · already · break · sitting_cap · too_soon.
 * `too_soon` with a short `wait_s` is the only one a program simply waits out; the others end the sitting.
 */
export function gate(s, kind, now, id = null) {
  if (!of(s).rules[kind]) return { ok: false, code: 'unknown', say: `"${kind}" is not a gesture this program knows.` };
  if (s.restUntil > now) {
    return { ok: false, code: 'rest', until: s.restUntil, say: `The account is resting until ${new Date(s.restUntil).toISOString().slice(0, 10)} after a warning from the network: nothing is done on it before, by program or by hand. Tell the person; work on other sources meanwhile.` };
  }
  const here = local(now, s.tz);
  if (!s.days.includes(here.dow)) return { ok: false, code: 'day_off', say: 'Not a working day for this account: nothing today.' };
  // Now and then a whole working day goes by without the account doing anything, as for anybody.
  if (seeded(`${s.seed}|${here.date}|off`)() < 0.06) return { ok: false, code: 'day_off', say: 'A day off for this account (drawn for today, about one working day in sixteen): nothing today.' };
  if ((s.hold?.[kind] ?? 0) > now) return { ok: false, code: 'hold', until: s.hold[kind], say: `The network refused this gesture (${kind}) and said why: none before ${new Date(s.hold[kind]).toISOString().slice(0, 10)}. Other work goes on.` };
  const win = window(s, here.date);
  if (here.hour < win.from || here.hour >= win.to) {
    return { ok: false, code: 'outside_hours', say: `Outside today's hours for this account (${hhmm(win.from)}–${hhmm(win.to)}${s.tz ? `, ${s.tz}` : ''}): come back inside them.` };
  }
  if (id && kind === 'invite' && s.invited?.[id]) return { ok: false, code: 'already', say: `This person was already invited on ${new Date(s.invited[id]).toISOString().slice(0, 10)}: never twice.` };
  if (id && kind !== 'invite' && of(s).once.includes(kind) && s.done?.[`${kind}:${id}`]) return { ok: false, code: 'already', say: `Already done (${kind}) on ${new Date(s.done[`${kind}:${id}`]).toISOString().slice(0, 10)}: never twice.` };
  const b = budget(s, kind, now);
  const day0 = startOfDay(s, now);
  if (count(s, kind, now - 7 * DAY) >= b.week) return { ok: false, code: 'week_cap', say: `The week's ${b.week} (${kind}) are used: the next one when the oldest is seven days old.` };
  const usedToday = count(s, kind, day0);
  if (usedToday >= b.day) return { ok: false, code: 'day_cap', say: `Today's budget for this gesture is used (${usedToday} of ${b.day}${b.light ? ', a light day' : ''}): no more today.` };
  const total = Math.min(of(s).total.hard, s.caps?.total ?? of(s).total.base);
  if (count(s, null, day0) >= total) return { ok: false, code: 'total_cap', say: `${total} gestures today, all kinds together: no more today.` };
  if (s.breakUntil > now) return { ok: false, code: 'break', until: s.breakUntil, wait_s: Math.ceil((s.breakUntil - now) / 1000), say: `This sitting is over. The next one not before ${hhmm(local(s.breakUntil, s.tz).hour)}: end this round, or work elsewhere than on the network until then.` };
  const sit = s.sitting && now - s.sitting.last < SITTING.idle ? s.sitting : null;
  if (sit) {
    if (sit.n >= sit.max || (sit.byKind[kind] ?? 0) >= (sit.maxByKind[kind] ?? Infinity)) {
      return { ok: false, code: 'sitting_cap', say: `Enough of this for one sitting (${sit.byKind[kind] ?? 0} of this kind, ${sit.n} in all): stop here, the next sitting comes after a real break.` };
    }
  } else if (sittingsToday(s, day0, now) >= SITTING.aDay) {
    return { ok: false, code: 'day_cap', say: `${SITTING.aDay} sittings today already: no more today.` };
  }
  const next = Math.max(s.next?.any ?? 0, s.next?.[kind] ?? 0);
  if (next > now) return { ok: false, code: 'too_soon', wait_s: Math.ceil((next - now) / 1000), say: `Too soon after the last gesture: ${Math.ceil((next - now) / 1000)} s more.` };
  return { ok: true, left_today: b.day - usedToday, left_week: b.week - count(s, kind, now - 7 * DAY) };
}

/**
 * How much the sitting that starts now may hold, in all and per kind: drawn for this account, this day and this
 * sitting of the day — the same if it is asked twice, different from the sitting before and from yesterday's.
 */
export function sittingPlan(s, now) {
  const r = seeded(`${s.seed}|${local(now, s.tz).date}|sitting|${sittingsToday(s, startOfDay(s, now), now)}`);
  const draw = ([a, b]) => Math.round(a + r() * (b - a));
  return { max: draw(SITTING.size), maxByKind: Object.fromEntries(kindsOf(s).map(k => [k, draw(of(s).rules[k].sitting)])) };
}

function sittingsToday(s, day0, now) {
  const ts = s.actions.filter(a => a.t >= day0 && a.t <= now).map(a => a.t).sort((a, b) => a - b);
  let n = 0, last = -Infinity;
  for (const t of ts) { if (t - last >= SITTING.idle) n++; last = t; }
  return n;
}

// ── Writing a gesture down ──

/**
 * A gesture was made (`by`: "program" or "hand" — what the agent did with its own tool, or the person on the
 * site, counts the same). Draws the wait before the next one and, at the end of a sitting, the break.
 */
export function record(s, kind, now, { id = null, by = 'program', note = null } = {}) {
  const rule = of(s).rules[kind];
  if (!rule) return s;
  // The sitting this gesture belongs to — drawn before the gesture is written, so the first sitting of a day is
  // the one `sittingPlan` announces for that day.
  const live = s.sitting && now - s.sitting.last < SITTING.idle ? s.sitting : null;
  const sit = live ?? { start: now, n: 0, byKind: {}, ...sittingPlan(s, now) };
  s.actions.push({ t: now, k: kind, ...(id ? { id } : {}), ...(by !== 'program' ? { by } : {}), ...(note ? { note: String(note).slice(0, 120) } : {}) });
  if (kind === 'invite' && id) (s.invited ??= {})[id] = now;
  if (kind !== 'invite' && id && of(s).once.includes(kind)) (s.done ??= {})[`${kind}:${id}`] = now;
  if (kind === 'withdraw' && id && s.invited) s.invited[id] = s.invited[id] ?? now; // withdrawn: still never invited twice
  sit.n++; sit.byKind[kind] = (sit.byKind[kind] ?? 0) + 1; sit.last = now;
  s.sitting = sit;
  s.next ??= {};
  s.next[kind] = now + humanMs(rule.gap[0] * 1000, rule.gap[1] * 1000);
  // Whatever comes next waits a little too: two gestures of different kinds are not made in the same second.
  s.next.any = now + humanMs(8_000, 45_000);
  if (sit.n >= sit.max) s.breakUntil = now + humanMs(SITTING.break[0] * MIN, SITTING.break[1] * MIN);
  prune(s, now);
  return s;
}

/** The network warned the account (a captcha, "unusual activity", a restriction, a limit reached): rest, then a slow ramp. */
export function warn(s, now, text, restDays = null) {
  const recent = s.warnings.filter(w => now - w.t < 90 * DAY && !w.hold).length;
  const days = restDays ?? REST_DAYS[Math.min(recent, REST_DAYS.length - 1)];
  s.warnings.push({ t: now, text: String(text ?? '').slice(0, 300), rest_days: days });
  s.restUntil = Math.max(s.restUntil ?? 0, now + days * DAY);
  s.rampFrom = s.restUntil;
  s.rampAfterRest = true;
  s.sitting = null;
  s.breakUntil = 0;
  return { days, until: s.restUntil };
}

/** The network refused one kind of gesture (the weekly invitation limit…): that kind waits, the rest goes on. */
export function hold(s, kind, now, days, text) {
  (s.hold ??= {})[kind] = Math.max(s.hold[kind] ?? 0, now + days * DAY);
  s.warnings.push({ t: now, text: String(text ?? '').slice(0, 300), hold: kind, rest_days: days });
  return { until: s.hold[kind] };
}

function prune(s, now) {
  if (s.actions.length > 4000 || (s.actions[0] && now - s.actions[0].t > 40 * DAY)) s.actions = s.actions.filter(a => now - a.t <= 35 * DAY).slice(-4000);
  for (const [id, t] of Object.entries(s.invited ?? {})) if (now - t > 365 * DAY) delete s.invited[id];
  for (const [id, t] of Object.entries(s.done ?? {})) if (now - t > 365 * DAY) delete s.done[id];
  if (s.warnings.length > 20) s.warnings = s.warnings.slice(-20);
}

/** A person's settings: budgets inside the ceilings, hours, days, zone. Returns what was refused, in words. */
export function configure(s, opts) {
  const said = [];
  const { rules, total: TOP } = of(s);
  for (const kind of kindsOf(s)) {
    for (const span of ['day', 'week']) {
      const v = opts[`${kind}_${span}`];
      if (v === undefined) continue;
      const n = Math.floor(Number(v));
      if (!Number.isFinite(n) || n < 0) { said.push(`${kind} per ${span}: not a number`); continue; }
      const top = rules[kind].hard[span];
      (s.caps[kind] ??= {})[span] = Math.min(n, top);
      if (n > top) said.push(`${kind} per ${span}: ${n} asked, ${top} kept (the ceiling: above it the account is at risk whatever the care)`);
    }
  }
  if (opts.total !== undefined) { const n = Math.floor(Number(opts.total)); if (Number.isFinite(n) && n >= 0) { s.caps.total = Math.min(n, TOP.hard); if (n > TOP.hard) said.push(`total per day: ${n} asked, ${TOP.hard} kept`); } }
  if (opts.hours) {
    const m = /^(\d{1,2})(?::(\d{2}))?\s*-\s*(\d{1,2})(?::(\d{2}))?$/.exec(String(opts.hours));
    const from = m ? Number(m[1]) + Number(m[2] ?? 0) / 60 : NaN, to = m ? Number(m[3]) + Number(m[4] ?? 0) / 60 : NaN;
    if (m && from >= 6 && to <= 21 && to - from >= 2) s.hours = [from, to]; else said.push('hours: give them as 8:30-18:30, inside 6:00–21:00 (nobody works the network at night)');
  }
  if (opts.days) {
    const names = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
    const list = String(opts.days).toLowerCase().split(/[,\s]+/).map(d => names[d.slice(0, 3)]).filter(d => d !== undefined);
    if (list.length) s.days = [...new Set(list)].sort(); else said.push('days: give them as mon,tue,wed,thu,fri');
  }
  for (const kind of kindsOf(s)) {
    const v = opts[kind];
    if (v === undefined) continue;
    if (['agent', 'ask', 'hand'].includes(String(v))) (s.modes ??= {})[kind] = String(v);
    else said.push(`${kind}: say who does it — agent (the program, inside the budgets), ask (the program, after the person's yes to each one) or hand (the person, on the network)`);
  }
  if (opts.tz) { try { new Intl.DateTimeFormat('en-GB', { timeZone: String(opts.tz) }); s.tz = String(opts.tz); } catch { said.push(`time zone "${opts.tz}" is not one (Europe/Paris, America/New_York…)`); } }
  return said;
}

/** Where things stand, for the agent and for the person: budgets, what is left, when the next gesture may come. */
export function status(s, now) {
  const here = local(now, s.tz);
  const win = window(s, here.date);
  const day0 = startOfDay(s, now);
  const kinds = {};
  for (const kind of kindsOf(s)) {
    const b = budget(s, kind, now);
    const g = gate(s, kind, now);
    kinds[kind] = { today: count(s, kind, day0), today_budget: b.day, week: count(s, kind, now - 7 * DAY), week_budget: b.week, now: g.ok ? 'yes' : g.code, ...(g.wait_s ? { wait_s: g.wait_s } : {}) };
  }
  const last = s.warnings[s.warnings.length - 1];
  return {
    account_time: `${here.date} ${hhmm(here.hour)}${s.tz ? ` ${s.tz}` : ''}`,
    hours_today: s.days.includes(here.dow) ? `${hhmm(win.from)}–${hhmm(win.to)}` : 'none (not a working day)',
    resting: s.restUntil > now ? { until: new Date(s.restUntil).toISOString().slice(0, 10), why: last?.text ?? '' } : null,
    ramping: Object.fromEntries(Object.keys(of(s).ramped).map(k => [k, ceiling(s, k, now).day]).filter(([k, v]) => v < Math.min(of(s).rules[k].hard.day, s.caps?.[k]?.day ?? of(s).rules[k].base.day))),
    light_day: budget(s, of(s).light, now).light,
    gestures_today: count(s, null, day0),
    sitting: s.sitting && now - s.sitting.last < SITTING.idle ? { done: s.sitting.n, of: s.sitting.max } : null,
    next_sitting_not_before: s.breakUntil > now ? hhmm(local(s.breakUntil, s.tz).hour) : null,
    kinds,
    who_does_what: Object.fromEntries(kindsOf(s).map(k => [k, modeOf(s, k)])),
    warnings: s.warnings.slice(-3).map(w => ({ on: new Date(w.t).toISOString().slice(0, 10), text: w.text, rest_days: w.rest_days, ...(w.hold ? { only: w.hold } : {}) })),
  };
}
