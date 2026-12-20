export function normalizeForSimilarity(text) { return String(text).toLocaleLowerCase('en-US').normalize('NFKC').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim(); }
export function ngrams(text, size = 5) {
  const tokens = normalizeForSimilarity(text).split(' ').filter(Boolean); const set = new Set();
  for (let i = 0; i <= tokens.length - size; i += 1) set.add(tokens.slice(i, i + size).join(' '));
  return set;
}
export function containmentSimilarity(submitted, source, size = 5) {
  const left = ngrams(submitted, size); const right = ngrams(source, size);
  if (!left.size || !right.size) return 0;
  let overlap = 0; for (const gram of left) if (right.has(gram)) overlap += 1;
  return overlap / left.size;
}
export function plagiarismPercentage(copied, checked) { return checked > 0 ? Number((copied / checked * 100).toFixed(1)) : null; }
