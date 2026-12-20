# Troubleshooting

- `npm.ps1 cannot be loaded`: use `npm.cmd` or change PowerShell policy according to organizational policy.
- n8n refuses Node: use Node 20.19–24.x. Do not use Node 25.
- Code node cannot load `mammoth` or `pdf-parse`: confirm `.env` has `NODE_FUNCTION_ALLOW_EXTERNAL=mammoth,pdf-parse`, restart n8n, and ensure dependencies were installed locally.
- Form rejects DOCX/PDF: check extension, MIME type and signature. Renaming a file does not convert it.
- Scanned PDF: OCR is intentionally absent; upload a text-based PDF or OCR it in an approved system first.
- Google 401/403: reauthorize credentials, enable the API, check scopes and verify folder/template ownership.
- Docs replacement fails: confirm the template is a native Google Doc and every placeholder is plain text.
- Gemini 404: list currently available models and update the centralized `geminiModel`; stable model IDs can change.
- Brave 401/429: verify the key/plan; the workflow must mark unchecked content unavailable and continue only when policy allows.
- Merge appears stalled: inspect all three rewrite branches; a failed Gemini node must route through its error output.
- Gmail accepted but delivery is delayed: Gmail API confirmation is submission confirmation, not proof of inbox delivery. Check sent mail, bounces and quota.
- Error sheet unavailable: inspect `.n8n-data/sanitized-error-logs/errors.ndjson` on the n8n host.
