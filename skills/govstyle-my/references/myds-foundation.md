# MYDS foundation for this skill

Checked against the official MYDS documentation and repository on 23 December 2026. Recheck the linked pages at build time because MYDS is still evolving.

## What MYDS is

MYDS is the Malaysia Government Design System. It provides a design language guideline for designers and project managers, plus a component library for developers, so Malaysian government digital services stay consistent and accessible.

Official sources:

- Design guideline: https://design.digital.gov.my/en/docs/design
- Developer documentation: https://design.digital.gov.my/en/docs/develop
- Repository: https://github.com/govtechmy/myds
- Colour: https://design.digital.gov.my/en/docs/design/color
- Typography: https://design.digital.gov.my/en/docs/design/typography
- Grid: https://design.digital.gov.my/en/docs/design/12-8-4-grid
- Style configuration: https://design.digital.gov.my/en/docs/develop/style-configuration
- Laravel setup: https://design.digital.gov.my/en/docs/develop/laravel
- Accessibility: https://design.digital.gov.my/en/docs/develop/accessibility

## Typography

- Poppins is for homepage section titles, page headers and important headings. It is not for rich text.
- Inter is for paragraphs, descriptions, labels, tables and general content.
- Heading sizes in the guideline run from 60px down to 14px. For ordinary system pages, start with a 36px page heading on desktop, 30px for a major section, 24px for a subsection and 20px for a panel heading. Reduce the page heading on mobile instead of letting it wrap into a banner.
- Body medium is 16px with 24px line height. Body small is 14px with 20px line height and is the floor for dense internal tables.
- Use regular, medium and semibold weights. Avoid black weights, tight tracking on Bahasa Melayu labels and uppercase body text.

## Grid and layout

- Desktop at 1024px and wider uses 12 columns, 24px gaps and a maximum content width of 1280px.
- Tablet from 768px to 1023px uses 8 columns and 24px gaps.
- Mobile at 767px and below uses 4 columns and 18px gaps.
- Long-form article text caps at 640px. Images and interactive charts inside an article may extend to 740px.
- Internal systems may use the full 1280px content width for tables. Do not stretch a form across 1280px just because the table needs the width. Keep form fields at a readable measure and group related fields.

## Colour and tokens

MYDS colour is token based. Primitive colours stay fixed across modes. Semantic tokens change with light and dark themes and are grouped by purpose:

- `bg-` for backgrounds and surfaces
- `txt-` for text
- `otl-` for outlines and dividers
- `fr-` for focus rings

Rules for this skill:

- Prefer semantic tokens over primitive colours in components. A button should ask for the primary background, white text and primary focus ring, not a copied blue.
- Do not guess or hard-code an official-looking blue from memory. Import `@govtechmy/myds-style` where possible, or copy values from a pinned official package version and record that version in the project notes.
- Primary blue is for selected links, tabs, primary buttons and highlights. If an agency or community body has its own main colour, build a separate palette around it while keeping text, outline, danger, success, warning and focus meanings intact.
- Danger means critical issue, error or destructive action. Success means a completed outcome. Warning means caution. None of them is a decorative accent.
- Light mode is required by default. Dark mode is optional and must be tested as a full theme, not an inverted screenshot.

## Shape, shadow and icons

- MYDS radius values are restrained: 4px, 6px, 8px, 12px and 14px, with full radius only for pills and circular controls.
- Shadows are light. Use a border and a washed background before reaching for a large shadow.
- Use one SVG icon set at a consistent stroke weight. MYDS publishes government-flavoured icons such as search, bell, user, document, printer, calendar, warning and check. Do not use the national emblem or Malaysia flag icon as decoration on a non-official service.

## Accessibility floor

- Normal text needs at least 4.5 to 1 contrast. Large text and interface components need at least 3 to 1.
- Focus indicators must be visible and prominent, with at least 3 to 1 contrast against adjacent colours.
- Never convey status by colour alone. Add the status word, and an icon only as support.
- Every image needs alternative text or an explicit decorative marker. Every input needs a programmatic label. Every icon-only button needs an accessible name.
- Public pages need a skip link to the main content.
- Test keyboard order, visible focus, 200 percent zoom, reduced motion and a grayscale view before handover.

## Branding boundary

MYDS being open source does not make every product that uses it an official government service.

- Official portal mode may use the masthead, agency identity and government footer only with the agency's authority and current identity rules.
- Internal system mode should use the client or system identity the contract allows. Keep the interface recognisable to staff without imitating a public portal.
- Community service mode uses the body's own identity. Familiar structure is fine. Official emblems, MyGOV marks, agency logos and claims of government endorsement are not.
- When in doubt, remove the official mark and keep the clear structure. Clarity survives without borrowed authority.
