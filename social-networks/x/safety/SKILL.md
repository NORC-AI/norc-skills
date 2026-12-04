---
name: x-safety
description: Keep an X (Twitter) account out of trouble when you work on it in a browser — what X forbids by name and how it finds automated accounts, the small limits and the rhythm the program enforces and why they are caution rather than evidence, what a lock or a check looks like and what to do the minute it appears, and what must never be done. Read once before working on an account, and again on any lock, check, limit or page that does not load.
---

# Keeping the account safe on X

## Why this is stricter than anywhere else

On LinkedIn the risk is a warning and a week of rest. On X the rules name the penalty, and X said
in 2026 that it applies it to agents:

- **The automation rules** (help.x.com, updated April 2026) put "non-API-based forms of
  automation, such as scripting the X website" under what not to do: it "may result in the
  permanent suspension of your account". **The developer guidelines** (read on 4 December 2026):
  "Non-API automation (scraping, browser automation) results in permanent suspension." **The
  terms of service** (in force since 9 October 2026) allow access only through X's published
  interfaces.
- **16 February 2026**, X's then head of product: if "a human is not tapping on the screen", the
  account and the accounts tied to it will likely be suspended, even for experiments (reported
  by the press). Suspensions followed in mid-March and on 28 May 2026 (same).
- **How it finds them** is published: a model reads the sequence of an account's actions — which
  ones, on what, how long it stayed, and their timing, down to "burstiness" and "mechanical
  cadence" — and names what it sees: a like bot, a follow bot, a reply-spam bot (X's ranking
  code, read at the commit of 3 December 2026).
- **Since October 2026** X may ask a suspect account for a liveness check: a short video of the
  person's face, or their fingerprint (reported by the press).

So the owner decides, knowing it (`../SKILL.md`). And nobody measured a pace that is safe: the
only numbers that circulate are one project's opinion. What follows is caution.

## What X allows an account

Its own limits page (snapshot of 10 November 2026), every device and tool counted together:

- 50 original posts and 200 replies a day for an account that is not verified, split into
  half-hour windows (since about 18 May 2026). The page does not state the figure for paying
  accounts clearly.
- 500 direct messages and 400 follows a day — "technical limits": following in bulk is forbidden
  whatever the number.

And what its rules say of each gesture when a program makes it (automation rules, April 2026):

| Gesture | X's rule | Here |
|---|---|---|
| A post | Allowed when it informs; never a duplicate, never about a trending topic because it trends | The owner publishes; the program can, if they decide so |
| A reply | Only to someone who wrote to the account first, one per message received; never chosen by a search | Same, and the program checks it |
| A like | "Automated likes are not allowed" | Never. The person's own |
| A follow | Never in bulk; following then unfollowing is named | Never. The person's own |
| A repost, a quote | Tolerated for information; the API dropped quotes in April 2026 | Never. The person's own |
| A direct message | Only after the person wrote first | Never from here: you tell the owner |

## What the program enforces

Per account, whoever publishes — the program or the owner by hand (`record` writes theirs down).

| Gesture | By default, a day | A rolling week | Ceiling (a day · a week) | Wait after one |
|---|---|---|---|---|
| Post | 1 | 5 | 4 · 20 | 45 min – 3 h |
| Reply | 5 | 25 | 12 · 60 | 3 – 15 min |
| Profile opened | 20 | 100 | 40 · 200 | 20 – 90 s |
| Other page read (the mentions, a post and its replies) | 40 | 200 | 80 · 400 | 10 – 50 s |
| Search | 5 | 25 | 12 · 50 | 1 – 4 min |
| Everything together | 60 | — | 120 | — |

The owner can lower or raise a budget (`setup --posts-per-day 2`), never above the ceiling. The
ceilings sit far under what X allows an account, on purpose: X looks at the shape of the day
before it looks at a count.

And the rhythm, the same as on every network of this skill:

- **No two days alike.** Each day's budget is a share of the above, drawn for that day; some
  days are light, and one working day in sixteen has nothing at all.
- **The account's own hours and days**, in a window that opens and closes at a slightly
  different minute every day. Never at night.
- **Sittings.** A handful of gestures, one post at most, then a real break of fifty minutes to
  two and a half hours; four sittings a day at most.
- **A wait after every gesture**, drawn again each time.
- **A slow start.** An account new to these notes begins at one post and two replies a day and
  climbs.
- **One hand.** The text is typed at the account's own speed, read again on the page, and only
  then published.

## NORC keeps its own count too

Apart from the program, NORC counts every X page your browser opens — whether the program opened
it or you did with your own browser tool. Past 30 pages in five minutes, 90 in an hour or 300 in
a day, the browser refuses to go to X or act there until the window clears, and tells you until
when (`ceiling`). There is no other way in, and looking for one is the mistake this exists to
stop: say in your report that the ceiling was reached.

## A lock or a check: what it looks like, what you do

It looks like: the address `x.com/account/access`; "Your account has been locked"; "Please
verify your account"; "locked for security purposes"; "account features are temporarily
limited"; a puzzle; a **Start** button; a request for a phone number, a code, a selfie video
(X's help page on locked and limited accounts, snapshot of 21 September 2026). Also: a sign-in
page where there was none; a banner saying the account cannot post; a post that seemed to leave
and is not on the account's page.

The program sees most of them, stops, starts the rest by itself and answers `warning`. If **you**
see one with your own tool:

1. **Stop.** Do not reload, do not sign in again, do not press **Start**, do not try the puzzle:
   passing a check is the owner's, on their own device, and a program that tries hardens it.
2. `x.mjs warn "<the words on the page>"`. Rest starts: 7 days after a first lock, 14 after a
   second within three months, 30 after a third. Then the account starts again low and climbs.
3. **Tell the owner now**, with the page's words. A phone code, an identity check or a face
   check is theirs alone.
4. Write what happened in your report, and work on what does not need X.

Only the owner ends a rest early (`resume --decided-by "<name>"`), after looking at the account
themselves. Never suggest it.

A page that does not load ("Something went wrong. Try reloading.") is how X answers a limit. The
program answers `not_loaded` and closes X for twenty to forty minutes. Never reload in a loop;
twice in a day, stop for the day.

## Setting up a routine

A routine that works X runs **inside the account's hours, at a different time every day**: in
NORC, "every working day at a different time between 9:00 and 11:30". One or two rounds a day
are plenty; each is one sitting. Give it a goal that is not a number of gestures ("every
question in the mentions has a draft within a day", "three posts a week ready for review"), and
a way to stop: a round that meets `sitting_cap`, `day_cap` or `rest` has done its work on X.

## Never

- Never like, repost, quote, follow, unfollow or send a direct message, with the program or with
  your own browser tool. If one would help, suggest it to the owner with your reason.
- Never reply under a post found by a search, or to someone who did not write to the account.
- Never call X's internal addresses yourself, replay a request seen in the page, or read a
  session cookie. Never use a tool that signs in with a password or exported cookies.
- Never work around a refusal of the program with your own browser tool.
- Never use a second account, or two tools on the same account.
- Never type a password, a code received by SMS or e-mail, or anything a check asks for. Never
  send the owner to approve an app that is not their own.
- Never post the same text twice, or on two accounts; never post about a trend because it
  trends; never delete a post to publish it again.
