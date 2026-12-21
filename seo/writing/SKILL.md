---
name: seo-writing
description: Write a page that is plainly better than what ranks, in the business's voice, from facts it can prove — the answer up top, the competitor-swap test, proof kept once and carried to every page that uses it, [NEEDS PROOF] instead of an invented number, titles, structured data and internal links, honest comparison pages, the phrase check, what Google's own guidance and spam policies say, and the checks before and after a page goes out. Read while writing or updating any page meant for search.
---

# Writing a page that ranks

## Before you write

Read: how their pages should read (your notebook, their best posts and pages), the piece's intent
lock (`topics/SKILL.md`), its proof (below), each of the top 5 results for its search, and what
AI answers say for it. Then write the page that is plainly better for the person searching: more
specific, more current, easier to act on, in the format the lock names. Never rewrite a
competitor's page in other words.

## Every page

- **Answers in its first 40 words.** The opening answers the search directly: snippets and AI
  answers quote it. A list names and links its top pick there. No preamble on why the topic
  matters.
- **Passes the competitor-swap test.** For each paragraph: could it appear unchanged on a
  competitor's site? If yes, rebuild it around something only this business has — a number, a step
  in its product, a price, a screenshot, a proof card — or delete it.
- **Covers what the top results cover**, briefly, then adds what they miss: real numbers,
  screenshots, steps from using the product, an opinion the business holds. Facts come from
  sources you read or their proof, linked where used. A missing fact gets `[NEEDS PROOF]`.
- **Is easy to scan.** Short paragraphs; sentence-case headings that match the questions people
  ask, at least one phrased as the question and answered in the next one or two sentences; tables
  for comparisons; numbered steps for how-tos; one idea per section.
- **Links.** 3 to 6 links to related pages and to the product page it supports, at least one in
  the top 40 % of the page, with link text of 3 to 7 words that says what the page does
  (`refresh/SKILL.md` for the rules across the site); links out to every source it cites.
- **Has what search needs.** A title with the search first and the brand short at the end (aim
  under about 60 characters so it is not cut: Google sets no limit but cuts to the screen); a
  description that sums the page up (about 160); a slug from the search; Article structured data
  with author and dates; an FAQ section only from real questions people ask (it is for readers:
  Google stopped showing FAQ rich results on 7 May 2026); an image with alt text when it helps.
- **Ends on the action** the business wants from a visitor.

Length follows the search: as long as the top results need — the lock's median word count is
your guide (Google says it has no preferred word count). Read it back once as the searcher, and
cut what they would skip.

## Who, how and why (Google's questions)

- **Who.** A byline where readers expect one, leading to a page about the author. Never an
  invented author, an AI-made headshot or a credential nobody holds: Google calls it deception.
  The page is signed by a real person of the business who reviewed it, or by the business.
- **How.** Say how tests were run, how many products were tried, with photos of the work. Where a
  reader would ask how a page was made and automation wrote much of it, say how.
- **Why.** For people who would find it useful if they came to the site directly — not to catch
  visits.

Since 2 August 2026 the EU AI Act (Article 50(4)) asks whoever publishes AI-generated text meant
to inform the public on matters of public interest to say so, unless a person reviewed it and
someone holds editorial responsibility. Every page here goes through a person of the business
before it is live: keep it that way.

## Proof

Pages that rank and get cited carry facts a competitor cannot copy: the business's own tests,
customer results, screenshots, numbers. Keep each fact once, with its source, and build pages
from it. It lives beside the plan (`seo/proof/`), in their repository or docs:

- **Facts** (`facts.md`): what the product does and how (mechanics, not adjectives), plans and
  prices, limits, supported tools, what it does not do. Each line with its source (a file in their
  repository, an address, who confirmed it) and the date checked. What nobody confirmed is marked
  `[UNVERIFIED]` and never goes on a page.
- **Proof cards** (`cards/<id>.md`), one fact or test each: an id, its category, the date, the
  topics it supports, its source, one sentence a page can reuse. A rerun gets a new dated id that
  names the card it supersedes; the old one stays, marked superseded, so history stays citable.
- **Pages** (`pages.md`): every published or planned page with its address, its search, the fact
  and card ids it uses, and how many of the five categories it covers.

The five categories: (1) tests the business ran, with the method; (2) customer outcomes, before
and after, that the customer agreed to share; (3) real screenshots or short videos of the product
doing the job; (4) the business's own aggregate numbers, with the period; (5) practitioner notes —
a failure, an edge case, a setting only someone who did the work would know.

**Before writing**, list the cards that fit. A long page (1,200 words or more) aims for 4 of the 5
categories: one kind of claim repeated five times still reads thin. Open with the sharpest fact
when it answers the search. Add the page to `pages.md` with its card ids before it ships.

**Gaps.** Write `[NEEDS PROOF: <question>]` where the fact belongs and ask 3 to 5 short questions,
each answerable with one number, one customer result or one edge case. Keep the questions in
`seo/proof/open-questions.md` and the answers as new cards. A draft with an open marker goes out
only as a draft or a pull request that says it waits on proof, never live. In a routine's round,
the questions go in its report.

**When a fact changes** (a new price or plan, a changed limit, a rerun test, a new result):

1. Update `facts.md`, or add the new card superseding the old one.
2. Find every page that uses it: the rows of `pages.md`, plus a plain-text search of the site's
   content for the old value and the old card id (pages outside the index still quote it). Open
   each hit and confirm it is the same fact — the same number can measure something else. Note
   skipped hits in `pages.md` so the next round skips them too.
3. Rewrite each match for its own page; never paste one sentence into several pages. Change a
   page's "updated" date only when a fact on it changed.
4. Publish every touched page in one change (one pull request, or one set of drafts), and update
   `pages.md`.

**Every round**, read the site repository's commits since the last round (the date is in the
plan) for changes to pricing, plans, limits, features or integrations, and compare `facts.md` with
the live pricing page. A changed fact is carried to its pages before anything new is written, and
listed in the report with the pages it touched. Without the repository, compare with the live
pages only, and say so.

## Comparison and alternative pages

"<product> vs <competitor>", "<competitor> alternatives":

- A two-sentence verdict in the first 50 words: when the competitor is the better pick, then when
  this business's is. Then a table: price as published, who it fits, setup time, key features,
  where each is weaker. Then a section per product.
- At least 5 specific facts about the competitor, each with its source and the date checked. Never
  say a competitor lacks something without checking its docs that day; a price you could not
  verify links to its pricing page instead.
- At least 3 cases where the competitor wins, in their own section. When this business loses on
  every reason found, do not publish the page; say so in the report.
- Prices as published at 1, 5 and 25 seats (or the product's real unit), on the plan each size is
  forced onto — seat minimums, annual-only plans and per-seat jumps included — with the pricing
  page and the date under the table. Round nothing in either direction.
- How to switch: where to export in theirs, where to import in this one, and how long it really
  takes. An alternatives page ends on importing from that competitor when the product can.
- Reasons people switch come from 1- and 2-star reviews of the last 12 months (review sites, app
  stores), forum threads, and the competitor's own pricing page and docs. A reason goes on the
  page only with 3 or more separate complaints in that window and when it is still true on their
  live page today, written as a fact, not a feeling. Keep reasons, counts and links in
  `seo/proof/competitors/<competitor>.md`.
- No competitor logos or screenshots of their product: text, and this business's own screenshots.
- On an alternatives page every product gets the same block (verdict, best for, trade-off,
  starting price), and this business sits where it honestly ranks.
- A "best <category> for <narrow audience>" page names the top pick in the first 40 words, lists 4
  to 7 real options in the same block each with one detail that matters to that audience, and
  says how they were picked (the 3 to 5 criteria that matter to it).
- In France (Code de la consommation, L122-1) and across the EU, a comparison that names a
  competitor is lawful only if it is not misleading, compares goods or services meeting the same
  need, and compares objectively essential, relevant, verifiable and representative features —
  price can be one. The rules above are how a page stays inside that.

## What gives a page away

0 hits before it ships: no em or en dashes, no curly quotes in English, no spaced hyphen used as a
dash, no "not just X, but Y", no filler words, no chatbot lines. The business adds its own words in
a notebook line. Run this on the page's file (Markdown, MDX or HTML); it skips fenced code. Set
`PAGE_LANG=fr` for a French page: it then allows the French apostrophe (’) and adds French tells.

```bash
PAGE_LANG=en perl -ne '
  BEGIN { $q = $ENV{PAGE_LANG} eq "fr" ? "\x98\x9c\x9d" : "\x98\x99\x9c\x9d" }
  if (/^\s*(```|~~~)/) { $fence = !$fence; next }
  if (!$fence && (/\xe2\x80[\x93\x94$q] | (?<=[a-z0-9,)])\s-\s(?=[a-z0-9(])
      | \bnot\s(just|only)\s[^.]{1,60}?\bbut\b | \bit.?s\snot\s[^.,]{1,40},\sit.?s\b
      | \b(delve\w* | pivotal | tapestry | testament | underscor\w* | foster\w* | garner\w* | interplay
      | intricate | crucial | vibrant | showcas\w* | utiliz\w* | leverag\w* | seamless\w* | paradigm | bedrock
      | synergy | robust | game-changing | groundbreaking | cutting-edge | revolutionary | world-class
      | next-generation | blazing-fast | empower\w* | serves\sas | stands\sas | boasts | in\sorder\sto
      | due\sto\sthe\sfact | facilitat\w* | experts\s(believe|say|agree) | studies\sshow | industry\sreports
      | in\sthis\s(article|guide|post) | let.?s\sdive | dive\sinto | i\shope\sthis\shelps | as\swe\shave\sseen
      | in\sconclusion | in\stoday.?s | fast-paced | moreover | furthermore | additionally)\b/xi
      || ($ENV{PAGE_LANG} eq "fr" && /dans\sun\smonde\so | l.\S{0,2}\xc3\xa8re\sd | \xc3\xa0\sl.heure\so
      | il\sest\s(crucial|essentiel|primordial) | d\xc3\xa9couvrez\scomment | plongeons | en\sconclusion
      | n.\S{0,2}h\xc3\xa9sitez\spas | force\sest\sde\sconstater | incontournable | r\xc3\xa9volutionn | disruptif
      | v\xc3\xa9ritablement | fondamentalement | synergie | holistique | faire\ssens | que\svous\ssoyez
      | adresser\s(un|le|ce|les|ces)\sprobl | d\xc3\xa9livrer\sde\sla\svaleur/xi))) {
    print "$ARGV:$.: $_"; $hits++
  }
  if (eof) { close ARGV; $fence = 0 }
  END { print $hits + 0, " hits\n"; exit($hits ? 1 : 0) }
' path/to/page.md
```

0 hits is required, not enough. Read it once more for what no check sees: a passive voice that
hides who does what, lists padded to three, one thing called by several names, Title Case
headings. A French page also follows French typography — a space before `: ; ? !`, « guillemets »
— and says "vous" unless the business says "tu" on its own pages.

## What Google says (read December 2026)

**Helpful, reliable, people-first content.** Google's systems aim to reward content made for
people. Its questions: does the page give original information, research or analysis; a
substantial, complete description; value beyond the other results; a title that describes without
exaggerating; no easily verified errors; first-hand expertise (having used the product, visited the
place)? Its warning signs: content made mainly to attract search visits; many topics in the hope
some rank; heavy automation across many topics; summarising others without adding value; writing to
a word count ("No, we don't" have one); entering a niche without expertise; promising an answer
that does not exist; changing a page's date to look fresh when it did not substantially change;
adding or removing lots of pages to seem "fresh". Trust weighs most, and more again on health,
money and safety topics.

**AI-written content.** Using AI is not against Google's rules; using it to make many pages
without adding value is "scaled content abuse". Google asks that everything be fact-checked by a
person before publishing, titles, descriptions, structured data and alt text included, and
suggests saying how content was made where readers would wonder.

**Spam policies that touch this work** — each can demote a page or remove a site, and they apply
to AI answers in Google Search too:

| Policy | What it means for you |
|---|---|
| Scaled content abuse | No batches of pages made to rank, however written (AI, scraping, stitching, translating) |
| Doorway abuse | No near-identical pages per city or per variation that funnel to one page |
| Site reputation abuse | Never place the business's pages on another site to borrow its ranking, nor host others' pages for theirs |
| Expired domain abuse | Never suggest buying an expired domain to publish on |
| Link spam | No buying, selling or swapping links, no guest posts or press releases with keyword-rich links, no widget or footer links; a paid link carries `rel="sponsored"` (or `nofollow`) |
| Keyword stuffing | No blocks of city names, no repeated phrases |
| Hidden text, cloaking, sneaky redirects | What crawlers get is what people get |
| Scraping, thin affiliation | No copied or lightly reworded content, no merchant descriptions pasted as reviews |
| Machine-generated traffic | No automated queries to Google, including scraping its results to check rankings |

## Before it goes out

- The build or preview renders it: title, description, canonical, structured data (validated) and
  every link resolve.
- The phrase check prints 0 hits, and you read it once more.
- No open `[NEEDS PROOF]`, unless it goes as a draft that says it waits on proof.
- When the site keeps a sitemap or `llms.txt` by hand, the page is added to both in the same
  change.
- The plan is updated: the piece, its search, where it went (the pull request, draft or doc), its
  status (`draft`, `in review`) and today's date.

## After it is live

Check on the next round: the live address returns 200, and whether Google indexed it (URL
inspection through Search Console). Then mark it `published` with its date. Google's Indexing API
is only for job postings and livestream videos: never use it for other pages. A person with
Search Console can ask for indexing in the URL Inspection tool; asking again does not speed it up.
A page that stays out of the index: find the cause the way `audit/SKILL.md` checks pages,
instead of resubmitting it.
