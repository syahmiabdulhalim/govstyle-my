# GovStyle MY

**A Malaysian government-style design skill for Claude Code, Codex, Cursor, and OpenCode that refuses to look like generic SaaS in a blue header.**

GovStyle MY combines MYDS-inspired foundations with anti-AI-slop discipline for three kinds of work:

1. **Official portals** for authorised agency services.
2. **Internal systems** for staff and government clients, where records, roles, audit, and print matter more than a hero section.
3. **Community services** such as Badan Khairat, mosque, and association systems that need a familiar government style without pretending to be the government.

![Report example: a draft A4 document on the left with numbered changes, and the review of each change on the right](docs/sistem-laporan.png)

![Badan Khairat example: one claim waiting for a document, beside the counts waiting for action and above the record table](docs/badan-khairat.png)

*Screenshots of the bundled examples. All records are demo data.*

> Unofficial project. GovStyle MY is not made, endorsed, or maintained by GovTech Malaysia, Jabatan Digital Negara, or any Malaysian government agency. Using this skill does not prove MYDS or SPLaSK compliance.

## Install

### Claude Code plugin

Add this repository as a Claude Code marketplace, then install the plugin:

```text
/plugin marketplace add syahmiAbdulHalim/govstyle-my
/plugin install govstyle-my@govstyle-my
```

Invoke the plugin skill with its namespace:

```text
/govstyle-my:govstyle-my bina skrin semakan tuntutan waris untuk AJK Badan Khairat
/govstyle-my:govstyle-my audit ./index.html
/govstyle-my:govstyle-my redesign ./src/app
```

For local plugin development from a clone:

```bash
claude plugin validate .
claude --plugin-dir .
```

### Agent skill

Install the portable skill for Claude Code, Codex, Cursor, or OpenCode:

```bash
npx skills add syahmiAbdulHalim/govstyle-my -g
```

`-g` installs for every project. Leave it off to install into the current project. Node 18 or later is required for the skills installer and for `govlint`.

Invoke the portable skill by name:

```text
/govstyle-my bina skrin semakan tuntutan waris untuk AJK Badan Khairat
/govstyle-my audit ./index.html
/govstyle-my redesign ./src/app
```

Or describe the job and let the skill trigger:

```text
Use govstyle-my to build an internal report approval queue for a government client.
```

## What it enforces

### The Floor

Rules that never ship broken:

- No invented names, counts, amounts, dates, or reference numbers.
- No national emblem, agency logo, masthead, or MyGOV branding without authority.
- No MYDS or SPLaSK compliance claim from appearance alone.
- Full-text statuses, never colour alone.
- Visible keyboard focus, labelled fields, and accessible names.
- A layout that works at 360px.
- Separate preparer, checker, and approver where the process requires it.
- Printed reports with separated period, cut-off, generated, approval, print, and signing dates.
- Demo data labelled as demo data.

### Reflex gates

Defaults AI models fall into, blocked unless there is a recorded reason:

- Gradient heroes, glass panels, glowing blobs, and bento grids for ordinary records.
- Cards inside cards, boxes around every section, and rows of equal stat cards.
- Tracked capital eyebrows above every heading.
- One coloured word in a headline.
- Fake statistics, invented testimonials, and smiling stock-photo people.
- Emoji interface icons.
- BM/EN toggles that nobody maintains.

### Finish checks

- Poppins headings and Inter body text.
- MYDS 12-8-4 grid with content capped at 1280px.
- Semantic colour tokens instead of guessed official blue.
- Restrained corners, light shadows, shared alignment edges, and one spacing scale.
- Plain Bahasa Melayu or English copy with verbs first.

## Examples

- [Badan Khairat AJK queue](examples/badan-khairat/index.html) — community-service mode with example members, fee status, and claim actions. Clearly labelled demo data, no official branding.
- [Government-client report workflow](examples/sistem-laporan/index.html) — internal-system mode with role separation, document diff, conflict merge, evidence redaction, A4 preview, print gating, and audit timeline.

Open either file in a browser, or start from the [showcase site](site/index.html). Both are prototypes. They use light-mode token values read from `@govtechmy/myds-style` 1.0.0 and the starter components in this skill, not the official MYDS React components.

## govlint

Run the checker on a file or directory. It reads HTML, CSS, Vue, Blade, JSX, and TSX:

```bash
node skills/govstyle-my/scripts/govlint.mjs examples/sistem-laporan/index.html
node skills/govstyle-my/scripts/govlint.mjs ./src
```

`govlint` checks for decorative gradients, emoji icons, unofficial government marks, missing demo labels, images without alternative text, unlabelled inputs, removed focus outlines, `transition: all`, `100vw` overflow risk, boxes nested inside boxes, Poppins or Inter named but never loaded, and missing language, viewport, or title metadata.

Use `--official` only when the project has authority to use official government identity:

```bash
node skills/govstyle-my/scripts/govlint.mjs ./public --official
```

## Repository structure

```text
govstyle-my/
├── README.md
├── LICENSE
├── AGENTS.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── package.json
├── .claude-plugin/
│   ├── plugin.json
│   └── marketplace.json
├── CHANGELOG.md
├── .github/workflows/check.yml
├── scripts/
│   ├── validate-skill.mjs
│   └── govlint.test.mjs
├── site/index.html
├── skills/
│   └── govstyle-my/
│       ├── SKILL.md
│       ├── references/
│       │   ├── myds-foundation.md
│       │   ├── patterns.md
│       │   ├── laravel-vue.md
│       │   └── audit-checklist.md
│       ├── assets/
│       │   ├── gov-components.css
│       │   └── myds-tokens.css
│       └── scripts/
│           └── govlint.mjs
├── examples/
│   ├── fonts/
│   ├── badan-khairat/
│   └── sistem-laporan/
├── eval/
│   └── prompts.md
└── docs/
    ├── badan-khairat.png
    ├── senarai-laporan.png
    ├── sistem-laporan.png
    └── publishing.md
```

## Laravel and Vue

Official MYDS components are React-based. GovStyle MY does not force React into a Vue or Blade project.

- Laravel with React and Inertia: use official MYDS React components and style package.
- Laravel with Vue or Blade: use official MYDS style tokens where compatible, then build small Vue or Blade components that mirror MYDS anatomy and states.
- Standalone prototype: use CSS variables named after MYDS semantic tokens and state whether official values were imported or approximated.

See [Laravel and Vue implementation](skills/govstyle-my/references/laravel-vue.md).

## Sources

- [MYDS design documentation](https://design.digital.gov.my/en/docs/design)
- [MYDS developer documentation](https://design.digital.gov.my/en/docs/develop)
- [MYDS repository](https://github.com/govtechmy/myds)

MYDS sources were checked on 23 December 2026. Recheck the exact component or pattern page before building, because MYDS is still evolving.

## Licence

MIT. Use it, fork it, ship it. Keep the unofficial disclaimer when you redistribute a modified version that still uses the GovStyle MY name.
