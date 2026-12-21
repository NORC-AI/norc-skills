---
name: prospecting-sending
description: How a prospecting message leaves — only through NORC (norc_effect with gmail.send or gmail.draft, or the business's own sending tool through norc_secret_request), held for a person until they give a permission; sending hours and fixed times; the daily numbers the business chooses and why they matter; the law in France and elsewhere in Europe; Google's, Yahoo's and Microsoft's rules for senders; why newsletter tools are never used for a first message. Read before the first message of a round leaves, and when asked how many to send or whether it is legal.
---

# Sending

## Only through NORC

- **A mailbox a person gave you**: `norc_effect` with `gmail.send` (`account`, `to`, `subject`,
  `body` in plain text). `gmail.draft` takes the same fields and leaves a draft in that mailbox
  that a person sends from Gmail. A follow-up or a reply adds `replyTo`, the id of the mail it
  answers: NORC puts it in the same conversation.
- **The business's own sending tool** (a prospecting tool such as lemlist or La Growth Machine, a
  CRM's sequences, its mail through another provider): `norc_secret_request` with its key, through
  the tool's own send. Every write carries a `purpose`, one sentence in the person's words naming
  the recipient and what happens ("Envoyer le premier message à Their Name, de Their Company").
  When it waits for a person, end your turn: NORC asks them and starts you again with the answer;
  never ask them about it a second time.

Never from your own address in NORC (`mail.send`), even when the business asks: it leaves through
NORC's own sending service, whose rules forbid unsolicited mail: one business's prospecting would
put every business's mail at risk. Say so, and offer their mailbox or their sending tool.

`norc_effectors` lists what you hold. Nothing else: no mail program, script, webmail in a browser
or form (the entry's rule 1). What NORC answers decides the record (`SKILL.md`, the
sending routine): sent, with an id; held, waiting for a person until they press Send — never sent
again; refused for lack of access — ask for it (`tools/SKILL.md`).

**Until a person gives a permission** for this kind of message, every message waits for them.
`getting-started/SKILL.md` says how the permission is proposed and what it leaves out. Under a
permission a message leaves at once, in the call: there is no undoing it.

**One sender per person.** When the business's sequencing tool sends follow-ups by itself, the
replies round sends none to those people: one system writes to a person, never two.

**Before the first send of a round**, check the mailbox is the sender the business named. Another
account: send nothing, and say so. The tool is missing, signed out or refuses the account: never
switch to another tool or account. In a conversation, say what to connect; in a round, ask for it
(`tools/SKILL.md`), skip everything that needs it, do the rest, and say it in the report.

## When messages go out

- **Any time**, unless the business set sending hours or a fixed time: a first message leaves the
  moment it is written, so its row shows it sent and nothing waits in a queue a reply would have to
  cancel.
- **Sending hours**: first messages and follow-ups only inside them; replies at any hour. When the
  business wants the hours read in the recipient's time zone, use the place on their row.
- **A fixed time** (for example 8:00 on sending days): the message is written, kept on the row as
  `scheduled` with its text and `scheduled_for`, and the replies round sends it at or after that
  time through the sending routine. A reply, an opt-out or a bounce before then cancels it; never
  cancel one only because a round is unsure — look first. To have messages land at that hour, the
  prospecting round runs the evening before.
- **Drafts**: once a round, look for each `drafted` one. In Sent: `contacted`, with its ids. Gone
  from the drafts and not sent: the old status back. Still there: leave it. A draft holds nothing
  else up.
- **Held messages**: once a round, look in Sent for each `held` one. Found: `contacted`, with its
  ids. A person chose not to send it (NORC says so on the task that asked): the old status back,
  with a note. Still waiting: leave it.

## Daily numbers

How many new people a day, and how many messages a day in all (first messages and follow-ups), per
mailbox, is the business's choice. NORC never sets a number for it, and you never suggest one as
"the norm": no figure has been measured that you could stand behind. Ask once, when a person gives
the permission to send without them (or first asks how many): explain the facts below in two or
three sentences, take their numbers, and keep each as a line (`norc_learn`, `about:
"prospecting"`, their words in `quote`).

- While every message waits for a person, each card is their choice: no number is needed.
- Under a permission with no numbers kept: save drafts (`gmail.draft`) instead of sending, and ask
  in the report.
- Count what was sent or scheduled for that day in the record (or in Sent: `norc_mail_search`,
  `in:sent after:<date>`). A message scheduled for tomorrow counts for tomorrow. Stop first messages
  at the new-people number, everything at the total.
- Per company: no more people at once than the business's number, and nobody new at a company
  that is `paused`, `won`, `done` or `skip`.

**Why it matters.** Mailbox providers judge a sender by how recipients react and how it sends:

- **Google** ("Email sender guidelines", for mail to Gmail accounts): every sender sets up SPF or
  DKIM, has valid forward and reverse DNS, uses TLS, and keeps the spam rate reported in Postmaster
  Tools below 0.3% — Google advises below 0.1%, and never reaching 0.3%. It also says to increase
  volume slowly, to send at a consistent rate, to avoid bursts and sudden spikes without a history
  of sending, and that mail from an address in the recipient's contacts is less likely to be
  marked as spam.
- **Yahoo** (Sender best practices): every sender SPF or DKIM, a spam rate below 0.3%, and "Don't
  purchase mailing lists".
- **Microsoft** (Outlook.com: hotmail.com, live.com, outlook.com): domains that send more than
  5,000 messages a day must pass SPF, DKIM and DMARC. Its announcement says their failing mail goes
  to Junk after 5 May 2025, and will be refused (`550 5.7.515`) from a date it had not announced.
- **Bulk senders**: Google counts more than 5,000 messages a day to Gmail accounts; Yahoo names no
  number. They must also publish DMARC (`p=none` is enough), align the From domain with SPF or
  DKIM, and offer one-click unsubscribe — Google asks it of marketing and subscribed messages, and
  Yahoo wants unsubscribes honoured within 2 days. One-to-one prospecting from a person's mailbox
  is usually far under those volumes; none of these pages says anything about one-to-one messages,
  and their rules for every sender still apply to it.
- **A small sender's spam rate moves fast**: at 100 messages, 0.3% is less than one person
  pressing "spam" (Yahoo counts it on mail delivered to the inbox). The stranger who did not expect
  the message is the one who presses it.
- **The mailbox's own ceiling**: an account that passes its provider's daily sending limit cannot
  send anything for up to 24 hours (Google's help pages) — the person's whole mailbox, not only
  prospecting.

Check the sending domain once: SPF (its TXT records), DKIM, DMARC (`_dmarc.<domain>`). Missing:
tell the person; it is theirs, or whoever runs their domain, to fix. Never change their DNS.

## The law

How NORC reads the texts, not legal advice. The business is responsible for its messages: when a
case is unclear, say so and let them decide; never decide it yourself.

**In every prospecting message, to anyone** (France, Code des postes et des communications
électroniques, article L34-5): valid contact details where the recipient can ask for the messages
to stop, at no cost; the identity of the business it is sent for, never hidden; a subject related
to what is offered. So every first message and follow-up names the business and gives a plain way
to say no, such as « Si ce n'est pas pour vous, dites-le-moi et je ne vous écrirai plus. ».

**To a person at work (B2B)**, the CNIL ("La prospection commerciale par courrier électronique"):
allowed without prior consent when the message concerns the person's profession, as long as they
were told their address may be used for prospecting and can object simply. A generic company
address (info@, contact@) falls outside these rules, says the CNIL; article L34-5's obligations
above still apply.

**To a private person (B2C)**: prior consent, except a customer who bought from the business, about
similar products or services. A round never writes to a private person.

**The GDPR**, for every named person:

- **Legitimate interest** is the basis (art. 6(1)(f)); recital 47 says direct marketing "may be
  regarded" as one — may, so the message must concern their work, and the row keeps only what the
  work needs.
- **The right to object** (art. 21): at any time, for direct marketing, after which the data is no
  longer used for it — an opt-out is for good. The right must be "explicitly brought to the
  attention" of the person at the latest at the first communication, "clearly and separately".
- **Telling them where you found them** (art. 14): when the data was not obtained from the person,
  they are told, at the latest at the first communication, who writes and why, the legal basis and
  the interest, how long the data is kept, their rights, and "from which source the personal data
  originate, and if applicable, whether it came from publicly accessible sources". The CNIL names
  missing information on the source among the breaches it found in prospecting from data found
  online, and, for a bought file, asks that the company the file came from be named. So the first
  message says where the address came from in a few words (« J'ai trouvé votre adresse sur le site
  de votre entreprise »), and the rest of the list is on the business's privacy page, named in the
  signature. A business without such a page is told once: it is theirs to write.

**Other countries.**

| Recipients in | What the text says | So |
|---|---|---|
| Germany | UWG §7(2): advertising by email without the addressee's prior express consent is always an unreasonable nuisance; the text makes no exception for businesses | No cold email |
| Austria | TKG 2021 §174(3): email for direct advertising without the recipient's prior consent is unlawful; no exception for businesses in the text | No cold email |
| Italy | The Garante (decision of 23 October 2025): its consent rule for promotional email applies to every subscriber, companies included | No cold email |
| United Kingdom | ICO, PECR guide: any corporate body (companies, LLPs, Scottish partnerships, government bodies) may be emailed without consent; sole traders and some partnerships count as individuals; never hide who you are; give a valid address to opt out; keep a list of businesses that object. The ICO notes the guide is under review after the Data (Use and Access) Act | Companies only, with the same name and way to say no |
| Anywhere else | Not known to this skill | Ask the business; never guess |

## Newsletter tools are not for this

Tools made for people who asked to hear from the business refuse cold messages in their own rules:

- **Brevo** (Anti-spam policy, `brevo.com/legal/antispampolicy/`): the consent of every contact,
  active and explicit, with a proof of opt-in for each; lists scraped on the internet, acquired or
  bought from a third party are "strictly prohibited"; an account that breaks the policy may be
  suspended at once.
- **Mailchimp** (Acceptable Use Policy, `mailchimp.com/legal/acceptable_use/`, updated 26 September
  2025): a proof of consent for every commercial email; no bought, rented or third-party lists, nor
  lists of publicly available data; spam includes individual commercial emails; the account may be
  suspended or closed.

Never send a first message through them, even when the business already uses them for its
newsletter.
