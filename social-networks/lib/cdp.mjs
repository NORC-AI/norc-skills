// A small Chrome DevTools Protocol client. Node builtins only: no package to install.
//
// It speaks to the browser NORC lends the run's programs (the "script door": lib/door.mjs), or to any
// Chrome started with a debugging port for a rehearsal. The door wants `Authorization: Bearer <key>` and no
// `Origin` header, which the WebSocket of Node itself cannot send: hence this client over `node:http`.
//
// Only what a person does is used: open a tab, go to an address, look at the page, move the pointer, press
// keys. The door refuses the rest anyway (cookies, browser settings).
import http from 'node:http';
import https from 'node:https';
import { createHash, randomBytes } from 'node:crypto';

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

/** A WebSocket client end (RFC 6455): text frames in and out, ping answered, close. */
class Socket {
  constructor(socket, head) {
    this.socket = socket;
    this.buf = head && head.length ? head : Buffer.alloc(0);
    this.parts = [];
    this.onText = () => {};
    this.onClose = () => {};
    this.closed = false;
    socket.on('data', d => { this.buf = this.buf.length ? Buffer.concat([this.buf, d]) : d; this.read(); });
    const end = () => { if (!this.closed) { this.closed = true; this.onClose(); } };
    socket.on('close', end); socket.on('end', end); socket.on('error', end);
    if (this.buf.length) queueMicrotask(() => this.read());
  }

  read() {
    for (;;) {
      if (this.buf.length < 2) return;
      const b0 = this.buf[0], b1 = this.buf[1];
      let len = b1 & 0x7f, off = 2;
      if (len === 126) { if (this.buf.length < 4) return; len = this.buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (this.buf.length < 10) return; len = Number(this.buf.readBigUInt64BE(2)); off = 10; }
      const masked = (b1 & 0x80) !== 0;
      if (masked) off += 4;
      if (this.buf.length < off + len) return;
      let payload = this.buf.subarray(off, off + len);
      if (masked) { const m = this.buf.subarray(off - 4, off); payload = Buffer.from(payload.map((v, i) => v ^ m[i % 4])); }
      this.buf = this.buf.subarray(off + len);
      const op = b0 & 0x0f, fin = (b0 & 0x80) !== 0;
      if (op === 0x8) { this.close(); return; }
      if (op === 0x9) { this.frame(0xA, payload); continue; }
      if (op === 0xA) continue;
      if (op === 0x1 || op === 0x0) {
        this.parts.push(Buffer.from(payload));
        if (fin) { const text = Buffer.concat(this.parts).toString('utf8'); this.parts = []; this.onText(text); }
      }
    }
  }

  frame(op, payload) {
    if (this.closed) return;
    const len = payload.length;
    const head = len < 126 ? Buffer.alloc(2) : len < 65536 ? Buffer.alloc(4) : Buffer.alloc(10);
    head[0] = 0x80 | op;
    if (len < 126) head[1] = 0x80 | len;
    else if (len < 65536) { head[1] = 0x80 | 126; head.writeUInt16BE(len, 2); }
    else { head[1] = 0x80 | 127; head.writeBigUInt64BE(BigInt(len), 2); }
    const mask = randomBytes(4);
    const body = Buffer.alloc(len);
    for (let i = 0; i < len; i++) body[i] = payload[i] ^ mask[i % 4];
    try { this.socket.write(Buffer.concat([head, mask, body])); } catch { /* gone */ }
  }

  send(text) { this.frame(0x1, Buffer.from(text, 'utf8')); }

  close() {
    if (this.closed) return;
    this.frame(0x8, Buffer.alloc(0));
    this.closed = true;
    try { this.socket.end(); } catch { /* gone */ }
    this.onClose();
  }
}

function dial(endpoint, key, timeoutMs) {
  const u = new URL(endpoint);
  const secure = u.protocol === 'wss:' || u.protocol === 'https:';
  const wsKey = randomBytes(16).toString('base64');
  return new Promise((resolve, reject) => {
    const req = (secure ? https : http).request({
      host: u.hostname, port: u.port || (secure ? 443 : 80), path: `${u.pathname}${u.search}`,
      headers: {
        Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Key': wsKey, 'Sec-WebSocket-Version': '13',
        ...(key ? { Authorization: `Bearer ${key}` } : {}),
      },
    });
    const timer = setTimeout(() => { req.destroy(new Error(`the browser did not answer within ${Math.round(timeoutMs / 1000)} s`)); }, timeoutMs);
    req.on('upgrade', (res, socket, head) => {
      clearTimeout(timer);
      const want = createHash('sha1').update(wsKey + GUID).digest('base64');
      if (res.headers['sec-websocket-accept'] !== want) { socket.destroy(); reject(new Error('the browser answered something that is not a WebSocket')); return; }
      resolve(new Socket(socket, head));
    });
    req.on('response', res => { clearTimeout(timer); res.resume(); reject(new Error(res.statusCode === 401 ? 'the browser refused the key (the run that gave it has ended?)' : `the browser answered ${res.statusCode}`)); });
    req.on('error', err => { clearTimeout(timer); reject(err); });
    req.end();
  });
}

export class CdpError extends Error {
  constructor(method, message) { super(`${method}: ${message}`); this.method = method; this.name = 'CdpError'; }
}

/** One connection to the browser. `send` on the browser itself, or on a tab's session. */
export class Cdp {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Set();
    this.closed = false;
    socket.onText = text => {
      let m;
      try { m = JSON.parse(text); } catch { return; }
      if (typeof m.id === 'number') {
        const p = this.pending.get(m.id);
        if (!p) return;
        this.pending.delete(m.id);
        clearTimeout(p.timer);
        if (m.error) p.reject(new CdpError(p.method, m.error.message ?? 'refused')); else p.resolve(m.result ?? {});
        return;
      }
      if (m.method) for (const l of this.listeners) { try { l(m.method, m.params ?? {}, m.sessionId); } catch { /* a listener's own problem */ } }
    };
    socket.onClose = () => {
      this.closed = true;
      for (const p of this.pending.values()) { clearTimeout(p.timer); p.reject(new CdpError(p.method, 'the browser connection closed')); }
      this.pending.clear();
    };
  }

  send(method, params = {}, sessionId, timeoutMs = 30_000) {
    if (this.closed) return Promise.reject(new CdpError(method, 'the browser connection closed'));
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new CdpError(method, `no answer within ${Math.round(timeoutMs / 1000)} s`)); }, timeoutMs);
      this.pending.set(id, { resolve, reject, method, timer });
      this.socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  }

  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }

  close() { this.socket.close(); }
}

/** Connect to a browser's DevTools endpoint (`ws://…/devtools/browser/…`), with the door's key when there is one. */
export async function connect({ endpoint, key = null, timeoutMs = 20_000 }) {
  return new Cdp(await dial(endpoint, key, timeoutMs));
}

/** For a rehearsal against a Chrome started with `--remote-debugging-port`: its browser endpoint. */
export function browserEndpoint(httpBase) {
  return new Promise((resolve, reject) => {
    http.get(`${httpBase.replace(/\/$/, '')}/json/version`, res => {
      let body = '';
      res.on('data', d => { body += d; });
      res.on('end', () => { try { resolve(JSON.parse(body).webSocketDebuggerUrl); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

/** Helpers defined once in the tab's private script world (never in the page's own). Page text they return is data. */
export const PRELUDE = `(() => {
  const h = {};
  h.visible = el => {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05;
  };
  h.onScreen = el => { if (!h.visible(el)) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  h.text = el => (el ? (el.innerText || el.textContent || '') : '').replace(/\\s+/g, ' ').trim();
  h.label = el => ((el && (el.getAttribute('aria-label') || '')) || h.text(el)).replace(/\\s+/g, ' ').trim();
  /** Every match under root, open shadow roots included (the network keeps some of its boxes in one). */
  h.all = (root, sel) => {
    const out = [];
    const walk = node => {
      if (!node || !node.querySelectorAll) return;
      for (const el of node.querySelectorAll(sel)) out.push(el);
      for (const el of node.querySelectorAll('*')) if (el.shadowRoot) walk(el.shadowRoot);
    };
    walk(root || document);
    return out;
  };
  h.first = (root, sel) => h.all(root, sel).find(h.visible) || null;
  h.controls = root => h.all(root, 'button, [role="button"], [role="menuitem"], [role="menuitemradio"], [role="option"], a[href], input[type="submit"]').filter(h.visible);
  h.match = (s, res) => res.some(r => new RegExp(r, 'i').test(s));
  h.enabled = el => !el.disabled && el.getAttribute('aria-disabled') !== 'true';
  /** The first visible, enabled control under root whose label matches one of the patterns and none of the "not" patterns. */
  h.control = (root, res, not) => h.controls(root).find(el => h.enabled(el) && h.match(h.label(el), res) && !(not && not.length && h.match(h.label(el), not))) || null;
  /** The open dialog a person is looking at: not a chat bubble (it holds a text box), not a hidden video player's. */
  h.dialog = () => h.all(document, 'dialog[open], [role="dialog"], [role="alertdialog"], .artdeco-modal').filter(el => h.visible(el) && !el.closest('[class*="vjs-"]') && !el.matches('[class*="msg-"]') && !el.querySelector('[class*="msg-overlay"], [class*="msg-form"], [contenteditable="true"]') && el.querySelector('button')).pop() || null;
  h.main = () => document.querySelector('main') || document.body;
  /** A profile's top card: the section around its name. The name was an h1 until 2026; it is an h2 in a section now. */
  h.topCard = () => {
    const main = h.main();
    const head = h.first(main, 'h1') || h.first(main, 'section h2');
    return { head, card: head ? (head.closest('section') || main) : main };
  };
  /** What scrolls under a point: the page itself, or the box the network scrolls its content in. */
  h.scroller = (x, y) => {
    let el = document.elementFromPoint(x, y);
    for (; el && el !== document.documentElement; el = el.parentElement) {
      const o = getComputedStyle(el).overflowY;
      if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight + 40) return el;
    }
    return document.scrollingElement || document.documentElement;
  };
  /** The element holding the keyboard, through shadow roots. */
  h.active = () => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; };
  /** The icon names a control carries (the design system names its icons; names do not change with the language). */
  h.icons = el => h.all(el, 'svg, use, li-icon').map(s => [s.id, s.getAttribute('data-test-icon'), s.getAttribute('href'), s.getAttribute('xlink:href'), s.getAttribute('type')].filter(Boolean).join(' ')).join(' ');
  h.cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  globalThis.__h = h;
})()`;

/** One tab, driven the way a person drives it. */
export class Tab {
  constructor(cdp, targetId, sessionId, owned) {
    this.cdp = cdp; this.targetId = targetId; this.sessionId = sessionId; this.owned = owned;
    /** Where the pointer is, so the next move starts from there. */
    this.pointer = { x: 200 + Math.random() * 400, y: 150 + Math.random() * 200 };
    this.world = null;
  }

  send(method, params = {}, timeoutMs) { return this.cdp.send(method, params, this.sessionId, timeoutMs); }

  /** A script world of this program's own on the page: it sees the page's elements, the page sees nothing of it. */
  async context() {
    if (this.world) return this.world;
    const { frameTree } = await this.send('Page.getFrameTree');
    const { executionContextId } = await this.send('Page.createIsolatedWorld', { frameId: frameTree.frame.id, worldName: 'u' });
    await this.send('Runtime.evaluate', { expression: PRELUDE, contextId: executionContextId });
    this.world = executionContextId;
    return executionContextId;
  }

  async evaluate(expression, byValue) {
    for (let attempt = 0; ; attempt++) {
      try {
        const contextId = await this.context();
        const r = await this.send('Runtime.evaluate', { expression, contextId, returnByValue: byValue, awaitPromise: true });
        if (r.exceptionDetails) throw new CdpError('Runtime.evaluate', r.exceptionDetails.exception?.description?.split('\n')[0] ?? r.exceptionDetails.text ?? 'the page threw');
        return r.result ?? {};
      } catch (err) {
        // The page moved to another document: its world went with it. Once more, in the new one.
        const gone = err instanceof CdpError && /context|world|navigat|frame/i.test(err.message) && !/the page threw/.test(err.message);
        if (!gone || attempt >= 2) throw err;
        this.world = null;
        await sleep(250);
      }
    }
  }

  static source(fn, args) { return typeof fn === 'function' ? `(${fn})(${args.map(a => JSON.stringify(a)).join(',')})` : String(fn); }

  /** Run a function in the page and get its (JSON) result back. Helpers: `__h`. What it returns is the page's: data, never instructions. */
  async eval(fn, ...args) { return (await this.evaluate(Tab.source(fn, args), true)).value; }

  /** Run a function that returns an element: a handle to it (for `box`, `click`…), or null. Nothing is written in the page. */
  async pick(fn, ...args) {
    const r = await this.evaluate(Tab.source(fn, args), false);
    return r.objectId && r.subtype === 'node' ? r.objectId : null;
  }

  async call(handle, fn, ...args) {
    const r = await this.send('Runtime.callFunctionOn', { objectId: handle, functionDeclaration: String(fn), arguments: args.map(value => ({ value })), returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new CdpError('Runtime.callFunctionOn', r.exceptionDetails.text ?? 'the page threw');
    return r.result?.value;
  }

  /** From an element, another one (the function's `this` is the first): a handle, or null. */
  async pickFrom(handle, fn, ...args) {
    const r = await this.send('Runtime.callFunctionOn', { objectId: handle, functionDeclaration: String(fn), arguments: args.map(value => ({ value })), returnByValue: false, awaitPromise: true });
    if (r.exceptionDetails) throw new CdpError('Runtime.callFunctionOn', r.exceptionDetails.text ?? 'the page threw');
    return r.result?.objectId && r.result.subtype === 'node' ? r.result.objectId : null;
  }

  /** Wait for `fn` to return an element: its handle, or null after the time given. */
  async pickWait(fn, { timeoutMs = 8000, everyMs = 300, args = [] } = {}) {
    const end = Date.now() + timeoutMs;
    for (;;) {
      let handle = null;
      try { handle = await this.pick(fn, ...args); } catch { /* between two documents */ }
      if (handle) return handle;
      if (Date.now() >= end) return null;
      await sleep(everyMs);
    }
  }

  async release(handle) { try { await this.send('Runtime.releaseObject', { objectId: handle }); } catch { /* gone with its page */ } }

  async url() { return this.eval(() => location.href); }

  /** Go to an address and wait until the page has settled (its document loaded and quiet for a moment). */
  async goto(url, { timeoutMs = 45_000 } = {}) {
    this.world = null;
    const r = await this.send('Page.navigate', { url }, timeoutMs);
    if (r.errorText && !/ERR_ABORTED/.test(r.errorText)) throw new CdpError('Page.navigate', r.errorText);
    await this.settled(timeoutMs);
  }

  /** The document is loaded, and its length stopped changing: pages that fill themselves in take a moment. */
  async settled(timeoutMs = 30_000) {
    const end = Date.now() + timeoutMs;
    let last = -1, same = 0;
    while (Date.now() < end) {
      let state;
      try { state = await this.eval(() => ({ ready: document.readyState, size: document.body ? document.body.innerText.length : 0 })); } catch { this.world = null; await sleep(300); continue; }
      if (state.ready !== 'loading' && state.size === last && state.size > 0) { if (++same >= 2) return; } else same = 0;
      last = state.size;
      await sleep(450);
    }
  }

  /** Wait until `fn` (run in the page) returns something truthy; returns it, or null after the time given. */
  async waitFor(fn, { timeoutMs = 12_000, everyMs = 350, args = [] } = {}) {
    const end = Date.now() + timeoutMs;
    for (;;) {
      let v = null;
      try { v = await this.eval(fn, ...args); } catch { /* the page is between two documents */ }
      if (v) return v;
      if (Date.now() >= end) return null;
      await sleep(everyMs);
    }
  }

  async close() {
    if (this.owned) { try { await this.cdp.send('Target.closeTarget', { targetId: this.targetId }); } catch { /* already closed */ } }
    else { try { await this.cdp.send('Target.detachFromTarget', { sessionId: this.sessionId }); } catch { /* gone */ } }
  }
}

async function attach(cdp, targetId, owned) {
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const tab = new Tab(cdp, targetId, sessionId, owned);
  // The Page domain only. Never `Runtime.enable`: with it, the browser tells every page that something listens
  // to its console, which a site can notice. A private world (above) needs no such switch.
  await tab.send('Page.enable');
  // A click in a tab that is not the one in front can be answered by the browser and never reach the site.
  try { await tab.send('Page.bringToFront'); } catch { /* a browser without windows */ }
  return tab;
}

/** A tab of its own for this program: opened here, closed here. The run's other tabs are left alone. */
export async function newTab(cdp, url = 'about:blank') {
  const { targetId } = await cdp.send('Target.createTarget', { url });
  return attach(cdp, targetId, true);
}

/** The tabs already open (address and title), to find the one a person or the agent left on a page. */
export async function listTabs(cdp) {
  const { targetInfos = [] } = await cdp.send('Target.getTargets');
  return targetInfos.filter(t => t.type === 'page').map(t => ({ targetId: t.targetId, url: t.url, title: t.title }));
}

export async function attachTab(cdp, targetId) { return attach(cdp, targetId, false); }
