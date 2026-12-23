---
name: govstyle-my
description: Malaysian government-style design skill inspired by MYDS, with anti-AI-slop discipline for official portals, internal government-client systems, and community services such as Badan Khairat. Use when the user asks to build, redesign, or audit a Malaysian government, GovTech, MYDS, MyGov-style, public-service, or community-service interface. Never use official government branding without authority, and never claim MYDS or SPLaSK compliance from appearance alone.
argument-hint: <prompt> | redesign <path> | audit <path>
version: 0.1.0
license: MIT
---

# GovStyle MY

Build Malaysian public-service interfaces that look clear, familiar, and accountable, not like a generic SaaS template wearing a blue header.

This is an unofficial skill inspired by the Malaysia Government Design System (MYDS). It is not made, endorsed, or maintained by GovTech Malaysia, Jabatan Digital Negara, or any government agency.

## Verbs

- Default: build the requested screen, flow, or prototype.
- `redesign <path>`: keep the content, data, and wiring. Replace the visual system and layout discipline.
- `audit <path>`: report only. Name blockers first, then craft issues. Do not edit unless the user asks.

Only redesign an existing design when the user names this skill or asks for a redesign.

## Choose the mode before designing

Classify the work before choosing a header, logo, or layout.

1. **Official portal** for an authorised agency service. Check current MYDS documentation and the agency identity rules at build time.
2. **Internal system** for staff or a government client. Put task completion, record accuracy, roles, audit history, and print output ahead of a public portal look.
3. **Community service** for a khairat body, mosque, association, or other non-government body. Use the body's own name, logo, and colours inside a familiar structure. Do not use the national emblem, an agency logo, MyGOV branding, or wording that implies official endorsement.

State the assumed mode in the handover when the user did not name it. Ask one question first only when the answer changes whether official branding or a compliance claim may be used.

## The Floor

These rules bind every output. They are not waivable for style.

1. No invented facts. Names, counts, amounts, dates, reviews, and reference numbers are real and sourced, or labelled as examples.
2. No unofficial officialdom. Emblems, agency logos, mastheads, and government marks appear only with authority for that exact use.
3. No compliance claim from appearance. MYDS, SPLaSK, agency approval, and accessibility conformance are verified separately or named as unverified.
4. The first screen makes the main job obvious. The main action is labelled by outcome and sits where the job ends.
5. Status is written in full. Colour supports the words, never replaces them.
6. Normal text contrast is at least 4.5 to 1. Large text and interface components are at least 3 to 1.
7. Keyboard focus is visible on every interactive element. Every field has a label. Every icon-only control has an accessible name.
8. The layout works at 360px without horizontal scrolling, clipped Bahasa Melayu labels, or squeezed tables.
9. Forms preserve entered values after an error, explain how to fix each error, and show a reference number, summary, responsible party, and next step after a consequential submission.
10. Approval work separates preparer, checker, and approver where the process requires it. The interface must not let one user quietly approve their own consequential change.
11. Printed reports carry organisation, title, period, data cut-off, generated date, version, page numbers, and signature block where the process needs them. Report period, cut-off, generation, approval, printing, and signing dates stay separate.
12. A demo says it is a demo. Example data is labelled. A form that does not send or save says so plainly.
13. Run `scripts/govlint.mjs` on the output when Node is available. Fix every `FAIL`. Fix or explicitly waive every `WARN` with a reason.

## Reflex gates

These are defaults AI models fall into. Break one only with a recorded reason tied to the user's job.

- No gradient hero, glass panel, glowing blob, or decorative colour wash.
- No bento grid for ordinary records.
- No card inside a card, and no box around every section. When every block has the same border and radius, staff cannot see which one needs a decision. Separate sections with a rule and space. Keep a boxed surface for something that is a separate object, such as the printed page or the one record being decided.
- No row of equal stat cards above a queue. Put the counts in one line of links so the record that needs action is on the first screen.
- No tracked capital eyebrow above every heading.
- No single coloured word in a headline.
- No fake statistics, invented testimonials, avatar stacks, or smiling stock-photo people.
- No emoji as interface icons.
- No hero carousel on a service page.
- No search box when the catalogue is small enough to browse.
- No BM/EN toggle unless both languages will be maintained, including errors, receipts, and printed reports.
- No dark mode unless the product needs it and every status, table, chart, and print view is checked in both modes.

## Finish checks

Craft detail that should be answered, but never blocks a ship on its own.

- Poppins headings and Inter body text, with body text at 16px for public use and no smaller than 14px in dense internal tables. Load the font files. A family that is only named falls back to the system font on most office computers.
- Content caps at 1280px on the MYDS 12-8-4 grid. Long reading text caps at 640px.
- Semantic colour tokens drive the interface. No guessed official blue. Take values from `assets/myds-tokens.css` or the official package. In community mode use the body's own accent when it has one, otherwise MYDS primary.
- Corners stay within 4px to 14px. Borders and spacing carry hierarchy before shadows do.
- Headings, filters, tables, forms, and buttons share alignment edges and one spacing scale.
- Copy is plain, specific, and verb first. Abbreviations are explained on first use.
- Malaysian formats are consistent for dates, money, phone numbers, and reference numbers.
- MyKad and other identity numbers are masked unless the role and task require the full value.

## Flow

1. **Pre-flight.** Read the project before asking anything: framework, fonts, palette, existing design system, real content, and the record or form that carries the hardest rule.
2. **Mode.** Classify official portal, internal system, or community service. Confirm branding authority when it matters.
3. **Job.** Name the one job the user came to do and the action that completes it.
4. **References.** Read only what the screen needs:
   - `references/myds-foundation.md` before building.
   - `references/patterns.md` for the screen type.
   - `references/laravel-vue.md` for Laravel, Vue, or Blade implementation.
   - `references/audit-checklist.md` before handover.
5. **Start from the assets.** Load `assets/myds-tokens.css` and `assets/gov-components.css` in a prototype, or the official package in a React project. Match the look described under "What MYDS looks like" in `references/myds-foundation.md` before adding anything of your own. An invented visual theme makes a familiar service harder to recognise.
6. **Build the hardest part first.** Prototype the record, form, decision, or print view before the homepage. Those screens expose real rules while change is still cheap.
7. **States.** Include empty, loading, error, permission denied, duplicate, expired session, and completed states where the workflow can reach them.
8. **Check.** Run govlint, test keyboard order, check 360px, 768px, 1024px, and 1280px, and read the printed page on its own.
9. **Hand over honestly.** State the mode, whether official MYDS components or tokens were used, what was tested, what remains unverified, and the weakest point first when a rating is given.

## Implementation routes

- Laravel with React and Inertia: use official MYDS React components and style package when the project already uses React.
- Laravel with Vue or Blade: use official MYDS style tokens where compatible and build small Vue or Blade components that mirror MYDS anatomy and states. Do not add React only to obtain a button.
- Standalone prototype: use CSS variables named after MYDS semantic tokens and say whether exact official token values were imported or approximated for the demo.

## Sources

- MYDS design documentation: https://design.digital.gov.my/en/docs/design
- MYDS developer documentation: https://design.digital.gov.my/en/docs/develop
- MYDS repository: https://github.com/govtechmy/myds

Verify the exact MYDS page for the component or pattern being built. This skill checked those sources on 23 December 2026.
