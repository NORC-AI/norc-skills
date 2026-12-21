---
name: seo-ai-answers
description: Be named in AI answers — ChatGPT, Perplexity, Gemini, Claude, Google's AI Overviews and AI Mode: what each company documents about its crawlers and controls, what Google says its AI features need and do not need (llms.txt included), how to check what answers say about the business with fixed buyer questions, what to do with the pages they cite, and which advice is folklore. Read before any "why don't we show up in ChatGPT" work and before changing robots.txt for AI crawlers.
---

# Being named in AI answers

## What is known, and what is not

Answers that search the web are written from pages a search found. Google says its AI Overviews
and AI Mode run on its core ranking and quality systems: they retrieve pages from its index, often
through several related searches at once ("query fan-out"), and link the pages that support the
answer. To be one of those links a page must be indexed and eligible for a snippet, and the site
must be included in "Search generative AI features" in Search Console (the default). Google says
nothing else is needed. So the ground of AI visibility is ordinary search work: crawlable,
indexed, useful pages, with the facts in text.

Google's own list of what you can ignore for its search (December 2026): `llms.txt`, AI text
files, Markdown copies or special markup; cutting content into small chunks; rewriting for AI;
pages for every variation of a question (done to manipulate, that is scaled content abuse);
seeking inauthentic "mentions"; structured data as a requirement (it still earns rich results).
Google calls "AEO" and "GEO" SEO.

The other companies document their crawlers (below) but no ranking recipe. OpenAI says a site that
blocks OAI-SearchBot is not shown in ChatGPT search answers, and that ChatGPT search sometimes
works with other search providers, unnamed. Microsoft's answers draw on Bing's index.

**Folklore** — said everywhere, measured by nobody on these engines with a method you can check:
a best passage length, "AI cites the first third of a page", "adding statistics raises citations by
N %", `llms.txt` as a way to be cited, "assistants prefer lists", a refresh every N months. Vendor
studies exist; each is its own sample and method. Never present one as fact; if you cite one, say
whose study it is and its sample.

What holds for any engine that reads pages, from Google's guidance: the answer early on the page;
what the business is, who it is for and its prices in plain text in the HTML it serves, the same
everywhere; first-hand content nobody else has (`writing/SKILL.md`); facts kept current, dates
changed only when the content did; a named author and an About page.

## AI crawlers: who reads what

From each company's own page, read in December 2026. Read the page again before you write a rule:
names and behaviours change.

| Company | robots.txt name | What it does | Blocking it |
|---|---|---|---|
| OpenAI | `OAI-SearchBot` | Surfaces sites in ChatGPT's search | The site is not shown in ChatGPT search answers (about 24 h to apply) |
| OpenAI | `GPTBot` | Crawls content that may train its models | Not used for training; search unaffected — "each setting is independent" |
| OpenAI | `ChatGPT-User` | Fetches a page a user's request needs; no automatic crawling | "robots.txt rules may not apply"; not used to decide what appears in search |
| Anthropic | `ClaudeBot` | Collects content that may train its models | The site's future content is left out of training |
| Anthropic | `Claude-SearchBot` | Indexes pages for Claude's search | Less visible in Claude's search results |
| Anthropic | `Claude-User` | Fetches a page when a Claude user asks | Claude cannot read the page for that user |
| Perplexity | `PerplexityBot` | Surfaces and links sites in Perplexity's results; not used to train models | Out of Perplexity's results |
| Perplexity | `Perplexity-User` | Fetches a page for a user's request; not used to train | "generally ignores robots.txt rules" |
| Google | `Googlebot` | Google Search, including AI Overviews and AI Mode | Out of Google Search altogether |
| Google | `Google-Extended` (a name for rules only; no crawler of its own) | Training of Google's models, and grounding in its AI products outside Search (the Gemini app…) | No effect on Search, its ranking, AI Overviews or AI Mode |
| Apple | `Applebot` / `Applebot-Extended` (rules only; it does not crawl) | Spotlight, Siri, Safari / training Apple's foundation models | Extended: pages can still appear in Apple's search results |
| Common Crawl | `CCBot` | Builds an open archive of the web that anyone may use | Out of the archive |

- **The default to propose**: allow the search crawlers and the user fetchers (Googlebot, Bingbot,
  OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User).
  Whether models may train on the site (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended,
  CCBot) is the business's choice: ask once, recommending that they allow them — this work wants AI
  models to know the business, and a model learns nothing from pages it may not read —, and keep
  the answer as a notebook line. Blocking a training crawler does not take the site out of that
  company's search — OpenAI, Google and Apple say so.
- **Google's AI features** are not controlled by an AI crawler's name. Googlebot decides crawling;
  Search Console's "Search generative AI" setting (worldwide since 31 August 2026, a few days to
  apply) keeps a site in Search but out of AI Overviews and AI Mode;
  `nosnippet`, `data-nosnippet` and `max-snippet` limit what is quoted; `noindex` removes a page
  from all of it. A business that wants to be named leaves that setting on "include".
- **A shared "no training" signal**: Google plans to read `User-agent: __usage_ai-training` (an
  IETF draft) in early 2027; Anthropic says it already honours a machine-readable no-training
  preference. Until each company documents it, it is not a control: name the crawlers.
- **Microsoft**: keep Bingbot allowed. Bing's `NOCACHE` and `NOARCHIVE` meta tags limit how a page
  is used in its chat answers (Bing, September 2023). Bing, Naver, Seznam, Yandex and Yep accept
  IndexNow pings for new and changed pages; Google does not.
- **Firewalls**: a host or CDN can block a crawler robots.txt allows. Google asks that crawling be
  allowed "by any CDN or hosting infrastructure"; OpenAI, Anthropic and Perplexity publish their
  crawlers' IP ranges. Check the bot settings when you have access; otherwise say unverified.
- Others (Meta, ByteDance, Amazon, Mistral…) run crawlers too: read the company's own page the day
  you write a rule for one; never write a crawler's name from memory.
- A robots.txt change is a pull request with its lines and why, never live (`SKILL.md`).

## llms.txt

A proposal (llmstxt.org, first published September 2024, now version 2.1): a Markdown file at the
site's root that lists the key pages, with links to Markdown copies, for agents reading the site —
mostly coding agents reading documentation. Google says its search ignores `llms.txt`: it neither
helps nor harms. OpenAI's, Anthropic's and Perplexity's crawler pages do not mention reading it
(they publish one for their own developer docs). No major answer engine documents using it to
choose or cite sources. So it is a cheap, optional fix (Fluff), worth it mainly where agents read
docs. Never sell it as a way to be cited; when one exists, its facts must match the site's.

## Structured data

Google: not required for AI features, still useful for rich results, and it must match the text
readers see. Organization (name, logo, `sameAs` to the official profiles) on the home page and
the right type per page (`audit/SKILL.md`). Never a field the page does not show.

## What answers say about the business

**Buyer questions.** A fixed set of 25 to 50, written the way a buyer asks an assistant, 5 to 10
for each of five stages:

1. **Unaware** — they describe a symptom ("why does our month-end close take two weeks").
2. **Problem aware** — they name the problem and look for ways to fix it.
3. **Solution aware** — they look for the category ("best expense software for small firms").
4. **Product aware** — they compare named products ("<product> vs <competitor>").
5. **Most aware** — they check the business's own offer (price, setup, reviews, limits).

Draft them from the site, its competitors and the searches it ranks for; the person may change
them. They live where the plan lives, each with a fixed id (`q01`, `q02`…), its stage and the
date added. A new question gets a new id; one that no longer fits is retired with a date, never
reworded or renumbered; any change is noted in the report. Same questions, same wording, same
engines, same country every week, so weeks compare.

**Whether to ask, and with what.** At setup, ask once whether they want this check every week, and
say what it would use and what it would cost; keep the answer (`norc_learn`). Use what they already
have, in this order, and never a new subscription or key without their yes:

- **Google's AI Overviews and AI Mode**: Search Console's Generative AI performance report (clicks
  and impressions by page, country, device) and its Insights report (the searches that showed the
  site, in groups, with its share of AI answers for groups of 100 impressions or more). This is
  the business's own data. When the API you hold does not return these reports, a person can
  export them from Search Console.
- **Their own AI, in a blank session.** Their agents in NORC already think with Claude, ChatGPT or
  Gemini, on the business's own subscription or key: asking there costs nothing more. Only a session
  that knows nothing of the business is a fair test — with your notes, every answer names it. When
  your CLI can start a sub-agent that receives only what you give it (Claude Code's Agent tool),
  give it the question alone, in the market's language, and ask it to search the web and answer as
  it would a stranger; keep the answer and the addresses it cites. An answer that knows what only
  your notes say is dropped, and the report says so. Never ask a teammate: its runs carry the
  company's notes.
- **ChatGPT, Perplexity, Gemini**: through a key NORC holds (`norc_secrets`: OpenAI, Perplexity,
  Google's Gemini API), with the provider's web search turned on (OpenAI's `web_search` tool,
  Perplexity's search models, Gemini's grounding with Google Search); keep the answer and the
  addresses it cites. Free allowances first (Gemini's free searches, the API credit a Perplexity Pro
  plan includes: read the pricing page that day). Say the cost first (questions × engines). When
  it is more than they allow, keep every question and drop an engine, and say which.
- An answer through an API or a sub-agent is not what a person sees in the app: another model, no
  history, no place unless set. Label each one "asked through <the API | a blank sub-agent>,
  <model>, <date>, <country>".
- Nothing but Search Console: report what it shows and say what a key would add (`tools/SKILL.md`).
  Never drive a person's ChatGPT, Gemini or Perplexity account in a browser to ask: their terms
  forbid automated use, and a subscription is one person's.

**For each answer**, record whether the business is named and where (first, in a list, only as a
link), which competitors are named, every page it cites, and anything it says about the business
that is wrong. Being cited is not being recommended: keep both. A wrong fact means the page that
owns it is unclear or out of date: name that page and fix it there (`writing/SKILL.md`). On
Google, a wrong attribution is reported with the feedback link under the AI answer.

**Cited pages.** List every page the answers cite, sorted by how many questions cite it (3 or more
first: one page cited on six questions is worth more than six pages cited once). Give each an
action for the next round:

| Cited page | Action |
|---|---|
| A list or roundup | Ask to be listed (`refresh/SKILL.md`, links) |
| A Reddit or forum thread | Draft a specific reply that says who writes it, for the business to post; never post it |
| A video | Ask its creator, at the moment that fits |
| A competitor's page | Plan a comparison or alternatives page (`topics/SKILL.md`) |
| The business's own page | Keep its facts current (`writing/SKILL.md`) |
| Another product's docs or integrations page | Plan an integration page, or ask to be listed there |

Never seed "mentions" on forums or review sites, write reviews, make a page per variation of a
question, hide text for bots, or show crawlers a different page from people's (cloaking).
