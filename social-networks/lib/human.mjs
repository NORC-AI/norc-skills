// Gestures the way a person makes them: a pointer that travels, keys pressed one by one, a page read before it
// is acted on, and pauses that are never twice the same. Nothing here hides what the browser is; it only keeps
// a program from doing in four minutes, at machine rhythm, what a person spreads over a morning.
//
// Every wait is drawn again each time (no fixed delay anywhere), from a skewed curve: most waits are short, a
// few are long, as when somebody stops to read or answers the phone.

/** A rehearsal runs the same gestures in less time: every wait is multiplied by this (1 in real work, never changed there). */
let tempo = 1;
export function setTempo(f) { tempo = f; }
export const sleep = ms => new Promise(r => setTimeout(r, Math.max(0, ms * tempo)));
export const rand = (min, max) => min + Math.random() * (max - min);
export const randInt = (min, max) => Math.floor(rand(min, max + 1));
export const chance = p => Math.random() < p;
export const pickOne = list => list[Math.floor(Math.random() * list.length)];

function gauss() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** A human wait between min and max (ms): log-normal, its middle nearer `min`, with a long tail cut at `max`. */
export function humanMs(min, max) {
  if (max <= min) return min;
  const median = min + (max - min) * 0.32;
  const v = Math.exp(Math.log(median) + 0.45 * gauss());
  return Math.round(Math.min(max, Math.max(min, v)));
}

export const pause = (min, max) => sleep(humanMs(min, max));

/** The same draw for the same key (a day, an agent): a day's budget must not change when it is asked twice. */
export function seeded(key) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6D2B79F5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── The pointer ──

const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Move the pointer to a point along a curve, slower at both ends, never in a straight machine line. */
export async function moveTo(tab, x, y) {
  const from = tab.pointer;
  const dx = x - from.x, dy = y - from.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 2) return;
  const steps = Math.min(48, Math.max(6, Math.round(dist / rand(16, 30))));
  // Two control points off the straight line, on the same side most of the time.
  const nx = -dy / dist, ny = dx / dist;
  const side = chance(0.5) ? 1 : -1;
  const bend1 = side * rand(0.04, 0.22) * dist, bend2 = (chance(0.8) ? side : -side) * rand(0.02, 0.16) * dist;
  const c1 = { x: from.x + dx * rand(0.2, 0.4) + nx * bend1, y: from.y + dy * rand(0.2, 0.4) + ny * bend1 };
  const c2 = { x: from.x + dx * rand(0.6, 0.85) + nx * bend2, y: from.y + dy * rand(0.6, 0.85) + ny * bend2 };
  for (let i = 1; i <= steps; i++) {
    const t = ease(i / steps), u = 1 - t;
    const px = u * u * u * from.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * x + (i < steps ? rand(-0.8, 0.8) : 0);
    const py = u * u * u * from.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * y + (i < steps ? rand(-0.8, 0.8) : 0);
    await tab.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(px * 10) / 10, y: Math.round(py * 10) / 10, button: 'none', buttons: 0, pointerType: 'mouse' });
    await sleep(rand(5, 16) + (i < 3 || i > steps - 3 ? rand(4, 14) : 0));
  }
  tab.pointer = { x, y };
}

/** Bring an element into view the way reading does (not always dead centre), and give its box on the screen. */
export async function reveal(tab, handle) {
  const before = await tab.call(handle, function () {
    const r = this.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, h: innerHeight };
  });
  if (!before) return null;
  if (before.top < 70 || before.bottom > before.h - 70) {
    // Wheel towards it in a few strokes, as far as needed, then let the page do the last adjustment.
    const want = before.top - before.h * rand(0.3, 0.55);
    await wheel(tab, want);
    await tab.call(handle, function (block) { const r = this.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 60) this.scrollIntoView({ block, behavior: 'instant' }); }, pickOne(['center', 'center', 'nearest']));
    await pause(250, 900);
  }
  return tab.call(handle, function () {
    const r = this.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
}

/** Wheel by about `dy` pixels (down when positive) in strokes of uneven size, with the small stops of reading. */
export async function wheel(tab, dy) {
  let left = Math.abs(dy);
  const dir = dy < 0 ? -1 : 1;
  const at = { x: tab.pointer.x, y: tab.pointer.y };
  while (left > 4) {
    const stroke = Math.min(left, rand(70, 190));
    await tab.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: at.x, y: at.y, deltaX: 0, deltaY: dir * stroke, pointerType: 'mouse' });
    left -= stroke;
    await sleep(rand(28, 90));
    if (chance(0.12)) await pause(350, 1600);
  }
}

/**
 * Click an element: travel to a point inside it (never its exact middle), rest on it, press and let go. Before
 * pressing, the element under the pointer must be the one aimed at (or inside it): a layer that came over the
 * page — a dialog, a banner — is reported instead of clicked through.
 */
export async function click(tab, handle, { hover = [140, 560] } = {}) {
  let box = await reveal(tab, handle);
  if (!box || box.w < 2 || box.h < 2) return { ok: false, why: 'not on screen' };
  const fx = rand(0.24, 0.76), fy = rand(0.28, 0.72);
  let x = box.x + box.w * fx, y = box.y + box.h * fy;
  // A long way to go: people overshoot a little and come back.
  if (Math.hypot(x - tab.pointer.x, y - tab.pointer.y) > 220 && chance(0.6)) {
    await moveTo(tab, x + rand(-18, 18) + (x > tab.pointer.x ? rand(6, 22) : -rand(6, 22)), y + rand(-10, 10));
    await sleep(rand(60, 180));
  }
  await moveTo(tab, x, y);
  // The page may have moved while the pointer travelled: measure again and follow, never press where it was.
  const again = await tab.call(handle, function () { const r = this.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  if (!again || again.w < 2) return { ok: false, why: 'it went away' };
  if (Math.abs(again.x - box.x) > 2 || Math.abs(again.y - box.y) > 2) { box = again; x = box.x + box.w * fx; y = box.y + box.h * fy; await moveTo(tab, x, y); }
  await pause(hover[0], hover[1]);
  // What is really under the pointer — through shadow roots: LinkedIn draws its dialogs and its chat in one, and
  // from outside the page only shows the root's host there.
  const hit = await tab.call(handle, function (px, py) {
    let top = document.elementFromPoint(px, py);
    while (top && top.shadowRoot) { const inner = top.shadowRoot.elementFromPoint(px, py); if (!inner || inner === top) break; top = inner; }
    const up = n => n.parentNode || n.host || null;
    for (let n = top; n; n = up(n)) if (n === this) return true; // the element itself, or something inside it
    for (let n = this; n; n = up(n)) if (n === top) return true; // a wrapper of it that takes the press
    return false;
  }, x, y);
  if (!hit) return { ok: false, why: 'something covers it' };
  await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1, pointerType: 'mouse' });
  await sleep(rand(48, 130));
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1, pointerType: 'mouse' });
  return { ok: true };
}

// ── The keyboard ──

const CODES = { ' ': ['Space', 32], '\n': ['Enter', 13] };
function keyOf(ch) {
  if (CODES[ch]) return { code: CODES[ch][0], vk: CODES[ch][1] };
  if (/^[a-z]$/i.test(ch)) return { code: `Key${ch.toUpperCase()}`, vk: ch.toUpperCase().charCodeAt(0) };
  if (/^[0-9]$/.test(ch)) return { code: `Digit${ch}`, vk: ch.charCodeAt(0) };
  return { code: '', vk: 0 };
}

async function key(tab, { key: k, code, vk, text, modifiers = 0 }) {
  await tab.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers, ...(text ? { text, unmodifiedText: text } : {}) });
  await sleep(rand(28, 95));
  await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers });
}

export const press = (tab, name) => key(tab, { Escape: { key: 'Escape', code: 'Escape', vk: 27 }, Tab: { key: 'Tab', code: 'Tab', vk: 9 }, Backspace: { key: 'Backspace', code: 'Backspace', vk: 8 } }[name]);

/**
 * Type a text into the focused field, key by key: a rhythm that changes with the letters, a breath after a
 * comma or a full stop, a longer one now and then (the time to think of the next words). A line break is typed
 * Shift+Enter — in a message box, Enter alone may send. Returns nothing: read the field back to check it.
 */
export async function type(tab, text, { speed = null } = {}) {
  const chars = Array.from(text.replace(/\r\n?/g, '\n'));
  // A person writing their own words types 40 to 60 words a minute: about 200 to 300 ms a key. Faster than
  // that is a paste or a machine. `speed` (ms a key) is the account's own, the same from one sitting to the next.
  const base = speed ?? rand(195, 300);
  await sleep(rand(700, 2400)); // the time to think of the first words
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === '\n') await key(tab, { key: 'Enter', code: 'Enter', vk: 13, text: '\r', modifiers: 8 });
    else { const k = keyOf(ch); await key(tab, { key: ch, code: k.code, vk: k.vk, text: ch, modifiers: /^[A-Z]$/.test(ch) ? 8 : 0 }); }
    let wait = base * rand(0.5, 1.5) - 60;
    if (/[.!?…]/.test(ch)) wait = base * rand(2.2, 4.2);
    else if (/[,;:]/.test(ch)) wait = base * rand(1.4, 2.3);
    else if (ch === ' ') wait = base * rand(0.9, 1.7);
    else if (ch === '\n') wait = base * rand(2.5, 5);
    if (chance(0.012)) wait += rand(600, 2400);
    await sleep(Math.max(35, wait));
  }
}

/** Empty the focused field the way a person does: select everything, delete. */
export async function clearField(tab) {
  // Cmd+A on a Mac, Ctrl+A elsewhere. A Mac only selects on a synthetic key when the editing command is named.
  const mac = await tab.eval(() => /Mac/i.test(navigator.platform));
  const k = { key: 'a', code: 'KeyA', windowsVirtualKeyCode: 65, nativeVirtualKeyCode: 65, modifiers: mac ? 4 : 2 };
  await tab.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...k, ...(mac ? { commands: ['selectAll'] } : {}) });
  await sleep(rand(40, 110));
  await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', ...k });
  await sleep(rand(120, 380));
  await press(tab, 'Backspace');
  await sleep(rand(150, 420));
}

// ── Reading ──

/**
 * Read a page before doing anything on it: wheel down through part of it in a few passes, stop, sometimes come
 * back up. `depth` is how much of the page (0–1) a reader of this kind goes through; the time spent follows the
 * amount of text met on the way, within `ms`.
 */
export async function read(tab, { depth = [0.25, 0.7], ms = [4000, 16000] } = {}) {
  // Park the pointer somewhere in the reading column first: the wheel scrolls what is under it.
  const view = await tab.eval(() => ({ w: innerWidth, h: innerHeight }));
  if (!view) return;
  await moveTo(tab, view.w * rand(0.3, 0.55), view.h * rand(0.3, 0.65));
  const page = await tab.eval((x, y) => { const s = __h.scroller(x, y); return { h: s.scrollHeight, v: s.clientHeight || innerHeight, y: s.scrollTop }; }, tab.pointer.x, tab.pointer.y);
  if (!page) return;
  const total = Math.max(0, page.h - page.v - page.y);
  const target = Math.min(total, total * rand(depth[0], depth[1]));
  const budget = humanMs(ms[0], ms[1]);
  const start = Date.now();
  let done = 0;
  while (done < target && (Date.now() - start) < budget * tempo) {
    const step = Math.min(target - done, rand(180, 760));
    await wheel(tab, step);
    done += step;
    await pause(500, 2400);
    if (chance(0.14) && done > 300) { const back = rand(80, 260); await wheel(tab, -back); done -= back; await pause(400, 1400); }
  }
  const left = budget - (Date.now() - start) / tempo;
  if (left > 300) await sleep(Math.min(left, rand(300, 2500)));
}

/** Back near the top, as before leaving a page or looking for the buttons under a name. */
export async function toTop(tab) {
  const y = await tab.eval((px, py) => __h.scroller(px, py).scrollTop, tab.pointer.x, tab.pointer.y);
  if (y > 40) { await wheel(tab, -y - rand(20, 120)); await pause(300, 900); }
}

/** Between two gestures a person does small things for nothing: the pointer drifts, the page moves a little. */
export async function idle(tab, ms = [1200, 6000]) {
  const until = Date.now() + humanMs(ms[0], ms[1]) * tempo;
  while (Date.now() < until) {
    const what = Math.random();
    if (what < 0.4) { const v = await tab.eval(() => ({ w: innerWidth, h: innerHeight })); if (v) await moveTo(tab, v.w * rand(0.15, 0.8), v.h * rand(0.15, 0.85)); }
    else if (what < 0.6) await wheel(tab, rand(-160, 260));
    await pause(400, 1800);
  }
}
