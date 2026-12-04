# Instagram: where each claim comes from

For maintainers, not for agents. Every claim used in `social-networks/instagram/` with its
source. All sources were checked on **4 December 2026**, read-only and without a sign-in (Meta's
developer pages as raw Markdown, Help Center and creators pages as raw HTML, press and vendor
studies through search and fetch). Change a claim in a part only with a source re-read on a new
date, and change its row here in the same commit.

Kinds: **primary** (Instagram's or Meta's own page, read directly), **press** (a named outlet;
the original Instagram post was not opened: instagram.com and threads.com need a session),
**study** (a tool vendor's study: correlation, not causation), **repo** (read in the repository),
**observed** (community reports, no official source), **NORC** (NORC's own code, version 0.203).

Short forms: `HC n` is `https://help.instagram.com/n`; `IGP /x` is
`https://developers.facebook.com/documentation/instagram-platform/x`; `CR /x` is
`https://creators.instagram.com/x`; `ref …` is a page of the API reference under
`IGP /instagram-graph-api/reference/`.

Community skills and "awesome" lists are not a source: the two most-starred packs that cover
Instagram (64,207 and 11,742 stars) are unsourced heuristics, and one states "Reels get 2x reach
of static posts", which Instagram's FAQ contradicts for Feed.

## `social-networks/instagram/SKILL.md`

| Claim | Source | Kind |
|---|---|---|
| The tool: four areas, publish from a file in the agent's folder, a write may wait for approval, no caption edit, no scheduling, `norc_propose` for access and for later | NORC's Instagram integration and the hint it gives the agent | NORC |
| Professional accounts only; a personal account gets `(#10) Access is denied because the instagram account type is not business or creator` | `IGP /instagram-api-with-unified-login/eligibility-and-troubleshooting` | primary |
| Not through the API: filters, Story stickers (link, poll, location), music outside the Audio API's catalogue; scheduling is the caller's job | `IGP /content-publishing` · `IGP /content-publishing/audio-api` | primary |
| Not through the API: commenting on other accounts' posts (outside mentions), following, unfollowing, reading the feed | `IGP /comment-moderation` | primary |
| Terms of Use (effective 1 January 2025 on the page served): no "accessing or collecting information in an automated way without our express permission", logged in or not | HC 581066165581870 | primary |
| Automated Data Collection Terms (effective 7 October 2024): express written permission, through a formal process | https://www.facebook.com/legal/automated_data_collection_terms | primary |
| An account may be restricted for "automating access to, or collecting information in an automated way without our permission", or for using an app "to interact with Instagram in unauthorized ways" | HC 740480200552298 | primary |
| 17 October 2026: Meta's automated protections took the No Kings coalition's account offline for over an hour on a protest day; Meta's spokesperson attributed it to a spike of activity from a Claude tool reading profiles, posts and hashtags; admin access took longer; who ran the tool is not known | Reuters, via https://www.thestar.com.my/tech/tech-news/2026/10/19/meta-apologizes-after-suspending-no-kings-instagram-account | press |
| Instagram publishes no hourly or daily number for follows, likes, comments or messages made in the app; the numbers in circulation come from InstaPy's 2018–2019 quota example, GramAddict's 2025 example config and vendor blogs, which disagree | An absence on Instagram's pages · https://github.com/InstaPy/InstaPy (`docs/settings.md`) · https://github.com/GramAddict/bot (`config-examples/config.yml`) | observed |
| Spam standard: "either manually or automatically, at very high frequencies"; lower frequencies with other signals (repetitive content); bought or exchanged engagement; cash or equivalents for engagement; like/share-gating | https://transparency.meta.com/policies/community-standards/spam/ | primary |
| Apps that generate likes, follows or comments: activity removed, parts of the account limited, account "may be disabled" | HC 263751177667145 · HC 572730176521116 · https://about.instagram.com/blog/announcements/reducing-inauthentic-activity-on-instagram/ (19 November 2018) | primary |
| Recommendations Guidelines: the list of what is not recommended | HC 313829416281232 | primary |
| Originality: Reels in 2024, photos and carousels on 30 April 2026; "a significant percentage" over a rolling 30 days; borders, watermarks, subtitles, credits | `CR /blog/rewarding-original-creators-on-instagram` · `CR /original-content-guidelines/` | primary |
| Content protection (matching of original videos), 17 November 2026 | `CR /blog/introducing-content-protection/` | primary |
| AI label: unlabelled realistic AI content not recommended since 2 December 2026, the whole profile on repetition; the label carries no penalty; stylised or lightly edited content needs none | `CR /blog/evolving-our-approach-to-labeling-ai-generated-content` | primary |
| Paid-partnership label on publish since 22 April 2026, Facebook Login only, two sponsors at most | `IGP /changelog` · ref `ig-user/media` | primary |
| Instagram names collabs, remix and the paid-partnership label as the correct ways to include third-party work | Research, section 5 (the line names no page: re-read on the originality pages) | primary, page to confirm |
| Posts per 24 hours: 100 in the guide; 50 in the guide's carousel section, in `media_publish` and in `content_publishing_limit` ("currently 50"); a carousel counts as one | `IGP /content-publishing` · ref `ig-user/media_publish` · ref `ig-user/content_publishing_limit` | primary, pages disagree |
| 400 containers per rolling 24 hours; a container expires after 24 hours | `IGP /content-publishing` · ref `ig-user/media` | primary |
| Comments: 50 per query, top-level only, no time filter | `IGP /comment-moderation` | primary |
| Messages: 1,000 bytes of text; private replies 750 an hour per account | `IGP /overview` · `IGP /private-replies` | primary |
| Statistics: up to 48 hours late; user metrics 90 days, media metrics up to 2 years, Story metrics 24 hours and an error under 5 viewers; some metrics need 100 followers; `views` replaced `impressions` and `plays` | `IGP /insights` and the two insights reference pages | primary |
| Account Status: removed content, features lost, eligibility for recommendations, Search and Suggested Accounts, appeal | HC 539126347315373 · HC 653964212890722 | primary |
| Instagram denies hiding content without explanation and points to Account Status | https://about.instagram.com/blog/announcements/instagram-ranking-explained | primary |
| Error 2207051 ("We restrict certain activity to protect our community…"), error 2207050 ("The Instagram account is restricted": the user must open the app) | The error-codes page of the API reference | primary |
| "Try again later" when inauthentic activity is detected | HC 230786120405165 | primary |
| "We suspect automated behavior on your account" | Users' reports since 2024; the matching official page is HC 740480200552298 | observed |
| Login alerts, forced password change, selfie or video review | https://github.com/subzeroid/instagrapi (best-practices and challenge docs) | repo |
| `media_publish` can answer 2207051 although the post went live | https://github.com/gitroomhq/postiz-app (`libraries/nestjs-libraries/src/integrations/social/instagram.provider.ts`) | repo |
| The best-known private-API library tells business users to "prefer official Instagram APIs" | https://github.com/subzeroid/instagrapi (README) | repo |
| The "Never" list | The rules above, as concluded in the research's verdict (section 7, "What I would not build") | — |

## `social-networks/instagram/content/SKILL.md`

| Claim | Source | Kind |
|---|---|---|
| Ranking by surface: Feed, Stories, Explore, Reels; what Reels show less (31 May 2023) | https://about.instagram.com/blog/announcements/instagram-ranking-explained | primary |
| Search matches text (handle, name, bio, captions, hashtags, places); "in the caption, not the comments" (2021) | https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works | primary |
| "Engagement per viewer"; 3 minutes or less for non-followers; the 30-minute myth; no preference for Reels in Feed; 10 or more Reels a month; best time; trending audio; no clickbait or bait | `CR /faq` (© 2026, answers undated) | primary |
| Small audience first, then wider (30 April 2024) | `CR /recommendations-and-originality` | primary |
| Watch time, likes, sends; the three rates; likes for followers, sends for non-followers (January 2025) | https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/ (22 January 2025) | press |
| Hashtags do not increase reach (February and May 2025) | https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/ (18 December 2025) | press |
| 5 hashtags since 18 December 2025: "You can use up to 5 tags on a post" | HC 351460621611097 | primary |
| The API reference still says 30 hashtags; caption 2,200 characters, 20 @-mentions | ref `ig-user/media` | primary, pages disagree |
| Buffer: reach by format (4 million posts, data of 2022–2024), engagement by reach, frequency (2.1 million posts, 102,000 accounts), Reel length (2.7 million), slots (9.6 million); 45 million posts overall | https://buffer.com/resources/data-best-content-format-social-media/ (19 March 2026) · https://buffer.com/resources/how-often-to-post-on-instagram/ (13 August 2025) · https://buffer.com/resources/instagram-reels-length · https://buffer.com/library/best-time-to-post-on-instagram | study, Buffer's customers |
| Socialinsider: 67.5 million posts, 579,000 brand accounts; engagement is (likes + comments) ÷ followers | https://www.socialinsider.io/social-media-benchmarks/instagram (20 February 2026, modified 4 November 2026) | study, brands only |
| Metricool: 24.4 million posts, about 375,000 accounts, January–February 2025 against 2026 | https://metricool.com/instagram-research-study/ (June 2026) | study, from its press material |
| Reels: 9:16, full screen, highest resolution, no borders, text not over most of the frame | `CR /blog/instagram-recommendations-eligibility-tips-creators` | primary |
| An ending that turns or reveals something | `CR /reels` | primary |
| "About half of videos are watched without sound"; Stories are not the best way to reach new people | https://buffer.com/resources/instagram-algorithms/ (23 October 2026), citing the head of Instagram | press, second-hand |
| Formats through the API: image JPEG 8 MB, 4:5 to 1.91:1; carousel 20 items cropped to the first, caption on the parent; Reel 3 s to 15 min; Story 3 to 60 s, no stickers; cover (`cover_url`, `thumb_offset`); collaborators (3, not on Stories); alt text 1,000 characters, images only (24 March 2025) | `IGP /content-publishing` · ref `ig-user/media` | primary |
| Audio API (1 June 2026), "may vary from what appears in the native app"; `is_ai_generated` (22 June 2026) | `IGP /changelog` · `IGP /content-publishing/audio-api` | primary |
| Trial Reels (10 December 2024) | `CR /blog/instagram-trial-reels` | primary, read through a search excerpt |
| Story tips (several per moment, stickers, highlights); Collabs recommended for content made together | Research, section 5 (the lines name no page) | primary, page to confirm |
| The statistics the tool returns | NORC's hint · `IGP /insights` | NORC, primary |
| The folklore row | Research, section 4.5: no primary source found for any of the four | an absence |

## `social-networks/instagram/community/SKILL.md`

| Claim | Source | Kind |
|---|---|---|
| Replies only to top-level comments, not to hidden ones, not on live video; hide and unhide; delete; answering mentions | `IGP /comment-moderation` | primary |
| A conversation only after the user writes first; 24 hours; the 7-day human-agent tag with its own approval; one private reply within 7 days of a comment; requests idle for 30 days; the General folder; "Allow access to messages" | `IGP /overview` · `IGP /instagram-api-with-instagram-login/messaging-api` · `IGP /private-replies` | primary |
| An escalation path to a human; disclosure of automation where the law requires it (California, Germany) | Meta's developer documentation, `business-messaging/instagram-messaging/overview` (path as noted in the research) · HC 655277382759165 | primary |
| "Like or authentically reply to comments on your reel within the first 7 days" | `CR /faq` | primary |
| 21% more engagement where the account replied | Buffer (the research names no separate report or sample for this figure) | study, Buffer's customers |
| Recurring questions in messages as content ideas | Research, section 5 (the line names no page) | primary, page to confirm |
| Tools built on private replies | https://github.com/diwennee/openreply · https://github.com/Shudesu/ig-harness-oss | repo |
| "Instagram will never send you direct messages about your account in the Instagram app"; security e-mails only, listed in the app for 14 days; the warning signs; `phish@instagram.com` | HC 514187739359208 · HC 670309656726033 · HC 760602221058803 | primary |
| Copyright-complaint extortion; 13 fraudulent strikes admitted in court | https://www.malwarebytes.com/blog/scams/2026/09/copyright-scammers-get-instagram-accounts-suspended-and-demand-payment (10 September 2026, on a BBC investigation) | press |
| Meta's AI support assistant talked into changing account e-mails; two-factor accounts resisted (per Krebs, as cited) | https://www.malwarebytes.com/blog/ai/2026/06/metas-ai-support-bot-happily-handed-instagram-accounts-to-hackers (4 June 2026) | press |
| Fake brand collaborations: malicious contracts, fake portals, bank details | https://www.bitdefender.com/en-us/blog/hotforsecurity/instagram-scams | press, undated guide |
| No public case of a comment or message written to hijack a third-party agent on Instagram | Research, section 6 | an absence |
| Likes API (22 April 2026); mass-liking for growth is what the Spam standard targets | `IGP /changelog` · ref `ig-user/user-likes` · the Spam standard | primary |

## Not verified, contradictory, or left out on purpose

**Official pages contradict each other** (the parts say so and keep to the stricter value):

- 50 or 100 API posts per 24 hours; 5 hashtags (Help Center) or 30 (API reference); 20 carousel
  items (guide, reference) or 10 (error table).
- Whether Standard Access reaches real customers in messaging: the Instagram Platform pages say
  yes for accounts you own, the Messenger Platform overview says role holders only.

**Not verified** (said in a few words in the parts, or left out):

- Whether the API rejects a sixth hashtag, accepts 3:4 images, or edits a caption after
  publishing (the parts follow NORC's hint: no caption edit).
- Whether NORC's tool passes publish fields its hint does not name (`is_ai_generated`,
  `alt_text`, `cover_url`, `collaborators`, `trial_params`). The content part hedges the AI
  label ("if your tool refuses the field"). To test on a real account.
- When Instagram requires the paid-partnership label: its branded-content policy was not read.
  The parts only say the label exists, ask the question and leave the post to the owner.
- A dated report of a fake "Meta Verified" message; a dated study of giveaway or impersonation
  scams. Instagram's help page names "offering verification services" as a scam sign.
- The on-screen wording and addresses of web checkpoints (no signed-in session was used).
- Alt text behaviour in the app; the Help Center wording on search-engine indexing.

**Left out on purpose:**

- Every "safe" number of follows, likes, comments or messages a day: bot authors' and vendors'
  observations on accounts their owners were ready to lose.
- The head of Instagram's 2026 "ranking series" (originality, recency, posts under 24 hours
  old, small accounts "auditioned") and "carousels get a second chance": second-hand only.
- "About 125 characters before 'more'", "spread posts out rather than back-to-back": no primary
  source found.
- Google and Bing indexing of public posts (10 July 2025): press only.
- The "AI-generated profile" label (31 August 2026): about accounts that present an AI person.
- Socialinsider's posting mix (8 Reels, 5 carousels, 7 images a month): what brands do, not a
  target; its page is inconsistent in places (it writes "24% YoY" for a 4% drop).
- API features NORC's hint does not name or that depend on the login setup: hashtag search,
  Business Discovery, product tags, polls and comment prompts on a caption, deleting a post,
  the Likes API as a gesture, the Click-to-Direct 7-day window, webhooks, token lifetimes,
  per-second call rates, the follow limit (7,500).
- Meta's lawsuits and takedowns against automation software (2019 to 2022), star counts and
  the list of open-source tools: background for maintainers, in the research file.
