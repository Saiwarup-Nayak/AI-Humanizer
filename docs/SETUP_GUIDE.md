# Setup Guide (Windows 10/11)

## Prerequisites

- Node.js 20.19–24.x. This project was locally checked with Node 24.13.0.
- npm, Git and a Google Cloud project.
- n8n 2.49.8, installed locally by this project's pinned dependency.
- Optional `cloudflared.exe` for public access.

PowerShell execution policy can block `npm.ps1`; use `npm.cmd` in that case.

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

Open `http://localhost:5678`, create the owner account, and import both files from `workflows/`. Assign credentials before activation. This npm deployment is deliberately Docker-free. If a course rubric originally required Docker, obtain mentor approval for this alternative.

## Google resources

Create `AI Content Humanizer` with private subfolders: `Original Documents`, `Original Text`, `Humanized Documents`, `Originality Findings`, `Final PDF Reports`, and `Templates`. Upload `templates/Report_Template.docx` and open/convert it as Google Docs. Upload `templates/Humanizer_Log.xlsx` and open/convert it as Google Sheets. Put the resulting IDs and folder IDs in `.env` or the Config node.

Activate `P1-99` first. In `P1-01` workflow settings choose it as Error Workflow. Then activate `P1-01`; its production Form Trigger URL is shown on the trigger node. Run one small fictional DOCX before real content.

## Cloudflare Tunnel

Install `cloudflared.exe`, create a named tunnel in Cloudflare, and map a protected hostname to `http://localhost:5678`. Set `WEBHOOK_URL=https://your-host.example/` and `N8N_PROXY_HOPS=1`. Use Cloudflare Access authentication, restrict upload size/rate, and never expose the editor UI publicly. Quick Tunnels are for temporary demonstrations only.
