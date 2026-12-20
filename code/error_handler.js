const SECRET_PATTERNS = [/AIza[\w-]{20,}/g, /(?:bearer|token|api[_ -]?key|secret|password)\s*[:=]\s*[^\s,;]+/gi, /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g];
export function sanitizeError(error) { let value = String(error?.message ?? error ?? 'Unknown error').slice(0, 1000); for (const regex of SECRET_PATTERNS) value = value.replace(regex, '[REDACTED]'); return value; }
export function categorizeError(message) {
  const text = String(message).toLowerCase();
  if (/valid|file|mime|email|upload/.test(text)) return 'Input validation';
  if (/extract|pdf|docx|scanned|password/.test(text)) return 'Text extraction';
  if (/gemini|generative/.test(text)) return 'Gemini API';
  if (/brave|search|rate limit/.test(text)) return 'Web search API';
  if (/docs/.test(text)) return 'Google Docs'; if (/drive/.test(text)) return 'Google Drive'; if (/sheet/.test(text)) return 'Google Sheets'; if (/gmail|email/.test(text)) return 'Gmail'; return 'Unexpected';
}
