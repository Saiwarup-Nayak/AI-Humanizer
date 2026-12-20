const safe = (value) => String(value ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const display = (score) => score === null || score === undefined ? 'Unavailable' : `${Number(score).toFixed(1)}%`;
export function formatReport(data) {
  const sources = (data.matchedSources ?? []).map((s) => `• ${s.title || 'Source'} — ${s.url} (${(s.similarity * 100).toFixed(1)}%)`).join('\n') || 'No potential matches were recorded. Unchecked content is not represented as clear.';
  const notes = (data.chunks ?? []).filter((c) => c.status === 'needs_review').map((c) => `Chunk ${c.chunkId}: ${c.reviewReasons.join('; ')}`).join('\n') || 'No chunks were flagged by automated checks.';
  return {
    replacements: {
      '{{CompanyName}}': safe(data.companyName), '{{DocumentTitle}}': safe(data.documentTitle), '{{ReceiverName}}': safe(data.receiverName), '{{ProcessingDate}}': safe(data.processingDate), '{{RunId}}': safe(data.runId),
      '{{OriginalAiScore}}': display(data.scores?.originalAiScore), '{{FinalAiScore}}': display(data.scores?.finalAiScore), '{{OriginalPlagiarismScore}}': display(data.scores?.originalPlagiarismScore), '{{FinalPlagiarismScore}}': display(data.scores?.finalPlagiarismScore),
      '{{OriginalWordCount}}': String(data.originalWordCount ?? 0), '{{FinalWordCount}}': String(data.finalWordCount ?? 0), '{{TotalChunks}}': String(data.chunks?.length ?? 0), '{{RewrittenChunks}}': String(data.chunks?.filter((c) => c.rewriteAttempts > 0).length ?? 0), '{{FlaggedChunks}}': String(data.chunks?.filter((c) => c.status === 'needs_review').length ?? 0),
      '{{TokensUsed}}': String(data.tokensUsed ?? 0), '{{WebSearchCount}}': String(data.webSearchCount ?? 0), '{{SearchCoverage}}': display(data.scores?.finalPlagiarism?.coverage), '{{FinalContent}}': data.finalText ?? '', '{{MatchedSources}}': sources, '{{EditorReviewNotes}}': notes,
    },
  };
}
