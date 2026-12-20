# Testing Checklist

Run `npm.cmd test` and `npm.cmd run validate`. These are local and mocked checks, not live API evidence.

Before production, manually verify:

- Import both workflows into n8n 2.49.8 without migration warnings.
- Process the generated five-page DOCX and text PDF.
- Confirm empty, corrupted, unsupported and scanned-style fixtures fail clearly.
- Confirm original and final files remain private and uniquely named.
- Confirm Gemini changes preserve three examples containing facts, names, dates, numbers, citations and quotations.
- Confirm no chunk exceeds two rewrites and the search count never exceeds 20.
- Force Gemini, Brave, Drive, Docs, Sheets and Gmail failures and inspect Errors plus local fallback.
- Confirm PDF includes full final content and arrives as an attachment.
- Confirm all 23 Processing Log columns, one row per Run ID, Asia/Kolkata timestamps and unavailable labels.
- Run 10 genuine web checks; record results. Do not count mocks toward the “8 of 10 below 10%” criterion.
- Save redacted screenshots and three before/after artifacts in `evidence/`.

Live acceptance remains pending until credentials are supplied and these checks are recorded.
