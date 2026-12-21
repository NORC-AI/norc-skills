# Ostack, as o11 published it

o11's own text, copied byte for byte, so that whoever maintains `prospecting-and-seo/` can see
what each part was adapted from and compare it with o11's next releases. Not for agents: it is
outside the skill's folder and names o11's tools and commands, which NORC's agents do not have.

- **From**: the `o11-sdk` npm package, version 0.1.84
  (`https://go.o11.ai/downloads/o11-sdk-0.1.84.tgz`, its SHA-256 checked against
  `https://go.o11.ai/downloads/checksums.json`), folder `src/ostack/content/`. Read on
  10 December 2026. The kits inside are release 0.13.4 (`kit.md`).
- **What**: `gtm/` (outbound and follow-ups: `kit.md`, `questions.md`, `steps/`, `skills/`,
  `presets/`), `seo/` (audit, growth, tracking: the same shape) and `skills/ostack-setup/` (the
  setup in one conversation, `references/first-run.md`).
- **Licence**: MIT, © 2026 o11 — `LICENSE` here, and `prospecting-and-seo/NOTICE.md`, which the
  skill carries with it.

What NORC changed, in short: every `o11 …` command, wallet, card, sandbox and paid provider is
gone; the tools they named are suggestions the agent makes only when the business already has the
tool, named it, or is stuck (`prospecting-and-seo/tools/SKILL.md`); the team's files became
notebook lines and the business's own tools; schedules became NORC routines with a goal; sending
goes through NORC, which asks a person until they give a permission; the lead sources are French
and European first; the law of cold email is said with its sources (`docs/sources/prospecting.md`).
