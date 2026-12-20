const words = (text) => String(text).trim().match(/\S+/g) ?? [];
const sentences = (text) => String(text).match(/[^.!?]+(?:[.!?]+["'”’)]*|$)/gu)?.map((s) => s.trim()).filter(Boolean) ?? [];

function splitOversized(text, maxWords) {
  const result = [];
  let current = [];
  for (const sentence of sentences(text)) {
    const sentenceWords = words(sentence);
    if (sentenceWords.length > maxWords) {
      if (current.length) result.push(current.join(' '));
      for (let i = 0; i < sentenceWords.length; i += maxWords) result.push(sentenceWords.slice(i, i + maxWords).join(' '));
      current = [];
    } else if (current.length + sentenceWords.length > maxWords) {
      result.push(current.join(' ')); current = [...sentenceWords];
    } else current.push(...sentenceWords);
  }
  if (current.length) result.push(current.join(' '));
  return result;
}

export function chunkText(text, { minChunkWords = 300, maxChunkWords = 500 } = {}) {
  if (minChunkWords < 1 || maxChunkWords < minChunkWords) throw new Error('Invalid chunk size configuration.');
  const paragraphs = String(text).split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).flatMap((p) => words(p).length > maxChunkWords ? splitOversized(p, maxChunkWords) : [p]);
  const groups = []; let current = []; let count = 0;
  for (const paragraph of paragraphs) {
    const n = words(paragraph).length;
    if (current.length && count + n > maxChunkWords) { groups.push(current.join('\n\n')); current = []; count = 0; }
    current.push(paragraph); count += n;
    if (count >= minChunkWords) { groups.push(current.join('\n\n')); current = []; count = 0; }
  }
  if (current.length) {
    if (groups.length && words(groups.at(-1)).length + count <= maxChunkWords) groups[groups.length - 1] += `\n\n${current.join('\n\n')}`;
    else groups.push(current.join('\n\n'));
  }
  return groups.map((originalText, index) => ({
    chunkId: index + 1, originalText, currentText: originalText, wordCount: words(originalText).length,
    originalAiScore: null, originalPlagiarismScore: null, currentAiScore: null, currentPlagiarismScore: null,
    rewriteAttempts: 0, tokensUsed: 0, status: 'pending', matchedSources: [], reviewReasons: [],
  }));
}
