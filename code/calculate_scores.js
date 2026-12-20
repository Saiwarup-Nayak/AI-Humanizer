export function weightedAiScore(chunks, field) {
  let weighted = 0; let words = 0;
  for (const chunk of chunks) { const score = Number(chunk[field]); const count = Number(chunk.wordCount) || 0; if (Number.isFinite(score) && count > 0) { weighted += score * count; words += count; } }
  return words ? Number((weighted / words).toFixed(1)) : null;
}
export function aggregatePlagiarism(chunks, prefix = 'current') {
  let checked = 0; let copied = 0; let eligible = 0;
  for (const chunk of chunks) { const result = chunk[`${prefix}PlagiarismResult`]; checked += result?.checkedSentences ?? 0; copied += result?.copiedSentences ?? 0; eligible += (result?.checkedSentences ?? 0) + (result?.uncheckedSentences ?? 0); }
  return { score: checked ? Number((copied / checked * 100).toFixed(1)) : null, checkedSentences: checked, copiedSentences: copied, coverage: eligible ? Number((checked / eligible * 100).toFixed(1)) : 0, incomplete: checked < eligible };
}
export function calculateDocumentScores(chunks) {
  const originalPlagiarism = aggregatePlagiarism(chunks, 'original'); const finalPlagiarism = aggregatePlagiarism(chunks, 'current');
  return { originalAiScore: weightedAiScore(chunks, 'originalAiScore'), finalAiScore: weightedAiScore(chunks, 'currentAiScore'), originalPlagiarismScore: originalPlagiarism.score, finalPlagiarismScore: finalPlagiarism.score, originalPlagiarism, finalPlagiarism };
}
