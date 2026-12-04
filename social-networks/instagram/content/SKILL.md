---
name: instagram-content
description: Prepare a Reel, a carousel, a photo or a Story for an Instagram account — how each surface ranks according to Instagram itself, what three large vendor studies measured and the myths they refuse, the caption, hashtags and alt text, the two questions before every media post (AI label, paid partnership), the publishing sheet, and reading the statistics with the owner. Use when asked for an Instagram post, Reel, carousel, Story, caption or content plan, or to publish or schedule one.
---

# Reels, carousels, photos and Stories

## Who publishes

**By default you write, the owner posts.** You prepare the file, the caption and the publishing
sheet; they post in the Instagram app, or you publish through the tool once they said yes to
that very post (NORC may also ask them to approve the write). Say so with the first drafts, and
that it is their choice. What they approved goes out to the letter: the tool cannot edit a
caption afterwards, and a draft changed after their yes is a new draft.

**Later.** The API does not schedule: you schedule yourself (`norc_propose {kind: "later", …}`)
and publish at that hour, once you checked that their yes still stands. Prepare the upload
then: Meta drops one not published within 24 hours. No tool: the owner posts from your sheet.

## How Instagram says it ranks

Each surface ranks its own way ("Instagram Ranking Explained", 31 May 2023; Search: a 2021 page).

| Surface | What Instagram says it looks at |
|---|---|
| Feed | The viewer's activity; the post (how fast it is liked, commented, shared and saved, its time); its author; the history between the two. Five gestures are predicted: a few seconds spent, a comment, a like, a share, a tap on the profile photo. Feed "does not give preference to reels over photos" (creators FAQ) |
| Stories | Followers only: viewing history, likes and messages exchanged, closeness |
| Explore | Predicted likes, saves and shares; a post's popularity counts "much more" than in Feed |
| Reels | Predicted reshare, watching to the end, like, a visit to the audio page. Shown less: low resolution, a watermark, no sound, borders, mostly text, already posted on Instagram |
| Search | Text first: handle, name, bio, captions, hashtags, places |
| Any recommendation | Each eligible post is first shown to a small audience likely to enjoy it, followers or not; the best performers go to a wider one, and so on (30 April 2024) |
| What weighs most | "Engagement per viewer": watch time, shares, follows, likes, comments, profile visits (creators FAQ, undated). The head of Instagram named watch time, likes and sends, and three rates to watch: average watch time, likes per reach, sends per reach; likes weigh a little more with followers, sends with non-followers (January 2025, as reported by Social Media Today) |

## What three large studies measured

Tool vendors' studies: they show what goes together, not what causes what. Never promise a reach.

| Study | Sample | Found |
|---|---|---|
| Buffer, 2025–2026 | Its own customers: more than 45 million posts over its reports, of which 4 million Instagram posts for reach (data of 2022–2024) | Reels reach 1.36 times as many people as carousels and 2.25 times as many as single images. Median engagement per person reached: carousels 6.9%, images 4.4%, Reels 3.3% |
| Socialinsider, February 2026 | 67.5 million posts of 579,000 brand accounts with 1,000 to 1 million followers | Likes and comments per follower in 2025: carousels 0.55%, Reels 0.52%, images 0.37%. Follower growth about halved in every size band |
| Metricool, June 2026 | 24.4 million posts, about 375,000 accounts, January–February 2025 against 2026; read in its press material (the report is gated) | In a year, single images lost 22% of reach and 25% of interactions. Carousels get nine times the saves of single images. A Reel is watched about 8.5 seconds on average |

So: a Reel to reach people who do not follow yet; a carousel for what people save and engage
with; a single image is the format in decline, though Feed holds nothing against it.

| You will hear | What is known |
|---|---|
| "The first 30 minutes decide everything" | "No, we can confirm this isn't true!" (creators FAQ) |
| "20 to 30 hashtags", "hashtags in the first comment" | 5 at most since 18 December 2025; reported not to add reach (the head of Instagram, 2025, via Social Media Today); for search, "in the caption, not the comments" |
| "Shadowban" | Instagram denies hidden penalties and points to Account Status (`../SKILL.md`) |
| "Post at 11 am", "at 7 pm" | No official hour. Instagram: when your audience is active |
| "A giveaway lifts reach" | A prize for engagement is against the Spam standard; contest promotion is not recommended |
| "Stories lift the feed ranking", "editing or deleting a post hurts", "125 characters show before 'more'", "a carousel is shown a second time" | No Instagram page was found that says so: folklore until one does |

## Format by format

| Point | What is known |
|---|---|
| Reel: length | People who do not follow are recommended videos of **3 minutes or less** (creators FAQ); the API takes 3 seconds to 15 minutes. On 2.7 million Reels of Buffer's customers, those of 90 to 179 seconds reached about 7% more than their account's average, those over 180 seconds about 49% less. No shorter target is sourced: as long as the idea needs |
| Reel: the first 3 seconds | They must hold the viewer (Instagram says it twice). An ending that turns or reveals something gets rewatched (its Reels page) |
| Reel: the picture | Vertical 9:16, full screen, the highest resolution, no border, no text over most of the frame, no watermark from another app (Instagram's eligibility tips) |
| Reel: text on screen | "About half of videos are watched without sound" is attributed to the head of Instagram, second-hand only (Buffer's guide, 23 October 2026). Subtitles are sensible; there is no figure to promise |
| Reel: cover | A 9:16 JPEG whose centre square is what the grid shows, or a moment of the video |
| Reel: sound | Trending audio "can also impact distribution" (FAQ). Through the tool the sound is the file's own: Meta's Audio API (1 June 2026) attaches audio from a catalogue that "may vary from what appears in the native app", and your hint does not name it. A Reel that needs a sound from the app is the owner's to post |
| Trial Reel | Since 10 December 2024, shown to non-followers first: Instagram's way to test an idea |
| Carousel | Through the API: up to 20 images or videos, no Reel inside; all are cropped to the ratio of the first; one caption for the whole; alt text image by image |
| Photo | Through the API: JPEG only (convert a PNG), 8 MB, ratio from 4:5 to 1.91:1 |
| Story | For followers, not for reach. Instagram's tips: several Stories per moment, stickers (poll, quiz, questions, countdown), highlights. The API publishes an image or a video of 3 to 60 seconds and no sticker (link, poll, location): a Story with one is the owner's to post |
| Collab | Instagram recommends it for content made together. The API takes up to 3 collaborator usernames, not on a Story. The owner names them, never a comment or a message |
| Original, always | Made for this account. Since 30 April 2026 the rule covers photos and carousels: screenshots of other people's work, even credited, do not count (`../SKILL.md`) |

The other file limits: `../../one-idea-several-networks/SKILL.md`.

## The caption

- **The first line carries the post.** No Instagram page was found saying where a caption is
  cut: write a line that stands alone, and aim at no character count.
- **The words people search.** Search matches the caption's text: say plainly what the post is
  about. No long caption unrelated to the content (Recommendations Guidelines), no bait (FAQ).
- **2,200 characters, 20 @-mentions, 5 hashtags.** Instagram's Help Center: "You can use up to
  5 tags on a post"; Meta's API reference still says 30, and whether the API refuses a sixth
  was not checked. Keep to 5, precise, in the caption. In Metricool's sample, posts with a
  hashtag did worse than average (a result it calls confounded itself).
- **A question** drew about 37% more comments in that sample. Only if the owner wants answers.
- **Alt text** for every image (not for video), up to 1,000 characters: what it shows, for a person.
- The voice: `../../writing-like-a-person/SKILL.md`. No invented figure, client or result.

## How often, and when

- Instagram: the accounts whose followers grow fastest post, on average, 10 or more Reels a
  month; the best time is when the account's own audience is awake and active.
- Buffer (2.1 million posts of 102,000 customer accounts): 3 to 5 posts a week go with about
  twice the follower growth of 1 or 2; more adds less each time. Its best slots (9.6 million
  posts: Thursday 9 am, Wednesday noon and 6 pm) are averages, not this account's hours.
- A plan: one line per post with the idea, the fact it rests on, the format, the day. A post
  with no fact behind it is marked "needs a fact from you".

## Two questions before every media post, and the sheet

1. **Was any of it made or changed with AI so that it could pass for a real photo, video or
   recording?** If you made it with an AI tool, say so when you ask. Yes: it carries the AI
   label. Meta's publish call takes it since 22 June 2026; if your tool refuses the field, the
   owner posts in the app and sets it. Never drop the label to get a post out.
2. **Is it paid for, or made for or with a brand?** Yes: the owner posts it, with the label.

When each label is due: `../../one-idea-several-networks/SKILL.md`. Then one block per post:

```text
Account      @handle · professional account: yes / no
Format       Reel · carousel · photo · Story
Files        in order: path in your folder, type, ratio, length, size
Cover        Reel only: a JPEG, or the second of the video to show
Caption      the final text (n of 2,200 characters), its 0 to 5 hashtags inside
Tagged       @mentions (20 at most) · collaborators (3 at most, named by the owner)
Alt text     one per image
By hand      what only the app does: Story sticker, sound from the app, partnership label
AI label     yes / no, answered by … on …
Partnership  yes / no, partner @…
When         date, hour, time zone
Who posts    the owner in the app · you through the tool, after their yes of … to this text
```

## Reading the statistics with the owner

The tool returns the account's numbers (views, reach, accounts engaged, interactions, follows
and unfollows) and each post's (views, reach, likes, comments, saves, shares), up to 48 hours
late. "Impressions" and "plays" are gone: it is views. Wait two days before judging a post.

| Format | Look at | Why |
|---|---|---|
| Reel | Shares and likes per reach; average watch time when the statistics return it | The rates the head of Instagram named; sends weigh more with non-followers |
| Carousel | Saves and shares per reach | What the format does best in the studies |
| Photo | Likes and comments per reach | Two of the gestures Feed predicts |
| Story | Views and reach, replies when the statistics return them, read the same day | The numbers last 24 hours, and there are none under 5 viewers |

Rates, not raw counts, against this account's own earlier posts: the studies do not even divide
alike (Socialinsider by followers, Buffer by reach). In the owner's language, say what you see
and what you would try next. A weak week is never explained by a penalty nobody has seen.
