# Examples

Both examples are HTML prototypes with no build step. Open them directly in a browser. They load Poppins and Inter from `fonts/`, both under the SIL Open Font License.

- `badan-khairat/index.html` shows community-service mode: familiar structure, the body's own identity, labelled example data, and no official government branding.
- `sistem-laporan/index.html` shows internal-system mode: queue, guided workflow, role separation, document diff, conflict merge, evidence redaction, A4 preview, print gating, and audit timeline.

Known limits, named honestly:

- Token values were read from `@govtechmy/myds-style` 1.0.0. The components are this skill's own CSS, not official MYDS components.
- Field borders follow the light MYDS grey, which is below 3 to 1 contrast on white. Every field keeps a visible label.
- Exports and signature recording in the report example are simulated.
- Role switching demonstrates segregation of duties. A real system must enforce distinct user IDs on the server.
- Changing the report period resets diff, merge, and evidence decisions in the report example, so reapproval requires fresh checks.
- Checked in Chromium only, at 360px, 768px, 1024px, and 1280px, plus A4 PDF output for the report. Other browsers, screen readers, and physical printers are untested.
