# API and Credential Configuration

Enable Google Drive API, Google Docs API, Google Sheets API and Gmail API in one Google Cloud project. Create an OAuth 2.0 Web application and add the callback URL displayed by n8n. In n8n create and test Google Drive OAuth2, Google Docs OAuth2, Google Sheets OAuth2 and Gmail OAuth2 credentials, then select them on every corresponding node. Prefer `drive.file` where compatible; broader scopes may require Google verification.

Create a Gemini API key in Google AI Studio and store it as `GEMINI_API_KEY` in `.env` (or replace HTTP authentication with an n8n Header Auth credential). The configured stable model is `gemini-3.1-flash-lite`. Verify availability in the deployment region before activation.

Create a Brave Search API subscription and store its key as `BRAVE_SEARCH_API_KEY`. If omitted, the workflow continues with “Web check skipped — plagiarism score unavailable.” Search requests send selected manuscript sentences to Brave; obtain Client A's privacy approval and avoid confidential content unless contractual/privacy controls are adequate.

Never paste keys into workflow JSON. Restart n8n after changing `.env`. All Google IDs are non-secret but should still be kept environment-specific.
