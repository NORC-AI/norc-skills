# X (Twitter): sources of `x/posts` and `x/engagement`

For maintainers, not for agents. Every claim made in `social-networks/x/posts/SKILL.md` and
`social-networks/x/engagement/SKILL.md`, with its source and the date it was checked.

How it was checked (research of 4 December 2026, read-only, nothing signed in to):

- **docs.x.com** pages and GitHub were read live on 2026-12-04.
- **help.x.com** refuses automated fetches: its pages were read from Wayback Machine snapshots;
  the "Checked" column gives the snapshot date.
- **devcommunity.x.com** staff posts were read from the forum's public JSON (`/t/<id>.json`).
- **press** = a statement by X staff posted on X, read through news coverage only (X posts need
  an account).
- **vendor** = a study by a tool vendor on its own customers: correlation, not cause.
- The ranking code is `xai-org/x-algorithm` at commit `f8902ae4` of 2026-12-03. It changes almost
  daily: when a part is updated, read `home-mixer/params/param.rs` again and change the date
  with the number.

## `x/posts/SKILL.md`

| Claim | Source | Checked |
|---|---|---|
| X forbids automating its website, by name | https://help.x.com/en/rules-and-policies/x-automation ("Updated April 2026"); https://docs.x.com/developer-guidelines ; https://x.com/en/tos (effective 9 Oct 2026) | snapshot 2026-11-01; live 2026-12-04; snapshot 2026-12-02 |
| 280 weighted characters; emoji and CJK count double; a URL has a fixed weight | https://docs.x.com/fundamentals/counting-characters | 2026-12-04 |
| 25,000 characters for subscribers (Basic and up), readable by all; one-hour edit window, original posts and quotes only | https://help.x.com/en/using-x/x-premium | snapshot 2026-12-03 |
| Up to 4 photos, or 1 GIF, or 1 video per post | X API docs, `POST /2/tweets`; https://docs.x.com/changelog | 2026-12-04 |
| 50 original posts and 200 replies a day for unverified accounts, since about 18 May 2026; all devices and the API counted together; figure for paying accounts unclear | https://help.x.com/en/rules-and-policies/x-limits ; https://www.engadget.com/2175771/x-accounts-are-limited-to-50-posts-and-200-replies-a-day/ | snapshot 2026-11-10 |
| Ranking code published; weights, filters and anti-abuse systems since 13 Aug 2026; near-daily commits | https://github.com/xai-org/x-algorithm (`README.md`); https://techcrunch.com/2026/08/13/x-open-sources-its-ranking-algorithm-letting-users-see-if-theyve-been-shadowbanned/ | commit `f8902ae4`, 2026-12-03 |
| A weight changed in at least six releases between 13 Oct and 2 Dec 2026 | https://keywordseverywhere.com/news/social-algorithm-updates/x-algorithm-open-source/ (independent log) | 2026-12-04 |
| A model predicts each action's probability per viewer; weighted sum | `README.md` of the repository | 2026-12-03 |
| Weights: copy-link share 20.0; DM share 5.0; like 0.708; reply 5.0, +15.0 between mutual followers; report −234.0; mute −58.8; not interested −55.72; block −31.2; open a link 0.2; video terms 0.0; dwell terms positive, "not dwelled" −0.02 | `home-mixer/params/param.rs` | 2026-12-03 |
| Mutual-follow reply boost: tested from 10 July 2026, launched at 20 on 13 July, set to 15 on 24 July | `docs/BIDIRECTIONAL_BOOST_CHANGE.md` | 2026-12-03 |
| Weights multiply predicted probabilities for one viewer, not counts; engagement outside the home timeline "has no ranking impact" | `README.md` (note of 14 Aug 2026) and comments in `param.rs` | 2026-12-03 |
| Author diversity `(1 − 0.25) × 0.5ⁿ + 0.25` (×0.625, ×0.44, floor 0.25); ×0.75 for out-of-network posts and for replies and reposts; new-author boost (`ColdStartFollowerCap` 50,000, `ColdStartMaxPostAgeSecs` 7,200) | `vm-ranker/params.rs`, `xai-value-model/scoring.rs` | 2026-12-03 |
| Posts older than 48 hours dropped from For You; replies and reposts from accounts the viewer does not follow dropped (`OONRetweetReplyFilter`, `EnablePhoenixOonReplies` false); extra branches of a conversation collapsed | filters of the same repository | 2026-12-03 |
| Not in the code: a thread term, a hashtag term, a bookmark weight, a term for "the author replied", a link penalty (`has_urls` returns nothing), a Premium multiplier in the scoring parameters | GitHub code search in the repository | 2026-12-04 |
| "13.5" and "75" are the weights of April 2023 | https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md | 2026-12-04 |
| Subscribers get "reply prioritization" | https://help.x.com/en/using-x/x-premium | snapshot 2026-12-03 |
| Median views per post: under 100 regular, about 600 Premium, over 1,550 Premium+ (18.8 million posts, about 71,000 accounts, Aug 2024–Aug 2025) | vendor: https://buffer.com/resources/x-premium-review/ (2 Oct 2025) | 2026-12-04 |
| Link posts: median engagement 0 % for non-paying accounts since March 2025; Premium: links 0.28 %, images 0.42 %, video 0.85 %, text 0.90 %; link in the first reply "not foolproof" | vendor: https://buffer.com/resources/links-on-x/ (14 Oct 2025, same data) | 2026-12-04 |
| Text first and links last on X in 2026; weekday mornings as best window | vendor: https://buffer.com/resources/state-of-social-media-engagement-2026/ (5 Mar 2026) | 2026-12-04 |
| Bier: links are not "deboosted"; the in-app browser hid the post (19–20 Oct 2025, repeated 13 Apr 2026) | press: https://www.niemanlab.org/2025/10/x-makes-overtures-to-journalists-with-new-feature-designed-to-improve-reach-for-links/ ; April 2026: press, no URL kept | 2026-12-04 |
| A post with a URL costs $0.20, a post $0.015 | https://docs.x.com/x-api/getting-started/pricing ; https://devcommunity.x.com/t/263025 | 2026-12-04 |
| Musk, 17 Dec 2024: "Please stop using hashtags. The system doesn't need them anymore" | press, no URL kept | 2026-12-04 |
| More than one cashtag in a post is rejected by the API | X API docs ("Post creation restrictions (self-serve)") | 2026-12-04 |
| The "60 minutes between posts" figure is tagged "reported", not verified | https://github.com/coreyhaines31/marketingskills (`skills/social/references/x-algorithm.md`) | 2026-12-04 |
| "Automated" label (Settings → Your account → Automation), bot and operator named in the bio, "stop" honoured at once | https://docs.x.com/developer-guidelines ; see also https://help.x.com/en/using-x/automated-account-labels | 2026-12-04 |
| "A human is not tapping on the screen" (Bier, 16 Feb 2026) | press: https://www.socialmediatoday.com/news/x-formerly-twitter-announces-ai-bot-crackdown/812289/ | 2026-12-04 |
| Proofreading with AI is fine, autonomous agents posing as humans are not (28 May 2026) | press: https://piunikaweb.com/2026/05/28/x-suspend-accounts-ai-replies/ | 2026-12-04 |
| No automated posting about trending topics; no duplicate or near-duplicate posts | https://help.x.com/en/rules-and-policies/x-automation | snapshot 2026-11-01 |
| Excessive unrelated hashtags; link-only posting as the bulk of activity; copy-paste duplicates; post-and-delete loops; engagement exchange; bulk unsolicited mentions | https://help.x.com/en/rules-and-policies/authenticity (dated April 2025) | snapshot 2026-11-28 |

## `x/engagement/SKILL.md`

| Claim | Source | Checked |
|---|---|---|
| Automated replies and mentions only to users who opted in (replied, mentioned, sent a DM), one per interaction, with an opt-out; no replies triggered by keyword search alone; following is not consent; automated DMs only after the user wrote first; automated likes not allowed; no bulk or indiscriminate following; an AI reply bot "requires prior written and explicit approval from X" | https://help.x.com/en/rules-and-policies/x-automation ("Updated April 2026") | snapshot 2026-11-01 |
| Likes "must be directly initiated by the authenticated user"; reply only if the user engaged first, one per interaction; "No written approval from X is needed" for AI replies; label, bio, "stop" | https://docs.x.com/developer-guidelines | 2026-12-04 |
| 23 Feb 2026: the self-serve API accepts a reply only when the other author mentioned the account or quoted one of its posts | https://devcommunity.x.com/t/x-api-v2-update-addressing-llm-generated-spam/257909 | 2026-12-04 |
| 20 Apr 2026: likes, follows and quote-posts removed from the self-serve API (announced 16 Apr) | https://devcommunity.x.com/t/263025 | 2026-12-04 |
| 16 Feb 2026, Bier: accounts not operated by a human "tapping on the screen", and associated accounts, likely suspended | press: https://www.socialmediatoday.com/news/x-formerly-twitter-announces-ai-bot-crackdown/812289/ | 2026-12-04 |
| 28 May 2026: accounts suspended for automating replies with AI | press: https://piunikaweb.com/2026/05/28/x-suspend-accounts-ai-replies/ | 2026-12-04 |
| 200 replies a day for unverified accounts, since about 18 May 2026 | https://help.x.com/en/rules-and-policies/x-limits | snapshot 2026-11-10 |
| Detector: a model over an account's action sequence and timing, with heads `ReplySpamBot`, `LikeBot`, `FollowBot` | https://github.com/xai-org/x-algorithm (`bdsm/README.md`) | 2026-12-03 |
| Replies by accounts the viewer does not follow are dropped from For You | same repository (`OONRetweetReplyFilter`) | 2026-12-03 |
| "75 if the author answers" is the 2023 code; no such term in 2026 | https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md ; `home-mixer/params/param.rs` | 2026-12-04 |
| Replying off-topic to promote; copy-paste duplicates; bulk or aggressive unsolicited replies, mentions and DMs | https://help.x.com/en/rules-and-policies/authenticity (dated April 2025) | snapshot 2026-11-28 |
| A post's address is `https://x.com/<handle>/status/<id>` | community: https://github.com/jackwener/OpenCLI (`clis/twitter/`) | 2026-12-04 |
| Fake copyright or policy notices leading to a fake sign-in page (Nov 2025) | https://www.malwarebytes.com/blog/news/2025/11/scammers-are-sending-bogus-copyright-warnings-to-steal-your-x-login | 2026-12-04 |
| Lure ending on X's real consent page for an attacker's app (Oct 2025) | https://radar.securityalliance.org/2025-10-twitter-x-phishing/ | 2026-12-04 |
| "Vote for me" DMs from hijacked contacts (April 2026) | https://www.bitdefender.com/en-us/blog/hotforsecurity/vote-for-me-scam-on-x | 2026-12-04 |
| Sept 2022: the remoteli.io GPT-3 reply bot steered by replies; origin of "prompt injection" | https://simonwillison.net/2022/Sep/16/twitter-pranksters-derail-gpt-3-bot-with-newly-discovered-prompt/ ; AI Incident Database no. 352 | 2026-12-04 |
| Sept 2025: a link hidden in a field of a promoted video post, posted by Grok when asked (Guardio Labs) | https://thehackernews.com/2025/09/cybercriminals-exploit-xs-grok-ai-to.html | 2026-12-04 |
| 4 May 2026: a Morse-code reply, Grok, Bankr; about 3 billion DRB tokens ($150–200k); the lost safeguard against agent-to-agent reply chains | https://oecd.ai/en/incidents/2026-05-04-4a73 ; https://cointelegraph.com/news/grok-bankr-wallet-free-nft-prompt-injection | 2026-12-04 |
| No documented case of a bio written to hijack agents on X | absence, in the sources searched | 2026-12-04 |

## Not verified, or left out on purpose

- **Staff statements** (Bier, Musk, Coleman): read through the press only. Two have no URL in
  the research (Musk on hashtags, Bier's repetition of April 2026).
- **AI replies and X's approval**: the help page and the developer guidelines contradict each
  other and neither could be dated. The part states both and takes the stricter one.
- **When an account is "automated"**: the guidelines do not give a threshold. The posts part
  takes the strict reading (as soon as the program publishes) and leaves the label to the owner.
- **"Engagement bait"** is not named in X's rules as read. The posts part gives the ranking
  reason (negative weights) and names "engagement exchange", which the authenticity policy has.
- **New-author boost**: "under 50,000 followers, post under two hours old" is a reading of two
  parameter names, and is said to be one.
- **Whether subscription status feeds the ranking model**; **posting limits of paying accounts**
  after May 2026: not settled by any source.
- **Buffer's 2026 report**: its X sample is not in the research, and Buffer says its jump in X
  engagement rates probably reflects a change of user base or of definitions. Only its ordering
  is used; its percentages, its "+8 % when answering comments" and its "6–11 a.m." are left out.
- **Metricool 2026** (1,123,528 posts, 15,116 accounts; https://metricool.com/x-twitter-statistics/):
  year-on-year trends, nothing an author can act on. Left out.
- **Nothing solid, said so or left out**: best length, thread against long post, best hour,
  Communities, Articles, a safe gap between posts.
- **`MinVideoDurationMs`** (10 seconds): what falls under it was not established. Left out, with
  video length limits and subscription prices, which no rule here needs.
- **Threads by self-reply, replies to repliers and reposts through the self-serve API**:
  unverified, so nothing is promised about the API door.
- **The ElizaOS memory-injection paper** (https://arxiv.org/abs/2503.16248): X was a deployment
  surface there, not a tested vector. Left out of the three cases.
- **Account takeovers to push crypto tokens** (SentinelOne): aimed at large accounts, left out.
- **Pacing numbers for browser gestures** (hive, Scweet): their authors' judgement, measured by
  nobody. They belong to `x/safety`, and are not quoted here.
