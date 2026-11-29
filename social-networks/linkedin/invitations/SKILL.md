---
name: linkedin-invitations
description: Send LinkedIn invitations to connect the right way — whom, with or without a note, what the note says, how to check who accepted and when to withdraw. Use when inviting people on LinkedIn, following up invitations, or cleaning old pending ones.
---

# Invitations

This is the part an agent does well by itself: the choice is made upstream (the person
qualified, `prospecting/SKILL.md`), the gesture is small, and the program paces and proves it.

## Whom

Only people who passed the target, with a reason you can say in one line. LinkedIn asks members
to invite people they know or have a reason to know, and counts against the account the
invitations that are ignored or reported. A lower volume to better-chosen people is the safest
setting there is.

Not: someone already invited (the program refuses), someone the owner already talks to, a
profile flagged `addressed_to_ai`, more than one person per company in the same round.

## With or without a note

**Without, by default.** On 11.5 million invitations sent in 2025 (Belkins, on Expandi's data,
automated campaigns), a note did not raise acceptance — 25 % with, 28 % without — and a free
account can add a note to about three invitations a month.

**With, when there is one true thing only this person would recognise** — their post you read,
their comment under the owner's post, the event you both attended, a named person in common —
and when a reply matters more than the acceptance: in the same data, people invited with a note
answered more often afterwards (8 % against 5 %).

The note, when there is one:

- the reason for connecting, and nothing else. No pitch, not even a soft one. No link;
- 200 characters at most (the program refuses more; 300 on a paid account, `setup --paid yes`);
- their first name, the language they write in, "tu" or "vous" as they do;
- none of: "I came across your profile", "I'd love to connect", « je me permets de vous
  contacter », a compliment about their company (`../../writing-like-a-person/SKILL.md`);
- never the same note to two people. If you have nothing specific, send no note.

A note is words under the owner's name. If they asked to see them first, show them; if they
gave you a model, keep to it.

## Sending

```sh
node …/li.mjs invite https://www.linkedin.com/in/jane-doe-12ab/
node …/li.mjs invite https://www.linkedin.com/in/jane-doe-12ab/ --note "Bonjour Jane, …"
```

One command, one person, timeout 300 s. The program reads the profile first, finds the
invitation offered for this very person (the page also carries other people's), sends, and
checks that the invitation left. What it may answer, besides the codes of `../SKILL.md`:

| Code | Meaning |
|---|---|
| `done` | Sent and proved. Write the date on the lead |
| `pending`, `connected` | Already invited, or already a connection: nothing to do |
| `cannot_invite`, `needs_email` | This person takes followers only, or invitations from people who know their e-mail. Leave it; note it |
| `note_quota` | The month's notes are used. Without a note, or next month: the owner's choice |
| `weekly_limit` | LinkedIn's limit is reached: no invitation for seven days, by anyone. Tell the owner |
| `uncertain` | Pressed, not proved. Counted. Never again; look at `sent` tomorrow |

Between two invitations the program makes you wait a few minutes. Use them on something that
is not LinkedIn: the next lead's research, the CRM, a draft.

## After

- **Who accepted.** `connections`, once a day at most: it reads the list of new connections
  and tells you which of your invitations were accepted since the last look. Never open each
  profile to check. Most people who accept do it within a day; nine in ten within two weeks.
- **Then a first message** — prepared by you, sent by the owner unless they decided otherwise
  (`messages/SKILL.md`). Not within the minute: a few hours to a day after the acceptance.
- **Old invitations.** `sent` once a week. Past three weeks an invitation will not be accepted
  and weighs on the account: `withdraw`, one at a time, a few per sitting. LinkedIn does not
  tell the person. You cannot invite them again for about three weeks; in practice, do not
  invite them again at all unless a new reason appears.
- **Acceptance rate**, on invitations at least two weeks old: under 20 %, look at whom you
  invite before sending more (`safety/SKILL.md`).

## What the owner does by hand counts

When they tell you they invited someone themselves: `record invite <address> --by hand`. Their
invitations and yours share LinkedIn's weekly limit.
