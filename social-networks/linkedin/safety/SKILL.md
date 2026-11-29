---
name: linkedin-safety
description: Keep a LinkedIn account out of trouble — the limits and the rhythm the program enforces and why, what a warning looks like and what to do the minute it appears, how to set a routine's hours, and what must never be done. Read once before working on an account, and again on any warning, "limit reached", captcha or restriction.
---

# Keeping the account safe

## Why this exists

An agent was told only "go slowly, like a person, so the account is not at risk". On its
second day it ran eight searches and opened a thread's commenters one profile after another, in
about four minutes. LinkedIn warned the account that day. A sentence does not hold; a count
does. So the limits below are in a program (`li.mjs`), and you do not get around them.

Another team published what restricted one of their accounts: fifteen invitations in its whole
life — and 189 reading passes a day, at intervals of exactly five and six minutes, from 7 a.m.
to 11 p.m. A real Chrome, a home address and human typing hid none of that. **What a network
sees first is the shape of the day**: how often, how regularly, at what hours.

## What LinkedIn says

- Its User Agreement (§8.2) forbids bots and automated methods to add contacts, send messages,
  comment, like or share, and forbids copying profiles. Its help pages say accounts that use
  such tools "can be restricted". So the owner decides, knowing it (`../SKILL.md`, rule 1).
- It publishes no number for invitations. It names the causes of a restriction: many
  invitations in a short time; many ignored, left pending or marked as spam; too many waiting;
  a suspected automation tool. "Most restrictions are removed within one week"; LinkedIn does
  not shorten the wait, and withdrawing invitations does not lift it.
- About 100 invitations a rolling week is what everybody observes. It is not a promise.
- A note is 200 characters. A free account can add one to about three invitations a month.
- A withdrawn invitation cannot be sent again to the same person for up to three weeks.
- A free account has a monthly limit of people searches and profile browsing. It starts again
  on the 1st. LinkedIn does not show how much is left.

## What the program enforces

Per account, whoever makes the gesture — the program, you with your own tool, or the owner by
hand (`record` writes those down: they count the same).

| Gesture | By default, a day | A rolling week | Ceiling (a day · a week) | Wait after one |
|---|---|---|---|---|
| Invitation | 15 | 80 | 20 · 100 | 50 s – 4 min |
| Profile opened | 35 | 160 | 80 · 350 | 25 s – 2 min |
| Search | 7 | 30 | 15 · 60 | 70 s – 5 min |
| Other page read (a post, the invitations sent, the inbox) | 60 | 300 | 150 · 700 | 10 – 50 s |
| Message | 20 | 80 | 40 · 150 | 1 – 5 min |
| Reaction | 20 | 80 | 40 · 150 | 20 s – 2 min |
| Comment | 6 | 25 | 15 · 50 | 2.5 – 10 min |
| Invitation withdrawn | 10 | 40 | 25 · 100 | 15 – 70 s |
| Everything together | 100 | — | 160 | — |

The owner can lower or raise a budget (`setup --invites-per-day 10`), never above the ceiling.
The default leaves room under LinkedIn's 100 for the invitations they send themselves.

And the rhythm, which matters more than the numbers:

- **No two days alike.** Each day's budget is a share of the above, drawn for that day (55 to
  100 %). About one day in seven is a light one, one in ten has no invitation, one working day
  in sixteen has nothing at all. Asking twice gives the same answer: the draw is per day.
- **Working hours of the account's own time zone**, Monday to Friday unless set otherwise, in
  a window that opens and closes at a slightly different minute every day. Never at night.
- **Sittings.** Six to fourteen gestures, then a real break of fifty minutes to two and a half
  hours; four sittings a day at most.
- **A wait after every gesture**, drawn again each time.
- **A slow start.** An account new to these notes begins at 5 invitations a day and climbs by
  2 each working day; searches and visits climb the same way.
- **One hand.** The account types at its own speed (40 to 60 words a minute), with the pauses
  of somebody thinking; its pointer travels in curves and misses a little.

## NORC keeps its own count too

Apart from the program, NORC counts every LinkedIn page your browser opens — whether the
program opened it or you did with your own browser tool. Past 30 pages in five minutes, 90 in
an hour or 300 in a day, the browser refuses to go to LinkedIn or act there until the window
clears, and tells you until when (`ceiling`). The program, working inside its budgets, stays
far under these; a burst made by hand does not. There is no other way in, and looking for one
is the mistake this exists to stop: work elsewhere, and say in your report that the ceiling
was reached.

## A warning: what it looks like, what you do

It looks like: a page asking to verify the account or solve a puzzle; an address containing
`/checkpoint/`; "unusual activity"; "your account has been temporarily restricted" (« votre
compte a été temporairement restreint »); "you've reached the weekly invitation limit"; a
sign-in page where there was none; pages that come back empty; the month's searches used up.

The program sees most of them, stops, starts the rest by itself and answers `warning` (or
`hold` for the invitation limit alone). If **you** see one with your own tool:

1. **Stop.** Do not reload, do not sign in again, do not try to pass the check: every automated
   retry hardens the block.
2. `li.mjs warn "<the words on the page>"`. Rest starts: 7 days after a first warning, 14 after
   a second within three months, 30 after a third. Then the account starts again from almost
   nothing (3 invitations a day, 1 search) and climbs.
3. **Tell the owner now**, with the page's words: only they can look at the account, on their
   own device. If LinkedIn asks them for an identity document or a phone check, that is theirs.
4. Work on other sources meanwhile (`prospecting/SKILL.md`), and write what happened in your
   report.

Only the owner ends a rest early (`resume --decided-by "<name>"`), after looking at the account
themselves. Never suggest it.

The weekly invitation limit is narrower: invitations stop for seven days, the rest goes on.
One invitation that goes through later does not prove the quota is back.

## Signs to watch between warnings

- **Acceptance.** Above 30 % of invitations accepted is healthy; around 20 %, look at who you
  invite; at 10 % or less, stop inviting cold and fix the targeting first. Judge on
  invitations at least two weeks old: nine acceptances in ten come within two weeks.
- **Invitations waiting.** LinkedIn counts them against the account. Run `sent` once a week and
  withdraw those older than three weeks, a few per sitting (`invitations/SKILL.md`).
- **Sameness.** Never the same text to several people: LinkedIn compares messages.

## Setting up a routine

A routine that works LinkedIn runs **inside the account's hours, at a different time every
day**. In NORC, a schedule can carry a window: "every working day at a different time between
9:00 and 11:30", and a second one "between 14:00 and 17:00". Two rounds a day are plenty; each
is one sitting. Never a round at night, never one every hour, never the same minute twice.

Give the routine a goal that is not a number of gestures ("25 qualified leads waiting", "every
reply answered within a day"), and a way to stop: a round that meets `sitting_cap`, `day_cap`
or `rest` has done its LinkedIn work and goes on elsewhere — other sources, the CRM, drafts.

## Never

- Never call LinkedIn's internal addresses yourself (`/voyager/api/…`), replay a request seen in
  the page, or read a session cookie. The gestures go through the page, as a person's do.
- Never open profiles in a row to "check" a list. Read the list (`people`, `post`, `sent`,
  `connections`): the names on it are not profile visits.
- Never work around a refusal of the program with your own browser tool.
- Never use a second account, a fake profile, or two tools on the same account.
- Never type a password, a code received by SMS, or anything a security page asks for.
- Never join or organise groups that like and comment on each other's posts, and never have
  several agents react to the same post: LinkedIn calls it artificial engagement and limits it.
