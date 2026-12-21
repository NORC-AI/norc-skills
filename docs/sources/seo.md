# Search (SEO and AI answers): where each claim comes from

For maintainers, not for agents. Every fact stated in `seo/` with its primary
source and the day it was read. "Direct" means the page's full text was read (fetched and
converted to text); "summary" means it was read through an automated summary that quoted the
page — the wording in the part follows the quotes, but re-read the page before changing the
claim. `GSC n` stands for `https://support.google.com/webmasters/answer/n`; `SC` for
`https://developers.google.com/search/docs/`.

Change a claim in a part only with a source re-read on a new date, and change the row here in the
same commit. What o11's Ostack said without a source is either labelled in the parts as a rule of
thumb or dropped (last section).

## `seo/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Doorway abuse names "multiple domain names or pages targeted at specific regions or cities that funnel users to one page" | `SC`essentials/spam-policies (updated 2026-11-23) | 10 Dec 2026, direct |
| Maps policy: no incentives for a review, no discouraging negative reviews, no selectively soliciting positive ones, no pressure on the premises | https://support.google.com/contributionpolicy/answer/7400114 · https://support.google.com/business/answer/3474122 | 11 Dec 2026, direct |
| Merchant Center: AI-generated images need IPTC `TrainedAlgorithmicMedia`; AI-generated titles and descriptions specified separately and labelled | `SC`fundamentals/using-gen-ai-content (updated 2026-12-01) | 10 Dec 2026, direct |
| Merchant Center and Business Profile help products and local businesses appear in AI responses | `SC`appearance/ai-features (now "Optimizing your website for generative AI features", updated 2026-12-02) | 10 Dec 2026, direct |
| `norc_complete` goal statuses `reached` / `progress` / `stuck`; `norc_playbook` | NORC `server/src/lib/contract/spec.ts` | 11 Dec 2026, direct |

## `seo/audit/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| robots.txt is "not a mechanism for keeping a web page out of Google" | `SC`crawling-indexing/robots/intro | 10 Dec 2026, direct |
| A page blocked by robots.txt never shows its `noindex` to the crawler | `SC`crawling-indexing/block-indexing | 10 Dec 2026, direct |
| hreflang: missing return links → annotations "may be ignored"; `x-default` | `SC`specialty/international/localized-versions (updated 2026-09-21) | 10 Dec 2026, direct |
| Soft 404 when the content suggests an error | https://developers.google.com/crawling/docs/troubleshooting/http-status-codes | 10 Dec 2026, direct |
| Google renders 200 pages; may skip rendering on non-200; "not all bots can run JavaScript" | `SC`crawling-indexing/javascript/javascript-seo-basics (updated 2026-03-04) | 10 Dec 2026, direct |
| Google parses only `<a>` with `href` | `SC`crawling-indexing/links-crawlable | 10 Dec 2026, direct |
| No length limit on `<title>` or meta description; both truncated to device width | `SC`appearance/title-link · `SC`appearance/snippet | 10 Dec 2026, direct |
| Structured data must not mark up content readers cannot see; no fake reviews | `SC`appearance/structured-data/sd-policies | 10 Dec 2026, direct |
| FAQ rich result gone from Search from 7 May 2026, documentation removed June 2026; HowTo docs removed 2023; course info, estimated salary, learning video, special announcement, vehicle listing docs removed 9 Sep 2025, practice problem 6 Jan 2026 (ClaimReview and book actions were announced for retirement on 12 Jun 2025; book actions kept; no removal of ClaimReview found, so the part does not name it) | https://developers.google.com/search/updates (the old FAQPage address redirects there) | 10 Dec 2026, direct |
| Review snippets for LocalBusiness / Organization only for sites reviewing *other* businesses (self-serving) | `SC`appearance/structured-data/review-snippet | 10 Dec 2026, direct |
| Core Web Vitals: LCP within 2.5 s, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile, mobile and desktop apart | https://web.dev/articles/vitals (updated 31 Oct 2024) · `SC`appearance/core-web-vitals | 10 Dec 2026, direct |
| INP replaced FID | web.dev/articles/vitals (FID named only as the metric INP improves on) | 10 Dec 2026, direct; the exact switch date was not re-read, so the part gives none |
| "Important content available in textual form"; crawling allowed "by any CDN or hosting infrastructure" | `SC`appearance/ai-features (older Markdown copy, `….md.txt`) | 10 Dec 2026, direct |
| Filter URLs: disallow in robots.txt or use fragments when not needed in Search | https://developers.google.com/crawling/docs/faceted-navigation | 10 Dec 2026, direct |
| Sitemaps: 50 MB uncompressed or 50,000 URLs per file; `priority` and `changefreq` ignored; `lastmod` used only when consistently accurate | `SC`crawling-indexing/sitemaps/build-sitemap (updated 2026-12-07) | 10 Dec 2026, direct |
| URL inspection API: 2,000 queries a day and 600 a minute per site | https://developers.google.com/webmaster-tools/limits | 10 Dec 2026, direct |
| Third-party tools "don't have access to our internal ranking data"; use Search Console | `SC`fundamentals/third-party-seo (updated 2026-06-05) | 10 Dec 2026, direct |
| Scraping results for rank checking is "machine-generated traffic", against the spam policies and Google's Terms | `SC`essentials/spam-policies | 10 Dec 2026, direct |
| Scaled content abuse (many pages, little value, however made) | `SC`essentials/spam-policies | 10 Dec 2026, direct |
| Bing's index feeds its chat answers | https://blogs.bing.com/webmaster/2023/9/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat/ | 10 Dec 2026, direct |
| The crawler-fetch command | Ostack `seo/steps/crawl.md`, extended to more crawlers and to euro prices written after the number (tested on a sample page, 10 Dec 2026) | — |

## `seo/ai-answers/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| AI Overviews / AI Mode: rooted in core ranking and quality systems, retrieval ("grounding"), query fan-out; eligibility = indexed + snippet-eligible + site included in "Search generative AI features" in Search Console; nothing else needed | `SC`appearance/ai-features ("Optimizing your website for generative AI features on Google Search", updated 2026-12-02) · `SC`fundamentals/gen-ai-attribution-factuality (updated 2026-12-10) | 10 Dec 2026, direct |
| The mythbusting list: llms.txt and AI text files, Markdown, chunking, rewriting for AI, fan-out variation pages (scaled content abuse), inauthentic mentions, structured data not required; "AEO"/"GEO" is still SEO; Google Search ignores llms.txt (note added 15 June 2026) | Same page · `/search/updates` | 10 Dec 2026, direct |
| Wrong attribution: the feedback link under the AI answer; Removals tool about 6 months, all of Search; avoid changing a page's date unless the content substantially changed | `SC`fundamentals/gen-ai-attribution-factuality | 10 Dec 2026, direct |
| OpenAI: OAI-SearchBot (opted-out sites not shown in ChatGPT search answers; ~24 h), GPTBot (training), ChatGPT-User (user-initiated; "robots.txt rules may not apply"; not used for Search inclusion), OAI-AdsBot; "Each setting is independent"; published IP lists | https://developers.openai.com/api/docs/bots (redirect from platform.openai.com/docs/bots) | 10 Dec 2026, summary |
| ChatGPT search "sometimes partners with other search providers" (unnamed) | https://help.openai.com/en/articles/9237897 ("Searching the web with ChatGPT") | 10 Dec 2026, direct |
| Anthropic: ClaudeBot (training), Claude-User (user requests), Claude-SearchBot (search); robots.txt honoured; Crawl-delay supported; IP list at claude.com/crawling/bots.json; honours a machine-readable no-training signal; llms.txt not mentioned | https://support.claude.com/en/articles/8896518 | 10 Dec 2026, summary |
| Perplexity: PerplexityBot (results; not for training), Perplexity-User ("generally ignores robots.txt rules"); published IP ranges; llms.txt only as its own docs index | https://docs.perplexity.ai/guides/bots | 10 Dec 2026, summary |
| Google-Extended: a token, no own crawler; training and non-Search grounding; no effect on Search inclusion or ranking; AI Overviews / AI Mode governed by the Search Console control | https://developers.google.com/crawling/docs/google-extended.md.txt · `SC`crawling-indexing/google-common-crawlers | 10 Dec 2026, direct |
| Search generative AI control: Settings › Search generative AI; worldwide since 31 Aug 2026; include (default) / exclude / inherit; a few days to apply; not a ranking signal; does not affect training | GSC 16908024 · `SC`fundamentals/gen-ai-controls (updated 2026-11-24) | 10 Dec 2026, direct |
| `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex` as controls for AI features | `SC`fundamentals/gen-ai-controls | 10 Dec 2026, direct |
| Shared training signal `user-agent: __usage_ai-training`, IETF AIPREF draft, Google support planned early 2027 | https://developers.google.com/search/blog/2026/10/ai-training-control (30 Oct 2026) | 10 Dec 2026, direct |
| Applebot-Extended: does not crawl; training opt-out; pages can still appear in search results (published 4 Sep 2026) | https://support.apple.com/en-us/119829 | 10 Dec 2026, summary |
| CCBot: user agent, robots.txt block; reverse DNS `*.crawl.commoncrawl.org`; the page does not mention AI training (so the part does not either) | https://commoncrawl.org/ccbot | 10 Dec 2026, summary |
| Bing `NOCACHE` / `NOARCHIVE` for chat answers (September 2023) | Bing Webmaster blog, address above | 10 Dec 2026, direct |
| IndexNow engines: Bing, Naver, Seznam, Yandex, Yep (Google not listed) | https://www.indexnow.org/faq | 10 Dec 2026, direct |
| llms.txt: proposal by Jeremy Howard, 3 Sep 2024, v2.1; Markdown file at the root; mainly used for docs | https://llmstxt.org/ | 10 Dec 2026, direct |
| Generative AI performance report (AI Overviews, AI Mode; pages, countries, dates, devices; export button; included in Web totals) | GSC 16984139 | 10 Dec 2026, direct |
| Insights report: AI query groups, impression share in 20 % bands for groups with 100+ impressions | GSC 16308503 | 10 Dec 2026, direct |
| AI-feature traffic is counted in the Performance report's "Web" search type | `SC`appearance/ai-features (Markdown copy) | 10 Dec 2026, direct |
| OpenAI's `web_search` tool with `url_citation` annotations; Gemini's grounding with Google Search returns citations; Perplexity's API returns `search_results` | https://developers.openai.com/api/docs/guides/tools-web-search · https://ai.google.dev/gemini-api/docs/google-search · https://docs.perplexity.ai (agent API models page) | 10 Dec 2026, direct (searched for these names only) |
| Buyer questions, five stages, fixed ids, cited-page actions | Ostack `seo/steps/tracking.md`, `seo/questions.md` | — |

## `seo/topics/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| YMYL: more weight on E-E-A-T for health, financial stability, safety topics; trust most important | `SC`fundamentals/creating-helpful-content (updated 2026-10-05) | 10 Dec 2026, direct |
| Insights report's trending-up groups as ideas for what to create | `SC`appearance/ai-features | 10 Dec 2026, direct |
| Order of topics, clustering by shared URLs, intent lock, free-tool thresholds | Ostack `seo/steps/topics.md` (its own rules, said as rules of thumb) | — |

## `seo/writing/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| People-first questions and warning signs, including "No, we don't" have a preferred word count, changing dates to seem fresh, adding/removing content to seem fresh | `SC`fundamentals/creating-helpful-content | 10 Dec 2026, direct |
| Who / How / Why; fabricated authors, AI headshots, false credentials are deception; disclose automation where expected | Same page | 10 Dec 2026, direct |
| AI content: not against the rules; many pages without value = scaled content abuse; fact-check everything including titles, descriptions, structured data, alt text | `SC`fundamentals/using-gen-ai-content | 10 Dec 2026, direct |
| The spam policies listed, `rel="sponsored"` / `nofollow` for paid links; spam policies apply to AI responses (changelog, May 2026) | `SC`essentials/spam-policies · `SC`crawling-indexing/qualify-outbound-links · `/search/updates` | 10 Dec 2026, direct |
| FAQ rich result not shown since 7 May 2026 | `/search/updates` | 10 Dec 2026, direct |
| EU AI Act Article 50(4): disclose AI-generated text published to inform the public on matters of public interest, unless human review or editorial control and someone holds editorial responsibility; applies from 2 August 2026 | https://artificialintelligenceact.eu/article/50/ · https://artificialintelligenceact.eu/article/113/ · https://artificialintelligenceact.eu/implementation-timeline/ (a site quoting the official text; EUR-Lex refused automated reads) | 10 Dec 2026, direct (secondary) |
| Comparative advertising lawful only if not misleading, same need, objective comparison of essential, relevant, verifiable, representative features (price may be one) | Code de la consommation L122-1, quoted at https://fr.wikipedia.org/wiki/Publicit%C3%A9_comparative_en_droit_fran%C3%A7ais; Légifrance, the DGCCRF page and EUR-Lex (Directive 2006/114/EC) refused automated reads | 10 Dec 2026, secondary — re-read on Légifrance by hand |
| Indexing API only for JobPosting or BroadcastEvent in a VideoObject | https://developers.google.com/search/apis/indexing-api/v3/quickstart (updated 2026-11-07) | 10 Dec 2026, direct |
| Request indexing in URL Inspection: owner or full user; quota; repeating does not speed it | `SC`crawling-indexing/ask-google-to-recrawl | 10 Dec 2026, direct |
| French tells and typography | `social-networks/writing-like-a-person/SKILL.md` (practitioner lists, no measurement) | — |
| Phrase check | Ostack `seo/steps/write.md`, extended with `PAGE_LANG=fr` (French apostrophe allowed, French list added); tested on English and French samples, 10 Dec 2026 | — |

## `seo/refresh/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Link spam: buying/selling, exchanges, guest posts and press releases with optimised anchors, widget and footer links; `rel="sponsored"` | `SC`essentials/spam-policies · `SC`crawling-indexing/qualify-outbound-links | 10 Dec 2026, direct |
| A date changed to look fresh is a warning sign | `SC`fundamentals/creating-helpful-content | 10 Dec 2026, direct |
| Due-page rules, internal link rules and scripts, clean-link filters, fake authority, badge loops, outreach rules | Ostack `seo/steps/refresh.md`, `seo/steps/links.md` (its own thresholds; scripts tested on sample posts, 10 Dec 2026) | — |

## `seo/tracking/SKILL.md`

| Claim | Source | Read |
|---|---|---|
| Generative AI report included in Web totals; newest data preliminary | GSC 16984139 | 10 Dec 2026, direct |
| Ranking updates dated on the Search Status Dashboard (e.g. November 2026 core update from 10 Nov, December 2026 spam update from 8 Dec) | https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history | 11 Dec 2026, direct |
| Assistant referrer domains, "a floor, not a count" | Not from a primary source: the domains are the assistants' own; whether each sends a referrer is undocumented (OpenAI's publisher FAQ, which spoke of `utm_source=chatgpt.com`, now redirects to an unrelated page) | — |

## What was kept from Ostack, and what was dropped

Kept, rewritten for NORC: every step of `seo/steps/` (crawl, research, topics, write, proof,
publish, refresh, links, tracking, report), the three workflows (audit, growth → "content round",
tracking), the rules no customisation can change, the coaching red flags (spread into the parts
where they act: audit tiers, topics order, writing checks, tracking's "what to fix next"), the
presets (saas, local, ecommerce → "By kind of site"), the setup questions (site, publish, topics,
write, tracking, buyer-questions, schedule → notebook lines and the plan).

Dropped, and why:

- Every `o11 …` command, `run start` / `run end` / `doctor` / `context` / `setup answer`, the
  wallet, cards, the remote machine, `/goal`, `o11 providers` / `discover` / `inspect` / `rate`,
  and every provider tool id (DataForSEO, cloro, crawl4ai, litescrape, search1api, SerpApi,
  Ahrefs ids): NORC has routines with a goal, `norc_complete`, `norc_playbook`, and tools are
  suggestions (`seo/tools/SKILL.md`). Each data need is said generically with its
  free way first.
- "About $0.10 a call" for LLM-mention data and any other price: prices change; the tools part
  tells the agent to read the pricing page on the day.
- "Bing, which feeds ChatGPT search": OpenAI's own pages name no provider; only Microsoft's own
  answers are said to draw on Bing.
- "When they disagree, AI answers trust none of them" (numbers that disagree): unmeasured;
  rephrased as "no reader can tell which is right".
- "Title under 60, description under 160" as rules: Google documents no limit; kept as a
  convention against truncation, and a long title is Fluff unless it hides the search.
- "FAQ (structured data) only for real questions": the FAQ rich result is gone since 7 May 2026;
  kept as an on-page section for readers.
- `llms.txt` as an "AI readiness" check: no major engine documents using it to choose or cite;
  Google says it ignores it. Kept as an optional Fluff fix.
- `google-search-console.url_inspection` naming and o11's account-connection flow: replaced by the
  business's own Search Console connected in NORC.
- Saving tracking reports as dated files beside the plan: the report is one Artifact with rows
  (`getting-started/SKILL.md` §7).
- "Pitch the creator (a `video.transcript` tool finds the moment)": kept as "ask the creator, at
  the moment that fits", no tool named.

Not verified and left out: the Princeton "GEO" paper's percentages (Aggarwal et al., 2023: measured
on its own benchmark, not on production engines, and not re-read here); every market statistic of
the community GEO skills (unsourced); Meta's crawler names (its documentation page needs JavaScript
and could not be read); whether the Search Console API returns the Generative AI report's data (the
part tells the agent to ask a person to export it when the API does not).

## Ideas taken from community repositories (ideas only, nothing quoted)

From the December 2026 survey of public repositories with 10,000 stars or more (stars are not a
source): crawlers split by purpose — search, user-triggered, training — then checked against each
company's own page; rendering a page before reporting "no structured data"; never inventing a field
in structured data (`TO CONFIRM`); flagging retired rich-result types with their date, after
checking Google's changelog; field versus lab data for Core Web Vitals; each finding with where it
is fixed and how to check it worked; checking the Search Status Dashboard before blaming an update;
"cited is not recommended" for AI answers; the Indexing API's restriction to job and livestream
pages.
