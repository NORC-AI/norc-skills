# Prospecting: where each claim comes from

For maintainers, not for agents. Every fact stated in `prospecting/` with its
source and the day it was read. All pages were read on **10 December 2026** (Paris time) unless a
row says otherwise. Column "Read":

- **direct**: the page's full text, fetched and converted to text, then searched for the passage.
- **summary**: read through an automated summary that quoted the page; the part follows the
  quotes, but re-read the page before changing the claim.
- **browser**: opened read-only in a person's browser (Légifrance refuses scripts).
- **live**: an API called without a key; what it answered.
- **repo**: a file of a public repository, read with `gh api`.
- **NORC**: NORC's own code (`server/src/lib/`, version 0.206).

Change a claim in a part only with a source re-read on a new date, and change the row here in the
same commit. Nothing here is legal advice: the parts say how NORC reads the texts and leave every
unclear case to the business.

## NORC

| Claim | Source | Read |
|---|---|---|
| `gmail.send` and `gmail.draft` take `account`, `to`, `subject`, `body`; `replyTo` (a mail id) makes NORC fill the conversation, `In-Reply-To` and `References`; `mail.send` sends from the agent's own address; `gmail.organize` labels, archives, stars; `calendar.create` takes `summary`, `start`, `end`, `attendees`, `description` | `effectors/http.ts` (`BUILTIN`), `contract/tools.ts`, `contract/mail.ts` (`withReplyTo`), `google-workspace.ts` (`MailDraft`) | NORC |
| A send answers `sent` with an id, or `held` ("Waiting for a person in Needs you. It goes out when they press Send"); under a permission it leaves in the call, no undo window; a person's own mailbox is always gated | `google-actions.ts` | NORC |
| A person who declines a held message: NORC writes "… chose not to send …" on the task | `inbox.ts` | NORC |
| `norc_secret_request`: every write needs a `purpose`; pending → end the turn, NORC starts the agent again; never ask again | `contract/spec.ts` | NORC |
| `norc_complete` `goal` statuses `reached` / `progress` / `stuck`; `NEEDS_INFO:` with `ask`; `handoff`; `chat` | `contract/spec.ts` | NORC |
| `norc_playbook` fields `tried` (`works`, `weak`, `nothing`, `blocked`, `yield`), `ideas`, `profile`; never a person's e-mail or phone | `contract/spec.ts` | NORC |
| `norc_post` with `to:` tells one person, asking nothing | `contract/spec.ts` | NORC |
| `norc_check` runs the checks on a draft, `family` e.g. `external_message:email` | `contract/spec.ts` | NORC |
| A routine reads a person's own mailbox only once that person allowed it by name | NORC's `CLAUDE.md` (routines, v0.138) and the brief | NORC |
| NORC sets no daily sending number: the owner forbids a limit nobody asked for | The writing brief of 10 December 2026 and NORC's `CLAUDE.md` ("No limit nobody asked for") | — |

## France: the law (`prospecting/sending/SKILL.md`)

| Claim | Source | Read |
|---|---|---|
| L34-5: prospecting by email using a natural person's details needs prior consent; exception: details collected from them at a sale, similar products of the same seller, an easy free way to object at collection and in every message | Code des postes et des communications électroniques, art. L34-5, in force since 26 July 2020 — https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961 | browser |
| L34-5, "dans tous les cas": valid contact details to ask that it stop, free apart from transmission; never hide for whom it is sent; never a subject unrelated to the offer | Same | browser |
| L34-5 sets administrative fines of up to 75,000 € (natural person) and 375,000 € (legal person); the Conseil constitutionnel (decision 2026-1210 QPC, 25 June 2026) declared the 6th, 8th and penultimate paragraphs unconstitutional, abrogation deferred to 31 October 2027. **Not stated in the part** for that reason | Same page, its note on the decision | browser |
| B2B: legitimate interest when the subject relates to the person's profession; the person informed and able to object; generic addresses (info@, contact@) "ne sont pas soumises aux principes rappelés ci-dessus"; every message gives the sender's identity and a simple way to refuse; cites L32, L34-5, GDPR 4(11), 6, 7, 21 | CNIL, "La prospection commerciale par courrier électronique" (dated 10 June 2026 on the page) — https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique | summary |
| B2C: prior consent; exception for an existing customer about similar products; not after a mere account creation | Same | summary |
| Publicly accessible data "ne sont pas librement réutilisables"; Article 14 information "au plus tard au moment de la première communication", notably the source; missing information on the source listed among breaches found; collection limited to what is strictly needed; terms of use that forbid reuse must be respected (page about private persons) | CNIL, "La réutilisation des données publiquement accessibles en ligne à des fins de démarchage commercial" (30 April 2020) — https://www.cnil.fr/fr/la-reutilisation-des-donnees-publiquement-accessibles-en-ligne-des-fins-de-demarchage-commercial | summary |
| A bought file: name "la société à l'origine de la vente du fichier client"; inform at first contact, at the latest within a month | CNIL, "Vente de fichiers clients : la CNIL rappelle les règles" (5 December 2022) — https://www.cnil.fr/fr/vente-de-fichiers-clients-la-cnil-rappelle-les-regles | summary |
| GDPR art. 6(1)(f); recital 47 ("may be regarded as carried out for a legitimate interest"); art. 14(2)(f) (the source, "whether it came from publicly accessible sources"), 14(3)(b) (at the latest at the first communication), 14(5)(b) (disproportionate effort); art. 21(2)–(4) (object at any time to direct marketing; no longer processed; brought "explicitly" to attention, "clearly and separately", at the latest at the first communication) | Regulation (EU) 2016/679 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 | direct |

**Not verified, left out of the part**: the CNIL's 2026 "Tables informatique et libertés" saying a
generic mention of an "organisme spécialisé dans l'enrichissement de données" is not precise
enough under Article 14 (seen only in a search summary,
https://www.cnil.fr/sites/default/files/2026-03/tables_il.pdf). Read it before citing it.

**NORC's reading, not a text**: one line of source in the first message, the rest of Article 14 on
the business's privacy page named in the signature (a layered notice). The texts above do not say
whether a link in a first message satisfies Article 14; the part asks the business to have such a
page. A free-mailbox address counts as a company's only when the company publishes it itself; found
anywhere else it is treated as private — a caution, not a rule of the CNIL.

## Other countries

| Claim | Source | Read |
|---|---|---|
| Germany: advertising by electronic mail without the addressee's prior express consent is always an unreasonable nuisance (no distinction between consumers and other market participants for email; telephone distinguishes); exception §7(3) for existing customers | UWG §7(2) no. 2 and §7(3) — https://www.gesetze-im-internet.de/uwg_2004/__7.html | summary |
| Austria: sending electronic mail for direct advertising without the recipient's prior consent is unlawful; exception §174(4) for customers, similar products, no refusal | TKG 2021 §174(3)–(4) — https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20011678&Paragraf=174 | summary |
| Italy: art. 130 of the Codice "si applica non solo agli interessati ma a tutti i contraenti dei servizi di comunicazione elettronica, comprese anche le persone giuridiche" | Garante per la protezione dei dati personali, provvedimento of 23 October 2025, doc. web n. 10197559 — https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10197559 | direct |
| UK: "You can email or text any corporate body" (companies, Scottish partnerships, LLPs, government bodies); sole traders and some partnerships treated as individuals; never disguise identity; a valid address to opt out; keep a "do not email" list of businesses that object; guidance under review after the Data (Use and Access) Act; no date on the page | ICO, Guide to PECR, "Electronic mail marketing" — https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/ | summary |

Further Italian decisions (12 February, 17 April, 14 May 2026) were seen only in a search summary
and are not cited. Other EU countries were not checked: the part says "not known to this skill".

## Mailbox providers and newsletter tools

| Claim | Source | Read |
|---|---|---|
| Google, all senders to Gmail: SPF or DKIM, valid forward and reverse DNS, TLS, spam rate in Postmaster Tools below 0.3%, RFC 5322; best practice below 0.10%, never 0.30%; "Increase sending volume slowly", "Send email at a consistent rate. Avoid sending email in bursts", avoid sudden spikes without history; mail from an address in the recipient's contacts less likely marked spam. Bulk: "more than 5,000 messages per day to Gmail accounts"; DMARC (`p=none` allowed); From aligned with SPF or DKIM; one-click unsubscribe for "Marketing messages and subscribed messages". The page does not address one-to-one mail. No date on the page | Google Workspace Admin Help, "Email sender guidelines" — https://support.google.com/a/answer/81126 | summary |
| Google Workspace: a daily sending limit per user; past a limit "users can't send new messages for up to 24 hours". Gmail: past its daily limit, sending again "within 1 to 24 hours". The figures (2,000 a day per Workspace user, 500 for trial accounts, 500 for Gmail) are **kept out of the part** so they are never read as a target | https://support.google.com/a/answer/166852 · https://support.google.com/mail/answer/22839 | direct |
| Yahoo: all senders SPF or DKIM, spam rate below 0.3% (computed on mail delivered to the inbox); bulk senders (no threshold given) SPF and DKIM, DMARC at least `p=none`, list-unsubscribe one-click (RFC 8058 recommended), honoured "within 2 days"; "Don't purchase mailing lists" | Yahoo Sender Hub, "Sender Best Practices" — https://senders.yahooinc.com/best-practices/ | summary |
| Microsoft: for Outlook.com consumer domains (hotmail.com, live.com, outlook.com), domains sending over 5,000 a day need SPF, DKIM, DMARC; after 5 May 2025 non-compliant mail to Junk; rejection `550; 5.7.515` "in the future (date to be announced)" (post of 2 April 2025, updated 29 April 2025) | https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730 | direct |
| Brevo: consent "active" and "explicit", "proof of opt-in for each of your Contacts"; lists "scraped on the internet, acquired or purchased from a third-party" "strictly prohibited"; non-compliance "may result in the immediate suspension" | Brevo, Anti-spam policy — https://www.brevo.com/legal/antispampolicy/ (its acceptable-use address answered 404) | direct |
| Mailchimp: proof of consent for any commercial email; no bought, rented, third-party, co-registration, publicly available or partner lists; spam "peut se présenter sous la forme d'e-mails groupés ou d'e-mails commerciaux individuels"; suspension or termination; "Mis à jour le 26 septembre 2025" | Mailchimp, Acceptable Use Policy — https://mailchimp.com/legal/acceptable_use/ (served in French) | summary |

## France and Europe: registers (`prospecting/finding/SKILL.md`)

| Claim | Source | Read |
|---|---|---|
| The API answers without a key (HTTP 200); fields returned (SIREN, `siege`, `dirigeants` with `qualite` and month of birth, `complements` labels, `finances`, `tva`, `matching_etablissements`, `opposition_diffusion_commerciale`, `activite_principale_naf25`) | `https://recherche-entreprises.api.gouv.fr/search?activite_principale=43.22A&code_postal=65000&etat_administratif=A&per_page=2&page=1` | live |
| A postal-code filter matched companies whose establishment in that postal code was closed (`F`, closed 2020) while their head office was in another département; a département filter returned head offices in 31, 47 and 64 for département 65 | Same call; `…&departement=65…` (11 Dec 2026) | live |
| Max 7 requests a second per IP (30 per ASN), HTTP 429 with `Retry-After`; an explicit `User-Agent` recommended; non-diffusible companies not included; `[PROTÉGÉ]` = officers opposed dissemination; `per_page` at most 25; `activite_principale` applies to the legal unit only; place filters apply to establishments; `/near_point` radius ≤ 50 km | The API's OpenAPI description — https://recherche-entreprises.api.gouv.fr/openapi.json | direct |
| "Le nombre total de résultats est restreint à 10 000" (`page * per_page` ≤ 10,000) | The API's error at `per_page=25&page=401` | live |
| `opposition_diffusion_commerciale`: "Opposition à la réutilisation des données de l'unité légale à des fins de prospection commerciale en application du paragraphe 2 de l'article 21 du règlement européen 2016/679 RGPD (article R.123-320 du Code de commerce)"; `null` = not in the RNE; added 2 November 2026 | `annuaire-entreprises-data-gouv-fr/search-api` `app/doc/open-api.yml`; `annuaire-entreprises-data-gouv-fr/site` `src/data/changelog.yml` | repo |
| API Sirene: "Ouvert avec un compte" (INSEE); API Entreprise: "Accès restreint" | api.gouv.fr — https://api.gouv.fr/guides/quelle-api-sirene (search page) | direct |
| NAF rév. 2 in force until the end of 2026; NAF 2025 from January 2027; "tous les codes APE changent" on 1 January 2027; a company can ask for its code to be corrected; the code is "attribué par l'Insee" | https://www.insee.fr/fr/information/2406147 · https://www.insee.fr/fr/information/9167164 (updated 1 December 2026) | direct |
| A sole trader's opposition hides name, pseudonym, trade name and exact address (R123-232-1, GDPR art. 21) | https://www.insee.fr/fr/information/7456564 (updated 1 December 2026) | direct |
| BODACC API without a key; 51.7 million notices; families Créations, Immatriculations, Modifications diverses, Ventes et cessions, Dépôts des comptes, Procédures collectives, Procédures de conciliation, Procédures de rétablissement professionnel, Radiations, Annonces diverses; a sale names two SIRENs; the `where` query in the part works (11 Dec 2026) | `https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records` | live |
| ORIAS keeps the single register of insurance, banking and finance intermediaries | https://www.orias.fr/ | direct |
| EU business registers interconnected and searchable "As of June 2017" | European e-Justice Portal — https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-search-company-eu_en | direct |
| VIES exists at its address (its checker is a JavaScript page; its behaviour was not tried) | https://ec.europa.eu/taxation_customs/vies/ | direct |
| Companies House API requires authentication (an API key) | https://developer.company-information.service.gov.uk/get-started; the API answered 401 without one | direct, live |
| The main Overpass instance "is for use by the OSM community only"; commercial use "against the usage policy in pretty much all cases" except one-off queries | https://wiki.openstreetmap.org/wiki/Overpass_API | direct |

Checked and not used: GLEIF's API answers without a key (197,028 French LEI records) but covers
few small businesses. Annuaire Santé (`annuaire.sante.fr`) did not answer the script; it is not
named.

## Writing (`prospecting/first-messages/SKILL.md`, `prospecting/report/SKILL.md`)

No measurement backs the lists of tells. The English ones come from o11's
`references/writing.md` and NORC's `social-networks/writing-like-a-person/SKILL.md`; the French
ones from the latter, which got them from practitioners' lists — the part says so. "No study
settles" tu or vous is that skill's finding too. The red flags and the weekly note's thresholds are
o11's `references/coaching.md`, said in the part to be rules of thumb.

## What was kept from o11's Ostack, and what was dropped

Kept, rewritten for NORC: every step of `gtm/steps/` (record, companies, find, tam, qualify,
research, write, send, inbox, reply, handoff, follow-up, book, report), the two workflows' order of
work and their "rules no customization can change", `references/writing.md`, `coaching.md` and
`tam-sources.md`, and the three use-case presets (b2b-founders, recruiting, fundraising). Their
thresholds are kept as rules of thumb and said to be (coverage under about 70%, a search stopped
when a query adds under 5% new domains, 20 sends before judging a template, under 2 replies per 100
after 40 sends, "about three times over", a sign's age, about 90 words).

Dropped, and why:

- **o11's machinery** — `o11 …` commands, MCP and CLI calls, the wallet, cards, the sandbox, `/goal`,
  `run start`/`run end`, `doctor`, `context`, `settings`, `setup answer`, `files write`, the judge
  model (`jev-…`), `o11 batch`/`first`/`providers`, `tam check`: NORC has its own tools (routines
  with a goal, `norc_complete`, `norc_playbook`, `norc_learn`, `norc_effect`), and the agent reads
  rows itself.
- **Paid providers by name** (Apollo, Tomba, Findymail, HarvestAPI, PredictLeads, Hunter discover,
  Coresignal, Exa): replaced by the job and its free way; tools are suggestions
  (`prospecting/tools/SKILL.md`).
- **The "send mode" and o11's default daily limits** ("20 new, 60 total", "start at 10 new"): NORC
  holds every message for a person until a permission, and its owner forbids a number nobody chose.
- **The daily handoff email** (`o11: <n> replies need you`, 07:30): NORC's Needs you and
  `NEEDS_INFO` take its place; news only by `norc_post` `to:` when the business wants it.
- **Outlook on the web in a browser** (the `outlook-web` preset): NORC never sends through a
  browser; another mailbox goes through the business's tool with `norc_secret_request`.
- **Gmail's schedule-send workaround** (a draft sent later by the follow-ups run): kept as a
  `scheduled` row whose text the replies round sends at its time, since NORC has no effector that
  sends an existing draft.
- **US registers as the main path**: kept briefly as "In the United States", after France and
  Europe.
- **o11's measured figures without a published sample**: "63% of rows had a free mailbox or no
  email" (one trucking build), "17% of rows" (the `classdef` trap, one TX/OK/AR build), the
  NPI "about 16%", Open Brewery DB "17–38% dead or hijacked", the Hunter filter table (67%, 49%, 36%,
  61%, 15% kept), "70% versus 36%" for funding versus founding year, coverage "15% to 43%", the
  tam-check label precisions, "overstated precision by 10–15 points", the "What to expect" table,
  YC's "about 90% fit", Exa's price, "about 100 places" per maps search. The traps and methods stay;
  the numbers go, because their sample sizes are not given.
- **The YC directory address** (`yc-oss.github.io`): not France-first, not checked.
- **The "lowercase often works" advice for tech founders**: kept only for English, to be checked
  with the business.

o11 put the per-company defaults (2 at once, 20 at most) and the follow-up timing (3, 4 and 7 days)
in its settings. The parts offer them as a start in the first preview and use them only once a
person agrees; with nothing kept, a round works one person per company and sends no follow-up.

## Ideas taken from public repositories (ideas only, no text)

From the GitHub research of 10 December 2026 (repositories with 10,000 stars or more; stars are
not a source, and none of their figures is used):

- coreyhaines31/marketingskills (MIT): count positive replies apart from opt-outs and "wrong
  person"; any reply stops every channel for that person; a "wrong person" reply; a catch-all domain
  cannot confirm an address; must-have and must-not-have rules.
- ethanplusai/sellbird (AGPL-3.0, so no text or code): re-check every claim about the recipient's
  site on the live page before sending; check the recipient matches the record; sending hours read
  in the recipient's time zone.

Its "Germany, Italy and Austria need consent even in B2B" was checked against each country's own
text or regulator (above) before it was stated.
