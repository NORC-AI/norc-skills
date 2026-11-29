# NORC skills

Skills NORC writes and maintains for the agents that work on NORC (getnorc.com). Each folder at
the root is one skill "with several parts": an entry `SKILL.md` that sends the agent to the
parts, and the programs they share.

| Folder | What it is |
|---|---|
| `social-networks/` | Working on a person's or a company's social networks. LinkedIn today: finding people, invitations, messages, posts, reactions and comments, with the limits that keep the account safe counted by a program. |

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

## Adding a network

The skill is built for several networks; LinkedIn is the first. What is shared already: the
four rules of `social-networks/SKILL.md`, `reading-what-others-wrote/`, `writing-like-a-person/`,
and the programs' base (`lib/cdp.mjs` a browser driven as a person drives it, `lib/human.mjs`
pointer, keys and pauses, `lib/door.mjs` the run's browser and the agent's notes,
`lib/ledger.mjs` budgets, sittings and rest — its `RULES` are per network).

1. Read the network's own rules and help pages first; write what it forbids and what it limits
   into a `<network>/safety/SKILL.md`, with sources.
2. Read its real pages (signed in, read-only) before writing a stand-in for the tests, as was
   done for LinkedIn. Never write a selector from memory.
3. Parts as folders with a `SKILL.md` under `<network>/`; programs under `<network>/scripts/`,
   one gesture per command, proved, with `--dry-run`.
4. Add the network's ceiling to NORC's runner (`worker/src/browser-sites.ts` `SITE_CEILINGS`).
5. Its programs name a new internet address: every company that allowed the skill is asked once
   more. Say it in the release notes.

## Trying it

```sh
node --test test/
```

`test/ledger.test.mjs` checks the limits without a browser. `test/rehearsal.test.mjs` runs the
whole program in a real Chromium against `test/site.mjs`, a stand-in for LinkedIn built from
how its pages were described in 2026 (it needs a Chromium: Playwright's, a Chrome, or
`CHROME_BIN`). `test/skills.test.mjs` checks that every part is reachable and that what the
skills say matches what the programs do.

The stand-in is not LinkedIn. LinkedIn changes its pages often; when a program answers
`needs_hand` twice in a row on the real site, the page changed: fix the reading in
`social-networks/linkedin/scripts/page.mjs`, add the case to `test/site.mjs`, and list a new
commit.

### Checking against the real site, without touching it

```sh
node test/live-check.mjs profile <slug>     # also: dialog · post · list · chat <first name>
```

It prints one JavaScript expression made of the program's own readers and finders
(`scripts/page.mjs`, and `FINDERS` in `scripts/acts.mjs`). Evaluate it on the page that is
open, in any browser signed in to LinkedIn — its console, or an agent's browser tool — and
compare the answer with what the page shows. It presses nothing, types nothing and returns
nothing a conversation says. Every case of `test/site.mjs` was written from such a reading
(a French account, November 2026): the profile without an `h1`, the dialogs and conversations
inside a shadow root, the note step labelled « Envoyer une invitation », the conversation
whose box sits in an inner part that holds neither its header nor its close button.

This is how to look before the first rehearsal (`--dry-run`) on an account, and the first
thing to run when a gesture answers `needs_hand`.

## Licence

© NORC. All rights reserved. This repository is public so that NORC installs can fetch it; see
`LICENSE`.
