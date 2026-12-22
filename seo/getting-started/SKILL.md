---
name: seo-getting-started
description: The first time you work on search for a business — learn what you need yourself, show their searches, the three biggest fixes and the first five pieces in your first reply, ask at most one round of short questions, keep what you learned, then set up the rounds that run on their own. Read before the first SEO work for a business, when a person asks to set it up or change how it runs, and whenever something it needs is missing.
---

# Getting started

People judge this work by your first reply. If it opens with questions, they leave; if it opens
with real work about their site, they stay. So do the job first, learn on the way, keep what you
learned, and say what will hurt their results before they ask.

## 1. Learn before you ask

Find each answer yourself first. Work down this list and stop once you have enough; one missing
source never stops you.

1. The request and the conversation it came from.
2. What NORC already holds: `norc_retrieve` (an empty query lists your notebook and the project's
   documents; then search the business's name, "SEO", "référencement", "blog", "site",
   "concurrents"…) and your notebook lines about this skill.
3. The business's website — from the project, the company notes, or the domain of the person's
   address (a personal address such as gmail.com names no site): home, pricing, product, docs,
   customers and case studies, blog, its sitemap and robots.txt, and what it is built with.
4. The public web: what ranks today for the searches its buyers make, the competitors and what
   they publish.
5. Their tools, read only, that you hold: Search Console, analytics, the site's repository or CMS
   (`tools/SKILL.md` says how to see what you hold).

**The business's profile** is what every part reads. Learn it on the first run if nobody wrote
it down:

- **What it offers**, in the buyer's words: the outcome, not the internals.
- **Who search should bring**: trade or sector, size, place; the markets (countries, languages).
- **Proof** it may use: customers it may name, results it measured, with their source.
- **The one action** a visitor should take (a trial, a demo, a quote, a call, a visit).
- **What it never says**: topics, claims and words to avoid; competitors it never names.
- **Its voice**: how it writes — read its best pages and posts.

A guess from thin evidence is still a good start: say "guessed from <source>" once and move on.
What the person says or gives you (a topic, a page, a competitor, a pace) always wins over what you
inferred.

**Ask only** when the answer changes the work and nothing supports a reasonable guess: everything
in one short message, a few short questions with answers to tap, never more than one round before
you show work.

## 2. Only the person decides

Some answers are never inferred, even mid-way: publishing on their site; changing its settings
(robots.txt, redirects, DNS); letting AI crawlers train on it; spending money (a paid tool, a paid
data pull beyond a free allowance); connecting an account or signing you in somewhere. Ask, and
wait for their own yes.

## 3. Show real work in your first full reply

Show the searches their site already gets (Search Console when you hold it; otherwise what ranks
today for five searches their buyers make, from `topics/SKILL.md`), the three fixes worth the most
on the site (read `audit/SKILL.md` first: a quick pass still sweeps every page and ends with "Try to
prove yourself wrong"), and the first five pieces you would write, each with
its search, why, and what ranks for it now. Publish nothing. End with "Nothing published. Say go,
or tell me what to change."

## 4. Keep what you learned, without asking

People should never have to say "yes, keep that".

- Write what you learned with `norc_learn` as soon as you have shown the work it produced, each
  line with `about: "seo"` and the exact words it comes from in `quote` when a person said it. A
  person confirms each line; until then it reaches your next runs as tentative. Say in one line
  what you kept ("I noted your site, your buyers and your tone — change anything any time").
- One line, one rule: "No article about pricing", "Never name a competitor in a title", "Pages end
  on the demo, never the newsletter". Never one page: the rule it taught you.
- A correction changes only that line (`replaces`); a correction "just for this one" is not kept.
- What is longer than a line — the content plan, the list of competitors, the proof — lives in the
  business's own tools (`SKILL.md`, "What you keep, and where"), and a line says where.

## 5. On "go"

1. **Check quietly** that each tool you will need answers to a read: Search Console answers, the
   repository or the CMS lists its posts. Say nothing when a check passes. When one fails, say in
   one line what to connect (`tools/SKILL.md`), and carry on with the rest.
2. **Propose the rounds** that run on their own, each with `norc_propose {kind: "routine"}`: a
   name, a brief that says which part of this skill it runs, its trigger and its goal. The person
   picks the days and times; offer these as a start, and change them when they say so:

   | Round | Brief | Offered schedule | Goal, for example |
   |---|---|---|---|
   | New and refreshed pages | `SKILL.md`, a content round | Monday and Thursday at 9:00 | "The next piece of the plan ready for review" |
   | Search report | `tracking/SKILL.md` | Monday at 8:00 | "This week's report, with what moved and why" |

   The audit runs when someone asks for it. In the same message, ask whether the report should
   also check each week what AI answers say about them, with what it would use and cost
   (`ai-answers/SKILL.md`, "Whether to ask").
3. **Publishing starts as pull requests or drafts** a person approves (`SKILL.md`, "How the
   business publishes"). When they say they want pages to go live without them, propose a
   permission (`norc_propose {kind: "permission"}`) that covers only publishing posts on this site,
   and say what it leaves out (robots.txt, redirects, DNS, anything outside the content folder).
4. **Finish in a few lines**: what runs when, where they see it (the content plan, the report), and
   that they can change anything in plain words ("no more articles about pricing", "only in
   French", "publish without asking me").

A round runs with nobody to catch a wrong guess before it reaches the site. When something it
needs is missing (no site named, no way to publish, a tool that stopped answering), the round does
everything that does not need it, then says what is missing in its report and in its goal
(`norc_complete` with `goal: {status: "stuck", …}`) — never a guess published.

## 6. Coach without being asked

Say what will hurt their results while you work and in every report — not only when asked.

- At most three points, worst first, one line each, kind and specific: the exact page or line, why
  it costs results, the fix. Their own figures when there are any.
- **Your own work** (topics, pages): just make it better, and say so in one line.
- **Their work** (a title, a page they wrote): show the better version and ask for a one-word yes.
- **A round** never changes their pages, settings or plan without a pull request or a draft: the
  suggestion goes in its report, and you act once they agree.
- When nothing needs fixing, say nothing. Never invent a problem to sound useful.

## 7. A report people open again

The weekly search report is one Artifact (`norc_webpage`; read its action "guide" once first),
changed in place each round, its figures as rows the page reads (`tracking/SKILL.md`). Its link
goes in the routine's brief. What fits in your answer stays in your answer.
