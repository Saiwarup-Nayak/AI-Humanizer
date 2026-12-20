const pct = (value) => value === null || value === undefined ? 'Unavailable' : `${Number(value).toFixed(1)}%`;
const preview = (value) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, 500);
export function formatSheetRow(data) {
  return {
    'Date & Time': data.timestamp, 'Title of the Document': data.documentTitle, 'AI Content Found': preview(data.originalText), 'Humanized Content': preview(data.finalText), 'Plagiarism Found': preview((data.matchedSources ?? []).map((s) => s.url).join(' | ')), 'Plagiarism-Free Content': `${preview(data.finalText)}${data.finalReportLink ? ` | Report: ${data.finalReportLink}` : ''}`,
    'Current Plagiarism %': pct(data.scores?.finalPlagiarismScore), 'Current AI %': pct(data.scores?.finalAiScore), 'Original AI %': pct(data.scores?.originalAiScore), 'Original Plagiarism %': pct(data.scores?.originalPlagiarismScore), 'Receiver Email': data.receiverEmail, Status: data.status, 'Tokens Used': data.tokensUsed ?? 0, 'Run ID': data.runId, 'Web Searches Used': data.webSearchCount ?? 0, 'Search Coverage': pct(data.scores?.finalPlagiarism?.coverage), 'Processing Duration': data.processingDuration ?? '', 'Total Chunks': data.chunks?.length ?? 0, 'Rewritten Chunks': data.chunks?.filter((c) => c.rewriteAttempts > 0).length ?? 0, 'Flagged Chunks': data.chunks?.filter((c) => c.status === 'needs_review').length ?? 0, 'Original Document Link': data.originalDocumentLink ?? '', 'Final Report Link': data.finalReportLink ?? '', 'Error Message': preview(data.errorMessage),
  };
}
