---
name: seo-topics
description: Choose what to write or refresh next from real search data — bottom of the funnel first (alternatives, comparisons, the problems the product solves), competitor gaps, pages ranking 4 to 20, low competition while the site is young — group searches by the pages that rank for them, and lock each page's format before anyone drafts it (no intent lock, no draft). Use for a content plan, "what should we write", free tools, and in every content round.
---

# What to write next

Read the content plan first (your notebook says where). It lists every planned, written and
published piece with its search, status and date. Add to it; never start a second one.

The data each step needs, and its free way, is in `audit/SKILL.md` ("Search data"). Search
Console comes first: what the site already gets is worth more than any estimate.

## Choose in this order, and say why each piece comes next

1. **Bottom of the funnel** — people ready to choose: "<competitor> alternative(s)", "<product> vs
   <competitor>", "<competitor> vs <competitor>", "best <category> for <audience>", "<category>
   pricing", "<category> for <use case>". One page per search, honest about where competitors are
   better. A "best <category> for <narrow audience>" page only where the product is honestly one
   of the top 3 picks for that audience.
2. **Problems the product solves** — searches made before people know the category: "how to
   <job>", "<problem> template", "why <symptom>". Each leads to the product as the way to do it.
3. **Competitor gaps** — searches two or more competitors rank in the top 20 for and the site does
   not (each competitor's searches, minus the site's own). Keep those that match the product.
4. **Near wins** — searches where the site already ranks 4 to 20 (Search Console first): improve
   that page instead of writing a new one (`refresh/SKILL.md`). Search Console's Insights
   report also shows search groups trending up: ideas for what to write next.
5. **Low competition early** — while the site is young, prefer a clear intent at difficulty below
   about 30, even at 50 to 500 searches a month: a page that ranks beats a page that does not.

**Skip** a search when the top results show an intent the business cannot serve; when one of its
pages already targets it (refresh that page instead); when a notebook rule rules it out; and
anything that gives legal, medical or financial advice unless the business is qualified to give
it — Google weighs trust most on such "Your Money or Your Life" topics. Keep to the pace they set.

On a first run (`getting-started/SKILL.md`), show the first five pieces, each with its search, its
volume and difficulty (with their source), why it comes first, and what ranks for it now.

## One page per results page

Group searches by the pages Google ranks for them, never by shared words. Take the top 10 for each
search (from saved pulls), with addresses trimmed the same way (lowercase host, no `www.`, no
query, no `#`, no trailing slash). Go from the highest-volume search down, and compare each search
only with the head (the first search) of each group, never with another member:

- **3 or more shared addresses**: it joins that group; one page targets both.
- **Exactly 2 shared**: it joins only when both results pages are led by the same kind of page
  (tool, list, docs or help, forum or video, product or pricing page, article). Otherwise it
  starts its own group.
- **0 or 1 shared**: its own group, its own page.

Every search sits in exactly one group; no two groups point at one address. An existing page that
serves two groups is marked "split" in the plan; two pages serving one group, "merge" (with a
redirect, `refresh/SKILL.md`).

## The intent lock: no lock, no draft

Before anyone writes a piece, save its lock beside the plan (`seo/intent/<slug>.md`, or a section
of the plan). Read the top 5 for its search and what each page is — its title, whether it has a
working tool with two or more inputs, a comparison table, its headings, its rough word count:

- **Format** — the kind of page 3 or more of the top 5 are (tool, list, docs, landing page, a
  first-hand piece with screenshots or video, article). When no kind has 3, follow positions 1 to
  3.
- **Evidence** — the top 5 addresses with their kind, the median word count, and the results
  page's features (featured snippet, "People also ask", videos, an AI Overview).
- **Required** — what the page must have to compete: the inputs and result of a tool, the number
  of entries of a list, the questions from "People also ask".
- **Forbidden** — what would put it in the wrong format: a long introduction above a tool, a blog
  post where buyers get product pages.

The published page matches its lock. A page that changes format needs a new lock first.

## Free tools

A calculator, checker, generator or template people use in the browser is a page type of its own.
Take the search's volume and cost per click (from the same source, in the market's currency),
then — a rule of thumb, not a measurement:

- **3 or more per click and 300 or more searches a month**: a candidate.
- **Under 0.50 per click**: reject at any volume; people who search it do not buy.
- **In between**: a candidate only when the tool's result feeds the product's main action (a fee
  calculator whose result goes into an invoice); otherwise reject.
- A candidate is built only when 3 of the top 5 results are working tools; otherwise write it as a
  guide.

Rank candidates by cost per click times volume, list rejects with their reason, and keep every
tool free and usable without signing up. A tool is code: it goes to the site as a pull request
like any page, and a person decides whether to build it.
