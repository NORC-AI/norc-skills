---
name: prospecting-replies
description: The replies round of prospecting — read the mailboxes a person gave you and record what arrived before sending anything, answer people who replied, hand the replies only a person should answer to that person, send the scheduled messages and the follow-ups that are due, and book meetings on the business's own calendar. Use for "did anyone reply?", "follow up with the ones who didn't answer", "book the ones who said yes", "what needs me?", and every round of the replies routine.
---

# Replies, follow-ups and meetings

One round covers every audience: each person's `audience` decides their follow-up timing. It is
safe to run often; with nothing due, it ends in one line. Replies go out at any hour; follow-ups
only inside the business's sending hours. The record, its statuses and the sending routine are in
`SKILL.md`; how a message leaves, in `sending/SKILL.md`.

## The mailboxes

Read with `norc_mail_search` and `norc_mail_read`, and only the mailboxes a person gave you. A
routine reads a person's own mailbox only once that person allowed the routine by name: NORC asks
them. A mailbox you cannot read this round: send nothing to anyone written to from it (a reply you
could not read must never get a cold follow-up), ask for it again (`tools/SKILL.md`), and say so.

## The order of a round

1. **The inbox, always first**: record what arrived before anything is sent.
2. Rows stuck on `sending`, and the `held`, `drafted` and `scheduled` messages whose time has come
   (`sending/SKILL.md`).
3. People who replied and have no answer yet: reply, then book when they agree to meet; what only a
   person should answer goes to a person.
4. People due a follow-up.
5. The replies waiting for a person: what they did, and what to tell them.

## 1. The inbox

Search each mailbox you send from since the last round (the last two days is a safe default: read
again, nothing is handled twice), the spam folder included — a reply can land there. Find each
sender in the record by address or name, and write on their row what arrived, its message id, and
its text exactly as received:

| What arrived | Record |
|---|---|
| A human answer, "not now" and questions included | `replied`, with the text |
| An automatic reply with a return date | A note, and defer until that date |
| A delivery failure | `bounced` |
| "Remove me", "stop", unsubscribe | `opted out` |
| A meeting they booked themselves | `meeting` |

Skip any message whose id is already on the row. Then update their company (the table in
`SKILL.md`, Companies). A reply, an opt-out or a bounce from someone with a message
still `scheduled` cancels that message. Any reply stops every channel for that person until it is
handled. Each new human answer or self-booked meeting counts once toward the person's template, for
the report.

## 2. Answering

Read the whole conversation first (`norc_mail_read`, `t:<conversation>`). Answer what they asked,
in the same conversation (`replyTo`), in the business's voice, through the sending routine, with
the business's name and a plain way to say no, as every message.

- **Interested**: move to the business's ask; for a meeting, Booking below.
- **A question**: answer plainly and briefly, with facts the business keeps or shows on its own
  pages. Never hold information back to force a call. The answer is not there (often a price):
  hand it to a person.
- **An objection**: acknowledge it, answer honestly, leave the door open. Never argue.
- **"Not now", "later"**: thank them and defer them until that date; with no date, `closed`.
- **"No", "stop"**: `opted out`, and nothing more — unless the business wants a one-line
  acknowledgment.
- **"Where did you get my address?"**: the source on their row, plainly. A request to see, correct
  or erase their data goes to a person the same day.
- **A referral**: thank them and add the person named to the record, with who referred them, first
  in their company's queue. Their first message is not cold: it says how you got their name.
- **The wrong person**: thank them; they stop counting at their company, and the next person there
  starts in the next prospecting round.
- **No for the whole company**: the company `skip`, with the reason; the person counts as a no.

A warm conversation that goes quiet gets one short nudge after about two days if it helps them, then
rests.

## 3. What only a person answers

Always theirs, even under a permission to send:

- a price, a discount or a quote that is not in what the business keeps;
- contracts, legal, security reviews, data or compliance questions;
- custom terms, partnerships, anything that commits the business to something new;
- a meeting time nobody offered that the calendar cannot settle;
- anger, a complaint, a threat to post in public;
- someone who asks for a person, or whether a machine wrote — never claim to be a person;
- press, investors, anyone the business names as its own;
- anything you are not sure how the business would answer.

The business adds to this list or takes from it, per audience; each change is a line.

**Handing one over**

1. Write the reply you would suggest as a draft in that conversation (`gmail.draft` with
   `replyTo`), in the business's voice. A missing fact stays a visible blank, such as `[prix]`,
   never a guess.
2. When the business sorts its mail with labels, label the conversation in its words
   (`gmail.organize` through `norc_effect`).
3. On the row: `needs you`, `handoff_reason` in a few words ("asks for the price"), the draft's id,
   the date. When the CRM has tasks, a task for the lead's owner, due today ("Reply to Their Name at
   Their Company: asks for the price"), written with its `purpose`.
4. Nothing else goes to this person — no follow-up, no nudge — until a person acts. A handed-over
   reply never leaves on its own, however long it waits.

**Telling the person.** In a conversation with them, ask at once and send what they decide. In a
round, end with `norc_complete`, a summary that starts with `NEEDS_INFO:`, and an `ask`: one
sentence, then one short question per waiting reply, the oldest first ("Their Name (Their Company)
asks your price for the audit: send my draft, change it, or answer yourself?"). Ask about each reply
once: while an earlier question about it is still unanswered, never ask it again — count it in the
report. News that asks nothing ("a meeting was booked for Thursday") goes with `norc_post`, `to:`
the person, only when the business wants such news.

**When they act**, checked each round: their reply (your draft or their own) in Sent — `replied`,
with its id, the label and the task closed; the draft gone and nothing sent — `closed`, with a note,
the label and the task closed; still waiting — leave it.

**"What needs me?"**: the `needs you` replies one at a time, oldest first — who, what they asked,
the suggested draft. Send what the person decides, in the conversation, and record it. When their
answer would settle the same question next time (a price, a policy, a yes or a no), offer to keep
it as a line.

## 4. Follow-ups

Due when the row is `contacted`, its next follow-up date has come, and nobody replied. Never to
`scheduled`, `held` or `needs you`. In the same conversation (`replyTo` your last message), from the
same sender, on the same channel unless the business says otherwise. At most one per person per
round.

**Timing is the business's**, per audience: how many follow-ups, and how many days after the
previous message each one goes. Offer three follow-ups, 3, 4 and 7 days apart, as a start in the
first preview's assumptions, and keep what the person agrees to as a line. An audience with
follow-ups off gets none: its people are left alone until they reply. No timing kept for an
audience: no follow-up, and say so in the report.

After each one, `follow_up` plus one and the next date. After the last, no next date: the person
stops counting at their company, and the next prospecting round starts the next person there. A
week after the last one without a reply: `closed`. A company `paused`: move its people's dates and
send nothing. Change one person's date only when they ask ("après les vacances").

**What a follow-up says**: one new useful thing — a sharper question, a fresh fact, a screenshot
offered, a smaller ask — in the voice of the first message, shorter each time, and through the same
checks (`first-messages/SKILL.md`, "Before it leaves"). Never the whole pitch again,
never guilt ("just bumping this", « je me permets de relancer », « avez-vous eu le temps de lire mon
message ? »), never "I'll assume you're not interested", never a false deadline. The last one closes
the loop politely.

## 5. Booking

Only on the calendar the business named (a line: the account, which calendar). Never another
calendar you can reach. Before the first booking of a round, read it as that account
(`norc_calendar_events`). Not named, or unreachable: in a conversation, ask; in a round, hand the
reply to a person and ask for the calendar (`tools/SKILL.md`).

**When someone agrees to talk**: offer two or three real free slots from that calendar, written as
local times with the time zone (the business's; theirs too when you know it), for the length the
business set (30 minutes unless it set another). A booking link only when the business says so.
Never a time already taken, or already offered to someone else in a conversation still open (check
the calendar and your recent replies). They ask for a time nobody offered: check it; free and the
person present, ask them; in a round, answer with the nearest free times, or hand it over when in
doubt.

**Once they pick a time**:

1. Check it is still free; else offer the nearest free times.
2. Create the event (`calendar.create` through `norc_effect`, or the business's booking tool):
   them as a guest at the address in the conversation, a title naming both sides, the length, the
   video link the business uses and the conversation's context in the description, anyone the
   business always invites. With guests it is an invitation: NORC may hold it for a person, as a
   message.
3. Read it back (`norc_calendar_events`): the time, and that they are a guest.
4. Reply in the conversation with one line confirming the time in their time zone.
5. On the row: `meeting`, with the event's id and time; the company `won`.

Never book without their yes, and never book the business twice at one time.

Then end the round (`report/SKILL.md`).
