# Project Status

Updated: 28 November 2026 (Asia/Kolkata)

## Completed locally

- Full folder structure, pinned npm stack and persistent local n8n launcher.
- Importable main (39 nodes) and error-handler (5 nodes) workflow JSON, inactive by default.
- PDF/DOCX validation and extraction modules; cleaning, chunking, 50-phrase deterministic scoring, web similarity, search budget/cache, rewrite prompt/validation, aggregation, reporting, Sheets row and error sanitization modules.
- Real DOCX/XLSX template generators, fictional DOCX/PDF/negative sample generator, responsive email templates.
- Unit and mocked integration suite; structural workflow validator.
- Setup, architecture, API, scoring, testing, troubleshooting, pricing and security documentation.

## Test results

- JSON parsing: passed for both workflow exports.
- Local unit/mocked integration and generated-fixture extraction tests: passed (20/20).
- n8n 2.49.8 CLI import into a clean temporary database: passed for both workflows.
- Live Google/Gemini/Brave/Gmail execution: not run; credentials were not supplied.

## Credentials/resources required

Gemini key, Brave key, four Google OAuth credentials, administrator email, Sheet ID, native Google Docs template ID and six private Drive folder IDs.

## Known limitations

- Web checks use search-engine snippets, not full pages, so similarity coverage is inherently incomplete.
- OCR and password-protected documents are unsupported.
- Formatting is preserved at paragraph level; complex DOCX layout, footnotes and tables may flatten during plain-text extraction.
- Deterministic preservation checks cannot prove semantic equivalence.
- Gmail API success confirms submission, not final inbox delivery.
- n8n npm installation is deprecated starting in n8n 3.0; this project deliberately pins 2.49.8 to meet the no-Docker constraint.
- `npm audit` reports 147 transitive findings in the pinned n8n dependency tree (2 low, 43 moderate, 73 high, 29 critical). Review n8n advisories and upgrade to a patched compatible 2.x release before production; do not use `npm audit fix --force` without migration/import retesting.

## Acceptance criteria status

Local code, fixtures, templates and mocks are complete. All criteria involving five-page live processing, genuine web results, received mail, populated cloud resources, administrator notification, measured tokens, screenshots, and "8 of 10" genuine similarity outcomes remain **unverified pending external configuration**. No live result is claimed.
