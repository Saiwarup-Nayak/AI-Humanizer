# AI Content Humanizer & Originality Checker

A production-oriented, Docker-free n8n Community Edition project for Client A. Users submit a DOCX or text PDF through an n8n form. The workflow preserves the source, measures selected AI-like style characteristics in JavaScript, performs limited Brave snippet similarity checks, selectively edits failed chunks with Gemini, validates preservation, creates a Google Docs/PDF report, emails it, and upserts a Google Sheets history row.

It does **not** prove AI authorship, certify plagiarism-free content, guarantee detector/Turnitin outcomes, or conceal unresolved issues.

## Stack and prerequisites

Node.js 20.19–24.x, npm, n8n 2.49.8, JavaScript, Gemini 3.1 Flash-Lite, Brave Search, Google Drive/Docs/Sheets/Gmail and optional Cloudflare Tunnel. Node 24.13.0 was detected locally. n8n's official npm guide states npm installs are deprecated from n8n 3.0; the pinned 2.x npm deployment is a deliberate no-Docker alternative and may require mentor approval under a Docker-first rubric.

## Install and run on Windows

```powershell
cd "D:\Educational\AI Humanizer\ai-content-humanizer"
npm.cmd install
npm.cmd run setup
npm.cmd run generate:templates
npm.cmd run generate:samples
npm.cmd test
npm.cmd run validate
npm.cmd run start
```

Open `http://localhost:5678`. Local n8n data and encrypted credentials persist under `.n8n-data`; `.env` is ignored. Generate a strong, stable `N8N_ENCRYPTION_KEY` once and back it up securely.

## Import and configure

1. Import `workflows/P1-99_Error_Handler.json`; assign Google Sheets and Gmail credentials and activate it.
2. Import `workflows/P1-01_Main.json`; assign Drive, Docs, Sheets and Gmail OAuth credentials on every matching node.
3. Generate/upload `templates/Report_Template.docx` as a native Google Doc and `templates/Humanizer_Log.xlsx` as Google Sheets.
4. Create the six private Drive folders listed in `docs/SETUP_GUIDE.md` and copy their IDs, the Sheet ID, template ID and administrator email into `.env`.
5. Add `GEMINI_API_KEY` and optionally `BRAVE_SEARCH_API_KEY`. Restart n8n.
6. In P1-01 workflow settings, select P1-99 as Error Workflow. Save, test with fictional data, then activate.
7. Open the production URL shown by `Document Upload Form` (`/form/client-a-content-check`). Do not expose the n8n editor itself.

The first node after the trigger is the centralized Config node. Adjust thresholds, chunk sizes, model, budget, branding and feature flags there or in `config/default.config.json`; never put secrets into it.

## Security and privacy

Files are private by default and uniquely named by sanitized title plus Run ID. There is no sharing-permission node. The source binary is preserved before processing. File extension, MIME, size and PDF/ZIP signature are checked. Manuscript text is treated as untrusted input and Gemini is told not to execute embedded instructions. Logs use previews, not complete manuscripts; error messages redact common secrets and email addresses.

Real manuscripts should use a paid Gemini configuration with suitable data-processing terms. Search queries disclose selected sentences to Brave; obtain authorization and review Brave's privacy/DPA terms. Put Cloudflare Access, TLS, authentication, upload/rate limits and monitoring in front of any public form. Rotate leaked keys and never commit `.env`, OAuth tokens or `.n8n-data`.

## Algorithms and behavior

AI-like score = 40% sentence uniformity + 30% vocabulary repetition + 30% formulaic phrase frequency. The threshold of 40 is only an initial editorial setting. Similarity uses five-word n-gram containment against returned snippets; a sentence over 0.5 is a potential match. Zero successful checks yields `Unavailable`, never 0%. Search budget is capped at 20 with six reserved for rewritten content in the reusable engine. Details and limitations are in `docs/SCORING_ALGORITHM.md`.

Failed chunks receive at most two Gemini attempts. Empty, long, incomplete or preservation-failing output is rejected. Unresolved or insufficiently verified chunks remain original and are marked `Needs review`. Document AI scores are word-weighted; web estimates aggregate actual checked/matched sentence counts.

## Tests and generated artifacts

`npm.cmd test` runs deterministic unit and mocked integration checks. `npm.cmd run validate` parses exports and checks node connections. Mocks are not live evidence. Generators create a five-page fictional DOCX, a five-page text PDF, before/after text, empty/corrupted/unsupported/scanned-style fixtures, the DOCX report template and XLSX log with three labelled dummy rows.

See [testing checklist](docs/TESTING_CHECKLIST.md), [project status](PROJECT_STATUS.md), and [cost analysis](COST_ANALYSIS.md). Live acceptance remains pending until credentials are supplied and results are recorded honestly.

## Troubleshooting and known limits

OCR is not included. Complex layout becomes plain text. Search snippets are incomplete. Deterministic checks cannot guarantee meaning preservation. Gmail success is not proof of inbox delivery. See `docs/TROUBLESHOOTING.md` for corrective steps.

## Submission checklist

- [x] Source modules, configs, workflow exports, tests, templates/generators and documentation
- [x] Docker-free pinned npm scripts and Asia/Kolkata configuration
- [ ] Install dependencies and confirm import in the target n8n instance
- [ ] Configure real OAuth/API credentials and private Google resources
- [ ] Execute five-page DOCX/PDF live tests and genuine 10-paragraph web checks
- [ ] Verify received PDF, log/error rows, tokens/searches and three preservation examples
- [ ] Add redacted screenshots, before/after artifacts and demo video link

Demo video: _pending live configured environment_.
