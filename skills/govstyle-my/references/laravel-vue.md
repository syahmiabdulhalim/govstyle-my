# Laravel, Vue and Blade implementation

Checked against the MYDS Laravel and style configuration documentation on 23 December 2026. Verify package names, versions and Tailwind compatibility in the actual project before installing.

## Route A: Laravel with React and Inertia

Use the official route when the project already uses React.

- Install `@govtechmy/myds-react` and `@govtechmy/myds-style` as the MYDS Laravel guide directs.
- Import the full MYDS stylesheet in the CSS entry, or use the Tailwind preset route from the style configuration page.
- Use official components for masthead, navbar, footer, buttons, forms, tables and dialogs before writing local equivalents.
- Keep local components for domain pieces only, such as a claim decision panel or a report approval bar, and build them from MYDS tokens.

## Route B: Laravel with Vue or Blade

Use this route when the project uses Vue or Blade. Do not add React for design components.

- First check the project's Tailwind version and build setup. The MYDS style package is Tailwind based, and a version mismatch can break the whole stylesheet.
- Where compatible, install only `@govtechmy/myds-style` and import the colour and theme CSS so semantic variables such as `--bg-primary-600`, `--txt-black-900`, `--otl-gray-200` and `--fr-primary` come from the official package.
- Where the package is not compatible, copy the semantic variable values from a pinned official release into one project token file, record the source version and date at the top of that file, and treat updating it as a deliberate task.
- Build a small component set in Vue or Blade that mirrors MYDS anatomy: button, input, select, textarea, checkbox, radio, tag, alert, table shell, pagination, tabs, breadcrumb, dialog and empty state.
- Give each component the same states every time: default, hover, focus visible, active, disabled, loading where relevant and error where relevant.
- Keep component props in domain words. A status tag should accept the full status text and a tone, not a colour name chosen by each page.

The starter stylesheet in `../assets/gov-components.css` shows the expected class anatomy. It expects MYDS semantic variables to exist. Import the official style package first, or load `../assets/myds-tokens.css`, a light-mode subset read from `@govtechmy/myds-style` 1.0.0.

## Route C: Standalone prototype

Use for a demo page, design comparison or pitch.

- One self-contained HTML file is acceptable for a prototype. Keep the CSS variables named after MYDS semantic tokens so the design can move into Laravel without renaming.
- Load `../assets/myds-tokens.css` for the official light values.
- If exact official token values were not used, say the colours are an approximation for the demo. Do not present the prototype as MYDS compliant.
- Put a visible demo banner on the first mobile screen and use example people, example amounts and example reference numbers.
- Make the main interaction work in the prototype where it proves the workflow, such as filtering a queue, validating a form or previewing a print report. Label anything that does not send or save.

## Component rules

- Primary button for the one main action in a view. Secondary button for the alternative. Tertiary or link style for low consequence actions. Danger only for destructive actions.
- Button labels name the outcome: `Hantar tuntutan`, `Simpan draf`, `Luluskan laporan`, `Muat turun PDF`. Avoid `OK`, `Submit` and `Klik sini` in Bahasa Melayu interfaces.
- Inputs keep a visible label at all times. Placeholder text is an example format, never the label.
- Error text says how to fix the problem: `Masukkan nombor MyKad 12 digit tanpa sengkang`, not `Input tidak sah`.
- Tags carry full status text. Alerts carry a title, consequence and next action. Dialogs name the record and consequence.
- Tables need a caption or accessible heading, scoped column headings and a total count. Long tables need a sticky header on screen and a repeating header in print.

## Checks before calling it done

- Run the project build and fix stylesheet or Tailwind errors rather than working around them with inline styles.
- Open the page at 360px, 768px, 1024px and 1280px. Check long Bahasa Melayu labels, long names, empty lists, validation errors and the confirmation state.
- Tab through the whole workflow with a keyboard. Every action must be reachable, visibly focused and operable without a mouse.
- Print or export the report view and read the paper version on its own. Dates, totals, page numbers and signature blocks must make sense without the screen.
- Search the finished page for placeholder text, another project's name, example data presented as real and any official mark the mode does not allow.
