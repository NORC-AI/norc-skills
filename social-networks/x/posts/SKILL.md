---
name: x-posts
description: Write and plan posts for X (Twitter) for a person or a company — who publishes, what fits in a post, what the ranking code X publishes rewards and punishes (dated, with what is folklore), links, hashtags, threads, media, timing, the "Automated" label, and what X's rules forbid by name. Use when asked for a post or a thread for X, a content plan there, or to publish on X.
---

# Posts on X

## Who publishes

**By default you write, the owner posts.** A post is the most public thing that carries their
name: they read it, change a word and press the button. Say so once, when you hand over the first
drafts, and that it is their choice, never an obligation. If they decide otherwise the program
publishes: each post after their yes to that very text (`setup --post ask`), or without asking
(`setup --post agent`). X's rules forbid automating its website, by name, so that decision is
theirs to take knowingly: `../SKILL.md` says what to tell them first.

```sh
node …/x.mjs post --text-file post.txt --dry-run   # a rehearsal: nothing goes out
node …/x.mjs post --text-file post.txt             # one post, when the owner decided so
node …/x.mjs record post <its address> --by hand   # the owner posted it themselves
```

Either way, **the text they approved is the text that goes out**, to the letter. A draft changed
after their yes is a new draft.

## What fits in a post

- **280 weighted characters**, for everyone: an emoji or a Chinese, Japanese or Korean character
  counts double, a link counts for a fixed number whatever its length (X's developer
  documentation, "Counting characters", read 4 December 2026). Count before you hand over.
- **Up to 25,000 characters for subscribers** (Basic tier and up), readable by all; they can also
  edit a post for one hour, original posts and quotes only (X's Premium help page, snapshot of
  3 December 2026). Ask the owner whether the account subscribes. Never assume it.
- **Media**: up to four photos, or one GIF, or one video (X's API documentation, same day).
- **The account's own limit**: 50 original posts and 200 replies a day when it is not verified,
  every device counted together (X's limits page, in force since about 18 May 2026; it does not
  state the figure for paying accounts clearly). The program's budgets: `../safety/SKILL.md`.

## What X's ranking code rewards, and what it punishes

X publishes the code that ranks the For You feed (`xai-org/x-algorithm`), with its weights since
13 August 2026, and changes it almost daily. What follows was read at the commit of 3 December
2026. An independent log saw a weight change in at least six releases between 13 October and
2 December: hold on to the mechanisms, not the numbers, and never promise the owner a reach.

For each viewer, a model predicts how likely they are to reply, share, mute and so on; each
probability is multiplied by a weight, and the sum ranks the post.

| In the code on 3 December 2026 | So, in a draft |
|---|---|
| Copying a post's link weighs 20.0 and sending it by direct message 5.0, against 0.708 for a like | The test the code supports: would a reader send this to a colleague? Write for that reader, not for likes |
| A predicted reply weighs 5.0, plus 15.0 when viewer and author follow each other (launched at 20 on 13 July 2026, set to 15 eleven days later) | What the people the owner already talks with would answer counts most. A real question, never bait |
| The negative weights dwarf the positive ones: a predicted report −234.0, a mute −58.8; "not interested" and a block are of the same order | A post that irritates costs far more than a liked one earns. In doubt, cut the provocation |
| Each further post by the same author in one load of a viewer's feed is multiplied down: ×0.625 for the second, lower for each one after, never under ×0.25 | Posts in a row compete with each other. Space them |
| A post older than 48 hours is dropped from For You | A post lives two days. A subject that deserves more gets a new post with something new in it |
| Time spent reading is a positive term, "not dwelled" a negative one | Say the claim in the first words, and keep only what is worth reading. No source gives a word count |
| Authors with few impressions get a lift (parameters named for a 50,000-follower cap and a post age of two hours; how they apply is our reading of the names) | A small account is not shut out. Promise nothing |
| Replies and reposts by accounts the viewer does not follow are dropped from For You | Replying under strangers' posts opens no feed, and X polices it: `../engagement/SKILL.md` |

## What is known, and what is folklore

| Question | What is known on 4 December 2026 | So |
|---|---|---|
| Hashtags | No hashtag term in the code. Elon Musk, 17 December 2024: "Please stop using hashtags. The system doesn't need them anymore" (reported by the press). X's authenticity policy names excessive, unrelated hashtags; its API rejects a post with more than one cashtag | None by default, very few at most |
| A thread or a long post | Nothing solid: no thread term in the code, no large-sample study. The later posts of a thread are replies: they carry the ×0.75 factor the code gives replies, and extra branches of one conversation are collapsed | The first post carries the thread and must stand alone. Choose by what the idea needs and what the owner already does. `post` publishes one post: hand a thread over as numbered posts, in order |
| Length | No source gives a best length. The code rewards time spent reading | As long as the idea needs. No target |
| Media | The code's video terms are at 0.0 on 3 December 2026, and text comes first in both Buffer studies quoted under Links | An image or a video when it shows what the text cannot. Never one added for reach |
| Spacing | Posts in a row are ranked down (above). No verified gap exists: the "60 minutes" that circulates is marked "reported", not verified, by the digest that gives it | Never several in a row |
| Best hour | Nothing solid. The window that circulates (weekday mornings, Buffer's 2026 report) is a vendor's average over its own customers | When the owner's readers are there and the owner can answer; then look at their own posts' results |
| Paying for Premium | Official for replies only (X's Premium help page: "reply prioritization"). No multiplier in the scoring parameters. Buffer, a scheduling vendor, on 18.8 million posts by about 71,000 of its customers' accounts (August 2024–August 2025): a median post is seen under 100 times on a regular account, about 600 on Premium, over 1,550 on Premium+. What goes together, not the cause | Useful to keep expectations straight. The owner's decision |
| Communities, Articles | No ranking data and no study | Nothing to advise |

Folklore, or out of date: "a reply is worth 13.5 likes, 75 if the author answers it" (X's code of
April 2023; the 2026 weights have no term for an author answering a reply); "one report cancels
hundreds of likes" (wrong, in X's own words: the weights multiply predictions for one viewer, not
counts); "bookmarks count" (no bookmark weight in the published code); "video wins"; "links are
penalised"; "put the link in the first reply". Do not state these as facts.

## Links

- **The code**: no link penalty in what X publishes (searched on 4 December 2026), and opening a
  link has a positive weight, a small one.
- **X**: its then head of product, Nikita Bier, said in October 2025 and again in April 2026 that
  links are not "deboosted": the in-app browser hid the post, so people forgot to like or reply
  (reported by the press, Nieman Lab among them; his own posts need an account to be read).
- **Measured**: Buffer, on the same 18.8 million posts of its own customers (14 October 2025):
  link posts from non-paying accounts have a median engagement of 0 % since March 2025; on
  Premium accounts, links about 0.28 %, images 0.42 %, video 0.85 %, text 0.90 %. Its 2026 report
  again puts text first and links last on X. Both can be true: fewer reactions to link posts,
  so lower predicted probabilities for the next ones.
- **"Link in the first reply"**: nothing supports it as a rule. Buffer calls it "not foolproof".
- Through X's own API (when a workspace has it: `../SKILL.md`), a post with a link is billed
  $0.20 against $0.015 without (X's price list, read on 4 December 2026).

So: **put the substance in the post**, so that it is worth reading without the click, and a link
only where it serves the reader. Never build a post around one.

## The "Automated" label

X's developer guidelines ask an automated account to turn on the "Automated" profile label
(Settings → Your account → Automation, linked to an account a person runs), to say in its bio
that it is a bot and who runs it, and to honour "stop" at once (read on 4 December 2026).

When the owner posts what you drafted, a person publishes: X's staff said in May 2026 that
proofreading with AI is fine, and that autonomous agents posing as humans are not (reported by
the press). When the owner has the program publish, no human is "tapping on the screen", the
words X's then head of product used in February 2026 for the accounts it suspends (same). Tell
them, when they make that choice, that X asks such an account for the label and the bio line.
Turning them on is their gesture, in their settings.

## What never to write

Named in X's rules (automation rules, updated April 2026; authenticity policy):

- **A post about a trending topic**, written because it trends: automated posting about trending
  topics is forbidden.
- **A duplicate or a near-duplicate**: of an earlier post, or the same text on two accounts.
- **Hashtag stuffing**, links as the bulk of what the account posts, and unsolicited mentions
  in bulk: do not tag people who are not part of the story.
- **Post and delete**: never delete a post to publish it again at a "better" moment.
- **Engagement exchange**: no group that agrees to like or repost each other, nobody asked to
  react on the hour. It is useless too: X's note in the code says that opening a post directly,
  outside the home feed, "has no ranking impact".

And **engagement bait** ("reply YES", "repost if you agree"): the mute or the "not interested"
it earns weighs far more than the replies it collects.

## Before you hand a draft to the owner

1. It fits: 280 weighted characters, counted. Or the account subscribes and the idea needs more.
2. One idea, said in the first words. Every fact in it comes from what the owner gave you.
3. Somebody would send it to a colleague. Nobody would mute the account for it.
4. The substance is in the post; a link only where it serves the reader.
5. No hashtag without a reason, no bait, no trending topic, no duplicate, no stray mention.
6. It does not land in a row with another post.
7. It went through `../../writing-like-a-person/SKILL.md`, and sounds like their own posts.
8. You hand it over with the fact it rests on, the media if any, and the day you suggest.
