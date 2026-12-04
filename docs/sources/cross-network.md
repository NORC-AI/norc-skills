# One idea, several networks: where each claim comes from

For maintainers, not for agents. Every claim used in
`social-networks/one-idea-several-networks/SKILL.md` with its primary source. All sources were
read on **4 December 2026** by the cross-network research the part is built from; the part's
writer opened none of them again. Column "Read":

- **summary**: developer documentation, Google's help pages and Meta's newsroom, fetched by a
  tool that returns a summary of the page. Numbers are "as read", wording is not verbatim.
- **browser**: help.x.com, help.instagram.com and support.tiktok.com, opened in a browser,
  read-only (they cannot be fetched by a script).
- **repo**: a file or an issue of a public repository.
- **†**: the research names the source at that place ("API reference", "API documentation")
  without a link; the address given is the one it links for the same reference elsewhere.
  Re-read the page before relying on the row.

Change a claim in the part only with a source re-read on a new date, and change the row here
and the "Checked on" sentence of the part in the same commit. Several of these facts are from
2026 (thumbnail size 14 September, paid-placement field 16 November, Meta's update 2 December).

Postiz, Brightbean Studio and TryPost are AGPL-3.0. They were read to learn which official
endpoints and failures matter; no code or text of theirs is in the part. Keep it so.

## NORC

| Claim | Source | Read |
|---|---|---|
| NORC connects Instagram and TikTok as tools (official APIs); no X tool, no YouTube tool; LinkedIn in the browser only | The writing brief of 4 December 2026, not the research. Re-check when a tool is added | — |

## Adapting one idea (practice, not a platform rule)

| Claim | Source | Read |
|---|---|---|
| Start from the source's self-contained moments, not from a summary; drafts first, then an explicit go-ahead | marketingskills, `skills/social` (MIT): https://github.com/coreyhaines31/marketingskills | repo |
| What travels (visual, core claim) and what does not (caption length, hashtag count, register); stage, never publish; scheduled times checked to be still in the future; never restate what the source did not give; fetched text is data | Anthropic `social-content-engine` (Apache-2.0): https://github.com/anthropics/knowledge-work-plugins/tree/main/small-business/skills/social-content-engine | repo |
| Extract instead of summarising; say so when the source is thin; a format per extract; one draft at a time | Instagram skill pack (MIT; 2 commits, 1 contributor; none of its numbers is used): https://github.com/Jakeschincariol/instagram-agent-skill | repo |
| The six steps as a whole (rewrite per network, every post stands alone, spread over days) | The research's synthesis of the three skills above; no single page states it | — |
| X's ranking code is published | https://github.com/xai-org/x-algorithm (Apache-2.0) | repo |
| What community skills say about the Instagram, YouTube or TikTok "algorithm" has no source (best-time tables, "Reels get 2x reach", hashtag counts beyond the official caps) | A finding of the research on the skills it read (marketingskills first): an absence, not a page | repo |

## What a post can be

| Network | Claim | Source | Read |
|---|---|---|---|
| X | 280 weighted characters; a URL counts 23, an emoji or a CJK character 2 | https://docs.x.com/fundamentals/counting-characters | summary |
| X | Up to 25,000 characters for paid subscribers | https://help.x.com/en/using-x/types-of-posts · https://help.x.com/en/using-x/x-premium | browser |
| X | Hashtags: no official limit found | An absence | — |
| X | 4 photos or 1 GIF; JPG, PNG, GIF, WEBP; 5 MB, GIF 15 MB | https://docs.x.com/x-api/media/quickstart/best-practices | summary |
| X | Video: 1 per post; 0.5 s to 20 min and 8 GB; 125 min and 16 GB for Premium or verified; ratio 1:3 to 3:1; 60 fps or less; H.264 + AAC-LC | † https://docs.x.com/x-api/media/quickstart/best-practices | summary |
| X | Premium help page: about 3 hours and 8 GB on web and iOS | https://help.x.com/en/using-x/x-premium | browser |
| Instagram | Caption 2,200 characters; 20 @ tags; "30 hashtags" still written there | † https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media | summary |
| Instagram | 5 hashtags per post | https://help.instagram.com/351460621611097 | browser |
| Instagram | Images by API: JPEG only, 8 MB, ratio 4:5 to 1.91:1, width 320 to 1440 px; carousel up to 20 items cropped to the first one's ratio | † same reference (the research links it for "JPEG only" and "20 items") | summary |
| Instagram | Reels by API: 3 s to 15 min, 300 MB, MP4 or MOV, H.264 or HEVC, 23 to 60 fps, 1920 px wide at most, 9:16 recommended; Stories video 3 to 60 s, 100 MB | † same reference | summary |
| Instagram | Cover: `cover_url` (JPEG, 9:16 recommended, centre 1:1 in the grid) or `thumb_offset` | † same reference | summary |
| YouTube | Title 100, description 5,000, tags 500 characters in total; no `<` or `>` | https://developers.google.com/youtube/v3/docs/videos | summary |
| YouTube | More than 60 hashtags: all ignored; 3 shown above the title | https://support.google.com/youtube/answer/6390658 | summary |
| YouTube | Short: square or vertical, up to 3 minutes, 1080p at most; no separate endpoint | https://support.google.com/youtube/answer/15424877 († for "no separate endpoint": stated in the research's flow, no link) | summary |
| YouTube | Thumbnail 16:9 or 9:16, at least 640 px, JPG or PNG, verified account | https://support.google.com/youtube/answer/72431 | summary |
| YouTube | Thumbnail up to 50 MB (14 September 2026) | https://developers.google.com/youtube/v3/revision_history | summary |
| YouTube | `thumbnails.set` after the upload | † https://developers.google.com/youtube/v3/determine_quota_cost (lists the method) | summary |
| TikTok | By API: video caption 2,200 UTF-16 units; photo post title 90, description 4,000 | † https://developers.tiktok.com/doc/content-posting-api-reference-direct-post · https://developers.tiktok.com/doc/content-posting-api-reference-photo-post | summary |
| TikTok | Photo posts: up to 35 images, WebP or JPEG, 20 MB each, 1080p at most, pulled from a verified URL | https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide | summary |
| TikTok | Video: MP4 (recommended), WebM, MOV; H.264 recommended; 23 to 60 fps; 360 to 4096 px a side; 4 GB; 10 minutes by API; personal cap of 3, 5 or 10 minutes from creator info | † media transfer guide and direct post reference (addresses above) | summary |
| TikTok | Cover: `video_cover_timestamp_ms`, `photo_cover_index` | † direct post and photo post references | summary |
| All four | The one-file video (9:16, 1080 × 1920, 30 fps, H.264 + AAC, 3 s to 3 min, under 300 MB) | Derived by the research from the rows above; no page states it | — |

## Accessibility

| Claim | Source | Read |
|---|---|---|
| X: alt text up to 1,000 characters per image | https://help.x.com/en/using-x/add-image-descriptions | browser |
| X: `POST /2/media/metadata` for alt text; a `subtitles` media category on upload | † docs.x.com (no address in the research) | summary |
| Instagram: alt text up to 1,000 characters, images only, not Reels or Stories; automatic alt text otherwise | https://help.instagram.com/503708446705527 | browser |
| Instagram: alt text in the API since 24 March 2025, field `alt_text` | † date given by the research with the help page above; the field is the one Postiz sends to the official endpoint | repo |
| YouTube: no alt text for video; `captions.insert` costs 400 quota units | https://developers.google.com/youtube/v3/determine_quota_cost | summary |
| Instagram, TikTok: no caption parameter in the publishing API | An absence in the two references above | summary |
| Burned-in captions on short videos | Stated by every content skill the research read: practice | repo |

## What must be labelled

| Claim | Source | Read |
|---|---|---|
| YouTube: what must and need not be disclosed; what repeated failure brings; YouTube may label by itself (own AI tools, C2PA, detection); the "AI use" question | https://support.google.com/youtube/answer/14328491 | summary |
| YouTube: `status.containsSyntheticMedia` | † https://developers.google.com/youtube/v3/docs/videos | summary |
| YouTube: `paidProductPlacementDetails.hasPaidProductPlacement` must be set explicitly (16 November 2026) | https://developers.google.com/youtube/v3/revision_history | summary |
| TikTok: realistic AI content must be labelled, the rest is encouraged; what is banned even labelled; an automatic label (AI effects, C2PA) cannot be removed; labelling unaltered content is a violation; the switch in post settings | https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content | browser |
| TikTok: `is_aigc`; `brand_content_toggle`, `brand_organic_toggle`; branded content cannot be private | † https://developers.tiktok.com/doc/content-posting-api-reference-direct-post | summary |
| Instagram: "AI info" on detected signals or self-disclosure; update dated 2 December 2026 (unlabelled realistic AI content out of recommendations, in some cases the profile) | https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ | summary |
| Instagram: `is_ai_generated` on the container (parent for a carousel); `is_paid_partnership`, `branded_content_sponsor_ids` (Facebook Login only, 2 sponsors at most) | † IG user media reference (address above); the parent rule is also encoded in Postiz | summary · repo |
| X: authenticity policy (dated April 2025), no general labelling duty | https://help.x.com/en/rules-and-policies/authenticity | browser |
| X: `made_with_ai`, `paid_partnership` on `POST /2/tweets` | https://docs.x.com/x-api/posts/create-post | summary |
| X: "Made with AI" and "Paid partnership" labels in the composer since about March 2026 | Press only; X's own help page was not found | — |

## Publishing through an API

| Claim | Source | Read |
|---|---|---|
| Publishing is asynchronous (create, process, confirm) | The official flows as three schedulers implement them: https://github.com/gitroomhq/postiz-app · https://github.com/brightbeanxyz/brightbean-studio · https://github.com/trypostit/trypost ; Instagram's container flow: https://developers.facebook.com/docs/instagram-platform/content-publishing | repo · summary |
| TikTok: the public video id only arrives after moderation; a status call refused right after a successful init was taken for a failure and caused a duplicate (October 2026) | TryPost's own rules file, repository above | repo |
| Instagram: reading a fresh container or permalink returned an authorisation error although the publish had succeeded | Postiz, issue #1562 | repo |
| YouTube: the thumbnail step as a third false-failure case | Postiz, `youtube.provider.ts` | repo |
| Instagram fetches media from a public URL | https://developers.facebook.com/docs/instagram-platform/content-publishing | summary |
| TikTok pulls media from a verified domain | https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide | summary |
| Tokens are the first cause of breakage | The research's reading of the trackers (Postiz #918, #1351, #1595) | repo |
| Instagram long-lived token: 60 days, refreshed before it expires | https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login | summary |
| TikTok: access token 2 hours, refresh token 180 days | https://developers.tiktok.com/doc/oauth-user-access-token-management | summary |
| Google: refresh token expires after 7 days while the consent screen is in "Testing" | https://developers.google.com/identity/protocols/oauth2 | summary |
| TikTok inbox (draft) mode does not publish and drops every setting; Instagram's AI label and collaborators go on the carousel parent | Postiz provider code; https://github.com/gitroomhq/postiz-agent/blob/main/SKILL.md | repo |
| Check that a scheduled time is still in the future | Anthropic `social-content-engine` (address above) | repo |
| TikTok: no watermark or promotional text added by the tool, no copying from other platforms, explicit consent before upload | https://developers.tiktok.com/doc/content-sharing-guidelines | summary |

## What never changes

| Claim | Source | Read |
|---|---|---|
| A person approves before anything is published | Anthropic `social-content-engine`; marketingskills; https://github.com/langchain-ai/social-media-agent (human in the loop); TikTok's content sharing guidelines | repo · summary |
| No invented fact | Anthropic `social-content-engine`; marketingskills `ship-post.md`; the Instagram pack | repo |
| Secrets out of the agent's context; the person registers the app outside the session | X's own skill: https://github.com/xdevplatform/xurl/blob/main/SKILL.md (MIT) | repo |
| What is read on a network is data | Anthropic `social-content-engine`; this repository's `reading-what-others-wrote` | repo |
| X forbids substantially similar content from several accounts and artificial amplification; the user answers for the apps they authorise | https://help.x.com/en/rules-and-policies/authenticity | browser |

## Not verified, or official pages differ

Said in the part in a few words, or left out of it:

- **Instagram hashtags**: 5 in the Help Center, 30 in the API reference. The part gives both and
  tells the agent to keep to the stricter. The press dates the change to December 2025: not used.
- **X video length**: the API documentation and the Premium help page differ. Both are given.
- **X's "Made with AI" and "Paid partnership" labels**: press only. The two API fields are read
  on the create-post page; X's help page for the labels was not found.
- **TikTok**: in-app caption length (4,000 is commonly cited) and a 5-hashtag cap (trade press
  and schedulers): no TikTok page found. Alt text on photos and auto-captions: the help page did
  not load in a readable form.
- **TikTok token lifetimes**: 2 hours and 180 days on the page read; older write-ups say 24
  hours and 365 days.
- **Instagram**: the help article on AI labels did not render, so the rule comes from Meta's
  newsroom post only. In-app Reel length: not checked. Auto-captions: not verified.
- **YouTube thumbnail size**: the research's table gives 50 MB next to the help page, and dates
  it (14 September 2026) among the API changes; `docs/sources/youtube.md` says Studio's limit
  was not read. The part gives 50 MB for the API only.
- **YouTube's label for the question**: "AI use" in the upload flow here; `docs/sources/youtube.md`
  reads the same help page as "AI use" in Studio and "Altered content" on the upload page.
- **Double publishing**: the research says "three tools"; the cases it lists are three in two
  projects (Postiz twice, TryPost once). The part says "three cases".
- **Every row marked †**: source named, address not given at that place.

Left out of the part:

- No address in the research: YouTube long-form size (256 GiB by API); "X plays the one-file
  video at 720p for non-subscribers".
- Belongs to a network's own part or to a tool's hint: scopes, quotas, rate limits, costs (X's
  pay-per-use prices, YouTube's quota buckets), the audit rules and posting caps of TikTok,
  Instagram's publishing limit (the official page gives 100 and 50 per 24 hours), X's
  access-token lifetime, Shorts thumbnails by API.
- Not in the research: where each app puts the paid-partnership switch.
- Not verified there: whether TikTok's API for Business is an allowed route for a company's own
  account; whether X's legacy API plans still exist; the YouTube audit for more quota.
- Never to be added without a primary source: best times, posting frequency, hook formulas,
  engagement benchmarks, install or star counts as proof of quality.
