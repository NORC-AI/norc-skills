# YouTube: where each claim comes from

For maintainers, not for agents. Every claim used in `social-networks/youtube/` with its primary
source. All sources were opened on **4 December 2026**. "Direct" means the page's text was read;
"summary" means it is known through an automated summary and the wording is not verbatim.
`HC n` stands for `https://support.google.com/youtube/answer/n`.

Change a claim in a part only with a source re-read on a new date, and change the row here in
the same commit. Community skills and "awesome" lists are not a source: the most-starred YouTube
skill is a single commit, and a 64,206-star marketing pack has two YouTube facts wrong.

## `social-networks/youtube/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Terms forbid access "using any automated means (such as robots, botnets or scrapers)" unless a public search engine or with prior written permission; version dated 15 December 2023 | https://www.youtube.com/t/terms | Direct |
| API uploads from unverified projects no longer locked private; no `privacyStatus` means public by default (2 November 2026) | https://developers.google.com/youtube/v3/revision_history | Direct |
| What the API covers: upload fields (title, description, tags, privacy, `publishAt`, made for kids, synthetic media, paid placement), thumbnails, captions, localizations, playlists, comments (list, reply, moderation status) | https://developers.google.com/youtube/data/reference/rest/v3/videos · https://developers.google.com/youtube/v3/determine_quota_cost | Direct |
| No API method for pin, heart, end screens, cards, the title and thumbnail test, the related video of a Short | Method lists of the `comments`, `videos`, `thumbnails` resources (an absence) | Direct |
| `posts` resource: pilot for approved partners, general availability planned for 2027 (16 November 2026) | https://developers.google.com/youtube/v3/revision_history | Direct |
| Analytics data is 48 to 72 hours late | https://developers.google.com/youtube/analytics · https://developers.google.com/youtube/analytics/data_model (cited as a group in the research) | Direct |
| "Specific and express consent" before automated uploads, comments, likes; express consent before a privacy change | https://developers.google.com/youtube/terms/developer-policies | Direct |
| Default quota per project per day: 100 `videos.insert`, 100 `search.list`, 10,000 units for the rest; a reply costs 50 | https://developers.google.com/youtube/v3/determine_quota_cost | Direct |
| More quota goes through the audit form | https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits · https://support.google.com/youtube/contact/yt_api_form | Direct |
| Spam policy: comment spam, mass-production with automated tools or AI, repetitive polls, engagement manipulation, scraped content, malicious clickbait; covers unlisted and private content; AI disclosure "is not a free pass"; asking viewers to like or subscribe is allowed | HC 2801973 | Direct |
| Fake engagement: nothing may artificially increase metrics; a hired promoter's methods count as yours; "a human user's primary intent is to authentically interact with the content" | HC 3399767 | Direct |
| "Inauthentic content" (renamed 15 July 2025): templates, slideshows, scrolling text; same intro, outro and series format allowed | HC 1311392 | Direct |
| What must and need not be disclosed as altered or synthetic; disclosure alone does not limit audience or earnings; Studio says "AI use", the upload page "Altered content" | HC 14328491 | Direct |
| Made for kids: no end screen (HC 6388789), not in the test (HC 13861714), no posts for such channels (HC 11912631); the declaration is `status.selfDeclaredMadeForKids` | Pages named · videos resource | Direct |
| Paid promotion: `paidProductPlacementDetails.hasPaidProductPlacement` has no default since 16 November 2026 | https://developers.google.com/youtube/v3/revision_history | Direct |
| Warning by e-mail and in Studio; training and 90 days; first strike: one week without uploads, live streams, scheduling, Premieres, custom thumbnails, posts, playlist edits; three strikes in 90 days; copyright strikes separate | HC 2802032 | Direct |
| Fake sponsorship e-mails since late 2019, cookie theft that bypasses two-step verification, 1.6 million messages blocked, about 4,000 accounts restored, move to WhatsApp, Telegram, Discord (20 October 2021) | https://blog.google/threat-analysis-group/phishing-campaign-targets-youtube-creators-cookie-theft-malware/ | Direct |
| Private video from an official-sounding channel about monetisation, phishing links in its description | https://support.google.com/faqs/answer/14329556 | Direct |
| Fake copyright notices, fake Google sign-in, three-day deadline (15 April 2026) | https://www.malwarebytes.com/blog/threat-intel/2026/04/fake-youtube-copyright-notices-can-steal-your-google-login | URL and date checked; content from a summary. The part says so |
| Comments that make people think you are someone else are named | HC 2801947 | Direct |
| YouTube never asks for a password by e-mail, message or phone; check a brand deal on a publicly listed number | HC 16281336 | Direct |
| Roles (Owner, Manager, Editor…); a role is safer than sharing a password | HC 9481328 | Direct |
| The "Never" list | The policies above, as concluded in the research's verdict | — |

## `social-networks/youtube/videos/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Two goals; "finds videos for your audience"; the three steps; both watch measures; relative and absolute watch time; "has no opinion" on format; does not know monetisation status; AI videos "recommended as broadly" | HC 16533387 · HC 16089387 · HC 141805 | Direct |
| Search ranking; the signals for a Short | HC 11914225 (and its Shorts tab) | Direct |
| Myths: tags, publish time, upload pace, breaks, one weak video, changing a title, unlisted then public, demonetised videos, channel country | HC 141805 · HC 146402 · HC 16533387 | Direct |
| AI declaration alone does not limit the audience | HC 14328491 | Direct |
| Hashtags: up to three by the title, past 60 all ignored, no spaces, no descriptive tags or repeated sentences in the description | HC 6390658 | Direct |
| Subscriber count is not the active audience | HC 16766712 | Direct |
| No primary source for: loop bonus, link penalty, edit penalty, `#Shorts` in the title | Research, section 4.2 (an absence) | — |
| 300,000 videos: titles of 30 characters or fewer, about 60 % more views; text on thumbnails, about 19 % fewer (6 February 2026) | https://1of10.com/blog/what-actually-makes-a-youtube-video-go-viral-in-2025/ | Vendor study, summary |
| 507,478 videos: titles over 75 characters break out more often; text slightly better (21 August 2026) | https://eden.so/blog/what-makes-a-good-youtube-thumbnail/ | Vendor study, summary |
| Title 100 characters, description 5,000, no `<` or `>`; clickable links need verification or advanced features; tags: 500 characters, spaces count two more, silent drops | https://developers.google.com/youtube/data/reference/rest/v3/videos | Direct |
| Title advice (accurate, important words first, branding last, few caps and emoji, searchable or intriguing); thumbnail advice (for whom, one idea, rule of thirds, readable text, one story with the title, shoot photos) | HC 12340300 · HC 141805 ("loud" titles) | Direct |
| Thumbnail format, 4:5 crop, strike for a thumbnail, phone verification, no disclosure for an AI thumbnail | HC 72431 · HC 9890437 · HC 14328491 | Direct |
| A/B test: three versions, desktop, advanced features, exclusions, winner on watch time, two weeks, "no winner" | HC 13861714 | Direct |
| "Intro" at 30 seconds; dips and spikes | HC 9314415 | Direct |
| Description: first lines, main words, unique, lists, "Correction:" card | HC 12948449 | Direct |
| Chapters: `00:00`, three at least, ascending, 10 seconds, manual over automatic, none with an active strike | HC 9884579 | Direct |
| End screens (5 to 20 seconds, 25-second video, four elements, not for kids) and cards (five, external links for partners) | HC 6388789 · HC 6140493 | Direct |
| Shorts: up to three minutes since 15 October 2024, blocked over one minute with a copyright claim; 1080p; on-screen text; audio library for personal use; related video | HC 15424877 · HC 10059070 · HC 13380879 | Direct |
| Shorts view is a start or replay (31 March 2025); Shorts thumbnails (3 November 2026); public views from the first frame (27 August 2026) and with TV co-viewing (16 November 2026) | https://developers.google.com/youtube/v3/revision_history | Direct |
| Captions and video language; automatic dubbing (default on, not editable, 120 minutes, "auto-dubbed") | HC 2734796 · HC 15569972 | Direct |
| Premieres; "When your viewers are on YouTube" | HC 9080341 | Direct |
| Sustainable pace, batches, scheduling | HC 13616979 | Direct |
| Daily upload limit with no published number; strikes lower it | HC 10383400 | Direct |
| No universal click-through rate; the 9 % to 3.5 % example | HC 16767369 | Direct |
| First 24 hours on Home and Suggested; one change at a time; 90 days | HC 15086271 | Direct |
| Analytics API 48 to 72 hours late; subscribers about 48 hours behind | https://developers.google.com/youtube/analytics · https://developers.google.com/youtube/analytics/data_model (cited as a group in the research) | Direct |

## `social-networks/youtube/community/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Comments can carry an image or a GIF (30 September 2026; all users in November 2026) | https://developers.google.com/youtube/v3/revision_history | Direct |
| Studio filters for questions and unanswered comments; pin to clarify, ask, point or thank; a heart may notify; reply to answer or thank; no rule on speed or length | HC 11913117 | Direct |
| Spam detected from text or behaviour, "for instance, repeatedly posting comments" | HC 9482362 | Direct |
| No published limit of comments per hour | Research, section 2.3 (an absence) | — |
| Held for review: None, Basic, Strict, Hold all; up to 60 days; comments with links | HC 9483359 | Direct |
| Impersonation in comments | HC 2801947 | Direct |
| Posts: kinds, rhythm, not in Germany, not for made-for-kids channels; platforms named (Canva, Hootsuite, Sprinklr, Sprout Social) | HC 11912631 · HC 9409631 | Direct |
| Posts have an unpublished daily limit, lower without phone verification; a strike stops them | HC 9890437 · HC 2802032 | Direct |
| Fake engagement and comment spam on other channels | HC 3399767 · HC 2801973 | Direct |
| No published case of YouTube comments aimed at agents that reply | Research, section 6.2 (an absence) | — |
| Injection through a transcript (14 May 2023) and through a comment on another site (20 August 2025) | https://embracethered.com/blog/posts/2023/chatgpt-plugin-youtube-indirect-prompt-injection/ · https://brave.com/blog/comet-prompt-injection/ | Summary. The part says so |

## Not verified, or left out on purpose

- **No number given, because no validated one exists**: title length, text or faces on a
  thumbnail, hook wording, best hours, Shorts length, reply speed or length, comments per hour,
  uploads, thumbnails or posts per day.
- **Studio's own analytics delay**: not on the pages read. The part gives the API's delay and
  says so.
- **Made for kids and paid promotion**: no Help Center page about either was read. The parts
  use the API fields and what other pages say, and name no Studio label for them.
- **API default of public**: the revision history adds that some uploads may default to private
  depending on the creator's account settings.
- **Can a Manager or Editor authorise the API for the channel?** Not verified. The entry only
  says that roles exist.
- **Page not named in the research**: the 15 minutes before phone verification and the 256 GB or
  12 hours ("Help Center"); the upload errors of commercial channels with Shorts library music.
- **Left out, known through summaries only**: the 2021 blog post on "valued watch time"; the
  interviews of January 2025 and 1 September 2026 (10 % click-through among subscribers, a peak
  a month after upload, disabled comments); the 2022 warning and timeout for abusive
  commenters; the 30 June 2022 changes against comment impersonators; the March 2025 fake video
  of YouTube's CEO; the Pew study of 2019; the April 2023 Shorts study.
- **Left out, no sample given**: "90 % of the best-performing videos have custom thumbnails"
  (YouTube's own "fun fact").
- **Left out, not the agent's work today**: OAuth scopes, the "Personal" project type, app
  verification, quota costs other than a reply, the Reporting API, Hype, thumbnail file size
  (50 MB through the API since 14 September 2026; Studio's limit was not read), the maximum
  length of a comment (not verified).
- The usual impersonator reply ("write to me on another app") is described in the community
  part as the common form; no primary page gives that wording.
