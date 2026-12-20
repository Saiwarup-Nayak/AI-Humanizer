const tokens = (text) => String(text).trim().match(/\S+/g) ?? [];
const extract = (text, regex) => [...String(text).matchAll(regex)].map((m) => m[0].trim());
const missing = (before, after, regex) => { const right = new Set(extract(after, regex).map((x) => x.toLowerCase())); return [...new Set(extract(before, regex))].filter((x) => !right.has(x.toLowerCase())); };

export function validateRewrite(original, revised, { maxOutputLengthRatio = 1.3 } = {}) {
  const reasons = []; const sourceCount = tokens(original).length; const revisedCount = tokens(revised).length;
  if (!String(revised ?? '').trim()) reasons.push('Empty AI response.');
  if (sourceCount && revisedCount > Math.ceil(sourceCount * maxOutputLengthRatio)) reasons.push('Output exceeds the configured length ratio.');
  if (sourceCount >= 20 && revisedCount < Math.floor(sourceCount * 0.55)) reasons.push('Output may be incomplete.');
  const patterns = {
    numbers: /\b\d+(?:[.,:/-]\d+)*(?:%|st|nd|rd|th)?\b/gu,
    citations: /(?:\[[0-9,;\s-]+\]|\([A-Z][^()]{0,60},\s*\d{4}[a-z]?\))/gu,
    quotations: /[“"][^”"\n]{2,}[”"]/gu,
    names: /\b(?:[A-Z][\p{L}'’-]+(?:\s+|$)){2,4}/gu,
  };
  const details = {}; for (const [key, regex] of Object.entries(patterns)) { details[key] = missing(original, revised, regex); if (details[key].length) reasons.push(`Missing or changed ${key}: ${details[key].join(', ')}`); }
  if (/```|<script\b|<html\b/i.test(String(revised))) reasons.push('Unexpected formatting in AI response.');
  return { valid: reasons.length === 0, reasons, originalWordCount: sourceCount, revisedWordCount: revisedCount, missing: details, disclaimer: 'Deterministic checks reduce risk but cannot guarantee semantic or factual equivalence.' };
}
