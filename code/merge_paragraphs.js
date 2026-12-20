export function mergeParagraphs(chunks) { return [...chunks].sort((a, b) => a.chunkId - b.chunkId).map((c) => c.currentText || c.originalText).join('\n\n'); }
