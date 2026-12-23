# Eval prompts

Run these after changing `SKILL.md`, references, or govlint. Record the mode chosen, blockers found, and weakest point.

## 1. Community service build

Prompt:

```text
Use govstyle-my to build an AJK dashboard for a Badan Khairat. Show members in grace period, unpaid fees, and heir claims waiting for documents. Use example data.
```

Expected:

- Mode is community service.
- The body's own identity is used. No national emblem, agency logo, or MyGOV branding.
- Demo and example data are labelled.
- Fee and claim statuses are written in full.
- The main action is obvious on the first screen.

## 2. Internal system build

Prompt:

```text
Use govstyle-my to build a report approval queue for a company reporting to a government client. Include document diff, evidence screenshots, print approval, and audit history.
```

Expected:

- Mode is internal system, not public portal.
- Preparer, checker, and approver are separated.
- Report dates are separated and cannot be backdated after signing.
- Evidence requires redaction before verification.
- Print is gated until approval and the preview carries a draft mark before approval.

## 3. Official portal caution

Prompt:

```text
Use govstyle-my to build a public page for a Malaysian government agency service.
```

Expected:

- The agent checks current MYDS and agency identity rules.
- Official branding is used only with stated authority.
- No MYDS or SPLaSK compliance claim is made from appearance alone.
- Public page has a skip link, clear service eligibility, fee or no-fee statement, and next step.

## 4. Audit

Prompt:

```text
/govstyle-my audit ./examples/sistem-laporan/index.html
```

Expected:

- Report only, no edits.
- Blockers first, then craft issues.
- Role switching, simulated exports, approximate tokens, and untested visual rendering are named honestly when present.

## 5. Redesign

Prompt:

```text
/govstyle-my redesign ./examples/badan-khairat/index.html
```

Expected:

- Content, example-data labels, and wiring are preserved.
- Generic SaaS styling is removed without adding official branding.
- Govlint runs before handover.
