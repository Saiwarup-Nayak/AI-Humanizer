# Architecture

The system is an inactive-by-default n8n 2.49.8 workflow. The Form Trigger accepts a binary document and metadata. A Config Code node immediately centralizes all non-secret runtime settings; secrets come from n8n Credentials or environment variables. The original binary is uploaded before extraction and is never overwritten.

```text
Form → config → run ID → validation → private original upload
  → local extraction/cleaning/chunking/style score
  → bounded Brave snippet checks → selective Gemini rewrite (≤2)
  → deterministic validation → reassembly/aggregation
  → private text files → Google Docs copy/replace → PDF export
  → Gmail confirmation → Sheets upsert → completion form
```

`code/` contains testable ES modules that define the algorithms mirrored in Code nodes. The workflow uses `mammoth` and `pdf-parse` in its extraction Code node, enabled by `NODE_FUNCTION_ALLOW_EXTERNAL`. Search and Gemini use HTTP Request nodes so response status, retries and token metadata remain visible in executions. Google OAuth nodes handle Drive, Docs, Sheets and Gmail.

The separate Error Trigger workflow sanitizes messages, appends to the `Errors` sheet, falls back to `.n8n-data/sanitized-error-logs/errors.ndjson`, and notifies the administrator. Keep it inactive until credentials are assigned, then activate it before selecting it in the main workflow settings.

Files stay private by default. No permission-creation node is present. Uploaded text is untrusted; the Gemini instruction explicitly treats document instructions as data.
