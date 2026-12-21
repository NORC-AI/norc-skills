---
name: seo-refresh
description: Keep published pages winning and earn links honestly — when a page is due (clicks falling, ranking 4 to 20, stale facts, a year old on a search that changes), how to refresh it without faking freshness, merging pages that compete, internal links from pages with traffic to the pages that earn money, and links from other sites worth earning, never bought or swapped. Use in every content round, and when someone asks to refresh old posts or to get backlinks.
---

# Refreshing pages, and links

## When a page is due

- Search Console shows its clicks or its position falling for four weeks.
- It ranks 4 to 20 for its search.
- Facts in it are out of date: prices, versions, years, screenshots.
- It is over a year old on a search where answers change.
- The last weekly report flagged it.

Read clicks and position by page in Search Console, through the business's own connection
(`audit/SKILL.md`). Without it, use the positions in the last weekly reports, say the four-week
click trend could not be checked, and never put an estimate in Search Console's place.

## Refresh it, do not rewrite it

Keep the address. Read what now ranks above it and what AI answers say for its search, then add
what is missing, fix what is stale from their proof (`writing/SKILL.md`), tighten the opening
answer, and improve the links to and from it. Change its date only when the content really
changed — Google lists a date changed to look fresh among its warning signs. Publish it the way a
new piece goes out, and note the refresh in the plan.

Two pages competing for one search: merge the weaker into the stronger, with a redirect from the
weaker's address (a pull request, never live), and say so in the report.

## Internal links

Pages that get traffic should send readers to the pages that earn money.

- **Targets**: key pages (product, pricing, comparisons, alternatives, use cases, tools,
  integrations) with fewer than 3 contextual links in, counted as the audit counts them (links in
  the body only; menu, header, footer and sidebar never count). Under 10 is under-linked.
- **Sources**: the 20 posts with the most Search Console clicks over 90 days (without it, the most
  linked-to posts). Link a source to a target only when the post already talks about what the
  target does.
- **Placement**: 2 to 4 new links per source post, one per target at most, and at least one in the
  top 40 % of the post (by position in the text after the front matter; code counts). Wrap a
  phrase that is already there, or add one sentence that is useful on its own. Never rewrite the
  paragraph, and never only add a "related reading" list.
- **Link text**: 3 to 7 words that say what the target does ("compare plans at 5 and 25 seats"),
  never "click here" or "learn more". Each target gets at least 5 different link texts across the
  site (or one per linking page when fewer than 5 link to it), and no exact text is used more than
  3 times. Internal links are never `nofollow`.
- **Count before and after**: the contextual links into each target before you edit and after, in
  the report and the plan, with any page still an orphan and why (no post talks about it yet:
  plan one).

Where a target's first link sits in each post, and how often each link text is used (here
`/pricing`, posts in `content/blog/`):

```bash
TARGET=/pricing perl -0ne '
  s/\A---\n.*?\n---\n//s;
  my $at = /(?:\]\(|href=["\x27])(?:https?:\/\/[^\/)"\x27]+)?\Q$ENV{TARGET}\E(?=[\/)#?"\x27])/ ? $-[0] : -1;
  printf "%s %s %s\n", $ARGV, $at < 0 ? "none" : int(100 * $at / length) . "%",
    $at >= 0 && $at <= 0.4 * length ? "PASS" : "FAIL"' content/blog/*.md
TARGET=/pricing perl -ne '
  print lc($1), "\n" while /\[([^\]]+)\]\((?:https?:\/\/[^\/)]+)?\Q$ENV{TARGET}\E(?=[\/)#?])/g;
  print lc($1), "\n" while /href=["\x27](?:https?:\/\/[^\/"\x27]+)?\Q$ENV{TARGET}\E(?=[\/"\x27#?])[^>]*>([^<]+)</g' \
  content/blog/*.md | sort | uniq -c | sort -rn
```

## Links from other sites

Links come from being worth citing — never from buying them, swapping them ("link to me and I'll
link to you") or schemes; Google's link spam policy names each, and a paid link must carry
`rel="sponsored"`. Look for:

- sites that link to two or more competitors and not to the business (link gaps);
- the pages AI answers cite for the buyer questions (the last weekly report gives each an action,
  `ai-answers/SKILL.md`);
- directories and review sites buyers in this market really use — listed for the business to
  submit; never submit to one yourself;
- partners and integrations that list their partners;
- pages that mention the business without linking.

**Clean links only.** Competitors' links need a link index (paid, `tools/SKILL.md`; their own
site's links are in Search Console). Keep a link only when it is followed, sits in the body of the
page (not a footer, sidebar or author box), counts once per linking domain, and the linking page
itself gets more than 10 search visits a month. Drop linking pages with 150 or more outgoing links
(sites that sell posts), and tag, author, archive and comment pages. When the index does not give
one of these fields, say which filter could not be applied. A competitor whose clean list is short
is beatable: say so, with the number.

**Fake authority.** A site whose authority score (each index has its own) is 40 or more but which
ranks for fewer than 100 searches got that score from links that do not help it rank. Flag it and
never copy its links; when it is the business's own site, say that its links are not the problem
to solve.

**The exact place.** For each site worth asking, pick one of its pages that ranks (it gets search
visits, or ranks in the top 20 for a search close to the business's product) — never a home,
login, pricing, careers or legal page. Name the heading or paragraph where a mention fits and
write the one sentence it would add, true and useful to their reader. When no sentence fits
naturally, there is no link to ask for: drop it.

**Links the product earns.** Check whether the product earns links as people use it: a "Made with
<brand>" badge on what customers publish (pages, forms, reports, status pages), public share links
that can be indexed, embeds that credit the business. Suggest the ones that fit as product
changes, linking to the home page with the brand's name as link text, never keywords. Never a
hidden link.

**Handing them over.** List each with the page, the paragraph, why it would link, and whom to ask
(from the page's byline or the site's team page; an address you guessed is marked unchecked). You
never send outreach from this part. When you also hold NORC's Prospecting skill, the list can
become an audience there, and every message follows it (a person approves before it goes; the
shared record is read first and written right after). Otherwise the list goes in the report, for a
person to send. Every ask:

- names their ranking page and the exact spot, and asks for the link before saying what is in it
  for them;
- reads differently from the others of its batch — subject, opening, ask and length;
- offers what is useful to them — a better page for their reader, a case study, a partner listing,
  credit — never money and never a link in return.
