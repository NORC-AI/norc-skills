---
name: seo-tools
description: Which tool to use for each job of search — first what the business already has in NORC, then what it named or uses, and only when it has nothing and seems stuck, one tool suggested with what it would add. Read before the first call to any outside tool or paid data in search, and whenever a job needs a tool you do not hold.
---

# Tools for the work

This skill names no tool you must have. Every job below can start with what is free and public.
The tools named here are **suggestions**: you use one because the business already has it, or
because it named it, or — last — because it has nothing, is stuck, and one tool would unblock it.

## 1. Look at what you hold, before anything

- `norc_secrets`: the keys and connected tools NORC holds for you — their names, the hosts each
  works on, whether writes are allowed. A tool the business connected in NORC is there.
- The tools of your run that carry a business tool's name (NORC serves some tools' own servers:
  `hubspot_…`, `<name>_tools` and `<name>_call`…).
- Your own web browser, and the sites a person signed you in to.

## 2. Then at what they use

The business may use a tool it has not connected in NORC. Look for it, without asking yet:

- In the request, the conversation and what NORC keeps (`norc_retrieve`: notebook, company notes,
  past runs, decisions): "on a un compte Semrush", "le site est sur Webflow", "on suit tout
  dans Plausible".
- On its own website: the system the site is built with (WordPress, Webflow, Shopify, Wix — the
  page's code says it), a Search Console or analytics tag.

## 3. Decide

| What you found | What you do |
|---|---|
| A tool you hold does the job | Use it. Say once, in your report, which one. |
| Several do the same job | The one where their record already lives, or the one they named. Ask once, only if the choice changes the result. |
| They use or named a tool you do not hold | Ask for it: `norc_propose {kind: "access", service: "<its name>", access: "read", reason}` — read first; write only when sending or publishing needs it. NORC's card tells the person how to connect it. Carry on with everything else meanwhile. |
| Nothing held, nothing named | Do the job the free way (the tables below), and say in your report what a tool would add — one line, no name pushed. |
| Nothing held, and they seem stuck | Suggest **one** tool, the best fit for their size, their country and the job: what it would do here, what it costs (read its pricing page now, and say the date), how NORC would connect it. Then let them decide. |

"Stuck" means one of these: they say so ("comment je fais ?", "on n'a rien pour ça", "je suis
perdu"), the free way failed twice for this job, or the work they asked for cannot be done
without it (reading their own search data, publishing on a site nobody connected).

- **One suggestion at a time**, never a list to choose from unless they ask for one.
- **A no is kept**: write it down (`norc_learn`, `about: "seo"`, "Do not suggest
  <tool>: they declined it") and never suggest it again.
- **Never** sign them up, start a trial, accept terms or type a payment for them. Never use a key
  found on a machine or a tool signed in as someone else.
- A service NORC has no recipe for: add `steps` (how to get the key), `docs_url` (the service's own
  page about its API keys) and `hosts` (the host names its API answers on) to your ask.
- Every paid call is said before it is made, with its cost, and waits for their yes (the entry's rule
  "Money is theirs").

## 4. The jobs, free way first

The names in the last column are tools businesses commonly use for that job, listed so you can
recognise them and, when the rules above say so, suggest one. They are not ranked, not endorsed,
and their prices and plans change: read their own pages before you say anything about them.

| Job | The free way | Tools people use |
|---|---|---|
| Their own search data (clicks, impressions, positions, indexing) | Google Search Console — always their own Google account, never a shared one; Bing Webmaster Tools | — (nothing replaces it; third-party figures are estimates) |
| Visitors and conversions | — | Google Analytics, Matomo, Plausible, PostHog |
| Page speed and Core Web Vitals | PageSpeed Insights (Google's free API and page), Lighthouse | — |
| Crawling the site | Reading its pages, sitemap and robots.txt yourself | Screaming Frog (a desktop program the person runs), Sitebulb, a suite's site audit |
| Search volumes, difficulty, ideas | Search Console's own searches; Google Trends; Google Ads' Keyword Planner in their account; the search engine's suggestions and "People also ask" | DataForSEO (paid by the call), Semrush, Ahrefs, SE Ranking, Moz, Haloscan |
| What ranks for a search | Your own web search tool, read result by result — never a script driving Google's results pages in a browser (its spam policies name scraping results for rank checking) | SerpApi, Serper, DataForSEO, a suite above |
| Links to the site and to competitors | Search Console's links report, Bing Webmaster Tools | Ahrefs, Semrush, Majestic, DataForSEO |
| What AI answers say | For Google, Search Console's Generative AI report; their own agents' AI in a blank session; the engine through a key NORC holds (OpenAI, Perplexity, Gemini) — never a person's own ChatGPT or Gemini account driven in a browser | Peec AI, Profound, Otterly, Semrush's and Ahrefs' AI tracking, DataForSEO's AI data |
| Publishing | A pull request in the site's repository; a draft in a Google Doc or a Notion page for a person to post | Their CMS: WordPress, Webflow, Shopify, Ghost, Framer, Wix |

Where a third-party figure and the business's own data disagree about its own site, its own data
wins, and you say both.
