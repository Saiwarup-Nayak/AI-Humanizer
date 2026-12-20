import { splitSentences, tokenize } from './score_ai.js';

export function selectDistinctiveSentences(text, limit = 2) {
  return splitSentences(text).map((sentence, index) => {
    const tokens = tokenize(sentence); const unique = new Set(tokens);
    const quotedOnly = /^\s*["“].*["”]\s*(?:\([^)]*\)|\[[^\]]*\])?\s*[.!?]?\s*$/.test(sentence);
    const attribution = /\b(?:according to|said|wrote|stated|reported by)\b/i.test(sentence);
    const specificity = tokens.filter((t) => /\d/.test(t) || t.length >= 8).length;
    return { sentence, index, eligible: tokens.length >= 10 && tokens.length <= 45 && !(quotedOnly && attribution), score: unique.size + specificity * 2 };
  }).filter((item) => item.eligible).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, limit);
}
