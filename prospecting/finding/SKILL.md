---
name: prospecting-finding
description: Where a business's leads come from and how to build the full list of every company that fits its target — French and European registers first (the Annuaire des Entreprises and its free API, BODACC, INSEE Sirene), then directories, places, databases and the web — with the checks that catch a wrong filter, the dedupe keys, coverage, and the traps seen in real pulls. Read before any search for leads or companies, and when a round runs out of people to qualify.
---

# Finding leads

Finding adds people who might fit to the record as `new` (or `queued`: `SKILL.md`),
each with their source, the date and an owner. It decides nothing: qualifying does.

## Sources, in this order

1. **The market list**, when the business keeps one (below): take the next companies nobody has
   taken, mark them `taken` with you as owner, find the people there who fit and rank them
   (Companies, in `SKILL.md`). Too few untaken companies left: grow the list first.
2. **A list the business gave you** — a file, a sheet, a CRM view. Show how many rows it has, how
   many are already in the record, and a few that would be added.
3. **Its own past**: lost deals, old quotes, people who wrote once and got no answer. They are not
   strangers: say so on the lead, and the message says how you know each other.
4. **People who talk about the problem**, such as those who comment on posts about it. Work on
   LinkedIn — searching, profiles, a post's commenters — follows NORC's Social networks skill when
   you hold it; without it, you never work on LinkedIn in a browser.
5. **Registers and directories** (below).
6. **The web**: funding and launch announcements, job posts (careers pages, job boards), speaker
   and exhibitor lists, member directories of trade federations and chambers of commerce, the
   places where these buyers gather.
7. **A lead-data tool** the business holds or named (`tools/SKILL.md`), only where and as far as it
   allows.

Lists that overlap are merged on email, profile address, domain and company id before anyone is
added.

## Rules

- Search the record before spending time on anyone ("Before working anyone", `SKILL.md`).
- Add a person only with an email or a profile address you actually found. Never build an address
  from a name unless the business allows it and a check confirms that exact address.
- An email is verified only when a check you ran confirms it. A finder's own "verified" label is
  weaker evidence, and a domain that accepts every address cannot confirm one. Record which you
  have; anything else is unverified.
- A paid lookup is said with its cost before you make it, and waits for a yes; free ways first.
  Keep each paid answer with the input that produced it, so a round that starts again never pays
  twice.
- Every person carries their source (the page's address, the list, the register number) and the
  date.
- Stop finding when there are enough people to qualify to fill the day's numbers about three
  times over.
- Every source dry (searches return people already in the record): stop and say so. Never loosen
  the target to fill a number.
- In a round of a routine, write each way you tried and what it gave (`norc_playbook`, `tried`)
  as soon as it is done: the next round starts from what works.

## The full list of a market

Every company that might fit, worked through over weeks: companies, not people. A row is a
candidate, not a verdict. Every company is still qualified before anyone there gets a message, so
a few wrong rows are fine, and a noisy list is never a reason to loosen qualifying.

Ask first, in a conversation, whether the business wants a full list or leads found as you go; a
list costs nothing to plan, paid data is never planned without asking. The list lives next to the
people (a companies object, table or tab in the record's tool) unless a notebook line names
another place, with a note of its source, its budget and where the last pull stopped.

- **Fields**: `id, domain, name, location, source, source_id, size, pulled_at, status, owner,
  note`, then `company_status` and `people_tried` once taken. `id` is the register number when
  there is one (SIREN in France), else the bare domain in lower case without `www.`. `source` names
  every source that returned the row, joined with `+`: overlap is evidence. `status` stays empty
  until the company is `taken` (with its `owner`), or `skip` with the reason in `note`.
- **Append only**: add new ids, never delete a row. The list is also the record of what was pulled.
- **Before a pull**, say its expected size and cost.
- **Check a pull before keeping it**:
  - *The filter.* Show the total and 10 random rows and ask whether they look right: most bad lists
    come from a wrong filter or a bad source. In a round, keep it and flag it in the report.
  - *Fit.* From a source that is not a register, open each new row's homepage yourself. Mark only
    clear misses `skip` (dead, parked, plainly another trade) and keep anything unsure. Before
    trusting a quick check on a new kind of target, try it on 20 rows; before showing the person,
    hand-check about 10 rows of each verdict — your own check of your own work flatters it.
    Outside software most live sites read as "unsure": skip only parked ones, and take "dead" as a
    hint for qualifying (a site may answer over `http`, or refuse automated visits).
  - *Coverage.* Before calling a list full, count how many of a known set of real fits it holds (a
    directory, a register, the business's own customers). Coverage is known fits found ÷ known
    fits; report it with the estimated full size (rows that fit ÷ coverage), never the row count
    alone. Under about 70%, find the filter that drops them and add a second, independent pull. A
    register is the whole population: there, check the filter instead — every customer or known fit
    the business named must be in the pull, and about 20 random rows the filter left out must all be
    real misses. Report both counts.
- **Grow it**: pull the whole source once, then again about monthly for new ids (retrying rows
  skipped as dead); or pull only enough for about two weeks of finding each time. Either way, write
  where the pull stopped (the page, the last département or postal code, the queries used) so the
  next round goes on instead of starting again.
- **Finish** with one line: rows added, total rows, untaken rows left, coverage when measured, cost.

### Choosing the source

The first that fits the target; combine them when one covers only part of it:

1. **A register.** In France every company and establishment is registered, so the register comes
   first for almost any target; a regulated trade also has a register of its own.
2. **A public directory** that lists the segment: accelerator and investor portfolios, marketplace
   and integration directories (a listing there shows it sells to businesses), trade federations
   and member lists, exhibitor lists. Often the most accurate source for a segment; use it also as
   the known list for coverage.
3. **Places by postal code**, for local businesses (below).
4. **A company database**, for kinds of firm no register tags (start-ups, software, agencies):
   paid, and its tags are often wrong (below).
5. **Web search**, for descriptive niches: many differently worded queries, until a new one adds
   under 5% new domains. Results come from everywhere: the place is checked in qualifying.

## France: registers that answer for free

**The Annuaire des Entreprises** (`annuaire-entreprises.data.gouv.fr`), the State's directory of
companies, associations and public bodies. Its API needs no key:

```
https://recherche-entreprises.api.gouv.fr/search?activite_principale=43.22A&departement=65&etat_administratif=A&per_page=25&page=1
```

Per company: SIREN, name, head office (SIRET, address, activity code, headcount band and its
year), active or ceased, category (PME, ETI, GE), legal form, officers (name and role), labels
(RGE, Qualiopi, training body, organic, ESS, FINESS, SIAE…), the last revenue filed when public,
the VAT number, and `matching_etablissements`, the establishments that matched your filters.
Filters: `activite_principale` (the NAF code), `code_postal`, `code_commune`, `departement`,
`region`, `tranche_effectif_salarie`, `categorie_entreprise`, `nature_juridique`,
`etat_administratif`, `est_rge`, `est_qualiopi`, `est_organisme_formation`, `est_finess`,
`est_bio`, `est_ess`, `ca_min` and `ca_max`; `/near_point?lat=…&long=…&radius=…` (50 km at most)
lists what lies around a place. At most 25 rows a page, and never past row 10,000 of one query
(`page × per_page`): split a big pull by département or postal code. At most 7 requests a second
(past it: HTTP 429 and `Retry-After`); send a `User-Agent` that names the client. Companies that
refused all dissemination are not in it.

Its traps, seen in live answers:

- **`opposition_diffusion_commerciale: true`**: the company objected to the reuse of its data for
  prospecting (GDPR art. 21(2), Code de commerce R.123-320). Skip it and put it on the
  do-not-contact list. `null` means it is not in the national register (RNE), not that it agreed.
- **A place filter matches any establishment, closed ones included.** A query by activity and
  postal code returned first companies whose only establishment there had closed years before,
  their head office in another département. Read `matching_etablissements[].etat_administratif`
  (`A` open, `F` closed) and the head office's address.
- **The activity code** filters the company's main activity, not its establishments. INSEE
  assigns it from what the company declared, and a company can ask to correct it: a candidate,
  proved on the site. Every code changes on 1 January 2027 (NAF 2025; the API already gives both,
  such as `43.22A` and `activite_principale_naf25: 43.22G`): check which one a source filters on,
  and keep both on the row.
- **The headcount band** carries its year and is often old; `NN` means none or unknown. Size is
  proved in qualifying.
- **`[PROTÉGÉ]`** instead of an officer's details: they objected to their dissemination. Never look
  them up elsewhere. A sole trader may also have hidden their name and exact address.
- **Officers come with their month of birth**: never record it.
- **Active in the register is not operating**: the homepage check in qualifying decides.

**BODACC** (`bodacc.fr`), the official bulletin of company notices; its API needs no key:

```
https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records?where=numerodepartement="65" and familleavis_lib="Ventes et cessions"&order_by=dateparution desc&limit=20
```

Families (`familleavis_lib`): `Créations`, `Immatriculations`, `Modifications diverses` (officers,
address, activity), `Ventes et cessions` (a business sold: a new owner), `Dépôts des comptes`,
`Procédures collectives`, `Procédures de conciliation`, `Radiations`. The first four give dated
signs (`target/SKILL.md`). A collective procedure or a removal disqualifies, and is never
mentioned to anyone. `registre` holds the SIRENs (a sale names both buyer and seller),
`dateparution` the date.

**INSEE Sirene**, the source of both: its API (free, with an INSEE account and key) for complete
data and very large pulls; the data the Annuaire uses can also be downloaded from data.gouv.fr
(linked from its API's documentation). API Entreprise, the State's other company API, is for
administrations only.

**A trade's own register**: ORIAS (`orias.fr`) for insurance, banking and finance intermediaries,
for one. Read a register's terms of use before pulling from it.

**Elsewhere in Europe**: the EU's e-Justice portal searches the business registers of every EU
country, interconnected since June 2017 ("Business registers – search for a company in the EU");
VIES checks that a European VAT number is valid; in the UK, Companies House has an API (it needs a
key). Before writing to anyone outside France, read their country's rule in
`sending/SKILL.md`.

**In the United States**, the free federal registers are close to complete, and their ids make
dedupe exact; the risk is a wrong field, which ships a wrong list without any error, so read each
register's field definitions first. FDIC BankFind for community banks (add `CB=1`, or trust
companies and bankers' banks come too); the FMCSA census for for-hire carriers (exclude
`PRIVATE PROPERTY` from `classdef` — "authorized for hire" alone also matches private fleets;
`carrier_operation='A'` means interstate, not for-hire; `power_units` is a text column); the NPI
registry for pharmacies and providers (many listed under a legal or a person's name, long-term care
and home health mixed in); EPA ECHO (dedupe by permit id); TTB permits for breweries and
distilleries; SEC Form ADV and FINRA (sec.gov refuses clients without a contact in their
`User-Agent`: never put a person's address there without their yes); NCUA, NCES, the IRS's file of
exempt organisations, SAM.gov.

## Registers have no website

A register gives a name, an address, sometimes an email — often at a free mailbox (gmail.com,
orange.fr, wanadoo.fr…) — and never a website. A free mailbox's domain is not the company's: leave
`domain` empty. Find the site by name and town; never drop a register row for having no domain;
expect fewer qualified leads per round from register rows.

## Places by postal code

In France, the register by activity and postal code or commune lists every registered
establishment (with the traps above); a maps listing adds a website, a phone and reviews. Search a
maps source by postal code, not by city: one search returns a capped number of places. Dedupe by
place id, then by street address without the suite, then by domain: a practice and each of its
practitioners have their own listing at one address, and "several sites" means two or more
distinct addresses on one domain. Drop listings whose website is a social page, a directory or an
unrelated business. OpenStreetMap's public query server is for its own community; its usage policy
rules out this use beyond one-off queries.

## Company databases

Their tags are wrong often enough to matter: every row is a candidate. Filter on a headcount one
band wider than the target and let qualifying check the real size. No field means "sells to
businesses": use broad industries plus words such as B2B, SaaS, API or platform, then the homepage
check. For start-ups, filter on the funding stage rather than the founding year. To find which
filter drops known fits, search the known fits' domains and add one filter at a time.
