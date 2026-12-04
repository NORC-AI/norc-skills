# TikTok: where each claim comes from

For maintainers, not for agents. Every claim used in `social-networks/tiktok/` with its primary
source. All sources were opened on **4 December 2026**. "Direct" means the page's own text was
read; "summary" means it is known through an automated summary: the gist holds, the wording is
not verbatim, and the parts quote none of it.

- `CA slug` stands for `https://www.tiktok.com/creator-academy/en/article/<slug>`.
- `HC id` stands for `https://www.tiktok.com/support/faq_detail?id=<id>` (the old
  `support.tiktok.com` addresses redirect there).
- `BA id` stands for `https://business-api.tiktok.com/portal/docs?id=<id>` (TikTok API for
  Business, version 1.3).
- `CG` is `https://www.tiktok.com/community-guidelines/en/integrity-authenticity` (released
  25 August 2026, in force since 24 September 2026).
- "NORC" is the tool's own description and hint in NORC's code, version 0.203.

These pages do not render without JavaScript; each was read through the public content address
its own page calls, signed out. Change a claim in a part only with a source re-read on a new
date, and change the row here in the same commit. Community skill packs are not a source: a
marketing pack with more than 64,000 stars states fixed best hours and "under 30 seconds", which
TikTok's pages and the studies below do not support.

## `social-networks/tiktok/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| What the tool does and does not do (statistics, publishing from a file in the agent's folder, comments: list, answer, like, hide, delete its own; no caption edit, no deletion of a post, no scheduling, no direct messages); its three areas; a write may wait for approval; `norc_propose` | NORC | Direct |
| The Accounts API serves a brand's or creator's owned accounts: publishing, comment moderation, insights; access after an app review | BA 1737944384433218 | Direct |
| "We strictly prohibit automation tools, scripts, or other tricks designed to bypass our systems…"; the spam list; "like-for-like" promises ineligible for the For You feed; the AI label rule (realistic-looking scenes or people; removed, restricted or labelled by TikTok) | CG | Direct |
| What is banned even with the AI label | CG, as reported in the research (that line carries no read mark of its own: re-read before changing it) | Direct, to confirm |
| Two commercial disclosures (`is_brand_organic`, `is_branded_content`) | BA 1762228496095234 · BA 1803630424390658 | Direct |
| Commercial Music Library only for content that promotes a brand, product or service; licences "don't cover the commercial use of music in content" | HC 7636670088170773013 · CA `unlimited-sound-library` | Direct |
| Unoriginal content and someone else's visible watermark or logo are ineligible for the For You feed | CA `tiktok-originality-policy` | Direct |
| Terms forbid automated extraction of data without TikTok's approval | https://www.tiktok.com/legal/page/us/terms-of-service/en (15 July 2026) · https://www.tiktok.com/legal/page/eea/terms-of-service/en (July 2026) | Summary: no section number or wording is given in the part |
| "six video posts per minute with an upper limit of 15 per day" per account; the same for photo posts | BA 1762228496095234 · BA 1803630424390658 | Direct |
| 40 queries per minute per account and endpoint | BA 1738084416214017 | Direct |
| No published number for follows, likes or comments; "Following too fast": "could temporarily disable your account" | HC 7078299669406816773 (the absence: no TikTok page found) | Direct |
| Many largely similar comments in a short time are flagged as spam and hidden | BA 1776065099288577 | Direct |
| Account check: the path in the app, the last 30 posts, what it scans, green check mark or red mark | CA `account-check` · HC 7543604781319756294 | Direct |
| Where notices appear; the warning bar in Analytics; strikes (warning strike, per policy area and feature, 90 days, permanent ban at a threshold) | CA `guidelines-moderation-status-and-appeals` · HC 7543604781940791864 | Direct |
| Few views are not necessarily ineligibility | CA `video-not-recommended` | Direct |
| "Shadowban" is not a word TikTok uses | The pages above (an absence) | Direct |
| A refusal "that speaks of spam, of too many posts or of a ban on posting" | Error names of TikTok's other API (`spam_risk_too_many_posts`, `spam_risk_user_banned_from_posting`), https://developers.tiktok.com/doc/content-sharing-guidelines | Summary. The Business API's own error texts were not read: the part names no code |
| TikTok USDS Joint Venture LLC runs TikTok in the United States since January 2026 and retrains the recommendation system on US data; no documented effect on reach | https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en (22 and 23 January 2026) | Summary |
| Business Messaging API not available to accounts registered in the EEA, Switzerland or the UK | BA 1832184145137922 | Direct |
| Unofficial tools say themselves that accounts get banned; an uploader that copies the browser's cookies | READMEs of `makiisthenes/TiktokAutoUploader` and `wkaisertexas/tiktok-uploader`, read with `gh api` | Direct |
| Trends and searches in the app: "Creation inspiration", Creator Search Insights | CA `Getting-discovered-with-Search` for Search Insights; the research names no page for "Creation inspiration" | Direct |
| Nothing added by a tool (watermark, logo, promotional text) | https://developers.tiktok.com/doc/content-sharing-guidelines | Summary |
| Statistics run 24 to 48 hours late | BA 1746624508278786 · NORC | Direct |
| The "Never" list | The rules above, as concluded in the research's verdict | — |

## `social-networks/tiktok/videos/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Three families of signals; "For most users, user interactions… are generally weighted more heavily than others" | HC 7655285288050104852 | Direct |
| The system predicts like, share, comment or skip and ranks on the prediction | CA `guidelines-recommendation-system-intro` | Direct |
| Search: "content information… is generally weighted more heavily"; Search "values relevance over video views and engagement" | CA `driving-video-traffic-search` (the research gives this one address for both quotations; check which page holds the first) | Direct |
| "trim any lulls and use quick cuts"; "content quality over followers" | Creator Academy; the research does not name the articles | Direct |
| Length: about 1.1 million videos, +43% and +96% median reach, 86% under a minute, the author's conclusion (17 March 2025) | https://buffer.com/resources/longer-tiktoks-get-more-views-data/ | Vendor study |
| Frequency: 11.4 million posts, 150,000+ accounts, +17%, +29%, +34%, median around 500 (8 October 2025) | https://buffer.com/resources/how-often-should-you-post-on-tiktok/ | Vendor study |
| 2.3 million posts, 92,000 accounts: views per video −31%, video posts +72%, image posts +140%, 96% of reach within 10 days (May 2026) | https://metricool.com/tiktok-study/ | Vendor study, summary of press-release figures |
| 40.7 million videos, 257,000 brand accounts: views down for small accounts, up for large ones (22 April 2026, updated 4 November 2026) | https://www.socialinsider.io/blog/tiktok-stats/ | Vendor study; direction only, its page contradicts its own tables |
| Video ahead of photo posts on median engagement, no sample or definition (19 March 2026) | https://buffer.com/resources/data-best-content-format-social-media/ | Vendor study, weak |
| Followers are not a direct factor (18 June 2020) | https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en | Summary |
| "less is more", two or three relevant hashtags, overloading "can actually work against you"; niche hashtags | CA `elements-of-tiktok-video` · CA `video-traffic-the-for-you-feed` | Direct |
| Stuffed keywords "can get your video flagged for spam"; no need to edit in TikTok or CapCut; one theme, keywords said, written and on the cover; "accurately and objectively"; Creator Search Insights and "Content gap" | CA `driving-video-traffic-search` · CA `Getting-discovered-with-Search` | Direct |
| The AI label does not affect distribution | HC 7636670084747893268 · CA `ai-generated-content-label` · BA 1762228496095234 | Direct |
| "Most active times", last 7 days | CA `analytics-tool-video-performance` | Direct |
| "1 to 4 posts a day", "warm-up", deleting videos | No TikTok page found (an absence) | — |
| Reach tied to the account's region, not the caller's address | BA 1776983576127490 | Direct |
| First seconds: "first three seconds", "ideally within the first 5 seconds", opening words, the question answered at the end | CA `video-traffic-the-for-you-feed` · CA `elements-of-tiktok-video` · CA `Understanding-and-engaging-with-your-audience` · CA `longer-video-content-strategy` | Direct |
| "hook + go in-depth + call-to-action"; no required length; formats for longer videos | CA `building-a-sustainable-posting-routine` · CA `longer-video-content-strategy` | Direct |
| "Authenticity over aesthetics"; what to avoid; text on screen; over 30% of surveyed users watch on mute | CA `elements-of-tiktok-video` · CA `avoid-common-creation-mistakes` | Direct |
| A Business Account's picker shows the Commercial Music Library only; Music Usage Confirmation; outside music can be muted | HC 7636670088170773013 · CA `unlimited-sound-library` · CA `choosing-background-music` · https://ads.tiktok.com/help/article?aid=10005905 (July 2025, summary) | Direct |
| Cover: readable text, 9:16 at 1080x1920, one template | CA `video-covers-thumbnails` | Direct |
| Photo post: up to 35 photos, swiped, with sound, text and stickers | Help Centre, "Making a post" (address not kept in the research) | Direct |
| No TikTok page gives creative advice for photo posts | The Creator Academy list, 191 articles on 4 December 2026 (an absence) | Direct |
| Repeatable format; playlists from 10,000 followers, one playlist per video | CA `build-a-repeatable-format` · CA `tool-playlists-intro` | Direct |
| Reply to a comment with a video, Stitch, one day of the schedule for them; trends with an angle of one's own | CA `building-a-thriving-community` · CA `video-traffic-the-for-you-feed` | Direct |
| "Post more often!…"; "your exact posting cadence is totally up to you" | CA `video-traffic-the-for-you-feed` · CA `8-tips-for-becoming-a-successful-TikTok-creator` | Direct |
| What needs the AI label and what does not | CA `ai-generated-content-label` | Direct |
| "Creator labeled as AI-generated" cannot be changed after posting; mislabelling is a violation; automatic label with C2PA Content Credentials | HC 7636670084747893268 | Direct |
| A paid partnership cannot be private; comments, Duet and Stitch off unless the person turns them on; a photo post has comments only; the person chooses who sees the post, with no default | https://developers.tiktok.com/doc/content-sharing-guidelines | Summary. Written for the Content Posting API; the part says so and applies it to the Business API |
| File limits (1 GB, 3 to 600 seconds, 360 px, 23 to 60 fps; 35 images, 20 MB each); caption 2,200, photo title 90 and caption 4,000, 30 mentions, line breaks; the `post_info` fields named in the sheet | BA 1762228496095234 · BA 1803630424390658 | Direct |
| TikTok fetches only addresses verified for the app, so the file is sent from the agent's folder | NORC · BA 1762228496095234 | Direct |
| TikTok Studio schedules; 10 days on one page, 30 on another | HC 7078299678101477893 · CA `building-a-sustainable-posting-routine` | Direct (the two disagree) |
| Content check lite, "only preliminary" | CA `content-check-lite` | Direct |
| Which statistics exist; the daily ones need TikTok for Business | BA 1746624508278786 · NORC | Direct |

## `social-networks/tiktok/community/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Comments on owned posts: list, reply, like, hide; 1,200 characters; the warning on similar comments | BA 1776065099288577 | Direct |
| Only the account's own comments can be deleted | NORC; a vendor's capability page says the same of fan comments: https://www.sprinklr.com/help/articles/channel-limitations-distributed/tiktok-business-api-capabilities-and-limitations-in-sprinklr-distributed/67efa7b879ba2163f6c3a209 (summary) | Direct |
| Answer quickly; answer a comment with a video | CA `building-a-thriving-community` | Direct |
| No documented case of text written for AI agents in TikTok comments; cases in comments on other networks | An absence on TikTok; https://brave.com/blog/comet-prompt-injection/ and https://arxiv.org/html/2506.07153v2 | Summary |
| Fake brand deals: a "campaign brief" file that harvests tokens or session data (2 February 2026) | https://www.bitdefender.com/en-us/blog/hotforsecurity/how-any-creator-or-influencer-tiktok-account-can-be-taken-over-using-fake-brand-deals | Summary |
| Copyright threats and badge offers (Abnormal Security, November 2021) | https://www.malwarebytes.com/blog/scams/2021/11/phishers-target-tiktok-influencers-with-verification-promises-and-copyright-threats/ | Summary |
| Videos whose steps end in a command that installs an infostealer (May 2025) | https://www.trendmicro.com/en_us/research/25/e/tiktok-videos-infostealers.html | Summary |
| TikTok never asks for a password or a code; free likes, fans, crowns or coins; e-mails "dangling things like a verified badge as bait"; a genuine support request is an in-app notification | HC 7543604785317091846 · CA `security-FAQs` | Direct |
| Impersonation: same picture, near-identical name, reposted content; banned unless the name says fan or parody | CA `report-appeal-impersonation` | Direct |
| "using bots or scripts to write fake reviews or comments, or to increase likes or shares"; like-for-like | CG | Direct |
| 40 queries per minute | BA 1738084416214017 | Direct |

## Not verified, or left out on purpose

- **No number given, because TikTok publishes none**: follows, likes or comments per day or
  hour. The figures on blogs (about 200 follows a day, 500 to 1,000 likes, about 200 comments)
  are unsourced and disagree with each other.
- **Left out, TikTok's own figures with no sample**: videos with background music get "98% more
  views"; 96% of time spent in the For You feed; 50% of time on longer content. Only the mute
  figure is kept, and the part says it has no sample.
- **Left out, weak figures**: Socialinsider's numbers (the part keeps the direction); Buffer's
  engagement rates by format; every number in the scam reports (accounts targeted, views, the
  deadline in the fake notice).
- **In TikTok's Business API docs but not in NORC's hint, so not written as something the agent
  can do**: sending a post to the app's drafts (`upload_to_draft`), a Commercial Music Library
  track by id (`music_sound_info`, Discovery API), a custom cover address, a top-level comment,
  the comment webhook, the Mentions API, the benchmark of insights.
- **Liking a comment**: NORC describes the tool as liking comments, and TikTok documents the
  call; the hint as read on 4 December 2026 spells out no like call. Check the hint.
- **Who sees a video published through the Business API**: `privacy_level` was read for photo
  posts only. The sheet says so; re-read BA 1762228496095234.
- **Commercial content**: the text of TikTok's Branded Content Policy was not read. The parts
  rest on the API's two fields and on the summarised guidelines for publishing apps.
- **Guidelines for publishing apps**: read through a summary, and written for the Content
  Posting API, which NORC's tool does not use. Whether they require a visible AI switch is not
  verified.
- **The Business API's error codes and texts**: not read.
- **The vendor studies**: the research gives no read mark for the Buffer and Socialinsider
  pages. Re-read a page before changing one of its figures.
- **Scheduling window in TikTok Studio**: 10 or 30 days, TikTok's pages disagree; no number is
  given as a rule.
- **United States**: no page documents what the retrained system changed for reach.
- **Left out, not established**: creative practice for photo posts; posting hours; hashtag
  formulas; "warm-up" routines; the effect of deleting videos.
- **Left out, known through summaries or without a page**: the Transparency Center's list of
  predicted actions; the rule against two posts in a row from one creator; invisible watermarks
  and the "see less AI content" control (tests announced on 19 November 2025); the scopes
  `video.manage` and `video.collab`; the Auto-Message features of Business Accounts; the
  `@tiktok.com` sender (stated for government and politician verification only).
- **Left out, not the agent's work**: the Creator Rewards Program (one minute at least, personal
  accounts, eight countries); the seven-day "Profile edits needed" notice; TikTok Studio's bulk
  upload; the Content Posting API's audit, its limits for unaudited apps and its five pending
  drafts; the Research API; TikTok's own tools for advertising agents.
