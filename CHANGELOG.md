# Changelog

## Unreleased

- Added Claude Code plugin manifest and marketplace entry.
- README now documents Claude Code plugin installation and namespaced invocation.

- Redesigned both examples and the showcase to follow the MYDS look, and replaced the preview illustration with real screenshots.
- Added `myds-tokens.css`, light-mode values read from `@govtechmy/myds-style` 1.0.0, and rebuilt `gov-components.css` on MYDS component anatomy. The examples now use both files.
- Added a description of the MYDS look to the foundation reference.
- Bundled Poppins and Inter for the examples.
- Added rules and govlint warnings for nested boxes and fonts that are named but not loaded.
- Report example now prints only the A4 document, with a demo label, instead of the whole application.
- Fixed mobile overflow in the report example and mobile record blocks in the Badan Khairat example.
- Fixed govlint failing Vue and Blade components for missing page metadata.
- govlint now checks JSX and TSX, and reports unreadable paths clearly.
- Added govlint tests to `npm run check`.
- Fixed govlint false positives on Markdown documentation.
- Added govlint checks for reduced motion, icon-only button names, and table captions.
- Report example now resets diff, merge, and evidence decisions when the report period changes.
- Report example token warning removed.
- Added skill validator and GitHub Actions check workflow.
- Added README preview illustration and a static showcase site.

## 0.1.0 — Unpublished

- Portable GovStyle MY skill with build, redesign, and audit verbs.
- MYDS foundation, patterns, Laravel/Vue, and audit references.
- Badan Khairat and government-client report examples.
- Static govlint checker and eval prompts.
