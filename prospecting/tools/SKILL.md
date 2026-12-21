---
name: prospecting-tools
description: Which tool to use for each job of prospecting — first what the business already has in NORC, then what it named or uses, and only when it has nothing and seems stuck, one tool suggested with what it would add. Read before the first call to any outside tool or paid data in prospecting, and whenever a job needs a tool you do not hold.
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
- `norc_mail_search` and `norc_calendar_events`: the mailboxes and calendars a person gave you.
  `norc_effectors`: what you can send through NORC (`gmail.send`, `gmail.draft`,
  `calendar.create`…; never `mail.send` for prospecting: `sending/SKILL.md`).
- Your own web browser, and the sites a person signed you in to.

## 2. Then at what they use

The business may use a tool it has not connected in NORC. Look for it, without asking yet:

- In the request, the conversation and what NORC keeps (`norc_retrieve`: notebook, company notes,
  past runs, decisions): "our leads are in Pipedrive", "j'envoie avec lemlist", "on a un
  compte Kaspr".
- On its own website: a booking link (Calendly, Cal.com), a form or a chat widget (HubSpot,
  Brevo…) — the page's code says it.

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
without it (sending from a mailbox nobody gave you, a record nobody can write to).

- **One suggestion at a time**, never a list to choose from unless they ask for one.
- **A no is kept**: write it down (`norc_learn`, `about: "prospecting"`, "Do not suggest
  <tool>: they declined it") and never suggest it again.
- **Never** sign them up, start a trial, accept terms or type a payment for them. Never use a key
  found on a machine or a tool signed in as someone else.
- A service NORC has no recipe for: add `steps` (how to get the key), `docs_url` (the service's own
  page about its API keys) and `hosts` (the host names its API answers on) to your ask.
- Every paid call is said before it is made, with its cost, and waits for their yes (rule 7 of the
  entry).

## 4. The jobs, free way first

The names in the last column are tools businesses commonly use for that job, listed so you can
recognise them and, when the rules above say so, suggest one. They are not ranked, not endorsed,
and their prices and plans change: read their own pages before you say anything about them.

| Job | The free way | Tools people use |
|---|---|---|
| The shared record of leads and messages | A spreadsheet they own (Google Sheets, Excel online), with the columns `SKILL.md` lists (The record) | HubSpot, Pipedrive, Salesforce, Sellsy, Zoho CRM, Attio, folk, Close, Airtable, Notion |
| Companies that fit | Their own customers and lost deals; public registries (France: the Annuaire des Entreprises and its free search API, INSEE Sirene, BODACC; elsewhere each country's register); directories, member lists, event and exhibitor lists, job posts, the web | Pappers, Apollo, Clay, Google Maps' Places API for local businesses |
| The right person there | The company's own site (team page, legal notice, press page), its job posts, public posts and interviews | Apollo, Kaspr, Lusha; LinkedIn through NORC's Social networks skill |
| A work email | The company's site, a public filing, a reply, their CRM | Dropcontact, Hunter, Icypeas, Findymail, Apollo |
| Checking an email before a first message | A previous bounce or reply in the record | Hunter's verifier, NeverBounce, ZeroBounce, Dropcontact |
| Sending, one by one | The person's own mailbox given in NORC (`gmail.send`, `gmail.draft`) | lemlist, La Growth Machine, Instantly — sequencing tools built for one-to-one prospecting |
| Booking the meeting | Their calendar given in NORC (`calendar.create`) | Calendly, Cal.com |

A tool made for newsletters (Brevo's or Mailchimp's campaigns) is for people who asked to hear
from the business: never use one for a first message to a stranger — `sending/SKILL.md`
says why.
