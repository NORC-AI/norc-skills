# NORC skills

Skills NORC writes and maintains for the agents that work on NORC (getnorc.com). Each folder at
the root is one skill "with several parts": an entry `SKILL.md` that sends the agent to the
parts, and the programs they share.

| Folder | What it is |
|---|---|
| `social-networks/` | Working on a person's or a company's social networks: LinkedIn, X (Twitter), Instagram, TikTok and YouTube. Each network through its own door — a program in the browser that paces and counts (LinkedIn, X), NORC's official tool (Instagram, TikTok), or the person's own hand (YouTube) — plus what is common to all: reading what others wrote, writing like a person, one idea for several networks. |
| `prospecting/` | Winning customers by going to them: find the companies and people who fit, prove it, write to each one, answer, follow up, book the meeting. Text only, no program. The tools it names are suggestions it makes only when the business already uses one, named it, or is stuck. Adapted from o11's Ostack (MIT): its `NOTICE.md`. |
| `seo/` | Being found on Google and named in AI answers (ChatGPT, Perplexity, Gemini): an audit when asked, pages better than what ranks, refreshes, a weekly report. Text only, no program; tools as suggestions, as above. Adapted from o11's Ostack (MIT): its `NOTICE.md`. |

`docs/sources/` holds, network by network and topic by topic, where each fact of the skills comes from
and the day it was read; `docs/sources/ostack/` is o11's own text that `prospecting/` and `seo/` adapt. It is for whoever maintains the skill, not for agents: it is outside the skill's folder.

## How an agent gets one

NORC's list of skills (`server/src/lib/skills/catalog.ts` in NORC, and the signed list NORC
publishes between releases) names each skill here at **one commit**. An install fetches that
commit, builds one archive, and gives it whole to the agents whose job or task calls for it.
Nothing in this repository is specific to an install: no setting, no hook, no secret.

A skill that runs programs reaches an agent only after a person at that company allowed it,
once. These skills are NORC's own: after that first yes, the next version NORC lists applies by
itself, as long as it reaches no internet address and asks for no package the allowed version
did not have. **Adding a new address (another network) or an npm package asks every company
again** — do it knowingly, and say it in the commit.

## Rules for whoever writes here

- **The text is for an agent, in English**, in plain words. What the agent must tell a person,
  it says in that person's language.
- **No figure without its source and its sample** in the sentence. A study by a tool vendor on
  its own customers is said to be one. What nobody measured is called folklore, or left out.
- **Nothing that hides what a browser is.** The programs pace and count; they do not fake a
  fingerprint, solve a check, or read a cookie. They go through the page, as a person does —
  never through a network's internal addresses.
- **A limit that matters is in code**, with a test. A sentence in a skill ("go slowly") did not
  hold; `social-networks/lib/ledger.mjs` does.
- **A program that is not sure does nothing** and says what it saw. It never makes an
  uncertain gesture a second time.
- **Programs use Node's builtins only.** No package, no install step.
- **No name of a customer, a prospect or a person** in examples: `jane-doe`, `Their Name`.
- A change to the limits (`RULES` in `ledger.mjs`) changes the table in
  `social-networks/linkedin/safety/SKILL.md` in the same commit; a test fails otherwise.

## Adding a network, or a gesture

What is shared: the four rules of `social-networks/SKILL.md`, `reading-what-others-wrote/`,
`writing-like-a-person/`, `one-idea-several-networks/`, and the programs' base (`lib/cdp.mjs` a
browser driven as a person drives it, `lib/human.mjs` pointer, keys and pauses, `lib/door.mjs`
the run's browser and the agent's notes, `lib/ledger.mjs` budgets, sittings and rest — one entry
per network in `NETWORKS` —, `lib/reading.mjs` the screens for text written for machines).

**The door decides what is built.** Where the network has an official API that NORC connects
(Instagram, TikTok), the skill is text only: a browser there is what gets accounts closed. Where
it has none for the work (LinkedIn), or forbids the browser by name and yet the owner asks for
it (X), a program paces and counts, and has no command for what the network forbids outright
(on X: likes, reposts, follows, direct messages, replies to strangers). Where there is neither
(YouTube today), the agent prepares and the person publishes.

1. Read the network's own rules, help pages and API documentation first, and what the most used
   open-source tools really do; write it down in `docs/sources/<network>.md` with addresses and
   dates. **Stars are not a source**: in December 2026 the most starred skills for these
   networks were one-commit repositories with unsourced numbers, and a 64,000-star marketing
   pack had YouTube facts its own Help Center contradicts. They are read for ideas, never quoted.
2. Parts as folders with a `SKILL.md` under `<network>/`: an entry (the door, what to tell the
   owner first, the network's rules, what a warning looks like), then one part per kind of work.
3. For a program: read the real pages first (signed in, read-only), as was done for LinkedIn and
   X, before writing a stand-in for the tests. Never write a selector from memory. Programs
   under `<network>/scripts/`, one gesture per command, proved, with `--dry-run`; the network's
   limits in `NETWORKS`, its table in `<network>/safety/SKILL.md`, a test that they agree.
4. Add the network's ceiling to NORC's runner (`worker/src/browser-sites.ts` `SITE_CEILINGS`).
5. A program names a new internet address: every company that allowed the skill is asked once
   more. Say it in the release notes.

## Trying it

```sh
node --test test/
```

`test/ledger.test.mjs` checks the limits without a browser. `test/rehearsal.test.mjs` runs the
whole LinkedIn program in a real Chromium against `test/site.mjs`, a stand-in for LinkedIn built
from its real pages; `test/x.test.mjs` does the same for X against `test/site-x.mjs` (they need
a Chromium: Playwright's, a Chrome, or `CHROME_BIN`). `test/skills.test.mjs` checks that every
part is reachable and that what the skills say matches what the programs do.

A stand-in is not the network. Networks change their pages often; when a program answers
`needs_hand` twice in a row on the real site, the page changed: fix the reading in the
network's `scripts/page.mjs`, add the case to its stand-in, and list a new commit.

### Checking against the real site, without touching it

```sh
node test/live-check.mjs profile <slug>     # LinkedIn; also: dialog · post · list · chat <first name>
node test/live-check.mjs x-thread           # X; also: x-compose · x-posts · x-profile <handle>
```

It prints one JavaScript expression made of the program's own readers and finders
(`scripts/page.mjs`, and `FINDERS` in `scripts/acts.mjs`). Evaluate it on the page that is
open, in any browser signed in to the network — its console, or an agent's browser tool — and
compare the answer with what the page shows. It presses nothing, types nothing and returns
nothing a conversation says. Every case of `test/site.mjs` was written from such a reading
(a French account, November 2026): the profile without an `h1`, the dialogs and conversations
inside a shadow root, the note step labelled « Envoyer une invitation », the conversation
whose box sits in an inner part that holds neither its header nor its close button. X's
stand-in was written the same way on 4 December 2026: the composer in its dialog with a button
that stays off while it is empty, "save this draft?" when a composer that holds text is closed,
a post's own page with the reply box under it and no "replying to" line, `emptyState` where no
account is.

This is how to look before the first rehearsal (`--dry-run`) on an account, and the first
thing to run when a gesture answers `needs_hand`.

## Licence

© NORC. All rights reserved. This repository is public so that NORC installs can fetch it; see
`LICENSE`. Except o11's text in `docs/sources/ostack/` and the parts of `prospecting/` and `seo/` adapted
from it, which are under o11's MIT licence (each one's `NOTICE.md`).
