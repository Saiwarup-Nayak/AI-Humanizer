import { selectDistinctiveSentences } from './select_sentences.js';
import { containmentSimilarity, plagiarismPercentage } from './similarity_score.js';

export async function checkPlagiarism(text, { enabled = true, budget, searchFn, phase = 'original' } = {}) {
  const selected = selectDistinctiveSentences(text, 2);
  if (!enabled || typeof searchFn !== 'function') return { score: null, checkedSentences: 0, copiedSentences: 0, uncheckedSentences: selected.length, coverage: 0, incomplete: true, message: 'Web check skipped — plagiarism score unavailable.', matchedSources: [] };
  let checked = 0; let copied = 0; const matchedSources = []; const failures = [];
  for (const item of selected) {
    const response = await budget.search(`\"${item.sentence}\"`, searchFn, phase);
    if (!response.ok) { failures.push(response.reason); continue; }
    checked += 1; let best = null;
    for (const result of response.results ?? []) {
      const similarity = containmentSimilarity(item.sentence, `${result.title ?? ''} ${result.description ?? result.snippet ?? ''}`);
      if (!best || similarity > best.similarity) best = { sentence: item.sentence, url: result.url, title: result.title ?? '', similarity };
    }
    if (best && best.similarity > 0.5) { copied += 1; matchedSources.push({ ...best, similarity: Number(best.similarity.toFixed(3)) }); }
  }
  return { score: plagiarismPercentage(copied, checked), checkedSentences: checked, copiedSentences: copied, uncheckedSentences: selected.length - checked, coverage: selected.length ? Number((checked / selected.length * 100).toFixed(1)) : 0, incomplete: checked < selected.length, message: failures.join(' ') || null, matchedSources };
}
