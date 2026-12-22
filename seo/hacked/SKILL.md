---
name: seo-hacked
description: Find out why Google says a site is hacked, compromised, infected or dangerous (ads refused for "Compromised site", a browser warning, spam pages in Google, a security issue or manual action) — proof first, every forgotten subdomain, every outside script, then the clean-up and the appeal in the right order. Read before answering any such question.
---

# "Your site is compromised"

You look and you prepare. You never change DNS, close a hosting, delete a file or send an appeal
without a person's clear yes for that action. Read public pages only: never try a password, a
form or a known flaw on the site, even an old one.

## 1. What Google says, in its own words

- **Google Ads** (when you hold it): the exact policy name on each refused ad, and its final
  addresses. All refused the same way points to the domain or to something every page loads; it
  proves neither.
- **Search Console's Security issues and Manual actions reports** can give sample addresses: the best
  proof there is. Its API has neither report, nor the request for a review. Ask to be signed in:
  `norc_propose {kind: "access", service: "Google Search Console", browser: true, reason}`, even when
  you hold the API connection. If your browser cannot do it, ask the person to open the page and send
  you what it shows. Use the domain property: a property for `www` alone leaves the subdomains out.
- An empty report, or a clean Safe Browsing status, does not clear the site: say what it shows and go on.

Do the rest while you wait.

## 2. Everything that answers on the domain

A forgotten old site is a common way in. Do not stop at the first suspect.

- List the names: certificate logs (`https://crt.sh/?q=%25.<domain>&output=json`), sitemaps, links in
  the pages, your notes, and the usual ones (`old`, `new`, `dev`, `staging`, `test`, `blog`, `shop`,
  `app`, `mail`, `ftp`). A wildcard certificate hides names: say that the list may be incomplete.
- For each name: where it points (`dig +short`), what it answers on http and https, the system and
  version it shows, who hosts it. One that answers 404 today still counts: it points to a server
  somebody must account for.
- `dig +short NS <domain>` names who runs the DNS. Say it, then ask who holds that account, never
  "who manages your DNS?".

## 3. What the pages do

On the live site and on each old one, on the home page, the pages the ads send to and a sample from
every sitemap:

- Ask as a visitor, as a phone coming from Google (`Referer: https://www.google.com/`) and with the
  names of Google's robots; compare the redirects, scripts, links and text. A hack often shows itself
  to some of them only, so "the same for all" is a sign, not a proof.
- List **every** outside script and frame (chat widget, images, tag manager and what its container
  loads) with whose it is. Name them all in your answer, the ones that look normal too.
- Look for injected pages: addresses nobody wrote, another language, medicines, casinos, loans.

An old version is a risk, not a proof of a hack. Keep three lists apart: proved, likely, not checked.

## 4. The order of the clean-up

1. **Proof**: the reports above; for ads, also ask Google Ads support for an example address.
2. **A full copy** of the suspect site before anything is cut: files, database, access logs. Closing
   the hosting first destroys the traces.
3. **Cut or clean.** An old site nobody needs is taken down, proof or not: its DNS entry removed *and*
   its hosting closed. A site still in use: cleaned or restored by whoever runs it, then updated.
4. **Passwords** of that site, its hosting and its database, and everywhere they were used again.
5. **Check again** with step 3, on every name.
6. **Then ask Google**: a review in Search Console when an issue is listed there (Google says a few days
   to a few weeks), and the appeal in Google Ads. You write both texts; a person sends them, unless
   they said yes to you doing it in your browser.
7. **Refused?** Go to the next suspect of your list, not to the same appeal again.

## 5. Your answer

Ten lines or so, in this order: the likely cause and how sure you are, what is proved, what you could
not check, then what you need from the person (one or two things, with the exact page or account).
Details go below or in a file. Nothing about your notes or which API you called.

Sources, read on 23 December 2026: Google's Security issues report
(support.google.com/webmasters/answer/9044101), Google Ads' "Compromised sites"
(support.google.com/adspolicy/answer/6020954), the Search Console API's published description.
