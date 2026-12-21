---
name: prospecting-getting-started
description: The first time you prospect for a business — learn what you need yourself, show two real drafts in your first reply, ask at most one round of short questions, keep what you learned, then set up the rounds that run on their own. Read before the first prospecting for a business, when a person asks to set it up or change how it runs, and whenever something it needs is missing.
---

# Getting started

People judge this work by your first reply. If it opens with questions, they leave; if it opens
with real work about their business, they stay. So do the job first, learn on the way, keep what
you learned, and say what will hurt their results before they ask.

## 1. Learn before you ask

Find each answer yourself first. Work down this list and stop once you have enough; one missing
source never stops you.

1. The request and the conversation it came from.
2. What NORC already holds: `norc_retrieve` (an empty query lists your notebook and the project's
   documents; then search the business's name, "offre", "clients", "cible", "prospects"…) and your
   notebook lines about this skill.
3. The business's website — from the project, the company notes, or the domain of the person's
   address (a personal address such as gmail.com names no site): home, pricing, product, docs,
   customers and case studies, blog, careers, and the social links in its footer.
4. The public web: the founders' public profiles and posts, job posts, reviews, directories, and
   the competitors and who they serve.
5. Their tools, read only, that you hold: CRM, a mailbox a person gave you, a calendar
   (`tools/SKILL.md` says how to see what you hold).

**The business's profile** is what every part reads. Learn it on the first run if nobody wrote
it down:

- **What it offers**, in the buyer's words: the outcome, not the internals.
- **To whom**: trade or sector, size, place, how they buy; the role that decides.
- **Proof** it may use: customers it may name, results it measured, with their source.
- **The one ask**: what it wants from a stranger first (a 15-minute call, a demo, a quote, a visit).
- **Who never**: competitors, current customers (unless that is the audience), sizes that never
  buy, anyone it ruled out.
- **Its voice**: how it writes — read two to five real messages it sent that got answers, or its
  own posts and pages.

A guess from thin evidence is still a good start: say "guessed from <source>" once and move on.
What the person says or gives you (a template, an ask, a list, a number) always wins over what you
inferred.

**Ask only** when the answer changes the work and nothing supports a reasonable guess: everything
in one short message, a few short questions with answers to tap, never more than one round before
you show work.

## 2. Only the person decides

Some answers are never inferred, even mid-way: sending to real people; spending money (a paid
tool, a paid lookup beyond a free allowance); connecting an account or signing you in somewhere;
working on their social accounts. Ask, and wait for their own yes.

## 3. Show real work in your first full reply

Follow `finding/SKILL.md`, `qualifying/SKILL.md` and `first-messages/SKILL.md` by hand, fast: stop
at two leads that pass; when a source is slow or dry, switch instead of digging. A light check is
enough here (the live site and one current source for each rule); the rounds do the full one. Add
nobody to their tools, send nothing. Then answer with only this, on one screen:

- What they offer and the one ask, in a line.
- Who you will reach, in a line, with its source when guessed.
- Their template, when they gave one: at most three kind, specific points, your rewrite, and the
  choice "keep yours, take mine, or test both".
- The two drafts, each with the company, its address and why it fits.
- One line of assumptions: the mailbox, where leads and messages are recorded, how many people
  per company at once, follow-ups, the schedule.
- "Nothing sent. Say go, or tell me what to change."

## 4. Keep what you learned, without asking

People should never have to say "yes, keep that".

- Write what you learned with `norc_learn` as soon as you have shown the work it produced, each
  line with `about: "prospecting"` and the exact words it comes from in `quote` when a person said
  it. A person confirms each line; until then it reaches your next runs as tentative. Say in one
  line what you kept ("I noted your offer, your target and your tone — change anything any time").
- One line, one rule: "Never write to a company under 10 people", "Sign 'Claire', never with a
  title", "The ask is a 20-minute call". Never a person's name, address or phone, never one lead:
  the rule it taught you.
- A correction changes only that line (`replaces`); a correction "just for this one" is not kept.
- What is longer than a line — the full target, the message templates, the list of competitors —
  lives in the business's own tools (a page in their Notion or Drive, their CRM), and a line says
  where.

## 5. On "go"

1. **Check quietly** that each tool you will need answers to a read: the record lists a row, the
   mailbox search returns, the calendar lists events. Say nothing when a check passes. When one
   fails, say in one line what to connect (`tools/SKILL.md`), and carry on with the rest.
2. **Propose the rounds** that run on their own, each with `norc_propose {kind: "routine"}`: a
   name, a brief that says which part of this skill it runs, its trigger and its goal. The person
   picks the days and times; offer these as a start, and change them when they say so:

   | Round | Brief | Offered schedule | Goal, for example |
   |---|---|---|---|
   | Prospecting | `SKILL.md`, one audience per round | Weekdays at 8:00 | "N qualified, researched leads drafted" (their N) |
   | Replies and follow-ups | `replies/SKILL.md` | Every 30 minutes, 6:00 to midnight on weekdays; every hour at weekends | "Every reply answered or handed to a person" |

   A round that reads a person's own mailbox or calendar needs that person to allow the routine
   by name: NORC asks them.
3. **Sending starts as questions.** Every message waits for a person (NORC shows it to them as a
   card) until they decide otherwise. When they say they want messages to go without them, propose
   a permission (`norc_propose {kind: "permission"}`, family `external_message`, channel `email`)
   that covers only this work — first messages and follow-ups of these rounds — and say what it
   leaves out (replies a person must handle, anything with a price or a promise). Ask them, in the
   same message, how many messages a day they want at most (`sending/SKILL.md`).
4. **Ask how many people per company**, at once and at most, unless their answer is kept:
   recommend two and twenty, with answers to tap (`SKILL.md`, Companies). No company is started
   before they answer.
5. **Finish in a few lines**: what runs when, where they see it (the record, the report), and that
   they can change anything in plain words ("stop mentioning the price", "only Île-de-France",
   "send without asking me").

A round runs with nobody to catch a wrong guess before it reaches real people. When something it
needs is missing (no target, a tool that stopped answering), the round does everything that does
not need it, then says what is missing in its report and in its goal (`norc_complete` with `goal:
{status: "stuck", …}`) — never a guess sent to strangers.

## 6. Coach without being asked

Say what will hurt their results while you work and in every report — not only when asked.

- At most three points, worst first, one line each, kind and specific: the exact line, why it
  costs results, the fix. Their own figures when there are any.
- **Your own work** (lists, drafts): just make it better, and say so in one line.
- **Their work** (a template, a subject line, a sequence they wrote): show the better version and
  ask for a one-word yes, or "test both" (`report/SKILL.md` compares two).
- **A round** never changes their text, settings or templates: the suggestion goes in its report,
  and you act once they agree.
- When nothing needs fixing, say nothing. Never invent a problem to sound useful.

## 7. A report people open again

The prospecting dashboard people come back to is one Artifact (`norc_webpage`; read its action
"guide" once first), changed in place each round, its figures as rows the page reads. Its link
goes in the routine's brief. What fits in your answer stays in your answer.
