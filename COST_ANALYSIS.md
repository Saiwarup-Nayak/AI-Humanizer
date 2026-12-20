# Cost Analysis

Verified 28 November 2026; recheck official pages before budgeting because prices and quotas change.

The configured `gemini-3.1-flash-lite` Standard paid rate is $0.25 per million text input tokens and $1.50 per million output/thinking tokens. Free-tier use is available subject to account/model limits, but free-tier prompts may be used to improve Google's products; use an appropriate paid configuration and data terms for real manuscripts. Source: <https://ai.google.dev/gemini-api/docs/pricing>

Brave Search is $5 per 1,000 requests and currently includes $5 monthly credit, subject to plan/attribution terms. Source: <https://api-dashboard.search.brave.com/app/plans>

n8n Community Edition is self-hosted under n8n's Sustainable Use License; hosting, administration and any enterprise features are separate. npm installation remains supported in n8n 2.x but is documented as deprecated beginning with n8n 3.0. Cloudflare Tunnel is available on all plans; Access or other Cloudflare services may add cost. Google Workspace APIs use a no-charge Standard tier with quotas; storage and the underlying Workspace account can cost money. Google announced tier/billing changes for 2027, so verify the current Workspace pricing page before launch.

## Illustrative document estimate

Assumption: a 5,000-word document rewrites 30% of content, consuming 2,000 Gemini input and 2,000 output/thinking tokens. Gemini cost is about `$0.0005 + $0.0030 = $0.0035`. Eight Brave searches cost `$0.04`; the expected metered API total is about `$0.0435` per document before credits. At the hard cap of 20 searches it is about `$0.1035`.

| Documents/month | Expected (8 searches) | Search-cap worst case |
|---:|---:|---:|
| 50 | $2.18 | $5.18 |
| 100 | $4.35 | $10.35 |
| 500 | $21.75 | $51.75 |

These are estimates, not measured execution data. They exclude Workspace subscriptions/storage, internet, hardware, staff review, Cloudflare paid controls, taxes, retries and unusually high Gemini thinking output. The workflow records actual Gemini tokens and searches; replace assumptions with a measured average after live testing.
