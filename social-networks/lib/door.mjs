// The way to the run's browser, and to the few notes NORC keeps for this agent between runs.
//
// NORC's runner (≥ 0.83) gives every run that browses a "script door": `NORC_BROWSER_SCRIPTS`, one line of JSON
//   { "endpoint": "ws://127.0.0.1:<port>/devtools/browser/norc", "key": "…", "state": "http://127.0.0.1:<port>/state/",
//     "browser": "own" | "run", "profile": "<agent>" }
// `own` is the agent's own Chrome (its sign-ins stay); `run` is a copy made for this run. The door lets a program
// look at pages and act in them; it gives no cookie and changes no browser setting. Notes are small JSON
// documents (`state/<name>`) written through the door, so a program needs no folder of its own.
//
// Without a door (an older runner, an agent with no browser, a program started by hand) nothing here acts:
// `openDoor()` returns null and the caller says so in words the agent can pass on.
//
// A rehearsal on a developer's machine: SOCIAL_REHEARSAL_CDP (a Chrome's http://127.0.0.1:<port>) and
// SOCIAL_REHEARSAL_STATE (a folder for the notes).
import http from 'node:http';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { browserEndpoint } from './cdp.mjs';

export async function openDoor(env = process.env) {
  const raw = env.NORC_BROWSER_SCRIPTS;
  if (raw) {
    try {
      const d = JSON.parse(raw);
      if (d && typeof d.endpoint === 'string' && typeof d.key === 'string') {
        return { endpoint: d.endpoint, key: d.key, state: typeof d.state === 'string' ? d.state : null, stateDir: null, browser: d.browser === 'own' ? 'own' : 'run', profile: typeof d.profile === 'string' ? d.profile : 'agent' };
      }
    } catch { /* not a door */ }
  }
  if (env.SOCIAL_REHEARSAL_CDP) {
    return { endpoint: await browserEndpoint(env.SOCIAL_REHEARSAL_CDP), key: null, state: null, stateDir: env.SOCIAL_REHEARSAL_STATE || null, browser: 'rehearsal', profile: 'rehearsal' };
  }
  return null;
}

/** What to tell the agent when there is no door: the gesture stays possible by hand, its count does not. */
export const NO_DOOR = 'This run has no browser its programs can reach (the agent has no browser of its own, or the machine\'s NORC runner is older than 0.83). Do the gesture yourself with your browser tool, one at a time and slowly, keep to the limits in linkedin/safety/SKILL.md, and write each one down where your routine keeps its notes.';

function request(method, url, key, { body = null, headers = {} } = {}) {
  const u = new URL(url);
  return new Promise((resolve, reject) => {
    const req = http.request({ method, host: u.hostname, port: u.port, path: u.pathname, headers: { ...(key ? { Authorization: `Bearer ${key}` } : {}), ...(body !== null ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } : {}), ...headers } }, res => {
      let text = '';
      res.setEncoding('utf8');
      res.on('data', d => { text += d; });
      res.on('end', () => resolve({ status: res.statusCode ?? 0, text, tag: typeof res.headers.etag === 'string' ? res.headers.etag : null }));
    });
    req.setTimeout(10_000, () => req.destroy(new Error('the notes did not answer')));
    req.on('error', reject);
    if (body !== null) req.write(body);
    req.end();
  });
}

/**
 * One note (a JSON document) kept for this agent between its runs. `read()` gives the document and a tag;
 * `write(doc, tag)` replaces it only if nobody wrote since that tag (false otherwise: read again, apply the
 * change again). Two runs of the same agent may count at the same time; neither loses the other's count.
 */
export class Note {
  constructor(door, name) { this.door = door; this.name = name; }

  get kept() { return !!(this.door && (this.door.state || this.door.stateDir)); }

  async read() {
    if (this.door?.state) {
      const r = await request('GET', `${this.door.state}${this.name}`, this.door.key);
      if (r.status === 404) return { doc: null, tag: null };
      if (r.status !== 200) throw new Error(`the notes answered ${r.status}`);
      return { doc: JSON.parse(r.text), tag: r.tag };
    }
    if (this.door?.stateDir) {
      try { const raw = readFileSync(path.join(this.door.stateDir, `${this.name}.json`)); return { doc: JSON.parse(raw.toString('utf8')), tag: createHash('sha256').update(raw).digest('hex') }; }
      catch { return { doc: null, tag: null }; }
    }
    return { doc: null, tag: null };
  }

  async write(doc, tag) {
    const body = JSON.stringify(doc);
    if (this.door?.state) {
      const r = await request('PUT', `${this.door.state}${this.name}`, this.door.key, { body, headers: tag ? { 'If-Match': tag } : { 'If-None-Match': '*' } });
      if (r.status === 412) return false;
      if (r.status !== 200) throw new Error(`the notes answered ${r.status}`);
      return true;
    }
    if (this.door?.stateDir) {
      const file = path.join(this.door.stateDir, `${this.name}.json`);
      const cur = await this.read();
      if ((cur.tag ?? null) !== (tag ?? null)) return false;
      mkdirSync(this.door.stateDir, { recursive: true });
      writeFileSync(`${file}.tmp`, body);
      renameSync(`${file}.tmp`, file);
      return true;
    }
    return false;
  }

  /** Read, change, write; again when another run wrote in between. `change(doc)` returns the new document. */
  async update(change, tries = 6) {
    for (let i = 0; i < tries; i++) {
      const { doc, tag } = await this.read();
      const next = change(doc);
      if (await this.write(next, tag)) return next;
    }
    throw new Error('the notes kept changing under this program: try again in a moment');
  }
}
