# Government patterns

Use the pattern that matches the user's job. Do not assemble every pattern onto one page.

## Public service home

Use when citizens or members must find one of many services.

- Header with the service owner, main navigation and BM or EN choice only when both languages are maintained.
- One clear page title that names the service or organisation, followed by a short sentence on who the service is for.
- Search only when the catalogue is large enough that browsing fails. Label the search with what it searches, such as `Cari perkhidmatan atau borang`.
- Service categories in plain words, grouped by the user's need rather than the organisation chart.
- Each service entry states who can apply, the main requirement, the fee or `Tiada bayaran`, and the expected next step where known.
- Footer with owner, address or contact route, privacy notice, terms where relevant and last updated date.
- No hero carousel, no stock photo banner and no statistic strip unless the figure is current, sourced and useful for a decision.

## Internal dashboard and work queue

Use when staff process records every day.

- Top bar with system name, environment label where relevant, search by reference number, notifications that link to records and the signed-in user's role.
- Side navigation for a system with many modules. Top navigation for a small system with a few modules. Do not use both for the same destinations.
- First content block is work needing action, grouped by consequence and age, with each count linking to a filtered queue.
- Queue table with reference, subject, category, status in full, owner, due date and next action.
- Filters that staff actually use, with the active filters visible and removable. Saved views only after the basic filters work.
- Bulk actions only where the same decision safely applies to many records, with a confirmation that names the count and consequence.

## Form and application

Use for applications, claims, registrations and corrections.

- Start page or first section states who should use the form, documents needed, fee, processing expectation and what happens after submission. Only state figures the owner has confirmed.
- Group questions by topic. One topic per section for a long form, with a progress indicator that names the sections rather than only showing a percentage.
- Label above the field. Hint below the label. Error below the field and in the summary at the top after a failed submission.
- Use the right control. Radio buttons for one choice from a short list, checkboxes for many choices, a select only for a long list, and separate day, month and year fields or a tested date picker for dates staff must type quickly.
- For MyKad, phone, money and reference numbers, show the expected format and accept reasonable spacing where the backend can normalise it safely.
- File upload states accepted types, maximum size, what the document must show and how to replace a wrong file. Show upload progress and failure per file.
- Save draft for long forms, with the last saved time and a clear way to resume. Warn before a session expiry loses work.
- Check-answers page before a consequential submission, grouped like the form, with a change link per section.
- Confirmation page with reference number, summary, status, responsible party, next step and a print or download receipt action.

## Table and record list

- Column headings in plain words. Numbers right aligned. Dates in one format. Money with the currency shown once in the heading or consistently in each cell.
- Status as a full text tag, such as `Aktif`, `Tempoh ihsan`, `Tidak aktif`, `Menunggu dokumen` or `Diluluskan`. Never a coloured dot alone.
- Row action named by outcome, such as `Semak tuntutan`, not only `Lihat` when the next step is a decision.
- Sortable headings announce the current sort. Pagination shows the total and the range being viewed.
- Empty state explains why the list is empty and offers the next action, such as clearing filters or adding the first record.
- On mobile, each row becomes a record block with the reference and status first, then the facts staff scan for, then the action.

## Record detail and decision

- Title is the person's, organisation's or report's name plus the reference number. Status and next action sit beside the title, not buried below the fold.
- Summary list for key facts, with missing facts shown as `Belum diisi` or `Tiada rekod` rather than a blank.
- Separate sections for documents, payments, decisions and audit history. Each document shows version, uploaded by, uploaded date and verification state.
- Decision panel names the decision, its consequence, the reason field where required and who will be notified. Destructive or irreversible actions use danger styling and a typed or explicit confirmation proportionate to the risk.
- Audit timeline records actor, role, action, date and time, and the before and after value for consequential changes.

## Report, print and export

- Screen report and printed report are related but separate designs. The screen version supports filtering, diffing and approval. The printed version supports signing and filing.
- Printed header shows organisation, report title, project or unit, report period and reference. Footer shows page number, total pages, generated date and document version or hash where the process uses one.
- Keep these dates separate and labelled: report period, data cut-off, generated, checked, approved, printed and signed. Never backdate a signed report to make the period look tidy.
- Tables in print repeat the header row, keep totals with their rows and avoid dark background fills that waste ink and hide text.
- Export actions name the format and scope, such as `Muat turun PDF laporan ini` or `Eksport Excel senarai semasa`, and state when an export contains personal data.

## Community service such as Badan Khairat

- Use the body's own name and identity, familiar service categories and large readable labels for older committee members and heirs.
- Lead with the member or heir task: check status, record a fee payment, submit a claim document or see what is missing.
- Show fee status in words with the amount, period covered, grace period and consequence. Do not reduce a family's standing to a red or green dot.
- Claim screens state the documents needed, who decides, what the committee still needs and how the heir will be informed. The system records the decision. It does not promise the benefit.
- Keep MyKad numbers masked in lists and printed summaries unless the committee's written process requires otherwise.
- A prototype must say it is not an official government service and must use example people only.
